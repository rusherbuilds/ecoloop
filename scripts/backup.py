"""Copy a SQLite database using SQLite's online snapshot API. Restore into a new path."""

import argparse, os, sqlite3, tempfile
from pathlib import Path


def copy(src, dst):
    src = Path(src).resolve(strict=True)
    dst = Path(dst).resolve()
    if dst.exists():
        raise FileExistsError("Choose a new destination file")
    dst.parent.mkdir(parents=True, exist_ok=True)
    fd, path = tempfile.mkstemp(prefix=".nexus-", dir=dst.parent)
    os.close(fd)
    try:
        with (
            sqlite3.connect(src.as_uri() + "?mode=ro", uri=True) as orig,
            sqlite3.connect(path) as new,
        ):
            orig.backup(new)
            if new.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
                raise RuntimeError("SQLite integrity check failed")
        # Hard link is exclusive and atomic. The new database inherits private file permissions.
        os.link(path, dst)
    finally:
        os.unlink(path)
    print(dst)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["backup", "restore"])
    parser.add_argument("source")
    parser.add_argument("destination")
    a = parser.parse_args()
    copy(a.source, a.destination)
