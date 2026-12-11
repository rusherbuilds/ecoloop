import hashlib
import hmac
import json
import os
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4
import secrets

from sqlalchemy import (
    create_engine,
    MetaData,
    Table,
    Column,
    String,
    Integer,
    Text,
    JSON,
    ForeignKey,
    UniqueConstraint,
    select,
    insert,
    update,
    event,
)
from sqlalchemy.pool import StaticPool

meta = MetaData()


def col(name, typ=String, **kw):
    return Column(name, typ, **kw)


def pk():
    return col("id", primary_key=True)


sites = Table(
    "sites",
    meta,
    pk(),
    col("owner", nullable=False),
    col("name", nullable=False),
    col("kind", nullable=False),
    col("data", JSON, nullable=False),
)
users = Table(
    "users",
    meta,
    pk(),
    col("owner", nullable=False),
    col("role", nullable=False),
    col("password", Text, nullable=False),
)
sessions = Table(
    "sessions",
    meta,
    pk(),
    col("user_id", ForeignKey("users.id"), nullable=False),
    col("csrf", nullable=False),
    col("expires", nullable=False),
)
lots = Table(
    "material_lots",
    meta,
    pk(),
    col("site", ForeignKey("sites.id"), nullable=False),
    col("version", Integer, nullable=False),
    col("data", JSON, nullable=False),
)
grants = Table(
    "sharing_grants",
    meta,
    col("lot", ForeignKey("material_lots.id"), primary_key=True),
    col("audience", nullable=False),
    col("purpose", nullable=False),
    col("active", Integer, nullable=False),
    col("epoch", Integer, nullable=False),
    col("expires", nullable=False),
)
scope = Table("scope_versions", meta, pk(), col("version", Integer, nullable=False))
runs = Table(
    "optimization_runs",
    meta,
    pk(),
    col("owner", nullable=False),
    col("epoch", Integer, nullable=False),
    col("created", nullable=False),
    col("state", nullable=False),
    col("data", JSON, nullable=False),
)
workflow_runs = Table(
    "workflow_runs",
    meta,
    pk(),
    col("scope_epoch", Integer, nullable=False),
    col("owner", nullable=False),
    col("site", nullable=False),
    col("workflow", nullable=False),
    col("created", nullable=False),
    col("data", JSON, nullable=False),
)
audit = Table(
    "audit_events",
    meta,
    pk(),
    col("owner", nullable=False),
    col("actor", nullable=False),
    col("action", nullable=False),
    col("target", nullable=False),
    col("created", nullable=False),
    col("data", JSON, nullable=False),
)
evidence = Table(
    "source_observations",
    meta,
    pk(),
    col("site", ForeignKey("sites.id"), nullable=False),
    col("digest", nullable=False),
    col("kind", nullable=False),
    col("created", nullable=False),
    col("data", JSON, nullable=False),
    UniqueConstraint("site", "digest"),
)
models = Table(
    "model_releases",
    meta,
    pk(),
    col("slot", nullable=False),
    col("owner", nullable=False),
    col("created", nullable=False),
    col("state", nullable=False),
    col("data", JSON, nullable=False),
)
reservations = Table(
    "reservations",
    meta,
    pk(),
    col("run", ForeignKey("optimization_runs.id"), nullable=False),
    col("resource", nullable=False),
    col("amount", String, nullable=False),
    UniqueConstraint("run", "resource"),
)
outcomes = Table(
    "outcomes",
    meta,
    pk(),
    col("run", ForeignKey("optimization_runs.id"), nullable=False),
    col("owner", nullable=False),
    col("created", nullable=False),
    col("data", JSON, nullable=False),
)
authority_keys = Table(
    "local_authority_keys", meta, pk(), col("secret", nullable=False)
)
connection_entities = Table(
    "connection_entities",
    meta,
    pk(),
    col("owner", nullable=False),
    col("name", nullable=False),
    col("sector", nullable=False),
    col("capabilities", JSON, nullable=False),
    col("data", JSON, nullable=False),
    col("created", nullable=False),
)
envelopes = Table(
    "public_envelopes",
    meta,
    col("lot", ForeignKey("material_lots.id"), primary_key=True),
    col("document", JSON, nullable=False),
    col("policy_hash", nullable=False),
    col("created", nullable=False),
)
cursors = Table(
    "source_cursors",
    meta,
    pk(),
    col("site", ForeignKey("sites.id"), nullable=False),
    col("cursor", nullable=False),
    col("updated", nullable=False),
)
orders = Table(
    "market_orders",
    meta,
    pk(),
    col("site", ForeignKey("sites.id"), nullable=False),
    col("version", Integer, nullable=False),
    col("active", Integer, nullable=False),
    col("data", JSON, nullable=False),
    col("signature"),
)
applied = Table(
    "applied_observations",
    meta,
    col("id", ForeignKey("source_observations.id"), primary_key=True),
    col("site", ForeignKey("sites.id"), nullable=False),
    col("lot", ForeignKey("material_lots.id"), nullable=False),
    col("actor", nullable=False),
    col("created", nullable=False),
)
jobs = Table(
    "background_jobs",
    meta,
    pk(),
    col("kind", nullable=False),
    col("actor", nullable=False),
    col("owner", nullable=False),
    col("epoch", Integer, nullable=False),
    col("token", nullable=False),
    col("state", nullable=False),
    col("created", nullable=False),
    col("finished"),
    col("data", JSON, nullable=False),
    col("result", JSON),
    UniqueConstraint("actor", "owner", "token"),
)


