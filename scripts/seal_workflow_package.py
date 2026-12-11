from __future__ import annotations
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / "ecoloop-workflows" / "ECOLOOP_AI_Workflows_v0.3"


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> None:
    files = {}
    for path in sorted(PACKAGE.rglob("*")):
        if not path.is_file() or path.name == "manifest.json":
            continue
        if "__pycache__" in path.parts or path.suffix == ".pyc":
            continue
        rel = path.relative_to(PACKAGE).as_posix()
        files[rel] = sha256(path)
    master = json.loads((PACKAGE / "workflows/master/master_graph.json").read_text(encoding="utf-8"))
    index = json.loads((PACKAGE / "workflows/workflow_index.json").read_text(encoding="utf-8"))
    schema = json.loads((PACKAGE / "schemas/contracts.schema.json").read_text(encoding="utf-8"))
    digest_input = "".join(f"{name}\0{files[name]}\n" for name in sorted(files)).encode()
    manifest = {
        "manifest_schema": 1,
        "package_id": "ecoloop.ai-workflows",
        "package_version": "0.3.0",
        "package_digest": hashlib.sha256(digest_input).hexdigest(),
        "entrypoints": [
            "workflows/workflow_index.json",
            "workflows/master/master_graph.json",
            "schemas/contracts.schema.json",
            "configs/runtime.yaml",
            "configs/component_handlers.yaml",
            "configs/models/index.yaml",
        ],
        "architecture_inventory": {
            "components": len(master["nodes"]),
            "edges": len(master["edges"]),
            "workflows": len(index["workflows"]),
            "contracts": len(schema["$defs"]),
        },
        "files": files,
    }
    (PACKAGE / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"package": str(PACKAGE), "files": len(files), "digest": manifest["package_digest"], "inventory": manifest["architecture_inventory"]}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
