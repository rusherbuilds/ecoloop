from functools import lru_cache
from copy import deepcopy
import yaml
import inspect
import importlib
from .catalog import NODES, graph, VALIDATOR, config, ROOT, WORKFLOW_ROOT
from .workflow_package import require_workflow_package
from ecoloop_runtime.graph import execution_plan
from . import storage as db
from .domain.base import AwaitingInput, window
from ecoloop_runtime.adapters.solver_runtime import SolverRuntime
from ecoloop_runtime.adapters.model_runtime import ModelRuntime
from ecoloop_runtime.errors import ModelNotConfigured
from ecoloop_runtime.errors import (
    ContractValidationError,
    ConfigurationError,
    HandlerNotConfigured,
)


_MODEL_RUNTIME = ModelRuntime()


def _model_customization(nid):
    path = WORKFLOW_ROOT / "configs" / "customizations" / "models" / f"{nid}.yaml"
    return yaml.safe_load(path.read_text(encoding="utf-8")) if path.is_file() else {}


def _model_slot(nid, workflow_id=None):
    slot = deepcopy(config("models", nid))
    custom = _model_customization(nid)
    slot["customization"] = custom
    slot["input_mapper"] = custom.get("input_mapping", {}).get("entrypoint") or slot.get("input_mapper")
    slot["output_mapper"] = custom.get("output_mapping", {}).get("entrypoint") or slot.get("output_mapper")
    slot["preprocessing"] = custom.get("preprocessing", slot.get("preprocessing", {}))
    slot["postprocessing"] = custom.get("postprocessing", slot.get("postprocessing", {}))
    slot["thresholds"] = custom.get("thresholds", slot.get("thresholds", {}))
    runtime = dict(slot.get("runtime", {}))
    inference = custom.get("inference") or {}
    runtime["batch_size"] = int(inference.get("batch_size", runtime.get("batch_size", 8)))
    runtime["max_length"] = int(inference.get("max_length", runtime.get("max_length", 256)))
    runtime["allow_external_calls"] = False
    runtime["allow_download"] = False
    runtime["local_files_only"] = True
    slot["runtime"] = runtime
    return slot


@lru_cache(maxsize=1)
def implementations():
    require_workflow_package()
    handlers = {}
    for name in ("factory", "exchange", "network", "decisions"):
        try:
            mod = importlib.import_module("backend.domain." + name)
        except ModuleNotFoundError as e:
            if e.name == "backend.domain." + name:
                continue
            raise
        handlers.update(
            {
                k: fn
                for k, fn in inspect.getmembers(mod, inspect.isfunction)
                if k in NODES
            }
        )
    return handlers


def state(nid):
    require_workflow_package()
    return _verified_state(nid)


def architecture_states():
    """Verify the sealed package once per inventory request, not per label."""
    require_workflow_package()
    return {nid: _verified_state(nid) for nid in NODES}


def _verified_state(nid):
    if nid not in NODES:
        return "overview"
    k = NODES[nid]["kind"]
    if k == "input":
        return "input"
    if k in ("model", "neural"):
        slot = _model_slot(nid)
        return "model_ready" if slot.get("enabled") and (slot.get("model_id") or slot.get("artifact_path")) and slot.get("input_mapper") and slot.get("output_mapper") else "unbound"
    if k == "solver":
        return "solver"
    return "handler" if nid in implementations() else "unimplemented"


def describe(key, selection=None, enabled=()):
    require_workflow_package()
    wf = graph(key)
    take = set(selection if selection is not None else wf["nodes"])
    if not take or not take.issubset(wf["nodes"]):
        raise ValueError("Select component IDs present in this map")
    g = {
        "nodes": {n: v for n, v in wf["nodes"].items() if n in take},
        "edges": [e for e in wf["edges"] if e["from"] in take and e["to"] in take],
    }
    plan = execution_plan(g)
    blockers = [
        {"node": n, "reason": state(n)}
        for n in sorted(take)
        if n not in enabled and state(n) in ("unbound", "overview", "unimplemented")
    ]
    return dict(
        workflow_id=key,
        nodes=list(g["nodes"]),
        edges=g["edges"],
        order=plan["ordered_components"],
        cycles=plan["feedback_components"],
        blockers=blockers,
        ready=not blockers and not plan["feedback_components"],
    )


def dispatch(nid, ports, c):
    n = NODES[nid]
    k = n["kind"]
    if k == "input":
        result = ports.get(n["contract"], [None])[0]
    elif nid == "I06" and nid in c.get("releases", {}):
        from .learning import infer

        result = infer(c["releases"][nid], ports["TemporalSnapshot"][0])
    elif k in ("model", "neural"):
        slot = _model_slot(nid, c.get("workflow_id"))
        if not slot.get("enabled"):
            raise AwaitingInput("Model slot is disabled: " + nid)
        payload = next(iter(ports.values()))[0] if len(ports) == 1 and len(next(iter(ports.values()))) == 1 else ports
        result = _MODEL_RUNTIME.invoke(slot, payload, ROOT)
    elif nid == "H02":
        inp = ports["OptimizationInput"][0]
        result = SolverRuntime().invoke(config("solvers", "H02"), inp)
    elif nid in ("H03", "H04", "H06"):
        # Load optional OR-Tools only when a CP-SAT, routing or flow branch is invoked.
        from . import dispatch as dispatch_adapters

        result = {"H03": dispatch_adapters.schedule, "H04": dispatch_adapters.route, "H06": dispatch_adapters.flow}[nid](ports)
    else:
        result = implementations()[nid](ports, c)
    if result is None:
        raise AwaitingInput("Required source for " + nid)
    VALIDATOR.validate(n["contract"], result)
    return result


