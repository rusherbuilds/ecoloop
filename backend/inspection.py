from fastapi import Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select, insert, update
from . import storage as db, accounts, workflow
from .catalog import INDEX, NODES, config
from .workflow_package import workflow_package_status, require_workflow_package
from .fixtures import project
from .publication import publish


class Apply(BaseModel):
    version: int = Field(ge=1)


class SiteEdit(BaseModel):
    name: str = Field(min_length=2, max_length=80)


def mount(app, prefix, tx, user, clock, engine, demo):
    @app.get(prefix + "/system/readiness")
    def readiness(u=Depends(user), c=Depends(tx)):
        require_workflow_package()
        return dict(
            database=engine.dialect.name,
            schema_version=max(
                c.scalars(select(db.meta.tables["schema_revisions"].c.version))
            ),
            mode="synthetic replay" if demo else "local installation",
            as_of=clock(),
            scope_epoch=db.revision(c),
            external_model_calls=False,
            automatic_downloads=False,
            training="separate per-outcome grant",
            industrial_connectors=[
                "manual",
                "CSV",
                "XLSX",
                "native PDF",
                "allowlisted HTTPS JSON",
            ],
            workflow_count=36,
            workflow_package=workflow_package_status(),
            registered_handlers=len(workflow.implementations()),
            cycle_policy="requires a commissioned bounded loop",
            scope=u["owner"],
        )

    @app.get(prefix + "/workflows")
    def workflows(u=Depends(user)):
        require_workflow_package()
        return INDEX["workflows"]

    @app.get(prefix + "/components/{key}")
    def component(key: str, u=Depends(user)):
        if key not in NODES:
            raise HTTPException(404)
        return dict(
            component=NODES[key],
            configuration=config("components", key),
            readiness=workflow.state(key),
        )

    @app.get(prefix + "/workflows/{key}/plan")
    def plan(key: str, u=Depends(user)):
        try:
            return workflow.describe(key)
        except KeyError:
            raise HTTPException(404)

    @app.get(prefix + "/executions/{key}")
    def execution(key: str, u=Depends(user), c=Depends(tx)):
        r = db.row(
            c,
            select(db.workflow_runs).where(
                db.workflow_runs.c.id == key,
                db.workflow_runs.c.owner == u["owner"],
                db.workflow_runs.c.scope_epoch == db.revision(c),
            ),
        )
        if not r:
            raise HTTPException(404)
        return dict(r)

    @app.get(prefix + "/solvers")
    def solvers(u=Depends(user)):
        return [
            dict(id=k, name=NODES[k]["name"], adapter=config("solvers", k)["adapter"])
            for k in ("H02", "H03", "H04", "H06")
        ]

    @app.patch(prefix + "/sites/{site}")
    def edit(site: str, q: SiteEdit, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "engineer", "steward")
        accounts.own_site(c, u, site)
        c.execute(update(db.sites).where(db.sites.c.id == site).values(name=q.name))
        db.log(c, u, "rename-site", site)
        return dict(id=site, name=q.name)

    @app.get(prefix + "/lots/{key}/passport")
    def passport(key: str, u=Depends(user), c=Depends(tx)):
        l = next((x for x in project(c, u, clock()) if x["id"] == key), None)
        if not l:
            raise HTTPException(404)
        r = (
            db.row(c, select(db.envelopes).where(db.envelopes.c.lot == key))
            if l["shared"]
            else None
        )
        return dict(
            lot=l,
            public_envelope=r["document"] if r else None,
            policy_hash=r["policy_hash"] if r else None,
        )

    @app.post(prefix + "/evidence/{site}/{key}/apply")
    def apply(site: str, key: str, q: Apply, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward")
        accounts.own_site(c, u, site)
        db.revision(c, True)
        src = db.row(
            c,
            select(db.evidence).where(
                db.evidence.c.id == key, db.evidence.c.site == site
            ),
        )
        if not src:
            raise HTTPException(404)
        if c.scalar(select(db.applied.c.id).where(db.applied.c.id == key)):
            return {"status": "already applied"}
        record = src["data"].get("record", {})
        fact = record.get("fact", {})
        m = fact.get("measurement", {})
        if (
            record.get("verdict") != "pass"
            or fact.get("attribute") != "mass"
            or m.get("unit") != "t"
            or m.get("value") is None
        ):
            raise HTTPException(409, "A validated lot mass is required")
        lot = db.row(
            c,
            select(db.lots).where(
                db.lots.c.id == record["lot_id"], db.lots.c.site == site
            ),
        )
        if not lot or lot["version"] != q.version or lot["data"]["basis"] != m["basis"]:
            raise HTTPException(409, "Lot version or measurement basis changed")
        reserved = sum(
            float(v)
            for v in c.scalars(
                select(db.reservations.c.amount).where(
                    db.reservations.c.resource == "lot-" + lot["id"]
                )
            )
        )
        if m["value"] < reserved:
            raise HTTPException(409, "Mass below committed quantity")
        c.execute(
            update(db.lots)
            .where(db.lots.c.id == lot["id"])
            .values(
                version=q.version + 1,
                data=dict(lot["data"], available_t=m["value"], observation_ref=key),
            )
        )
        c.execute(
            insert(db.applied).values(
                id=key, site=site, lot=lot["id"], actor=u["id"], created=db.now()
            )
        )
        grant = db.row(c, select(db.grants).where(db.grants.c.lot == lot["id"]))
        if grant and grant["active"]:
            c.execute(
                update(db.grants)
                .where(db.grants.c.lot == lot["id"])
                .values(epoch=db.revision(c) + 1)
            )
            publish(c, lot["id"], clock())
            db.advance(c)
        db.log(
            c,
            u,
            "apply-validated-mass",
            lot["id"],
            {"evidence": key, "old_version": q.version},
        )
        return dict(status="applied", lot=lot["id"], version=q.version + 1)
