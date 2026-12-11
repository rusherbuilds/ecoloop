# V3 Workflow Package Integration

Fixed runtime path: `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`.

The application no longer reads workflow maps, schemas, component configuration, model slots or solver slots from root-level folders. `backend/catalog.py` reads them only from the fixed package path. `backend/workflow_package.py` verifies the SHA-256 manifest at startup and before each workflow/config execution. The standalone `ecoloop_runtime.WorkflowEngine` also validates the package manifest.

If the package is removed before startup, `start.py` fails with an actionable error. If it is removed or altered after startup, `/api/v1/workflow-package/status` reports `available=false`, workflow execution returns HTTP 503 with `WORKFLOW_PACKAGE_UNAVAILABLE`, and the frontend badge changes to BLOCKED.

The manifest is an integrity seal against missing, extra or changed files. It is not a publisher signature; a privileged operator can reseal modified content. Production signing should use an offline signing key and a public-key verification step embedded in the app.

The application ZIP contains the exact package at the fixed path. The standalone workflow ZIP contains the same directory as its archive root. Keep both package versions aligned.
