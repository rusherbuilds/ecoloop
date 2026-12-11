"""Bounded integer and transport adapters. Time windows are UTC and measured in minutes."""

from datetime import datetime
from decimal import Decimal
import ortools
from ortools.sat.python import cp_model
from ortools.constraint_solver import pywrapcp, routing_enums_pb2
from ortools.graph.python import min_cost_flow
from .catalog import VALIDATOR


def extract(payload):
    if "OptimizationInput" in payload:
        return payload["OptimizationInput"][0]
    return payload


def setup(p):
    p = extract(p)
    d = p.get("dispatch")
    if not d or not d["jobs"] or not d["vehicles"]:
        raise ValueError("Detailed dispatch requires jobs and eligible vehicles")
    starts = [
        datetime.fromisoformat(v["window"]["start"].replace("Z", "+00:00"))
        for v in d["vehicles"]
    ]
    base = min(starts)

    def win(w):
        out = []
        for k in ("start", "end"):
            mins = (
                datetime.fromisoformat(w[k].replace("Z", "+00:00")) - base
            ).total_seconds() / 60
            if not mins.is_integer():
                raise ValueError("Dispatch timestamps must have minute resolution")
            out.append(int(mins))
        return max(0, out[0]), min(d["horizon_min"], out[1])

    if len({j["id"] for j in d["jobs"]}) != len(d["jobs"]) or len(
        {v["id"] for v in d["vehicles"]}
    ) != len(d["vehicles"]):
        raise ValueError("Duplicate dispatch IDs")
    return p, d, win


def empty(p, solver, key):
    return dict(
        instance_id=p["instance_id"],
        solver=solver,
        native_status="NO_INCUMBENT",
        status="no_solution",
        has_incumbent=False,
        objective=None,
        best_bound=None,
        relative_gap=None,
        proof_ref=None,
        **{key: []},
    )


def schedule(payload, slot=None):
    p, d, win = setup(payload)
    m = cp_model.CpModel()
    jobs = d["jobs"]
    vehicles = d["vehicles"]
    out = empty(p, "H03", "assignments")
    starts = {}
    ends = {}
    picks = {}
    byveh = {v["id"]: [] for v in vehicles}
    for j in jobs:
        a, b = win(j["pickup"])
        c, e = win(j["delivery"])
        dur = j["duration_min"]
        if min(b - a, e - c) < 0:
            out.update(status="infeasible", native_status="EMPTY_WINDOW")
            return out
        # A slot covers the pickup/service interval; route delivery windows are checked by H04.
        st = m.new_int_var(a, b, "start-" + j["id"])
        en = m.new_int_var(0, d["horizon_min"], "end-" + j["id"])
        m.add(en == st + dur)
        m.add(en <= e)
        starts[j["id"]] = st
        ends[j["id"]] = en
        options = []
        for v in vehicles:
            if v["id"] in j["eligible_vehicles"] and j["mass_t"] <= v["capacity_t"]:
                use = m.new_bool_var(j["id"] + v["id"])
                options.append(use)
                picks[j["id"], v["id"]] = use
                va, vb = win(v["window"])
                m.add(st >= va).only_enforce_if(use)
                m.add(en <= vb).only_enforce_if(use)
                byveh[v["id"]].append(
                    m.new_optional_interval_var(st, dur, en, use, j["id"] + v["id"])
                )
        m.add(sum(options) == 1)
    for j in jobs:
        for pred in j["predecessor_ids"]:
            if pred not in ends:
                raise ValueError("Unknown predecessor")
            m.add(starts[j["id"]] >= ends[pred])
    if d.get("reservable_resources"):
        raise ValueError(
            "Bind a job-to-resource mapping before scheduling shared plant resources"
        )
    for ivs in byveh.values():
        m.add_no_overlap(ivs)
    span = m.new_int_var(0, d["horizon_min"], "makespan")
    m.add_max_equality(span, list(ends.values()))
    m.minimize(span)
    s = cp_model.CpSolver()
    s.parameters.num_search_workers = 1
    s.parameters.max_time_in_seconds = 5
    code = s.solve(m)
    out["native_status"] = s.status_name(code)
    if code in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        obj = s.objective_value
        bound = s.best_objective_bound
        out.update(
            status="optimal" if code == cp_model.OPTIMAL else "feasible",
            has_incumbent=True,
            objective=obj,
            best_bound=bound,
            relative_gap=abs(obj - bound) / max(abs(obj), 1e-10),
            assignments=[
                dict(
                    resource=v,
                    job=j["id"],
                    start_min=s.value(starts[j["id"]]),
                    end_min=s.value(ends[j["id"]]),
                    load=j["mass_t"],
                )
                for j in jobs
                for v in byveh
                if (j["id"], v) in picks and s.value(picks[j["id"], v])
            ],
        )
    elif code == cp_model.INFEASIBLE:
        out["status"] = "infeasible"
    VALIDATOR.validate("ScheduleResult", out)
    return out


