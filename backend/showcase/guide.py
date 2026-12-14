"""Read-only demo assets and a scoped I1–I3 → X1 lab."""

from functools import lru_cache

from .. import workflow
from ..catalog import INDEX, NODES, WORKFLOW_ROOT, graph
from ..storage import digest
from .city import snapshot
from .match import optimize


@lru_cache(maxsize=1)
def asset_paths():
    # Resolve an ID through the sealed registry. Never interpolate a supplied path.
    paths = {}
    for uid, node in NODES.items():
        paths[(uid, "components")] = f"components/{uid}.yaml"
        kind = node["kind"]
        if kind in {"model", "neural", "solver"}:
            family = "solvers" if kind == "solver" else "models"
            paths[(uid, family)] = f"{family}/{uid}.yaml"
            paths[(uid, "tuning")] = f"customizations/{family}/{uid}.yaml"
    for view in INDEX["workflows"]:
        uid = view["workflow_id"]
        paths[(uid, "branch")] = f"customizations/{view['partition_id']}/{uid}.yaml"
    return {k: WORKFLOW_ROOT / "configs" / p for k, p in paths.items()}


def describe_view(item):
    v = graph(item["workflow_id"])
    return {
        key: v[key]
        for key in (
            "workflow_id",
            "partition_id",
            "description_ar",
            "summary_ar",
            "edges",
            "entry_nodes",
            "exit_nodes",
            "core_components",
        )
    } | {"ids": list(v["nodes"])}


def practice(system, linked):
    """One synthetic order. Only the approved quantity crosses the demo boundary."""
    data = snapshot()
    buyer = next(e for e in data["entities"] if e["id"] == data["rules"]["buyer"])
    batch = workflow.sample_batch(buyer["id"])
    row = batch["rows"][0]
    row["key"] = buyer["id"]
    row["fields"][0]["value"] = buyer["quantity"] * 1000
    links = {buyer["id"]: [buyer["document"]]} if linked else {}
    reading = workflow.observation(batch, buyer["id"], links)
    record = reading["record"]
    measure = record["fact"]["measurement"]
    allowed = record["verdict"] == "pass" and measure["unit"] == "t"
    envelope = None
    if allowed:
        envelope = dict(
            buyer=buyer["id"],
            quantity=measure["value"],
            unit=measure["unit"],
            ref=record["linked_ref"],
        )
    response = dict(
        system=system,
        verdict=record["verdict"],
        shared=envelope,
        snapshot=digest(data),
        trace=[],
    )
    if system == "inner":
        response.update(
            kg=row["fields"][0]["value"],
            normalized=measure,
            trace=reading["trace"],
            evidence=reading["evidence"]["object_hash"],
        )
    elif allowed:
        # Check the normalized value without changing the original int/float encoding
        # of the city snapshot. Reject a changed order before running the solver.
        if envelope["quantity"] != buyer["quantity"]:
            raise ValueError("Measurement differs from city order")
        result = optimize(data)
        response.update(
            status=result["status"],
            routing=result["routing"],
            trace=result.get("trace", []),
            total=len(result["options"]),
            eligible=sum(not x["reasons"] for x in result["options"]),
        )
        if result["selected"] is not None:
            response["winner"] = result["options"][result["selected"]]
    return response
