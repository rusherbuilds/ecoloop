# ECOLOOP NEXUS

Industrial connection-ground builder and network-wide decision-support demo.

**Railway deployment:** see [`RAILWAY_DEPLOYMENT_AR.md`](RAILWAY_DEPLOYMENT_AR.md).  
**Arabic getting started:** see [`START_HERE_AR.md`](START_HERE_AR.md).

## Architecture

- FastAPI backend and prebuilt React/Three.js frontend.
- Required, SHA-256-verified AI workflow package at:
  `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`
- Synthetic 200-entity industrial Connection Ground.
- Hybrid AI architecture with unbound model slots explicitly disabled.
- OR optimization adapters and evidence/traceability surfaces.

## Important demo scope

This repository is a synthetic demonstration. It does not contain trained ECOLOOP neural-network checkpoints or live ERP/MES/SCADA connectors. The demo's active path uses deterministic candidate discovery and the configured optimization engine. Do not present synthetic data or model placeholders as real industrial results.

## Local run

```bash
python -m venv .venv
# Activate the environment, then:
pip install -r requirements.txt
python start.py --demo --host 127.0.0.1
```

Open `http://127.0.0.1:8000`.

## Deployment

Railway detects the root `Dockerfile`. Use a Railway PostgreSQL service and set `DATABASE_URL` to the service reference variable. Set a unique `ECOLOOP_DEMO_PASSWORD` before first deployment. Railway's injected `PORT` is read by `start.py`.

## Workflow package dependency

The application refuses to start or execute workflow operations if the required package is missing, incomplete, or fails its manifest integrity check. Keep the package directory in the exact path above.
