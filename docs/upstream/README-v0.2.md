# ECOLOOP AI Executable Workflow Package v0.2

## What this package contains

This package converts the source Atlas workflow specification into independently addressable workflow partitions and provides a Python orchestration runtime scaffold. It contains 36 map-level sub-workflows grouped under Inner Factory, Connection Ground, Outer Network, and Engineering, plus the full master graph.

### Important execution truth

- The source Atlas declares 94 components and 202 global edges. The 36 maps include 35 functional sub-workflows plus the S0 macro overview.
- There are 69 domain handlers (software, gate and memory nodes) still to implement, 10 model slots intentionally disabled, and 4 solver slots (H02 adapter included; H03/H04/H06 domain adapters pending).
- The source Atlas explicitly says runtime handlers are pending and no pretrained/fitted ECOLOOP model checkpoints are packaged.
- This package implements graph loading, partition routing, dry-run planning, contract validation, plugin dispatch, model-provider adapters, and a generic SciPy/HiGHS MILP adapter for H02.
- The remaining domain-specific software/gate/memory handlers and selected model input/output mappers must be implemented and registered before those nodes can execute real industrial logic.
- Model slots are intentionally disabled with `model_id: null`; no model has been silently selected.
- H03/H04/H06 solver slots require their domain adapters to be bound and tested.

This is an executable orchestration foundation, not a claim that all industrial integrations or all AI models are already operational.

## Quick start

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -r requirements-core.txt
pip install -e .

ecoloop-workflow validate
ecoloop-workflow list
ecoloop-workflow plan I1
ecoloop-workflow run I1
```

`run` defaults to dry-run. It prints the planned node order and feedback cycles. It does not claim to execute business logic.

To execute a partition, use `--execute` after registering all required node handlers, enabling and pinning selected model slots, configuring input/output mappers, and resolving feedback-loop policies.

## Workflow layout

- `workflows/master/master_graph.json`: full 94-node / 202-edge graph.
- `workflows/partitions/inner_factory/`: I0-I7.
- `workflows/partitions/connection_ground/`: G0-G9.
- `workflows/partitions/outer_network/`: O0-O11.
- `workflows/partitions/engineering/`: X1-X5.
- `workflows/maps/system/S0.json`: end-to-end overview.

## Configure a model

Edit `configs/models/<NODE_ID>.yaml` only after benchmarking a candidate. Set:

1. `enabled: true`
2. `provider` to a supported provider
3. `model_id` and immutable `revision` (or `artifact_path` + hash)
4. `runtime` controls (`local_files_only`, `allow_download`, `device`, `trust_remote_code`)
5. `input_mapper` and `output_mapper` Python entrypoints
6. preprocessing, postprocessing and task-specific settings

Install only the required optional dependencies from `requirements-ai.txt`. Local-only is the default. External hosted inference requires three explicit opt-ins (global runtime, workflow customization and model slot) plus `HF_TOKEN` in the environment. Model downloads also require global, workflow and model-slot opt-ins. Never store tokens in JSON/YAML.

## Configure a component handler

Implement a Python callable with signature:

```python
def handler(node, inputs_by_contract, config, context) -> dict:
    # Return {"DeclaredOutputContract": payload}
    ...
```

Register it in `configs/component_handlers.yaml`:

```yaml
A01:
  enabled: true
  entrypoint: my_app.handlers.ingestion:handle_a01
```

The handler must preserve source provenance, enforce the node's responsibility, and return payloads matching the declared output contract. Workflow-level, component-level, model-level and solver-level customization files are loaded by the runtime and passed into the corresponding handlers/adapters.

## OR solver slots

- H02: generic linear/integer model adapter using `scipy.optimize.milp` (install `requirements-or.txt`). It currently supports one objective per run.
- H03: CP-SAT scheduling adapter slot; domain implementation required.
- H04: VRPTW routing adapter slot; domain implementation required.
- H06: min-cost-flow adapter slot; domain implementation required.

All optimization results must be independently checked by H07 before a decision certificate is issued.

## Data contracts

`schemas/contracts.schema.json` contains the source Atlas JSON Schema `$defs`. The runtime validates node outputs against the named output contract.

## Architecture fidelity

The source Atlas is preserved under `source_architecture/`. Workflow map contents and terminology are derived from `ECOLOOP_workflow_spec_v0.1.json`; no model checkpoints or production factory connectors are claimed as included.
