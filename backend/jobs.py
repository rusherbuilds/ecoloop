"""Persisted single-process work queue. Each claim, result and domain mutation commit together."""

from threading import Thread, Event
from sqlalchemy import select, insert, update
from pydantic import BaseModel, Field
from typing import Literal
from fastapi import Depends, HTTPException
from . import storage as db, accounts


class Submit(BaseModel):
    kind: Literal["optimization", "workflow"]
    parameters: dict = Field(default_factory=dict)
    workflow: str | None = None
    idempotency_key: str = Field(min_length=6, max_length=120)


class Runner:
    def __init__(self, engine):
        self.engine = engine
        self.stop = Event()
        self.wake = Event()
        self.thread = None
        self.handlers = {}

    def start(self):
        self.thread = Thread(target=self.run, daemon=True, name="ecoloop-jobs")
        self.thread.start()

    def close(self):
        self.stop.set()
        self.wake.set()
        if self.thread:
            self.thread.join(45)

    def run(self):
        while not self.stop.is_set():
            self.wake.wait(0.4)
            self.wake.clear()
            if self.stop.is_set():
                break
            with self.engine.connect() as c:
                key = c.scalar(
                    select(db.jobs.c.id)
                    .where(db.jobs.c.state == "queued")
                    .order_by(db.jobs.c.created, db.jobs.c.id)
                    .limit(1)
                )
            if key:
                self.process(key)
                self.wake.set()

    def process(self, key):
        try:
            with self.engine.begin() as c:
                db.revision(c, True)
                j = db.row(
                    c,
                    select(db.jobs).where(
                        db.jobs.c.id == key, db.jobs.c.state == "queued"
                    ),
                )
                if not j:
                    return
                u = db.row(
                    c,
                    select(db.users).where(
                        db.users.c.id == j["actor"], db.users.c.owner == j["owner"]
                    ),
                )
                if not u or j["epoch"] != db.revision(c):
                    raise ValueError("Submission scope changed")
                result = self.handlers[j["kind"]](j["data"], dict(u), c)
                c.execute(
                    update(db.jobs)
                    .where(db.jobs.c.id == key)
                    .values(state="completed", result=result, finished=db.now())
                )
        except Exception as e:
            with self.engine.begin() as c:
                c.execute(
                    update(db.jobs)
                    .where(db.jobs.c.id == key, db.jobs.c.state == "queued")
                    .values(
                        state="failed",
                        result={"reason": getattr(e, "detail", str(e))},
                        finished=db.now(),
                    )
                )


def mount(app, prefix, tx, user, runner, solve, run, Solve, Work):
    runner.handlers = {
        "optimization": lambda d, u, c: solve(Solve(**d["parameters"]), u, c),
        "workflow": lambda d, u, c: run(d["workflow"], Work(**d["parameters"]), u, c),
    }

    @app.post(prefix + "/jobs", status_code=202)
    def submit(q: Submit, u=Depends(user), c=Depends(tx)):
        if q.kind == "optimization":
            accounts.require(u, "planner")
            Solve(**q.parameters)
        else:
            accounts.require(u, "planner", "steward", "engineer")
            Work(**q.parameters)
            from .catalog import graph

            try:
                graph(q.workflow)
            except KeyError:
                raise HTTPException(404, "Unknown map")
        epoch = db.revision(c, True)
        request = dict(parameters=q.parameters, workflow=q.workflow)
        prior = db.row(
            c,
            select(db.jobs).where(
                db.jobs.c.owner == u["owner"],
                db.jobs.c.actor == u["id"],
                db.jobs.c.token == q.idempotency_key,
            ),
        )
        if prior:
            if (
                prior["epoch"] != epoch
                or prior["kind"] != q.kind
                or prior["data"] != request
            ):
                raise HTTPException(409, "Key bound to a different request or scope")
            return {"id": prior["id"], "state": prior["state"]}
        rid = db.uid()
        c.execute(
            insert(db.jobs).values(
                id=rid,
                kind=q.kind,
                actor=u["id"],
                owner=u["owner"],
                epoch=epoch,
                token=q.idempotency_key,
                state="queued",
                created=db.now(),
                data=request,
            )
        )
        runner.wake.set()
        return {"id": rid, "state": "queued"}

    @app.get(prefix + "/jobs/{key}")
    def status(key: str, u=Depends(user), c=Depends(tx)):
        r = db.row(
            c,
            select(
                db.jobs.c.id,
                db.jobs.c.kind,
                db.jobs.c.state,
                db.jobs.c.result,
                db.jobs.c.created,
                db.jobs.c.finished,
            ).where(
                db.jobs.c.id == key,
                db.jobs.c.owner == u["owner"],
                db.jobs.c.epoch == db.revision(c),
            ),
        )
        if not r:
            raise HTTPException(404, "Job unavailable")
        return dict(r)
