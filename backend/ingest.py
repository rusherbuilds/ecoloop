import csv
import io
import hashlib
import math
from pathlib import Path
from datetime import datetime
from openpyxl import load_workbook
from pypdf import PdfReader
from . import storage as db
from sqlalchemy import insert, select
from .catalog import VALIDATOR
from demo.run import timestamp

MAX_BYTES = 2_000_000
MAX_ROWS = 1500


def parse(name, blob):
    if len(blob) > MAX_BYTES:
        raise ValueError("Maximum upload is 2 MB")
    ext = Path(name).suffix.lower()
    if ext == ".pdf":
        pdf = PdfReader(io.BytesIO(blob))
        if len(pdf.pages) > 50:
            raise ValueError("Maximum PDF length is 50 pages")
        return "PDF", [
            {
                "page": i + 1,
                "text": (p.extract_text() or "")[:20000],
                "document_sha256": hashlib.sha256(blob).hexdigest(),
                "review": "required",
            }
            for i, p in enumerate(pdf.pages)
        ]
    if ext == ".csv":
        records = list(csv.DictReader(io.StringIO(blob.decode("utf-8-sig"))))
    elif ext == ".xlsx":
        import zipfile

        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            if sum(i.file_size for i in z.infolist()) > 20_000_000:
                raise ValueError("Workbook expands beyond the import limit")
        wb = load_workbook(io.BytesIO(blob), read_only=True, data_only=True)
        try:
            stream = wb.active.values
            header = next(stream, ())
            if len(header) > 50:
                raise ValueError("Maximum 50 columns")
            records = []
            for values in stream:
                if len(records) >= MAX_ROWS:
                    raise ValueError("Maximum 1500 rows")
                records.append(dict(zip(header, values)))
        finally:
            wb.close()
    else:
        raise ValueError("Choose CSV, XLSX or PDF")
    if len(records) > MAX_ROWS:
        raise ValueError("Maximum 1500 rows")
    if not records:
        raise ValueError("Empty file")
    return ("CSV" if ext == ".csv" else "EXCEL"), records


def save_observations(conn, actor, site, kind, records):
    counts = {"new": 0, "duplicate": 0, "review": 0}
    for source in records:
        if kind == "PDF":
            payload = {
                "page": source["page"],
                "text": source["text"],
                "document_sha256": source["document_sha256"],
                "review": "required",
            }
        else:
            required = {"lot", "attribute", "value", "unit", "observed_at"}
            if not required.issubset(source):
                raise ValueError(
                    "Required headers: lot,attribute,value,unit,observed_at"
                )
            unit = str(source["unit"] or "").strip()
            subject = str(source["lot"] or "").strip()
            if not subject or not unit:
                raise ValueError("Lot and unit are required")
            rawtime = source["observed_at"]
            clock = (
                rawtime.isoformat() if isinstance(rawtime, datetime) else str(rawtime)
            )
            if timestamp(clock).tzinfo is None:
                raise ValueError("Observation requires timezone")
            value = float(source["value"])
            if not math.isfinite(value):
                raise ValueError("Value must be finite")
            row = {
                "key": subject,
                "revision": str(source.get("revision") or "1"),
                "fields": [
                    {"path": str(source["attribute"]), "value": value, "unit": unit}
                ],
                "observed_at": clock,
            }
            batch = {
                "source_kind": "CSV" if kind == "manual" else kind,
                "source_key": site + "-import",
                "cursor": db.digest(row),
                "rows": [row],
            }
            VALIDATOR.validate("SourceBatch", batch)
            from .workflow import observation

            known = set(
                conn.scalars(select(db.lots.c.id).where(db.lots.c.site == site))
            )
            payload = observation(batch, site, {v: [v] for v in known})
        digest = db.digest([kind, payload])
        if db.row(
            conn,
            select(db.evidence.c.id).where(
                db.evidence.c.site == site, db.evidence.c.digest == digest
            ),
        ):
            counts["duplicate"] += 1
            continue
        conn.execute(
            insert(db.evidence).values(
                id=db.uid(),
                site=site,
                digest=digest,
                kind=kind,
                created=db.now(),
                data=payload,
            )
        )
        counts["new"] += 1
        if kind == "PDF" or payload.get("verdict") != "pass":
            counts["review"] += 1
    db.log(conn, actor, "import", site, counts)
    return counts
