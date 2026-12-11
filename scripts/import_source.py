from pathlib import Path
import argparse, json, sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from backend.storage import database
from backend.migrations import upgrade
from backend.adapters import sync

if __name__ == "__main__":
    p = argparse.ArgumentParser(
        description="Read an explicitly configured factory export into local private evidence"
    )
    p.add_argument("profile", type=Path)
    a = p.parse_args()
    cfg = json.loads(a.profile.read_text())
    eng = database()
    upgrade(eng)
    print(json.dumps(sync(eng, cfg, a.profile.parent.resolve()), indent=2))
    eng.dispose()
