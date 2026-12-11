# Local model artifacts

Place approved, locally provisioned model artifacts here, for example `model-artifacts/O19/encoder.onnx`. The AI workflow package does not download or bundle model weights. Before enabling a model slot, pin its source revision, tokenizer, mapper code and SHA-256 in the slot configuration. O19 requires `custom_parameters.artifact_sha256` to match the ONNX file. Keep model artifacts local to the factory deployment and do not commit private or licensed weights without approval.
