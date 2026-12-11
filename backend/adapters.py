"""Read-only ingestion from explicitly commissioned sources. Connection settings come from a local administrator file."""

import hashlib, json, os, ssl, urllib.parse, urllib.request
from pathlib import Path
from sqlalchemy import select, insert, update
from . import storage as db
from .ingest import parse, save_observations, MAX_BYTES
from .catalog import VALIDATOR


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise ValueError("Source redirects are disabled")


def read_source(profile, root):
    mode = profile["mode"]
    if mode == "export":
        base = Path(root).resolve()
        source = (base / profile["file"]).resolve()
        if not source.is_relative_to(base):
            raise ValueError("Source export is outside the configured directory")
        with source.open("rb") as f:
            data = f.read(MAX_BYTES + 1)
        kind, rows = parse(source.name, data)
        return kind, rows, hashlib.sha256(data).hexdigest()
    if mode == "https-json":
        url = profile["endpoint"]
        u = urllib.parse.urlparse(url)
        if (
            u.scheme != "https"
            or u.hostname not in profile["allowed_hosts"]
            or u.username
            or u.password
        ):
            raise ValueError("Source requires a configured HTTPS host")
        head = {"Accept": "application/json"}
        if profile.get("token_env"):
            head["Authorization"] = "Bearer " + os.environ[profile["token_env"]]
        request = urllib.request.Request(url, headers=head, method="GET")
        opener = urllib.request.build_opener(
            NoRedirect(),
            urllib.request.HTTPSHandler(context=ssl.create_default_context()),
        )
        with opener.open(request, timeout=10) as r:
            blob = r.read(MAX_BYTES + 1)
        if len(blob) > MAX_BYTES:
            raise ValueError("Source export exceeds local limit")
        b = json.loads(blob)
        return source_batch(b)
    raise ValueError("Unsupported configured source mode")


def source_batch(batch):
    VALIDATOR.validate("SourceBatch", batch)
    rows = [
        dict(
            lot=r["key"],
            attribute=f["path"],
            value=f["value"],
            unit=f["unit"],
            observed_at=r["observed_at"],
            revision=r["revision"],
        )
        for r in batch["rows"]
        for f in r["fields"]
    ]
    if len(rows) > 1500:
        raise ValueError("Source batch exceeds local limit")
    return batch["source_kind"], rows, batch["cursor"]


def sync(engine, profile, root):
    # Network reads are outside the write transaction. Recheck the cursor before commit.
    with engine.connect() as c:
        old = db.row(c, select(db.cursors).where(db.cursors.c.id == profile["id"]))
    kind, items, cursor = read_source(profile, root)
    with engine.begin() as c:
        db.revision(c, True)
        site = profile["site"]
        owner = c.scalar(select(db.sites.c.owner).where(db.sites.c.id == site))
        if not owner:
            raise ValueError("Source must be attached to a registered private factory")
        current = db.row(c, select(db.cursors).where(db.cursors.c.id == profile["id"]))
        if current and current["site"] != site:
            raise ValueError("Cursor belongs to another site")
        if current and current["cursor"] == cursor:
            return {"new": 0, "duplicate": len(items), "review": 0, "cursor": cursor}
        if (current and current["cursor"]) != (old and old["cursor"]):
            raise ValueError(
                "A concurrent import advanced the cursor; reread the source"
            )
        stats = save_observations(
            c, {"id": "adapter-" + profile["id"], "owner": owner}, site, kind, items
        )
        vals = dict(site=site, cursor=cursor, updated=db.now())
        if current:
            c.execute(
                update(db.cursors)
                .where(db.cursors.c.id == profile["id"])
                .values(**vals)
            )
        else:
            c.execute(insert(db.cursors).values(id=profile["id"], **vals))
        return dict(stats, cursor=cursor)
