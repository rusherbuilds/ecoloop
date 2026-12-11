from __future__ import annotations
import hashlib
import json
from pathlib import Path
from .errors import ConfigurationError


def verify_package(root: Path) -> dict:
    root = Path(root).resolve()
    manifest_path = root / "manifest.json"
    if not root.is_dir() or not manifest_path.is_file():
        raise ConfigurationError(f"Required sealed workflow package is missing: {root}")
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise ConfigurationError(f"Workflow package manifest is invalid: {exc}") from exc
    if manifest.get("package_id") != "ecoloop.ai-workflows" or manifest.get("package_version") != "0.3.0":
        raise ConfigurationError("Workflow package identity/version mismatch")
    expected = manifest.get("files", {})
    actual = {
        p.relative_to(root).as_posix()
        for p in root.rglob("*")
        if p.is_file() and p.name != "manifest.json"
    }
    if actual != set(expected):
        missing = sorted(set(expected) - actual)
        extra = sorted(actual - set(expected))
        raise ConfigurationError(f"Workflow package file inventory mismatch; missing={missing[:8]}, extra={extra[:8]}")
    for rel, expected_hash in expected.items():
        digest = hashlib.sha256((root / rel).read_bytes()).hexdigest()
        if digest != expected_hash:
            raise ConfigurationError(f"Workflow package integrity failure: {rel}")
    digest_input = "".join(f"{name}\0{expected[name]}\n" for name in sorted(expected)).encode()
    if hashlib.sha256(digest_input).hexdigest() != manifest.get("package_digest"):
        raise ConfigurationError("Workflow package manifest digest is inconsistent")
    return manifest
