# Mandatory Addendum — Consume the ECOLOOP Executable Workflow Package

Treat this ZIP as the architecture and workflow source of truth for the full-stack build. Do not rebuild or simplify the AI architecture from memory.

1. Import all 36 map-level workflow files (35 functional sub-workflows plus the S0 macro overview) and the master graph. Preserve component IDs, edge IDs/contracts, map groupings, feedback loops and boundary crossings.
2. Build backend services that load workflow JSON definitions dynamically. Do not hardcode workflow sequences in controllers.
3. Use the per-component YAML files, per-workflow customization files, per-model customization files and per-solver customization files. Configuration changes must be applied by the runtime, not merely displayed in the UI.
4. Implement the 94 component handlers according to each component's stated purpose and input/output contracts. The package explicitly marks unimplemented handlers; do not report them as operational until coded and tested.
5. Use the Model Registry and ModelRuntime adapters to load selected Hugging Face or local models. Keep model IDs, revisions, provider settings, preprocessing, postprocessing, thresholds and mappers in configuration files. Never hardcode a model into business logic.
6. Do not enable any model slot until its model ID/artifact, immutable revision, input mapper, output mapper, dependencies, evaluation set and contract tests are supplied.
7. Implement the OR slots using the declared solver family. H02 has a generic SciPy/HiGHS MILP adapter; H03 scheduling, H04 routing and H06 min-cost-flow require their domain-specific adapters. Preserve solver status, bounds, gap and independent validation.
8. Implement feedback loops as bounded, explicit workflows with stop conditions. Do not execute cyclic components as an ordinary DAG.
9. Expose API endpoints for workflow listing, planning, execution, node status, model binding, solver configuration and run provenance. Execution must be permission-checked and fail closed.
10. Connect the frontend to real workflow status and outputs. Show unconfigured models, missing handlers, solver readiness and simulated data honestly.
11. Use the source JSON Schemas for API DTOs and validate every component output before routing it downstream.
12. Maintain an Architecture-to-Implementation traceability matrix from every component ID to its backend handler, API, database entities, frontend view and tests.

The goal is to implement the supplied workflows as executable backend pipelines and expose them through the frontend. The ZIP is not a set of mock screens and must not be treated as a static diagram pack.
