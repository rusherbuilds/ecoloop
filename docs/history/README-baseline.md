# ECOLOOP NEXUS – Cairo Industrial Intelligence Demo

A focused two-page industrial symbiosis demonstration.

- **AI Architecture:** a read-only, tactical n8n-style 3D workspace exposing all 94 components and 202 dependency links, grouped into four intelligence partitions and 36 workflow maps. Individual AI models, neural networks, memory, validation, processing and OR solver nodes can be selected for inspection. Model Registry remains under construction; no model execution is exposed in this page.
- **Connection Ground:** a second page with a live CesiumJS viewer streaming Google Photorealistic 3D Tiles over the Cairo metropolitan region. It projects the deterministic synthetic industrial population: 2,000 factories, 1,000 laboratories, 300 logistics providers and 150 supporting service entities (3,450 total). Select a marker to inspect its industrial profile, material offers and demands.
- **Backend matching assets:** the matching APIs, synthetic candidate network, X1/H02 optimizer and eight-dimensional evidence dossier remain in the project backend for later use, but there is no Matching Lifecycle page in this two-page UI build.

## Run locally

Requirements: Python 3.10+, Node.js 18+ and npm (Node is only needed when the frontend must be built).

```bash
python -m venv .venv
# Activate the environment
pip install -r requirements.txt
cd frontend && npm ci && npm run build && cd ..
python start.py --demo --host 127.0.0.1
```

Open `http://127.0.0.1:8000`. The isolated synthetic demo opens through a server-issued, read-only guest session; no username or password is required or bundled. Entity registration remains under construction. Guest access remains read-only; the visible frontend contains only AI Architecture and Connection Ground.

On Windows, open PowerShell in the project folder and run `Set-ExecutionPolicy -Scope Process Bypass -Force; .\Run_ECOLOOP_Demo.ps1`. The v1.5 launcher checks for a stale ECOLOOP process on port 8000, safely stops the old demo process, rebuilds the React frontend when the v1.5 build marker is absent, verifies that the server is serving the new two-page workspace, and opens the browser with a cache-busting URL. It reuses installed Python dependencies and invokes `npm.cmd` directly so PowerShell execution-policy restrictions on `npm.ps1` do not block the build. Stop it with `.\Stop_ECOLOOP_Demo.ps1`.

## APIs

- `GET /api/v1/architecture` – actual workflow/component topology.
- `GET /api/v1/connection-ground/cairo` – paginated synthetic network directory.
- `GET /api/v1/connection-ground/cairo/map` – compact geospatial projection of all 3,450 synthetic entities for the 3D map.
- `GET /api/v1/connection-ground/cairo/entities/{entity_id}` – complete entity profile.
- `GET /api/v1/connection-ground/ai-status` – workflow and model binding status.
- `POST /api/v1/connection-ground/matching-demo` – one transaction, X1/H02 optimization and validation dossier.

## Deployment

The Dockerfile builds the React frontend in a Node 22 stage and packages the result into the Python 3.12 runtime. Railway requires a PostgreSQL `DATABASE_URL`. The public demo uses a restricted guest session for the synthetic showcase; operational accounts must be provisioned separately with `scripts/manage.py`.

## Data integrity and claims

All Cairo network records are deterministic synthetic data. Names, plant profiles, prices, capacities, laboratory results, permits, routes, emissions and accreditations are not real company records or verified measurements. Entity coordinates are synthetic offsets around industrial-zone centroids, used only to visualize the network on a real basemap; they are not surveyed company premises or navigation-grade addresses. Google Photorealistic 3D Tiles are streamed for visualization and are not downloaded or stored offline. The viewer applies a night visual grade to the underlying photorealistic imagery; the source imagery is not native night photography. The Google API key is entered at runtime and held only in the current browser tab's sessionStorage. The showcased optimizer scans the synthetic network to construct a bounded set of feasible alternatives for one transaction; it does not solve every possible network route. Only X1/H02 is executed in this demo. H03, H04 and H06 are displayed as defined OR components but are not claimed to execute in this matching run.

See `docs/CAIRO_DEMO_SCOPE_AR.md` for the detailed data schema and demo boundary.

## Google 3D city setup
See `GOOGLE_3D_CITY_SETUP_AR.md` for Google Cloud setup, API-key restrictions, billing requirements, attribution and streaming policy.


## v1.6 Frontend update
Arabic-first two-page demo: AI Architecture workspace and a locally rendered fictional 3D industrial city with 3,450 synthetic entities. No Google Maps API key required. See `START_HERE_AR.md`.
