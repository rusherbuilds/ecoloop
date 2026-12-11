from .storage import digest
from .catalog import VALIDATOR, config
from ecoloop_runtime.adapters.solver_runtime import SolverRuntime


def example(which):
    variables = [
        dict(
            id="lane",
            domain="integer",
            lower=0,
            upper=9,
            unit="t",
            role="flow",
            resource_ref=None,
        )
    ]

    def terms(q):
        return [dict(var="lane", coefficient=q)]

    rows = [
        dict(id=n, lower=v, upper=v, unit="t", terms=terms(k), source_refs=["order"])
        for n, v, k in [("supply", 4, 1), ("demand", -4, -1)]
    ]
    p = dict(
        instance_id="dispatch-example",
        scenario_id="sample",
        scope_hash=digest(rows),
        variables=variables,
        rows=rows,
        objectives=[
            dict(id="cost", sense="min", unit="EGP", constant=0, terms=terms(3))
        ],
        epsilon_limits=[],
        currency="EGP",
        candidate_refs=[],
        all_inputs=[],
        route_mode="certified_lanes",
        solver_family="FLOW" if which == "H06" else "MILP",
    )
    if which in ("H03", "H04"):
        w = lambda a, b: dict(
            start=f"2026-12-09T08:{a:02}:00Z", end=f"2026-12-09T08:{b:02}:00Z"
        )
        ns = ["depot", "pickup", "mill"]
        p.update(
            route_mode="detailed",
            solver_family="CPSAT" if which == "H03" else "VRP",
            dispatch=dict(
                horizon_min=55,
                vehicles=[
                    dict(
                        id="truck-1",
                        start_node="depot",
                        end_node="depot",
                        capacity_t=5,
                        window=w(0, 55),
                        **{"class": "covered"},
                    )
                ],
                jobs=[
                    dict(
                        id="job-1",
                        candidate_id="A-road",
                        pickup_node="pickup",
                        delivery_node="mill",
                        mass_t=4,
                        pickup=w(10, 25),
                        delivery=w(20, 45),
                        eligible_vehicles=["truck-1"],
                        duration_min=3,
                        predecessor_ids=[],
                    )
                ],
                travel=[
                    dict(
                        from_id=a,
                        to_id=b,
                        duration_min=5,
                        cost=7,
                        distance_km=2,
                        emissions_kg=1,
                    )
                    for a in ns
                    for b in ns
                    if a != b
                ],
                reservable_resources=[],
            ),
        )
    VALIDATOR.validate("OptimizationInput", p)
    return p


def invoke(which, p):
    VALIDATOR.validate("OptimizationInput", p)
    if which == "H02":
        r = SolverRuntime().invoke(config("solvers", "H02"), p)
    elif which in ("H03", "H04", "H06"):
        from . import dispatch as dispatch_adapters

        r = {"H03": dispatch_adapters.schedule, "H04": dispatch_adapters.route, "H06": dispatch_adapters.flow}[which](p)
    else:
        raise ValueError("Unknown solver")
    VALIDATOR.validate(
        {"H03": "ScheduleResult", "H04": "RouteResult"}.get(
            which, "OptimizationResult"
        ),
        r,
    )
    return r
