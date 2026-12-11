# ECOLOOP AI Workflows v0.3 — Cost-Optimized On-Prem Architecture

## Design decision

Keep the original 36 workflow maps, 94 component IDs, 202 directed master edges and 175 data contracts. Optimize runtime policy rather than deleting graph nodes or silently changing contracts.

## Default execution path

1. Deterministic extraction and validation first.
2. OCR only for scanned documents; never OCR native structured sources.
3. One optional shared multilingual encoder (O19) for semantic retrieval across Inner and Outer. O04 remains deterministic pooling/normalization, not a second encoder.
4. Material admissibility remains a hard rule/specification decision. Embeddings and classifiers only retrieve or propose candidates.
5. Forecast with seasonal/statistical baseline first. I07 is an offline challenger; deep time-series models are not enabled until they beat the baseline on held-out factory histories.
6. Use indexed relational queries and bounded graph traversal before considering R-GCN.
7. Estimate risk with empirical/Beta-Binomial methods until sufficient verified outcomes exist.
8. Dispatch only the OR solver required by the actual problem shape. OR solvers, not neural networks, enforce capacity, quantity, timing and allocation constraints.
9. Cache model outputs by model hash + input revision. Load models lazily and share one encoder instance per process.
10. Keep all model artifacts local. No automatic downloads or hosted inference.

## AI component policy

| Function | Default | Optional challenger | Activation gate |
|---|---|---|---|
| OCR | Native parser / Tesseract LSTM only for scans | none | Scanned image/PDF detected |
| Material text retrieval | Ontology + lexical retrieval | Shared compact multilingual encoder O19 | Held-out bilingual retrieval benchmark |
| Embedding pooling | Deterministic masked pooling + L2 normalization | none | Encoder O19 is active |
| Material classification | Rules + lab thresholds | I03 classifier | Measured classification benefit |
| Forecasting | I06 seasonal baseline + empirical intervals | I07 quantile trees; TFT research candidate | Enough history + baseline comparison |
| Anomaly detection | Robust statistics, EWMA, missingness/drift | LSTM autoencoder research candidate | Sufficient labelled/validated history |
| Graph reasoning | Relational DB + indexed graph queries | R-GCN research candidate | Large graph + link-prediction labels |
| Risk | Empirical quantiles / Beta-Binomial | CatBoost risk model candidate | Verified outcome history |
| Ranking | Explainable deterministic score | Learned ranker | Offline ranking evaluation |

## Model runtime

O19 is configured as a disabled ONNX Runtime CPU candidate. The exact ONNX artifact, source revision, tokenizer and input/output mappers are deliberately not bundled or activated. Provision it locally under `model-artifacts/` only after benchmark and checksum approval. Use dynamic INT8 as a candidate, not an unconditional assumption: quantization can reduce compute/memory but can also reduce accuracy or fail to improve performance on unsupported hardware.

## Orchestration pattern

- Partition router invokes only required workflows/components.
- Independent read-only stages may run in parallel with bounded concurrency.
- Each execution uses an idempotency key based on workflow, tenant, input revision and configuration digest.
- Retry only transient errors with bounded exponential backoff.
- Contract, permission, package-integrity and hard-constraint failures are non-retryable.
- Append-only execution trace preserves input revision, package digest, model hash, solver status and evidence references.
- Cross-company publication, reservations and commitments require explicit authorization/approval.

## Package boundary

The workflow package is an external, required runtime dependency at:

`ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`

The backend loads workflow maps, contracts and component/model/solver configs only from this directory. The package contains a SHA-256 manifest. Missing, extra or modified package files cause a fail-closed error; the backend will not execute workflows without a valid package.

The manifest detects accidental deletion and modification. It is not a publisher digital signature: a privileged person able to rewrite both the package and manifest can reseal it. For a production commercial release, add an offline signing key and verify a detached signature against a public key embedded in the application.

## References and proven patterns

- ONNX Runtime partitions model graphs across execution providers and applies graph optimizations; use CPU execution as the default and add accelerators only when measured. https://onnxruntime.ai/docs/reference/high-level-design.html
- ONNX Runtime documents dynamic/static quantization and cautions that performance depends on model and hardware; use INT8 only after accuracy and latency benchmarking. https://onnxruntime.ai/docs/performance/quantization.html
- MLflow Model Registry provides immutable model versions, lineage, tags and aliases such as `champion`; use this pattern for controlled model promotion and rollback. https://mlflow.org/docs/latest/ml/model-registry
- Temporal's durable workflow patterns use child workflows, bounded parallelism, event history, idempotent activities and targeted retries; ECOLOOP adopts the lightweight patterns without requiring Temporal in this local demo. https://docs.temporal.io/design-patterns and https://docs.temporal.io/encyclopedia/retry-policies
- Google OR-Tools provides separate CP-SAT, min-cost-flow, routing and linear/MIP interfaces; choose by mathematical problem type rather than invoking every solver for every match. https://developers.google.com/optimization/cp/cp_solver/ and https://or-tools.github.io/docs/pdoc/ortools.html

## Validation gates before production

No model is declared production-ready by configuration alone. Require held-out industrial data, bilingual vocabulary coverage, calibration, model-card/license review, immutable artifact hashes, tenant-isolation tests, CPU/RAM/latency benchmarks and rollback tests.
