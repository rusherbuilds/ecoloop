import argparse
import os
import sys
import uvicorn


def env_flag(name: str, default: bool = False) -> bool:
    value = os.environ.get(name)
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


if __name__ == "__main__":
    railway = bool(
        os.environ.get("RAILWAY_ENVIRONMENT_NAME")
        or os.environ.get("RAILWAY_PROJECT_ID")
        or os.environ.get("RAILWAY_PUBLIC_DOMAIN")
    )
    demo_default = env_flag("ECOLOOP_DEMO_MODE", default=False)

    p = argparse.ArgumentParser(description="ECOLOOP NEXUS")
    p.add_argument("--demo", action="store_true", default=demo_default,
                   help="Seed the isolated synthetic demo")
    p.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    p.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    a = p.parse_args()

    if a.demo and a.host not in ("127.0.0.1", "localhost", "::1") and os.environ.get("ECOLOOP_ISOLATED_DEMO") != "1":
        p.error("Bind shared demo accounts to loopback. For an isolated demo container set ECOLOOP_ISOLATED_DEMO=1.")

    if railway:
        database_url = os.environ.get("DATABASE_URL", "").strip()
        if not database_url or database_url.startswith("sqlite"):
            p.error("Set DATABASE_URL to the Railway PostgreSQL service reference. SQLite on an ephemeral container is not a persistent deployment database.")

    if railway and a.demo:
        password = os.environ.get("ECOLOOP_DEMO_PASSWORD", "")
        if len(password) < 16 or password == "ecoloop-demo":
            p.error("Set ECOLOOP_DEMO_PASSWORD to a unique secret of at least 16 characters before deploying the public demo.")

    if railway:
        os.environ.setdefault("ECOLOOP_SECURE_COOKIE", "1")

    try:
        from backend.app import create_app
        uvicorn.run(create_app(demo=a.demo), host=a.host, port=a.port, proxy_headers=True, forwarded_allow_ips="*")
    except Exception as exc:
        print("ECOLOOP startup blocked:", exc, file=sys.stderr)
        print("Required folder: ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3", file=sys.stderr)
        print("Restore the complete workflow package; the backend will not run workflows without it.", file=sys.stderr)
        raise
