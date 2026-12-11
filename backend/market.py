"""Private supply and demand registration, explicit publication and scoped discovery."""

from fastapi import Depends, HTTPException
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import select, insert, update
from typing import Literal
from . import storage as db, accounts
from .fixtures import project
from .domain.base import ts
from .publication import key
import hmac, hashlib


class Order(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)
    site: str
    side: Literal["offer", "demand"]
    material: str = Field(min_length=1, max_length=80)
    quantity_t: float = Field(gt=0, le=1e7)
    lot: str | None = None
    min_cotton: float | None = Field(None, ge=0, le=1)
    expires: str
    unit_price: float | None = Field(None, ge=0, le=1e12)


class Toggle(BaseModel):
    active: bool
    version: int = Field(ge=1)


def signed(conn, oid, site, version, body):
    return hmac.new(
        key(conn),
        db.digest([oid, site, version, body, "exchange", "evaluate"]).encode(),
        hashlib.sha256,
    ).hexdigest()


def seed_market(conn):
    if conn.scalar(select(db.orders.c.id).limit(1)):
        return
    for oid, site, side, mat, qty, lot, cut in [
        ("offer-A", "nile", "offer", "cotton-clipping", 6, "A", None),
        ("offer-B", "delta", "offer", "cotton-clipping", 6, "B", None),
        ("offer-C", "nile", "offer", "cotton-clipping", 12, "C", None),
        ("demand-cotton", "cairo", "demand", "cotton-clipping", 10, None, 0.95),
        ("demand-pet", "recovery", "demand", "PET-film", 3, None, None),
    ]:
        d = dict(
            side=side,
            material=mat,
            quantity_t=qty,
            lot=lot,
            min_cotton=cut,
            expires="2026-12-10T00:00:00Z",
            unit_price=120 if lot else None,
        )
        conn.execute(
            insert(db.orders).values(
                id=oid,
                site=site,
                version=1,
                active=1,
                data=d,
                signature=signed(conn, oid, site, 1, d),
            )
        )


def book(conn, user, clock):
    records = project(conn, user, clock)
    heads = {r["id"]: r for r in records}
    all_ = db.rows(
        conn,
        select(db.orders, db.sites.c.owner).join(
            db.sites, db.orders.c.site == db.sites.c.id
        ),
    )
    out = []
    for r in all_:
        d = r["data"]
        own = r["owner"] == user["owner"]
        live = bool(
            r["active"]
            and r["signature"]
            and ts(d["expires"]) > ts(clock)
            and hmac.compare_digest(
                signed(conn, r["id"], r["site"], r["version"], d), r["signature"]
            )
        )
        lot = heads.get(d["lot"]) if d["lot"] else None
        if d["side"] == "offer":
            live = bool(live and lot and lot["shared"])
        if not own and not live:
            continue
        qty = min(d["quantity_t"], lot["available_t"]) if lot else d["quantity_t"]
        out.append(
            dict(
                id=r["id"],
                site=r["site"],
                owned=own,
                shared=live,
                version=r["version"],
                **dict(d, quantity_t=qty),
            )
        )
    return sorted(out, key=lambda r: r["id"])


def discover(conn, clock):
    public = {"owner": "__permitted_exchange__"}
    orders = book(conn, public, clock)
    lots = {x["id"]: x for x in project(conn, public, clock)}
    pairs = []
    for offer in [x for x in orders if x["side"] == "offer"]:
        for buyer in [
            x
            for x in orders
            if x["side"] == "demand"
            and x["material"] == offer["material"]
            and x["site"] != offer["site"]
        ]:
            lot = lots[offer["lot"]]
            v = "hold"
            ex = "No buyer specification or current matching lot evidence"
            if (
                buyer["min_cotton"] is not None
                and lot["assayed"]
                and lot["cotton"]
                and ts(lot["valid_until"]) > ts(clock)
                and lot["method"] == "LAB-Q1"
                and lot["basis"] == "dry"
            ):
                lo, hi = lot["cotton"]
                v = (
                    "pass"
                    if lo >= buyer["min_cotton"]
                    else "fail"
                    if hi < buyer["min_cotton"]
                    else "hold"
                )
                ex = "Compared certified dry cotton interval with the buyer minimum"
            pairs.append(
                dict(
                    offer=offer["id"],
                    demand=buyer["id"],
                    material=lot["material"],
                    max_direct_t=min(buyer["quantity_t"], offer["quantity_t"]),
                    gate=v,
                    reason=ex,
                )
            )
    return pairs


def mount(app, prefix, tx, user, clock):
    @app.get(prefix + "/listings")
    def listings(u=Depends(user), c=Depends(tx)):
        return book(c, u, clock())

    @app.post(prefix + "/listings", status_code=201)
    def new(q: Order, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward")
        accounts.own_site(c, u, q.site)
        db.revision(c, True)
        if ts(q.expires).tzinfo is None or ts(q.expires) <= ts(clock()):
            raise ValueError("Current validity end required")
        if q.side == "offer":
            valid = next(
                (
                    v
                    for v in project(c, u, clock())
                    if v["id"] == q.lot and v["site"] == q.site and v["owner_view"]
                ),
                None,
            )
            if (
                not valid
                or valid["material"] != q.material
                or valid["available_t"] < q.quantity_t
            ):
                raise ValueError("Offer must be covered by a matching private lot")
        elif q.lot:
            raise ValueError("Demand must not reference a supplier lot")
        oid = db.uid()
        c.execute(
            insert(db.orders).values(
                id=oid,
                site=q.site,
                version=1,
                data=q.model_dump(exclude={"site"}),
                signature=None,
                active=0,
            )
        )
        db.log(c, u, "register-private-listing", oid)
        return dict(id=oid, published=False)

    @app.put(prefix + "/listings/{oid}/grant")
    def toggle(oid: str, q: Toggle, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward")
        db.revision(c, True)
        r = db.row(c, select(db.orders).where(db.orders.c.id == oid))
        if not r:
            raise HTTPException(404)
        accounts.own_site(c, u, r["site"])
        if q.version != r["version"]:
            raise HTTPException(409, "Listing version changed")
        if q.active and (
            ts(r["data"]["expires"]) <= ts(clock())
            or r["data"]["lot"]
            and not any(
                v["id"] == r["data"]["lot"] and v["shared"]
                for v in project(c, u, clock())
            )
        ):
            raise HTTPException(409, "Active lot publication and validity required")
        v = r["version"] + 1
        c.execute(
            update(db.orders)
            .where(db.orders.c.id == oid)
            .values(
                version=v,
                active=int(q.active),
                signature=signed(c, oid, r["site"], v, r["data"]) if q.active else None,
            )
        )
        db.advance(c)
        db.log(c, u, "listing-grant" if q.active else "listing-withdraw", oid)
        return dict(id=oid, version=v, active=q.active)

    @app.get(prefix + "/opportunities")
    def find(u=Depends(user), c=Depends(tx)):
        return discover(c, clock())
