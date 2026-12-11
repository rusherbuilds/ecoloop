"""Initialize a blank installation and provision local accounts with a prompted password."""

import argparse, getpass, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from sqlalchemy import insert, select
from backend import storage as d
from backend.fixtures import seed
from backend.migrations import upgrade


def main():
    p = argparse.ArgumentParser()
    g = p.add_subparsers(dest="cmd", required=True)
    g.add_parser("migrate")
    u = g.add_parser("add-user")
    u.add_argument("username")
    u.add_argument("owner")
    u.add_argument(
        "role", choices=["engineer", "steward", "planner", "approver", "viewer"]
    )
    a = p.parse_args()
    e = d.database()
    upgrade(e)
    with e.begin() as c:
        seed(c, False)
        if a.cmd == "add-user":
            if c.scalar(select(d.users.c.id).where(d.users.c.id == a.username)):
                p.error("Account already exists")
            v = getpass.getpass("New local password: ")
            if len(v) < 12 or v != getpass.getpass("Confirm password: "):
                p.error("Use a matching password of at least 12 characters")
            c.execute(
                insert(d.users).values(
                    id=a.username, owner=a.owner, role=a.role, password=d.password(v)
                )
            )
    print("Completed", a.cmd)
    e.dispose()


if __name__ == "__main__":
    main()