def execute(key, selection, bindings, c):
    require_workflow_package()
    runtime_context = dict(c)
    runtime_context["workflow_id"] = key
    plan = describe(key, selection, c.get("releases", {}))
    trace = []
    out = {}
    if not plan["ready"]:
        return dict(
            status="blocked",
            trace=[],
            plan=plan,
            reason="Unbound component or feedback cycle requires a registered policy",
        )
    try:
        for group in plan["order"]:
            nid = group[0]
            n = NODES[nid]
            ports = {}
            supported = {i["contract"] for i in n["inputs"]}
            if n["kind"] == "input":
                supported.add(n["contract"])
            internal = {e["contract"] for e in plan["edges"] if e["to"] == nid}
            for name, items in bindings.get(nid, {}).items():
                if name not in supported or name in internal:
                    raise ValueError("Undeclared or duplicate internal port " + name)
                if not isinstance(items, list):
                    raise ValueError("Boundary port must provide an array of payloads")
                for v in items:
                    VALIDATOR.validate(name, v)
                ports[name] = list(items)
            for e in plan["edges"]:
                if e["to"] == nid:
                    ports.setdefault(e["contract"], []).append(out[e["from"]])
            val = dispatch(nid, ports, runtime_context)
            out[nid] = val
            trace.append(
                dict(
                    node=nid,
                    contract=n["contract"],
                    hash=db.digest(val),
                    status="executed",
                )
            )
        return dict(status="completed", trace=trace, outputs=out, plan=plan)
    except (
        ValueError,
        KeyError,
        TypeError,
        RuntimeError,
        ContractValidationError,
        ConfigurationError,
        HandlerNotConfigured,
        ModelNotConfigured,
    ) as err:
        return dict(status="blocked", trace=trace, plan=plan, reason=str(err), at=nid)


def site_context(
    site, clock="2026-12-09T06:00:00Z", until="2026-12-10T00:00:00Z", links=None
):
    return dict(
        site=site,
        clock=clock,
        until=until,
        lot_links=links or {},
        basis="dry",
        epoch=1,
        purpose="evaluate",
        audience="exchange",
        sector="textiles",
    )


def sample_batch(site):
    return dict(
        source_kind="CSV",
        source_key=site + "-scale",
        cursor="row-1",
        rows=[
            dict(
                key="A",
                revision="1",
                observed_at="2026-12-09T06:00:00Z",
                fields=[dict(path="mass", value=6000, unit="kg")],
            )
        ],
    )


def mapping(c):
    rows = [
        {
            "source_path": a,
            "canonical_id": a,
            "source_unit": unit,
            "target_unit": target,
            "dimension": dim,
        }
        for a, unit, target, dim in [
            ("mass", "kg", "t", "mass"),
            ("mass", "t", "t", "mass"),
            ("mass", "g", "t", "mass"),
            ("cotton_fraction", "%", "1", "fraction"),
            ("cotton_fraction", "1", "1", "fraction"),
            ("energy", "kWh", "kWh", "energy"),
            ("water", "m3", "m3", "volume"),
        ]
    ]
    return dict(
        dictionary_rev="local-v1",
        source_namespace="factory",
        attribute_map=rows,
        effective=window(c),
    )


def observation(batch, site, links=None):
    raw = batch["rows"][0]
    clock = raw["observed_at"]
    c = site_context(site, clock, links=links or {})
    from datetime import timedelta
    from .domain.base import ts

    c["until"] = (ts(clock) + timedelta(days=1)).isoformat()
    evidence = execute(
        "I1", ["S01", "A01", "M01"], {"S01": {"SourceBatch": [batch]}}, c
    )
    if evidence["status"] != "completed":
        raise ValueError(evidence.get("reason"))
    cross = mapping(c)
    middle = execute(
        "I2",
        ["N01", "N02", "N03"],
        {
            "N01": {
                "EvidenceRecord": [evidence["outputs"]["M01"]],
                "TermMapping": [cross],
            },
            "N02": {"TermMapping": [cross]},
        },
        c,
    )
    if middle["status"] != "completed":
        raise ValueError(middle.get("reason"))
    link = middle["outputs"]["N03"]
    last = execute(
        "I3",
        ["V01", "V02", "V03"],
        {n: {"LinkedRecord": [link]} for n in ("V01", "V02", "V03")},
        c,
    )
    if last["status"] != "completed":
        raise ValueError(last.get("reason"))
    return dict(
        source=batch,
        evidence=evidence["outputs"]["M01"],
        record=last["outputs"]["V03"],
        verdict=last["outputs"]["V03"]["verdict"],
        trace=evidence["trace"] + middle["trace"] + last["trace"],
    )


def plugin(node, by_contract, cfg, context):
    nid = node["id"]
    site = cfg.get("site_bindings", {})
    return {node["contract"]: dispatch(nid, by_contract, site)}
