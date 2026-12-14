import json
import secrets
from .catalog import ROOT
from . import storage as db
from sqlalchemy import insert, select

DATA = json.loads((ROOT / "demo" / "textile_fixture.json").read_text(encoding="utf-8"))
# These are illustrative prices and timings for one replay day.
DATA["options"].append(
    dict(DATA["options"][0], id="A-remote", var_cost=1250, arrive_min=508)
)
SITES = [
    ("nile", "nile", "Nile Weaving", "supplier", -5, -2),
    ("delta", "delta", "Delta Cutworks", "supplier", 4, -3),
    ("cairo", "cairo", "Cairo Loomworks", "buyer", 1, 4),
    ("recovery", "recovery", "Delta Recovery", "processor", 0, -1),
    ("carrier", "logistics", "East Delta Freight", "carrier", -4, 3),
    ("lab", "lab", "Fiber QA Laboratory", "laboratory", 5, 2),
    ("store", "logistics", "Shared Dry Store", "warehouse", -1, -5),
]
OWNERS = {"A": "nile", "B": "delta", "C": "nile", "D": "delta"}
DEMO_ACCOUNTS = {
    "planner": ("exchange", "planner"),
    "steward": ("nile", "steward"),
    "delta-steward": ("delta", "steward"),
    "approver": ("exchange", "approver"),
    "viewer": ("exchange", "viewer"),
    "engineer": ("nile", "engineer"),
    "demo-guest": ("exchange", "viewer"),
}
# Password hashes for seeded demo accounts are intentionally non-recoverable.
# The public showcase uses a server-issued, read-only guest session instead.
DEMO_PASSWORD = secrets.token_urlsafe(48)


def seed(conn, demo=False):
    from .publication import initialize, publish

    initialize(conn)
    if not conn.scalar(select(db.scope.c.id).limit(1)):
        conn.execute(insert(db.scope).values(id="exchange", version=1))
    if conn.scalar(select(db.users.c.id).limit(1)):
        established_demo = any(
            row.get("synthetic") for row in conn.scalars(select(db.sites.c.data))
        )
        if demo != established_demo:
            raise ValueError(
                "Use separate data directories for demo and operational installations"
            )
        if demo and not conn.scalar(
            select(db.users.c.id).where(db.users.c.id == "demo-guest")
        ):
            conn.execute(
                insert(db.users).values(
                    id="demo-guest", owner="exchange", role="viewer",
                    password=db.password(secrets.token_urlsafe(48)),
                )
            )
        return
    if not demo:
        return
    for sid, owner, name, kind, x, z in SITES:
        conn.execute(
            insert(db.sites).values(
                id=sid,
                owner=owner,
                name=name,
                kind=kind,
                data={
                    "x": x,
                    "z": z,
                    "sector": "Textiles",
                    "synthetic": True,
                    "public_profile": True,
                },
            )
        )
    for key, (owner, role) in DEMO_ACCOUNTS.items():
        conn.execute(
            insert(db.users).values(
                id=key, owner=owner, role=role, password=db.password(DEMO_PASSWORD)
            )
        )
    for key, raw in DATA["lots"].items():
        record = {k: v for k, v in raw.items() if k != "grant"}
        record.update(material="cotton-clipping", basis="dry")
        conn.execute(
            insert(db.lots).values(id=key, site=OWNERS[key], version=1, data=record)
        )
        conn.execute(
            insert(db.grants).values(
                lot=key,
                audience="exchange",
                purpose="evaluate",
                active=int(raw["grant"]),
                epoch=1,
                expires="2026-12-10T00:00:00Z",
            )
        )
        if raw["grant"]:
            publish(conn, key, DATA["as_of"])
    conn.execute(
        insert(db.lots).values(
            id="PET-01",
            site="nile",
            version=1,
            data={
                "available_t": 2.4,
                "cotton": None,
                "basis": "as_received",
                "method": "operator",
                "sample_ref": None,
                "valid_until": "2026-12-10T00:00:00Z",
                "material": "PET-film",
            },
        )
    )


def project(conn, actor, clock):
    from .publication import head

    joined = (
        db.lots.join(db.sites, db.lots.c.site == db.sites.c.id)
        .outerjoin(db.grants, db.lots.c.id == db.grants.c.lot)
        .outerjoin(db.envelopes, db.lots.c.id == db.envelopes.c.lot)
    )
    rr = db.rows(
        conn,
        select(
            db.lots.c.id,
            db.lots.c.site,
            db.lots.c.version,
            db.lots.c.data,
            db.sites.c.owner,
            db.grants.c.active,
            db.grants.c.epoch.label("grant_epoch"),
            db.envelopes.c.document,
            db.grants.c.expires,
            db.grants.c.purpose,
            db.grants.c.audience,
        ).select_from(joined),
    )
    from demo.run import timestamp

    result = []
    for r in rr:
        own = r["owner"] == actor["owner"]
        allow = bool(
            r["active"]
            and r["purpose"] == "evaluate"
            and r["audience"] == "exchange"
            and timestamp(r["expires"]) > timestamp(clock)
        )
        shared_head = head(conn, r, clock) if allow else None
        allow = shared_head is not None
        if not own and not allow:
            continue
        # Explicit allowlist keeps raw sensor keys and protected references in their factory.
        public = {
            k: r["data"].get(k)
            for k in (
                "material",
                "available_t",
                "cotton",
                "method",
                "basis",
                "valid_until",
            )
        }
        if own:
            public["sample_ref"] = r["data"].get("sample_ref")
        public["assayed"] = bool(r["data"].get("sample_ref"))
        if not own:
            assays = shared_head["assays"]
            mass = shared_head["mass"]
            public = dict(
                material=shared_head["material_id"],
                available_t=mass["value"],
                basis=mass["basis"],
                valid_until=shared_head["validity"]["end"],
                assayed=bool(assays),
                cotton=[assays[0]["result"]["lower"], assays[0]["result"]["upper"]]
                if assays
                else None,
                method=assays[0]["method_id"] if assays else "unverified",
            )
        result.append(
            dict(
                id=r["id"],
                site=r["site"],
                version=r["version"],
                owner_view=own,
                shared=allow,
                epoch=r["grant_epoch"] or 0,
                **public,
            )
        )
    return sorted(result, key=lambda o: o["id"])
