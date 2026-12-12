# ECOLOOP NEXUS – Cairo Industrial Intelligence Demo

A focused two-tab industrial symbiosis demonstration.

- **AI Architecture:** read-only branching exploration of the actual workflow package (36 workflows, 94 components, 202 dependencies, 175 contracts) and defined OR toolchain. Model Registry remains under construction and no model execution is exposed here.
- **Connection Ground:** deterministic synthetic Cairo-region industrial population with 2,000 factories, 1,000 laboratories, 300 logistics providers and 150 supporting service entities (3,450 total). Entity records include production, materials, quality, supply/demand, capacity, commercial, logistics, environmental, compliance, reliability and evidence fields.
- **Matching showcase:** one exchange transaction with six alternative logistics/assay routes. Candidate discovery scans the synthetic Cairo population; the existing X1/H02 SciPy MILP/HiGHS workflow selects one route and returns an eight-dimensional validation dossier.

## Run locally

Requirements: Python 3.12, Node.js 22+, npm.

```bash
python -m venv .venv
# Activate the environment
pip install -r requirements.txt
cd frontend && npm ci && npm run build && cd ..
python start.py --demo --host 127.0.0.1
```

Open `http://127.0.0.1:8000`. Demo account: `planner`; default local password: `ecoloop-demo`.

On Windows, use `Run_ECOLOOP_Demo.cmd`.

## APIs

- `GET /api/v1/architecture` – actual workflow/component topology.
- `GET /api/v1/connection-ground/cairo` – paginated synthetic network directory.
- `GET /api/v1/connection-ground/cairo/entities/{entity_id}` – complete entity profile.
- `GET /api/v1/connection-ground/ai-status` – workflow and model binding status.
- `POST /api/v1/connection-ground/matching-demo` – one transaction, X1/H02 optimization and validation dossier.

## Deployment

The Dockerfile builds the React frontend in a Node 22 stage and packages the result into the Python 3.12 runtime. Railway requires a PostgreSQL `DATABASE_URL` and a unique `ECOLOOP_DEMO_PASSWORD` of at least 16 characters. The public demo must remain isolated.

## Data integrity and claims

All Cairo network records are deterministic synthetic data. Names, plant profiles, prices, capacities, laboratory results, permits, routes, emissions and accreditations are not real company records or verified measurements. Geographic zone positions are schematic. The showcased optimizer scans the synthetic network to construct a bounded set of feasible alternatives for one transaction; it does not solve every possible network route. Only X1/H02 is executed in this demo. H03, H04 and H06 are displayed as defined OR components but are not claimed to execute in this matching run.

See `docs/CAIRO_DEMO_SCOPE_AR.md` for the detailed data schema and demo boundary.
