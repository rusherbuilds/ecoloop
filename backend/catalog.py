from functools import lru_cache
from pathlib import Path
import json
import sys
import yaml

from .workflow_package import APP_ROOT, WORKFLOW_PACKAGE_ROOT, require_workflow_package

ROOT = APP_ROOT  # Application root, used for frontend/static assets.
WORKFLOW_ROOT = WORKFLOW_PACKAGE_ROOT
sys.path.insert(0, str(ROOT / "runtime"))
from ecoloop_runtime.contracts import ContractValidator

# Fail at import/startup if the external workflow package is absent or invalid.
require_workflow_package()


def read(path):
    require_workflow_package()
    return json.loads((WORKFLOW_ROOT / path).read_text(encoding="utf-8"))


INDEX = read("workflows/workflow_index.json")
MASTER = read("workflows/master/master_graph.json")
NODES = MASTER["nodes"]
SCHEMA = read("schemas/contracts.schema.json")
VALIDATOR = ContractValidator(WORKFLOW_ROOT / "schemas/contracts.schema.json")


@lru_cache(maxsize=40)
def graph(key):
    require_workflow_package()
    for entry in INDEX["workflows"]:
        if entry["workflow_id"] == key:
            return read(entry["path"])
    raise KeyError(key)


def inventory():
    require_workflow_package()
    return dict(
        components=len(NODES),
        edges=len(MASTER["edges"]),
        maps=len(INDEX["workflows"]),
        definitions=len(SCHEMA["$defs"]),
        models=sum(x["kind"] in ("model", "neural") for x in NODES.values()),
        solvers=sum(x["kind"] == "solver" for x in NODES.values()),
    )


@lru_cache(maxsize=128)
def config(category, name):
    require_workflow_package()
    if name not in NODES or category not in ("models", "solvers", "components"):
        raise KeyError(name)
    return yaml.safe_load(
        (WORKFLOW_ROOT / "configs" / category / (name + ".yaml")).read_text(encoding="utf-8")
    )
