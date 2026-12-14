from datetime import datetime, timedelta, timezone
import hashlib
import secrets
from fastapi import HTTPException
from sqlalchemy import insert, select
from . import storage as d


def token_hash(value):
    return hashlib.sha256(value.encode()).hexdigest()


def create_session(conn, name):
    user = d.row(conn, select(d.users).where(d.users.c.id == name))
    if not user:
        raise HTTPException(404, "Account unavailable")
    token = secrets.token_urlsafe(32)
    csrf = secrets.token_urlsafe(24)
    conn.execute(
        insert(d.sessions).values(
            id=token_hash(token),
            user_id=name,
            csrf=csrf,
            expires=(datetime.now(timezone.utc) + timedelta(hours=8)).isoformat(),
        )
    )
    d.log(conn, user, "sign-in", name)
    return token, csrf, {k: user[k] for k in ("id", "role", "owner")}


def login(conn, name, raw):
    user = d.row(conn, select(d.users).where(d.users.c.id == name))
    if not user or not d.login_ok(user["password"], raw):
        raise HTTPException(401, "Invalid credentials")
    return create_session(conn, name)


def current(conn, request):
    hashed = token_hash(request.cookies.get("nexus_session", ""))
    user = d.row(
        conn,
        select(
            d.users.c.id,
            d.users.c.owner,
            d.users.c.role,
            d.sessions.c.csrf,
            d.sessions.c.expires,
        )
        .join(d.sessions, d.sessions.c.user_id == d.users.c.id)
        .where(d.sessions.c.id == hashed),
    )
    if not user or user["expires"] <= d.now():
        raise HTTPException(401, "Sign in")
    if request.method not in ("GET", "HEAD", "OPTIONS") and not secrets.compare_digest(
        user["csrf"], request.headers.get("x-csrf-token", "")
    ):
        raise HTTPException(403, "Invalid session token")
    return dict(user)


def require(user, *roles):
    if user["role"] not in roles:
        raise HTTPException(403, "Role does not permit this operation")


def own_site(conn, user, site):
    if not conn.scalar(
        select(d.sites.c.id).where(
            d.sites.c.id == site, d.sites.c.owner == user["owner"]
        )
    ):
        raise HTTPException(404, "Site outside scope")
