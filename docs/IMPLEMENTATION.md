# Implementation and readiness

## Architecture and execution

The archive preserves 36 views of a master graph containing 94 named components and 202 directed edges. The schema has 175 definitions, including 82 component output payload types. See architecture-to-implementation.csv for each component's kind, primary map, callable and current status. Source v0.2 readiness documents describe the supplied package before integration.

The runtime follows the selected map's declared edges, validates every input and output against JSON Schema and records a content digest per step. Every full map and permitted induced branch exposes its own execution plan. A dependency on an unbound model, missing site inputs or an unconfigured cycle blocks the affected run. S0 is a navigation overview. A readiness check can confirm dispatch availability while a particular input still fails a business gate.

In Workflow operations choose I1 and replay one scale observation. It traverses S01, A01 and M01. For an explicit branch, choose the component IDs and supply a boundary input object indexed by component ID and contract, with an array of payloads per contract. Importing a scale reading also exercises field mapping, unit normalization, lot linking, physical checks and fact adjudication. Customer approval precedes a change to published inventory.

## Solvers

| ID | Engine | Boundaries |
|---|---|---|
| H02 | SciPy / HiGHS MILP | Allocation, binary trips, mass balance, sharing, participation and explicit scenario constraints |
| H03 | OR-Tools CP-SAT | Integer-minute service scheduling with precedence, windows and eligible vehicles |
| H04 | OR-Tools Routing | Pickup and delivery with travel times, vehicle capacity and windows. Reports feasible incumbents without an invented optimality bound |
| H06 | OR-Tools min-cost flow | Detects integer network structure, checks units and uses signed incidence and finite arc capacities |

Solver center includes editable contracted instances for all four. The textile optimization uses prebooked lanes. Detailed scheduling and routing have separate test instances. H07 independently checks the numerical rows, bounds and objective. The textile checker additionally reconstructs the physical and economic balances from the underlying stock, quotes and processing yields.

## Access and records

Factory observations, operator notes and raw assay references stay in the owner's scope. Publication creates an allowlisted signed projection for a specified audience and purpose. Withdrawal invalidates scoped runs and subsequent queries. Existing commitments survive a grant change. Database-backed background work checks the submission scope before execution. Audit and evidence rows identify the actor, operation, source digest and affected record.

The SQLite and PostgreSQL schemas use the same repository code. Migrations apply on startup. Their schema and relationship definitions are in backend/storage.py and backend/migrations.py.

```mermaid
erDiagram
    SITES ||--o{ MATERIAL_LOTS : owns
    MATERIAL_LOTS ||--o| SHARING_GRANTS : authorizes
    MATERIAL_LOTS ||--o| PUBLIC_ENVELOPES : projects
    SITES ||--o{ SOURCE_OBSERVATIONS : records
    USERS ||--o{ SESSIONS : authenticates
    OPTIMIZATION_RUNS ||--o{ RESERVATIONS : commits
    OPTIMIZATION_RUNS ||--o{ OUTCOMES : verifies
```

## Frontend component map

| Module | Screens and responsibilities |
|---|---|
| main.tsx | Session, navigation, dashboard, private lots, plans, approval, logistics, outcomes and impact |
| Network.tsx | Interactive scoped WebGL network, factory views, transport flows, picking and 2D fallback |
| Tools.tsx | Architecture graph, workflow execution, schema catalog, model and solver controls, factory intake |
| Market.tsx | Supply and demand, scoped opportunities, grant operations, passports and installation settings |
| ui.tsx and api.ts | Accessible controls, sortable paginated tables, requests, durable job polling and certificate downloads |

## Models and learning

All ten model slots start unbound. I06 has a functioning optional local seasonal baseline. In Model registry use engineer to evaluate the labeled synthetic history, inspect chronological training, calibration and holdout counts, then promote the release. Retirement and rollback are explicit actions. Scope and artifact hashes are checked at activation. Outcomes for operational evaluation require verified records and a separate training opt-in. Other model families need a selected local artifact, reviewed license, pinned digest, input/output mapping and site evaluation.

## Limits and integration status

- Tested on synthetic industrial inputs. The seven sites, lab attestations, logistics offers and processing guarantees are illustrative. Compliance, environmental factors and real counterparty approvals require verification.
- The included textile planning instance targets one buyer, a fixed delivery day and commissioned routes. The marketplace supports additional private materials, supplies and demands. Arbitrary new sector recipes or a multi-period planning model require domain configuration or code.
- Manual, CSV, XLSX and PDF ingestion run locally. Native PDF pages enter review. Scanned OCR awaits a model binding. A configurable read-only HTTPS JSON client and file-export connector are supplied. Live historian, ERP, SCADA and OT interoperability await site testing.
- Synthetic witnesses exercise all 69 deterministic handlers. Several require vetted site-specific mappings, receipts, permissions or service callbacks. The component matrix and tests identify their executable entry points. A production rollout still needs input rights, counterparty identity, production capacity agreements and acceptance testing.
- The API queue is intended for a local modular monolith. The release has no industrial-scale throughput certification, distributed scheduler or live equipment control. The local signing key resides in the database.
- The Windows launcher and Docker configuration are provided. The recorded execution and browser tests ran on Linux.