def scaled(v, multiplier):
    scaled = Decimal(str(v)) * multiplier
    if scaled != scaled.to_integral_value():
        raise ValueError("Value exceeds supported integer precision")
    return int(scaled)


def route(payload, slot=None):
    p, d, win = setup(payload)
    js = d["jobs"]
    vs = d["vehicles"]
    out = empty(p, "H04", "routes")
    if d.get("reservable_resources"):
        raise ValueError(
            "Dispatch with additional shared resources needs a bound mapping"
        )
    # Each visit has its own node even when two jobs share the physical pickup site.
    names = [v["start_node"] for v in vs] + [v["end_node"] for v in vs]
    deltas = [0] * len(names)
    service = [0] * len(names)
    visits = {}
    for j in js:
        pn = len(names)
        visits[j["id"]] = (pn, pn + 1)
        names.extend([j["pickup_node"], j["delivery_node"]])
        q = scaled(j["mass_t"], 1000)
        deltas.extend([q, -q])
        service.extend([j["duration_min"], 0])
    arcs = {(a["from_id"], a["to_id"]): a for a in d["travel"]}
    if len(arcs) != len(d["travel"]):
        raise ValueError("Duplicate directed travel arcs")
    for a in d["travel"]:
        scaled(a["cost"], 100)
    for a in set(names):
        for b in set(names):
            if a != b and (a, b) not in arcs:
                raise ValueError("Missing directed travel arc: " + a + " to " + b)

    def arc(a, b, key):
        return 0 if a == b else arcs[a, b][key]

    man = pywrapcp.RoutingIndexManager(
        len(names), len(vs), list(range(len(vs))), list(range(len(vs), 2 * len(vs)))
    )
    m = pywrapcp.RoutingModel(man)

    def metric(i, j, key):
        return arc(names[man.IndexToNode(i)], names[man.IndexToNode(j)], key)

    cost = m.RegisterTransitCallback(lambda i, j: scaled(metric(i, j, "cost"), 100))
    m.SetArcCostEvaluatorOfAllVehicles(cost)
    tim = m.RegisterTransitCallback(
        lambda i, j: service[man.IndexToNode(i)] + int(metric(i, j, "duration_min"))
    )
    h = d["horizon_min"]
    m.AddDimension(tim, h, h, False, "time")
    clock = m.GetDimensionOrDie("time")
    qty = m.RegisterUnaryTransitCallback(lambda i: deltas[man.IndexToNode(i)])
    m.AddDimensionWithVehicleCapacity(
        qty, 0, [scaled(v["capacity_t"], 1000) for v in vs], True, "mass"
    )
    mass = m.GetDimensionOrDie("mass")

    def window(i, w):
        a, b = win(w)
        if a > b:
            raise ValueError("Empty dispatch window")
        clock.CumulVar(i).SetRange(a, b)

    for i, v in enumerate(vs):
        window(m.Start(i), v["window"])
        window(m.End(i), v["window"])
    ids = {v["id"]: i for i, v in enumerate(vs)}
    fixed = {}
    if "ScheduleResult" in payload:
        schedule_result = payload["ScheduleResult"][0]
        if not schedule_result["has_incumbent"]:
            raise ValueError("No schedule incumbent")
        fixed = {a["job"]: a for a in schedule_result["assignments"]}
        if set(fixed) != {j["id"] for j in js}:
            raise ValueError("Schedule is incomplete")
    for j in js:
        pi, di = [man.NodeToIndex(k) for k in visits[j["id"]]]
        m.AddPickupAndDelivery(pi, di)
        m.solver().Add(m.VehicleVar(pi) == m.VehicleVar(di))
        m.solver().Add(clock.CumulVar(pi) <= clock.CumulVar(di))
        elig = [ids[v] for v in j["eligible_vehicles"] if v in ids]
        if j["id"] in fixed:
            elig = (
                [ids[fixed[j["id"]]["resource"]]]
                if fixed[j["id"]]["resource"] in ids
                and ids[fixed[j["id"]]["resource"]] in elig
                else []
            )
        if not elig:
            out.update(native_status="NO_ELIGIBLE_VEHICLE", status="infeasible")
            return out
        m.VehicleVar(pi).SetValues(elig)
        m.VehicleVar(di).SetValues(elig)
        window(pi, j["pickup"])
        window(di, j["delivery"])
        if j["id"] in fixed:
            clock.CumulVar(pi).SetValue(fixed[j["id"]]["start_min"])
        for pred in j["predecessor_ids"]:
            if pred not in visits:
                raise ValueError("Unknown predecessor")
            m.solver().Add(
                clock.CumulVar(man.NodeToIndex(visits[pred][1])) <= clock.CumulVar(pi)
            )
    cfg = pywrapcp.DefaultRoutingSearchParameters()
    cfg.first_solution_strategy = (
        routing_enums_pb2.FirstSolutionStrategy.PARALLEL_CHEAPEST_INSERTION
    )
    cfg.time_limit.seconds = 2
    sol = m.SolveWithParameters(cfg)
    out["native_status"] = "routing-status-" + str(m.status())
    if sol:
        tours = []
        for i, v in enumerate(vs):
            at = m.Start(i)
            stops = []
            times = []
            loads = []
            cost_cents = 0
            while True:
                n = man.IndexToNode(at)
                stops.append(names[n])
                times.append(sol.Value(clock.CumulVar(at)))
                loads.append((sol.Value(mass.CumulVar(at)) + deltas[n]) / 1000)
                if m.IsEnd(at):
                    break
                nxt = sol.Value(m.NextVar(at))
                cost_cents += m.GetArcCostForVehicle(at, nxt, i)
                at = nxt
            tours.append(
                dict(
                    vehicle=v["id"],
                    stop_ids=stops,
                    arrival_min=times,
                    loads_t=loads,
                    cost=cost_cents / 100,
                )
            )
        out.update(
            status="feasible",
            has_incumbent=True,
            objective=sol.ObjectiveValue() / 100,
            routes=tours,
        )
    VALIDATOR.validate("RouteResult", out)
    return out


