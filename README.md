# ECOLOOP NEXUS v2.1

[التشغيل بالعربية](START_HERE_AR.md) · [التغييرات](CHANGELOG_v2.1_AR.md) · [الاختبارات](VALIDATION_REPORT_v2.1_AR.md)

The demo runs locally with Python 3.12. Install requirements.txt, then run `python start.py --demo`. Open http://127.0.0.1:8000. The release includes frontend/dist. After editing the UI, run `npm ci` and `npm run build` inside frontend. Windows users can use the launcher instead.

The landing page is the architecture guide. The simulation tab replays the X1 solution. See frontend/src/simulation for the timeline, Three.js renderer and playback controls.

## Architecture guide

The two portals group the four partitions by preferred_map. Inner contains I. Outer contains G, O and X. S0 is the cross-system overview. Branches can include nodes owned by other branches. The guide, graph and timeline share /api/v1/architecture?compact=true. The original full endpoint is still available. Maintain section narratives and labelled external references in frontend/src/overview/catalog.ts, Arabic explanations in roles.ts and names in graph/names.json. GET /api/v1/architecture/asset serves only allowlisted component, solver, model, tuning and branch YAML files in demo mode. Verify new configuration files contain no secrets before distribution. Run tests/browser_guide.py against a demo on port 8001 after pytest completes. The package absence test temporarily moves the workflow folder.

### Workflow order

Every branch opens with a right-to-left diagram. Its vertices and directed contracts come from the branch view. The layout places a node one step after the deepest of its incoming dependencies. Independent nodes can occupy the same numbered column. Updates that complete a loop retain their original source, destination and payload. They appear as dashed return lines. Clicking a step or using playback follows this structural order without calling a handler.

## Extension points

| Change | Entry point | Invariant |
| --- | --- | --- |
| Numbered workflow | frontend/src/graph/sequence.js and layout.js | Use the shared ELK layout for the inline and expanded views. Verify feedback is part of a real cycle. Keep one line per contract. |
| Trace and inspection | frontend/src/overview/Workflow.tsx and workflow.css | Keep navigation local to the selected branch. Node IDs open the same asset inspector as the inventory. |
| Branches and assets | frontend/src/overview/{Overview,Systems,ScopeInspector,Lab}.tsx, backend/showcase/guide.py | Update flow.ts, roles.ts, context.ts taxonomy and advice.ts for new IDs. Keys follow the sealed workflow index. |
| Context & caching | frontend/src/overview/context.ts | Three-minute catalogue reuse window, six-entry LRU per catalogue and five navigation IDs per system. No order or allocation caching. |
| City topology | backend/showcase/streets.py, frontend/src/city/districts.ts | Layout is seeded and deterministic. Reserve landmark bounds before allocating sites. Coordinates are in blocks. The same road graph feeds rendering and BFS. Each matching run owns its own path cache. |
| Population, service rates and scenario | demo/city.json, backend/showcase/city.py | Keep buyer set to a receiving factory. IDs use category and ordinal. Overrides apply before hashing. |
| Physical eligibility and commercial equations | backend/showcase/match.py, evaluate | One weekly batch, same material, service windows, licences and capacities. Keep units explicit. |
| Optimization | backend/showcase/match.py, optimize | Reuses backend/connection_ground.py and X1/H02. Full demand equals minimum batch, so at most one path can win. |
| Session and API | frontend/src/Demo.tsx, backend/app.py | Demo-only GET /api/v1/city and POST /api/v1/city/match share a snapshot digest. |
| City geometry | frontend/src/city/scene.ts | Local Three.js instancing and ray casting. The gate of lot (x,z) is (x,z+1). Keep the matching route and projected stops in the same coordinate frame. |
| Filters and evidence | frontend/src/city/City.tsx, Report.tsx | Derive profiles from IDs. Keep the nine report sections aligned with evaluate. |
| Graph | frontend/src/graph/Graph.tsx, layout.js, names.json | IDs and edges come from /api/v1/architecture. Add Arabic labels by ID. Run node layout.test.mjs after changing dimensions. |
| Navigation and styling | frontend/src/ArchitectureWorkspace.tsx, nexus.css | Guide, X1 simulation and city, with an embedded graph explorer. Legacy Cairo files are retained for reference and are outside the current entry graph. |

The sealed workflow package remains intact. Never edit its manifest to suppress an integrity failure. The old Cairo and network-wide scenarios remain available for regression testing. Historical documents and validation results describe earlier releases. Use evidence/v21 for this version.

The solver evaluates one configured order with compulsory test, conditioning, one storage stop and transport. Distances use city streets and include dispatch from the depot. The tariff applies to the contracted mass for the entire trip. The model assumes constant mass, one-for-one substitution, fixed speeds, common operating windows and no congestion. Reliability and emissions are reported separately from the savings objective. The Cartesian scenario enumeration is intended for demo-scale populations.


## Verify a change

1. Install requirements.txt and pytest, then run `python -m pytest -q` in the project root. Keep the workflow folder in place.
2. From frontend run `npm ci`, `npm run build`, `node layout.test.mjs` and `node sequence.test.mjs`. The first checks 41 graphs. The second verifies the stages and links of 36 workflows at both sizes.
3. After pytest stops, run `python start.py --demo --port 8001`. With Python Playwright and Chromium installed, run `python tests/browser_guide.py` then `python tests/browser_replay.py` from the project root in a second terminal. Set CHROMIUM if using a custom executable. Browser tests assume the default scenario.
4. See START_HERE_AR.md and VALIDATION_REPORT_v2.1_AR.md for the walkthrough, scope and measurements.
