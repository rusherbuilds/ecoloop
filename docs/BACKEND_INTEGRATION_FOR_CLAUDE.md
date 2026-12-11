# Backend Integration Notes for Claude Code

Use this package as the workflow source of truth. Do not rebuild the 94-node graph by hand.

1. Load `workflows/master/master_graph.json` and `workflows/workflow_index.json`.
2. Treat each map workflow as an independently invokable subworkflow.
3. Build backend endpoints around partition invocation, workflow status, node status, model registry, solver registry and configuration validation.
4. Use the Python runtime in `runtime/ecoloop_runtime` or port its contracts and dispatch semantics into the backend.
5. Implement domain handlers for every component whose status is `implementation_required`. Keep each handler in a separate module and test its input/output contract.
6. Keep model selection in `configs/models/*.yaml`; do not hardcode Hugging Face model IDs in application code.
7. A model is not executable until it has a pinned model/revision, provider adapter, input mapper, output mapper, preprocessing/postprocessing config, evaluation test and enabled status.
8. Keep the factory-specific and network-wide learning partitions isolated. Training permissions are separate from data-sharing permissions.
9. Do not execute cyclic feedback components as an ordinary DAG. Implement explicit bounded iteration policies and stop conditions.
10. Preserve the distinction between AI-generated predictions, deterministic gates and OR solver evidence.
11. Use the source contract schema for API DTOs and persist provenance for every result.
12. Do not represent pending integrations, model slots or solver adapters as operational in the UI.

## Implementation status vocabulary

- `runtime_builtin`: supported by the included runtime.
- `model_slot_unconfigured`: model slot exists but no checkpoint/mapper is selected.
- `adapter_available`: generic adapter is included.
- `domain_adapter_required`: algorithm family identified; domain handler still required.
- `implementation_required`: component logic must be implemented and registered.
- `simulated`: synthetic/demo-only behavior; never present as real factory data.
