"""Offline, scoped release registry with chronological evaluation and explicit promotion."""

from typing import Literal
import numpy as np
from fastapi import Depends, HTTPException
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select, insert, update
from . import storage as db, accounts
from .catalog import NODES, config, VALIDATOR


class Evaluate(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)
    slot: Literal["I06"] = "I06"
    period: int = Field(7, ge=1, le=30)
    sample: bool = True
    target: Literal["delivered_t"] = "delivered_t"


class Release(BaseModel):
    action: Literal["promote", "retire", "rollback"]


def evaluate(values, period):
    if len(values) < max(18, period * 3):
        raise ValueError("Insufficient verified time-ordered observations")
    n = len(values)
    a = int(n * 0.6)
    b = int(n * 0.8)
    if a <= period or b <= a or n <= b:
        raise ValueError("Insufficient calibration and holdout windows")
    y = np.asarray(values, dtype=float)
    if not np.isfinite(y).all():
        raise ValueError("Non-finite observations")
    errors = [abs(y[i] - y[i - period]) for i in range(a, b)]
    radius = float(np.quantile(errors, 0.9))
    mae = float(np.mean([abs(y[i] - y[i - period]) for i in range(b, n)]))
    baseline = float(np.mean([abs(y[i] - y[i - 1]) for i in range(b, n)]))
    return dict(
        period=period,
        train=a,
        calibration=b - a,
        holdout=n - b,
        mae=mae,
        baseline_mae=baseline,
        radius=radius,
        passed=mae <= baseline,
        history_digest=db.digest(values),
        artifact={
            "format": "ecoloop-seasonal-v1",
            "period": period,
            "tail": list(map(float, values[-period:])),
            "radius": radius,
        },
    )


def infer(release, snapshot):
    if snapshot["site_id"] != release["owner"]:
        raise ValueError("Release belongs to another site scope")
    data = release["data"]
    if snapshot["target"] != data["target"]:
        raise ValueError("Release target mismatch")
    art = data["evaluation"]["artifact"]
    value = art["tail"][0]
    radius = art["radius"]
    out = dict(
        site_id=snapshot["site_id"],
        target=snapshot["target"],
        horizon=snapshot["horizon"],
        unit="t",
        low=max(0, value - radius),
        median=value,
        high=value + radius,
        levels=[0.05, 0.5, 0.95],
        model_id=release["id"],
        sample_count=data["count"],
        missing_reason=None,
    )
    VALIDATOR.validate("ForecastBand", out)
    return out


def mount(app, prefix, tx, user, clock, demo=False):
    @app.get(prefix + "/models")
    def list_models(u=Depends(user), c=Depends(tx)):
        releases = db.rows(
            c,
            select(db.models)
            .where(db.models.c.owner == u["owner"])
            .order_by(db.models.c.created.desc()),
        )
        return [
            dict(
                id=k,
                name=n["name"],
                task=config("models", k)["task"],
                status="active"
                if any(
                    r["slot"] == k
                    and r["state"] == "active"
                    and r["data"]["epoch"] == db.revision(c)
                    for r in releases
                )
                else "unbound",
                config=config("models", k),
                releases=[
                    r
                    for r in releases
                    if r["slot"] == k and r["data"]["epoch"] == db.revision(c)
                ],
            )
            for k, n in NODES.items()
            if n["kind"] in ("model", "neural")
        ]

    @app.post(prefix + "/models/evaluate")
    def eval_local(q: Evaluate, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "engineer", "planner")
        db.revision(c, True)
        if q.sample:
            if not demo:
                raise HTTPException(403, "Synthetic evaluation requires demo mode")
            values = [float(8 + (i % 7)) for i in range(42)]
        else:
            rr = db.rows(
                c,
                select(db.outcomes)
                .join(db.runs, db.runs.c.id == db.outcomes.c.run)
                .where(
                    db.outcomes.c.owner == u["owner"], db.runs.c.epoch == db.revision(c)
                )
                .order_by(db.outcomes.c.created, db.outcomes.c.id),
            )
            values = [
                r["data"][q.target] for r in rr if r["data"].get("training_opt_in")
            ]
        ev = evaluate(values, q.period)
        tag = db.digest(ev["artifact"])
        rid = db.uid()
        data = dict(
            sha256=tag,
            evaluation=ev,
            data_class="synthetic" if q.sample else "verified-opt-in",
            count=len(values),
            epoch=db.revision(c),
            target=q.target,
        )
        c.execute(
            insert(db.models).values(
                id=rid,
                slot=q.slot,
                owner=u["owner"],
                created=db.now(),
                state="evaluated",
                data=data,
            )
        )
        db.log(c, u, "evaluate-release", rid)
        return {"id": rid, **data}

    @app.post(prefix + "/models/{rid}/release")
    def change(rid: str, q: Release, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "approver", "engineer")
        db.revision(c, True)
        r = db.row(
            c,
            select(db.models).where(
                db.models.c.id == rid, db.models.c.owner == u["owner"]
            ),
        )
        if not r:
            raise HTTPException(404)
        if q.action in ("promote", "rollback"):
            if q.action == "rollback" and r["state"] != "retired":
                raise HTTPException(409, "Choose a previously retired release")
            d = r["data"]
            if (
                not d["evaluation"]["passed"]
                or db.digest(d["evaluation"]["artifact"]) != d["sha256"]
                or d["epoch"] != db.revision(c)
            ):
                raise HTTPException(
                    409, "Release has stale rights or failed evaluation"
                )
            c.execute(
                update(db.models)
                .where(
                    db.models.c.owner == u["owner"],
                    db.models.c.slot == r["slot"],
                    db.models.c.state == "active",
                )
                .values(state="retired")
            )
            state = "active"
        else:
            state = "retired"
        c.execute(update(db.models).where(db.models.c.id == rid).values(state=state))
        db.log(c, u, "model-" + q.action, rid)
        return {"id": rid, "state": state}

    @app.post(prefix + "/models/{rid}/predict")
    def predict(rid: str, snapshot: dict, u=Depends(user), c=Depends(tx)):
        VALIDATOR.validate("TemporalSnapshot", snapshot)
        r = db.row(
            c,
            select(db.models).where(
                db.models.c.id == rid,
                db.models.c.owner == u["owner"],
                db.models.c.state == "active",
            ),
        )
        if not r or r["data"]["epoch"] != db.revision(c):
            raise HTTPException(409, "Current approved release required")
        return infer(r, snapshot)
