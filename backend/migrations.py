from sqlalchemy import Table, Column, Integer, select, insert
from .storage import meta

versions = Table("schema_revisions", meta, Column("version", Integer, primary_key=True))
LATEST = 7


def upgrade(engine):
    with engine.begin() as conn:
        versions.create(conn, checkfirst=True)
        existing = set(conn.scalars(select(versions.c.version)))
        if any(v > LATEST for v in existing):
            raise RuntimeError("Database was created by a newer release")
        if 1 not in existing:
            meta.create_all(conn)
            conn.execute(insert(versions).values(version=1))

        if 2 not in existing:
            from . import storage as db
            from .publication import initialize, publish

            db.authority_keys.create(conn, checkfirst=True)
            db.envelopes.create(conn, checkfirst=True)
            initialize(conn)
            for lot in conn.scalars(
                select(db.grants.c.lot).where(db.grants.c.active == 1)
            ):
                data = conn.scalar(select(db.lots.c.data).where(db.lots.c.id == lot))
                from .fixtures import DATA, OWNERS

                replay = (
                    lot in OWNERS
                    and data.get("valid_until") == DATA["lots"][lot]["valid_until"]
                )
                publish(conn, lot, DATA["as_of"] if replay else db.now())
            conn.execute(insert(versions).values(version=2))
        if 3 not in existing:
            from . import storage as db

            db.cursors.create(conn, checkfirst=True)
            conn.execute(insert(versions).values(version=3))
        if 4 not in existing:
            from . import storage as db

            db.orders.create(conn, checkfirst=True)
            db.applied.create(conn, checkfirst=True)
            conn.execute(insert(versions).values(version=4))
        if 5 not in existing:
            from . import storage as db

            db.jobs.create(conn, checkfirst=True)
            conn.execute(insert(versions).values(version=5))
        if 6 not in existing:
            from sqlalchemy import inspect, text

            if "scope_epoch" not in {
                v["name"] for v in inspect(conn).get_columns("workflow_runs")
            }:
                conn.execute(
                    text(
                        "ALTER TABLE workflow_runs ADD COLUMN scope_epoch INTEGER NOT NULL DEFAULT 0"
                    )
                )
            conn.execute(insert(versions).values(version=6))
        if 7 not in existing:
            from . import storage as db

            db.connection_entities.create(conn, checkfirst=True)
            conn.execute(insert(versions).values(version=7))
