"""One whole batch, fixed buyer. Filter physical constraints before H02."""

from itertools import product
from .streets import Streets
from .. import workflow
from ..storage import digest
from ..connection_ground import _build_optimization_input


def evaluate(chain, rules, streets):
    supplier, lab, plant, store, truck, buyer = chain
    q = buyer["quantity"]
    # Dispatch from depot, visit front gates along orthogonal streets.
    route = [truck, supplier, lab, plant, store, buyer]
    path = streets.itinerary(route)
    km = round((len(path) - 1) * rules["kmPerBlock"], 3)
    start = max(e["window"][0] for e in chain)
    hours = rules["loadingHours"] + sum(e["hours"] for e in chain) + km / rules["speed"]
    purity = min(100, supplier["purity"] + plant["gain"])
    moisture = max(0, supplier["moisture"] - plant["drying"])
    costs = [e["price"] * q for e in chain[:4]] + [
        round(truck["price"] * km * q, 2),
        rules["handling"],
    ]
    benefit = round(buyer["price"] * q - sum(costs), 2)
    reasons = []
    for e in chain:
        if not e["permit"]:
            reasons.append(e["id"] + " ترخيص غير سارٍ")
        if e["capacity"] < q or e["quantity"] < q:
            reasons.append(e["id"] + " سعة غير كافية")
        if start + hours > e["window"][1]:
            reasons.append(e["id"] + " تجاوز النافذة")
    if purity < buyer["purity"] or moisture > buyer["moisture"]:
        reasons.append("خارج حدود الجودة")
    if benefit <= 0:
        reasons.append("تكلفة تتجاوز الجدوى")
    carbon = q * (
        rules["rawCarbon"]
        - sum(e["emission"] for e in chain if e != truck)
        - km * truck["emission"]
    )
    return dict(
        ids=[e["id"] for e in chain],
        route=[e["id"] for e in route],
        km=km,
        hours=round(hours, 3),
        start=start,
        purity=purity,
        moisture=moisture,
        costs=costs,
        benefit=benefit,
        carbon=round(carbon, 2),
        reasons=reasons,
    )


def optimize(data):
    rules = data["rules"]
    entities = {e["id"]: e for e in data["entities"]}
    buyer = entities[rules["buyer"]]
    q = buyer["quantity"]
    pools = [
        [
            e
            for e in entities.values()
            if e["kind"] == k
            and e["role"] != "مستقبل"
            and e["material"] == buyer["material"]
        ]
        for k in "FLPWT"
    ]
    streets = Streets(data["roads"])
    options = [evaluate((*p, buyer), rules, streets) for p in product(*pools)]
    candidates = []
    for i, o in enumerate(options):
        if o["reasons"]:
            continue
        s, l, p, w, t, b = o["ids"]
        candidates.append(
            dict(
                id=f"C{i}",
                offer_id=s,
                demand_id=b,
                processor_id=p,
                warehouse_id=w,
                carrier_id=t,
                lab_id=l,
                supply_t=entities[s]["quantity"],
                demand_t=q,
                yield_rate=1,
                processor_capacity_t=entities[p]["capacity"],
                lab_capacity_t=entities[l]["capacity"],
                carrier_capacity_t=entities[t]["capacity"],
                warehouse_capacity_t=entities[w]["capacity"],
                min_batch_t=q,
                net_benefit_egp_t=o["benefit"] / q,
                fixed_cost_egp=0,
            )
        )
    result = dict(
        options=options, selected=None, snapshot=digest(data), status="infeasible"
    )
    result["routing"] = {
        "requests": streets.requests,
        "searches": streets.searches,
        "reused": streets.requests - streets.searches,
    }
    if not candidates:
        return result
    # Shared buyer demand and min_batch=q imply at most one active path.
    model = _build_optimization_input(candidates, {}, "balanced")
    model["instance_id"] = "CITY17"
    model["all_inputs"][0]["id"] = "CITY17-" + result["snapshot"][:16]
    for row in model["rows"]:
        row["source_refs"] = [model["all_inputs"][0]["id"]]
    model["scope_hash"] = digest({k: v for k, v in model.items() if k != "scope_hash"})
    run = workflow.execute("X1", ["H02"], {"H02": {"OptimizationInput": [model]}}, {})
    if run["status"] != "completed":
        raise RuntimeError(str(run.get("reason")))
    out = run["outputs"]["H02"]
    result.update(status=out["status"], solver=out, model=model, trace=run["trace"])
    if out["has_incumbent"]:
        chosen = [
            int(v["var"][3:])
            for v in out["values"]
            if v["var"].startswith("Q_C") and v["value"] > 1e-6
        ]
        if (
            len(chosen) != 1
            or abs(options[chosen[0]]["benefit"] - out["objective"]) > 0.01
        ):
            raise ValueError("H02 reconciliation failed")
        result["selected"] = chosen[0]
        winner = options[chosen[0]]
        winner["path"] = streets.itinerary([entities[k] for k in winner["route"]])
    return result