def flow(payload, slot=None):
    from time import perf_counter

    p = extract(payload)
    start = perf_counter()
    if (
        p["solver_family"] != "FLOW"
        or len(p["objectives"]) != 1
        or p["objectives"][0]["sense"] != "min"
        or p.get("epsilon_limits")
    ):
        raise ValueError("H06 requires a single integer min-cost flow objective")
    f = min_cost_flow.SimpleMinCostFlow()
    nodes = {r["id"]: i for i, r in enumerate(p["rows"])}
    dirs = {v["id"]: {} for v in p["variables"]}
    if len(dirs) != len(p["variables"]) or len(nodes) != len(p["rows"]):
        raise ValueError("Duplicate network IDs")
    supplies = []
    for r in p["rows"]:
        if r["lower"] is None or r["lower"] != r["upper"]:
            raise ValueError("Flow rows require fixed supplies")
        supplies.append(scaled(r["lower"], 1))
        for t in r["terms"]:
            if (
                t["var"] not in dirs
                or t["coefficient"] not in (-1, 1)
                or t["coefficient"] in dirs[t["var"]]
            ):
                raise ValueError("Expected signed node/arc incidence")
            dirs[t["var"]][t["coefficient"]] = nodes[r["id"]]
    obj = p["objectives"][0]
    costs = {t["var"]: scaled(t["coefficient"], 100) for t in obj["terms"]}
    if len(costs) != len(obj["terms"]):
        raise ValueError("Duplicate objective coefficients")
    if set(costs) - set(dirs):
        raise ValueError("Unknown objective variable")
    for v in p["variables"]:
        ends = dirs[v["id"]]
        if set(ends) != {-1, 1} or v["lower"] != 0 or v["upper"] is None:
            raise ValueError(
                "Arc requires two distinct ends, zero lower and finite upper capacity"
            )
        f.add_arc_with_capacity_and_unit_cost(
            ends[1],
            ends[-1],
            min(1, scaled(v["upper"], 1))
            if v["domain"] == "binary"
            else scaled(v["upper"], 1),
            costs.get(v["id"], 0),
        )
    for n, a in enumerate(supplies):
        f.set_node_supply(n, a)
    code = f.solve()
    ok = code == f.OPTIMAL
    val = f.optimal_cost() / 100 + obj["constant"] if ok else None
    out = dict(
        instance_id=p["instance_id"],
        solver="H06",
        solver_version="ortools-" + ortools.__version__,
        native_status=str(code),
        status="optimal"
        if ok
        else "infeasible"
        if code in (f.INFEASIBLE, f.UNBALANCED)
        else "error",
        has_incumbent=ok,
        sense="min",
        values=[
            dict(var=v["id"], value=f.flow(i)) for i, v in enumerate(p["variables"])
        ]
        if ok
        else [],
        objective=val,
        best_bound=val,
        relative_gap=0.0 if ok else None,
        solve_seconds=perf_counter() - start,
        scope_hash=p["scope_hash"],
    )
    VALIDATOR.validate("OptimizationResult", out)
    return out