def now():
    return datetime.now(timezone.utc).isoformat()


def uid():
    return uuid4().hex


def digest(obj):
    return hashlib.sha256(
        json.dumps(obj, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
    ).hexdigest()


def row(conn, stmt):
    return conn.execute(stmt).mappings().first()


def rows(conn, stmt):
    return [dict(r) for r in conn.execute(stmt).mappings()]


def password(raw, salt=None):
    salt = salt or secrets.token_hex(16)
    val = hashlib.scrypt(
        raw.encode(), salt=bytes.fromhex(salt), n=16384, r=8, p=1
    ).hex()
    return salt + "." + val


def login_ok(encoded, raw):
    return hmac.compare_digest(encoded, password(raw, encoded.split(".")[0]))


def log(conn, actor, action, target, data=None):
    conn.execute(
        insert(audit).values(
            id=uid(),
            owner=actor["owner"],
            actor=actor["id"],
            action=action,
            target=target,
            created=now(),
            data=data or {},
        )
    )


def database(url=None):
    if not url:
        folder = Path(os.environ.get("ECOLOOP_DATA", "./local-data")).resolve()
        folder.mkdir(parents=True, exist_ok=True)
        url = (
            os.environ.get("DATABASE_URL")
            or "sqlite:///" + (folder / "ecoloop.sqlite3").as_posix()
        )
    # Railway and several managed Postgres providers expose postgres:// or
    # postgresql:// URLs. This project uses psycopg 3 explicitly.
    if url.startswith("postgres://"):
        url = "postgresql+psycopg://" + url[len("postgres://"):]
    elif url.startswith("postgresql://"):
        url = "postgresql+psycopg://" + url[len("postgresql://"):]

    opts = (
        {"connect_args": {"check_same_thread": False, "timeout": 30}}
        if url.startswith("sqlite")
        else {"pool_pre_ping": True, "pool_recycle": 300}
    )
    if url in ("sqlite://", "sqlite:///:memory:"):
        opts["poolclass"] = StaticPool
    engine = create_engine(url, **opts)
    if url.startswith("sqlite"):

        @event.listens_for(engine, "connect")
        def fk(dbapi, record):
            dbapi.execute("PRAGMA foreign_keys=ON")
            dbapi.execute("PRAGMA busy_timeout=30000")

    return engine


def revision(conn, lock=False):
    if lock:
        conn.execute(
            update(scope)
            .where(scope.c.id == "exchange")
            .values(version=scope.c.version)
        )
    return conn.scalar(select(scope.c.version).where(scope.c.id == "exchange"))


def advance(conn):
    conn.execute(
        update(scope)
        .where(scope.c.id == "exchange")
        .values(version=scope.c.version + 1)
    )
    # Scope changes invalidate both access and outstanding commitments atomically.
    # Committed resource reservations survive publication changes.
    conn.execute(
        update(runs).where(runs.c.state == "proposed").values(state="superseded")
    )
