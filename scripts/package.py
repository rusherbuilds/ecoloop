"""Create the local installation ZIP; regenerate the same file in place to retain version metadata."""

from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
dest = ROOT.parent / "deliver" / "ECOLOOP_NEXUS_V3.zip"
dest.parent.mkdir(exist_ok=True)
skip = {
    "node_modules",
    "__pycache__",
    ".git",
    ".pytest_cache",
    ".ruff_cache",
    "local-data",
    ".venv",
    "test-results",
}
with ZipFile(dest, "w", ZIP_DEFLATED, compresslevel=6) as z:
    for f in sorted(ROOT.rglob("*")):
        if (
            f.is_file()
            and not skip.intersection(f.relative_to(ROOT).parts)
            and f.suffix not in (".pyc", ".sqlite3", ".sqlite", ".log")
            and not f.name.startswith(".env")
        ):
            z.write(f, ROOT.name + "/" + f.relative_to(ROOT).as_posix())
with ZipFile(dest) as z:
    assert z.testzip() is None
print(dest, dest.stat().st_size)
