"""Apply G03–G06 at the database boundary. Private assay locators never enter a shared projection."""

import secrets
from sqlalchemy import select, insert, update
from . import storage as db
from .domain import exchange
from .domain.base import measure, ts, AwaitingInput
from .catalog import VALIDATOR

FIELDS = [
    "kind",
    "lot_alias",
    "passport_version",
    "concept_id",
    "mass",
    "assays",
    "missing_properties",
    "validity",
]


def key(conn):
    return bytes.fromhex(
        conn.scalar(
            select(db.authority_keys.c.secret).where(
                db.authority_keys.c.id == "local-publication"
            )
        )
    )


def initialize(conn):
    if not conn.scalar(select(db.authority_keys.c.id).limit(1)):
        conn.execute(
            insert(db.authority_keys).values(
                id="local-publication", secret=secrets.token_hex(32)
            )
        )


def publish(conn, lot_id, clock):
    lot = db.row(conn, select(db.lots).where(db.lots.c.id == lot_id))
    g = db.row(conn, select(db.grants).where(db.grants.c.lot == lot_id))
    if not g or not g["active"]:
        return
    if ts(g["expires"]) <= ts(clock):
        return
    d = lot["data"]
    mass = measure(d["available_t"], "t", d["basis"])
    window = {"start": clock, "end": d["valid_until"]}
    asse = []
    if d.get("sample_ref") and d.get("cotton"):
        lo, hi = d["cotton"]
        m = dict(measure(None, "1", d["basis"], method=d["method"]), lower=lo, upper=hi)
        asse = [
            dict(
                analyte="cotton_fraction",
                sample_id=d["sample_ref"],
                lot_id=lot_id,
                result=m,
                lab_ref="private-lab",
                method_id=d["method"],
                sampled_at=clock,
                valid_until=d["valid_until"],
                evidence_ref=d["sample_ref"],
            )
        ]
    passport = dict(
        lot_id=lot_id,
        concept_id=d["material"],
        mass=mass,
        assays=asse,
        quality_state="complete" if asse else "partial",
        missing_properties=[] if asse else ["lot-assay"],
        validity=window,
        supersedes=None,
    )
    VALIDATOR.validate("MaterialPassport", passport)
    directive = dict(
        grant_id="grant-" + lot_id,
        owner_id=lot["site"],
        action="grant",
        actions=["publish", "read", "solve"],
        allowed_fields=FIELDS,
        audiences=[g["audience"]],
        purposes=[g["purpose"]],
        expires_at=g["expires"],
        epoch=g["epoch"],
    )
    ctx = dict(
        site=lot["site"],
        epoch=g["epoch"],
        clock=clock,
        until=g["expires"],
        audience=g["audience"],
        purpose=g["purpose"],
        public_aliases={lot_id: lot_id},
        issuer_alias=lot["site"],
        version=lot["version"],
        trusted_grants={directive["grant_id"]: db.digest(directive)},
        signing_key=key(conn),
    )
    request = exchange.G03(
        {"MaterialPassport": [passport], "SharingDirective": [directive]}, ctx
    )
    VALIDATOR.validate("PublicationRequest", request)
    permit = exchange.G04(
        {"PublicationRequest": [request], "SharingDirective": [directive]}, ctx
    )
    VALIDATOR.validate("PolicyDecision", permit)
    envelope = exchange.G05(
        {"PublicationRequest": [request], "PolicyDecision": [permit]}, ctx
    )
    VALIDATOR.validate("SharedEnvelope", envelope)
    vals = dict(document=envelope, policy_hash=db.digest(permit), created=db.now())
    if conn.scalar(select(db.envelopes.c.lot).where(db.envelopes.c.lot == lot_id)):
        conn.execute(
            update(db.envelopes).where(db.envelopes.c.lot == lot_id).values(**vals)
        )
    else:
        conn.execute(insert(db.envelopes).values(lot=lot_id, **vals))


def head(conn, r, clock):
    if not r["document"]:
        return None
    ctx = dict(
        epoch=r["grant_epoch"],
        clock=clock,
        audience="exchange",
        purpose="evaluate",
        signing_key=key(conn),
    )
    try:
        out = exchange.G06({"SharedEnvelope": [r["document"]]}, ctx)
        if (
            out["public_lot_id"] != r["id"]
            or out["passport_rev"] != r["version"]
            or r["document"]["issuer_alias"] != r["site"]
        ):
            return None
        return out
    except (AwaitingInput, KeyError, ValueError, TypeError):
        return None
