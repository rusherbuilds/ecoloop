# Model Selection and Binding Guide

## Model slots from the source Atlas

A04 OCR; I03 industrial label retrieval; I06 seasonal baseline; I07 quantile challenger; O03 lexical opportunity retrieval; O04 embedding pooling; O16 outcome risk estimation; L04 drift monitor; L05 offline challenger trainer; O19 multilingual encoder.

The architecture pattern is preserved from the source. Exact model IDs/checkpoints remain deliberately unselected.

## Hugging Face binding checklist

- Confirm task compatibility and output semantics.
- Verify model card, license, revision, supported languages and hardware requirements.
- Benchmark on representative Egyptian industrial vocabulary, Arabic/English mixed records and held-out factory data.
- Pin an immutable revision.
- Set `trust_remote_code: false` unless separately reviewed.
- Keep `local_files_only: true` and `allow_download: false` for the initial on-prem run.
- Implement explicit input/output mappers to preserve the Atlas data contracts.
- Record model hash, tokenizer revision, library version and evaluation report.
- Enable only after fallback and contract tests pass.

Do not assume every slot should use a neural network. I06, I03, O03, O16 and L04 may be better served by deterministic/statistical/classical ML methods, subject to benchmark.

## External inference and downloads

External hosted inference requires three explicit switches: `configs/runtime.yaml: external_model_calls_enabled`, the target workflow customization `allow_external_calls`, and the model slot `runtime.allow_external_calls`. All default to false. Model downloads also default to disabled; for a controlled provisioning step, set `allow_download: true` and `local_files_only: false`, pin the revision, verify the artifact, then restore local-only operation.
