from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any
import sys

APP_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(APP_ROOT / "runtime"))
from ecoloop_runtime.errors import WorkflowError
WORKFLOW_PACKAGE_RELATIVE = Path("ecoloop-workflows") / "ECOLOOP_AI_Workflows_v0.3"
WORKFLOW_PACKAGE_ROOT = (APP_ROOT / WORKFLOW_PACKAGE_RELATIVE).resolve()
EXPECTED_PACKAGE_ID = "ecoloop.ai-workflows"


class WorkflowPackageError(WorkflowError):
    """Raised when the required external workflow package is absent or invalid."""


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def verify_workflow_package(root: Path | None = None) -> dict[str, Any]:
    package_root = (root or WORKFLOW_PACKAGE_ROOT).resolve()
    if not package_root.is_dir():
        raise WorkflowPackageError(
            f"Required AI workflow package is missing: {package_root}. "
            "Restore ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3 before starting ECOLOOP."
        )
    manifest_path = package_root / "manifest.json"
    if not manifest_path.is_file():
        raise WorkflowPackageError(f"Workflow package manifest is missing: {manifest_path}")
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise WorkflowPackageError(f"Workflow package manifest is unreadable: {exc}") from exc
    if manifest.get("package_id") != EXPECTED_PACKAGE_ID:
        raise WorkflowPackageError("Workflow package identity mismatch")
    if manifest.get("package_version") != "0.3.0":
        raise WorkflowPackageError("Unsupported workflow package version")
    files = manifest.get("files")
    if not isinstance(files, dict) or not files:
        raise WorkflowPackageError("Workflow package manifest has no file inventory")

    actual = {
        p.relative_to(package_root).as_posix()
        for p in package_root.rglob("*")
        if p.is_file() and p.name != "manifest.json"
    }
    expected = set(files)
    missing = sorted(expected - actual)
    unexpected = sorted(actual - expected)
    if missing:
        raise WorkflowPackageError("Workflow package is incomplete; missing: " + ", ".join(missing[:12]))
    if unexpected:
        raise WorkflowPackageError("Workflow package contains unsealed files: " + ", ".join(unexpected[:12]))

    bad = []
    for rel, expected_hash in files.items():
        path = package_root / rel
        if not path.is_file() or _sha256(path) != expected_hash:
            bad.append(rel)
    if bad:
        raise WorkflowPackageError("Workflow package integrity check failed: " + ", ".join(bad[:12]))
    digest_input = "".join(f"{name}\0{files[name]}\n" for name in sorted(files)).encode()
    package_digest = hashlib.sha256(digest_input).hexdigest()
    if manifest.get("package_digest") != package_digest:
        raise WorkflowPackageError("Workflow package manifest digest is inconsistent")

    required = [
        "workflows/workflow_index.json",
        "workflows/master/master_graph.json",
        "schemas/contracts.schema.json",
        "configs/runtime.yaml",
        "configs/component_handlers.yaml",
        "configs/models/index.yaml",
    ]
    absent = [rel for rel in required if rel not in files]
    if absent:
        raise WorkflowPackageError("Workflow package is missing required entrypoints: " + ", ".join(absent))

    try:
        index = json.loads((package_root / "workflows/workflow_index.json").read_text(encoding="utf-8"))
        master = json.loads((package_root / "workflows/master/master_graph.json").read_text(encoding="utf-8"))
        schema = json.loads((package_root / "schemas/contracts.schema.json").read_text(encoding="utf-8"))
        workflow_paths = [item["path"] for item in index["workflows"]]
        absent_maps = [p for p in workflow_paths if not (package_root / p).is_file()]
        if absent_maps:
            raise WorkflowPackageError("Workflow map files are missing: " + ", ".join(absent_maps[:12]))
        inventory = {
            "components": len(master.get("nodes", {})),
            "edges": len(master.get("edges", [])),
            "workflows": len(index.get("workflows", [])),
            "contracts": len(schema.get("$defs", {})),
        }
        declared = manifest.get("architecture_inventory", {})
        if any(inventory.get(k) != declared.get(k) for k in inventory):
            raise WorkflowPackageError(f"Workflow architecture inventory mismatch: {inventory}")
    except WorkflowPackageError:
        raise
    except Exception as exc:
        raise WorkflowPackageError(f"Workflow package structural validation failed: {exc}") from exc

    return {
        "available": True,
        "status": "sealed_and_verified",
        "package_id": EXPECTED_PACKAGE_ID,
        "version": manifest["package_version"],
        "path": WORKFLOW_PACKAGE_RELATIVE.as_posix(),
        "absolute_path": str(package_root),
        "file_count": len(files),
        "package_digest": manifest.get("package_digest"),
        "architecture_inventory": inventory,
        "integrity": "sha256_manifest",
        "verified": True,
    }


def require_workflow_package() -> dict[str, Any]:
    """Fail closed. Called at startup and again before every workflow/config execution."""
    return verify_workflow_package()


def workflow_package_status() -> dict[str, Any]:
    try:
        return verify_workflow_package()
    except WorkflowPackageError as exc:
        return {
            "available": False,
            "status": "blocked",
            "package_id": EXPECTED_PACKAGE_ID,
            "version": "0.3.0",
            "path": WORKFLOW_PACKAGE_RELATIVE.as_posix(),
            "verified": False,
            "reason": str(exc),
        }
