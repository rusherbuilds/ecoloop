"""Optional test harness using pgserver's packaged PostgreSQL; no installed database is touched."""

from pathlib import Path
import os, socket, subprocess, sys, tempfile, importlib.util

ROOT = Path(__file__).resolve().parents[1]


def main():
    root = Path(importlib.util.find_spec("pgserver").origin).parent
    bin_dir = next(root.rglob("pg_ctl")).parent
    with tempfile.TemporaryDirectory(prefix="ecoloop-pg-") as td:
        data = Path(td) / "data"
        log = Path(td) / "postgres.log"
        subprocess.run(
            [
                str(bin_dir / "initdb"),
                "-D",
                str(data),
                "-U",
                "qa",
                "-A",
                "trust",
                "--no-locale",
                "-E",
                "UTF8",
            ],
            check=True,
            stdout=subprocess.DEVNULL,
        )
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            port = s.getsockname()[1]
        with (data / "postgresql.conf").open("a") as f:
            f.write(
                "\nlisten_addresses='127.0.0.1'\nunix_socket_directories=''\nport="
                + str(port)
                + "\n"
            )
        ctl = [str(bin_dir / "pg_ctl"), "-D", str(data), "-w"]
        subprocess.run(ctl + ["-l", str(log), "start"], check=True)
        try:
            env = dict(
                os.environ,
                PYTHONPATH=os.pathsep.join([str(ROOT / "runtime"), str(ROOT)]),
                ECOLOOP_TEST_POSTGRES=f"postgresql+psycopg://qa@127.0.0.1:{port}/postgres",
            )
            return subprocess.call(
                [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"],
                env=env,
                cwd=ROOT,
            )
        finally:
            subprocess.run(ctl + ["-m", "fast", "stop"], check=True)


if __name__ == "__main__":
    raise SystemExit(main())
