from copy import deepcopy
import math
from .catalog import VALIDATOR
from .fixtures import DATA, project
from . import storage as db
from demo.run import admission, compile_problem, checked_plan, scoped_fixture


def metric(name, value, unit):
    return dict(
        name=name,
        value=float(value),
        unit=unit,
        basis="Synthetic one-day dry-mass replay",
    )


def gate(data, option):
    verdict, why = admission(data, option)
    if verdict == "pass":
        y = data["processor"]["guaranteed_yield"] if option["step"] == "sort" else 1
        capacity = min(option["payload_t"], data["lots"][option["lot"]]["available_t"])
        gain = option["transfer_per_t"] - option["supplier_prep_per_t"]
        if capacity <= 0:
            return "fail", "No available stock or open payload"
        if (
            gain < 0
            or (option["var_cost"] + gain + option["trip_cost"] / capacity) / y
            > data["baseline"]["virgin_cost_per_t"]
        ):
            return (
                "fail",
                "No feasible buyer or supplier participation at the quoted terms",
            )
    return verdict, why


def record(trace, producer, name, payload, record_id=None):
    VALIDATOR.validate(name, payload)
    trace.append(
        dict(
            record_id=record_id or "r-" + db.digest(payload)[:24],
            node=producer,
            contract=name,
            hash=db.digest(payload),
            payload=payload,
        )
    )
    return payload


def finite(v):
    return float(v) if math.isfinite(v) else None


def terms(names, values):
    return [dict(var=k, coefficient=float(v)) for k, v in zip(names, values) if v != 0]


def unit(name):
    if name == "carbon budget":
        return "kgCO2e"
    return "EGP" if "participation" in name else "t dry"


def calculate(conn, actor, clock, scenario_id, quantity=None, carbon=None, sorter=None):
    available = project(conn, {"id": "network", "owner": "exchange"}, clock)
    from .market import book

    public_orders = book(conn, {"owner": "__permitted_exchange__"}, clock)
    by_lot = {
        v["lot"]: v
        for v in public_orders
        if v["side"] == "offer" and v["material"] == "cotton-clipping"
    }
    demand_order = next((v for v in public_orders if v["id"] == "demand-cotton"), None)
    if not demand_order:
        raise ValueError("No authorized textile demand")
    data = deepcopy(DATA)
    data["buyer"]["required_output_t"] = demand_order["quantity_t"]
    data["buyer"]["min_cotton_mass_fraction"] = demand_order["min_cotton"]
    data["as_of"] = clock
    data["lots"] = {
        r["id"]: dict(
            available_t=min(by_lot[r["id"]]["quantity_t"], r["available_t"]),
            cotton=r["cotton"],
            grant=True,
            basis=r["basis"],
            method=r["method"],
            sample_ref=("attestation-" + r["id"] if r["assayed"] else None),
            valid_until=r["valid_until"],
        )
        for r in available
        if r["material"] == "cotton-clipping" and r["id"] in by_lot
    }
    data["options"] = [x for x in data["options"] if x["lot"] in data["lots"]]
    data["buyer"]["required_output_t"] = (
        quantity if quantity is not None else data["buyer"]["required_output_t"]
    )
    scenario = next(
        (dict(s) for s in data["scenarios"] if s["id"] == scenario_id), None
    )
    if not scenario:
        raise ValueError("Unknown planning scenario")
    if carbon is not None:
        scenario["emissions_cap_kg"] = carbon
    if sorter is not None:
        scenario["sorter_t"] = sorter
    from sqlalchemy import select

    used = {}
    for resource, amount in conn.execute(
        select(db.reservations.c.resource, db.reservations.c.amount)
    ):
        used[resource] = used.get(resource, 0) + float(amount)
    for k, lot in data["lots"].items():
        lot["available_t"] = max(0, lot["available_t"] - used.get("lot-" + k, 0))
    data["options"] = [
        opt for opt in data["options"] if used.get("lane-" + opt["id"], 0) < 1
    ]
    data["processor"]["input_capacity_t"] = max(
        0, data["processor"]["input_capacity_t"] - used.get("sorter-P", 0)
    )
    if data["processor"]["eligible_lot"] not in data["lots"]:
        data["processor"].update(
            eligible_lot="", reference=None, output_cotton=None, input_capacity_t=0
        )
    d = scoped_fixture(data)
    trace = []
    gates = []
    usable = []
    for opt in d["options"]:
        verdict, reason = gate(d, opt)
        gates.append(
            dict(
                option=opt["id"],
                lot=opt["lot"],
                stage=opt["step"],
                verdict=verdict,
                reason=reason,
            )
        )
        record(
            trace,
            "O09" if opt["step"] == "sort" else "O06",
            "CompatibilityAssessment",
            dict(
                pair_id=opt["lot"] + "-buyer",
                path_id=opt["id"],
                stage_id="sorter-P" if opt["step"] == "sort" else None,
                verdict=verdict,
                rule_results=[
                    dict(
                        rule_id="admission",
                        verdict=verdict,
                        reason=reason,
                        source_refs=["quote-" + opt["id"]],
                    )
                ],
                passport_rev=next(
                    r["version"] for r in available if r["id"] == opt["lot"]
                ),
                pack_rev=1,
                valid_until=d["lots"][opt["lot"]]["valid_until"],
            ),
        )
        if verdict == "pass":
            usable.append(opt)
            target = "match-" + opt["id"]
            aid = trace[-1]["record_id"]
            match = dict(
                candidate_id=target,
                offer=dict(id="offer-" + opt["lot"], revision=1),
                demand=dict(id="loom-order", revision=1),
                path_id=opt["id"],
                service_option="sorter-P" if opt["step"] == "sort" else None,
                technical_pass_ref=aid,
                yield_ratio=d["processor"]["guaranteed_yield"]
                if opt["step"] == "sort"
                else 1,
                proof_refs=[aid],
                validity={"start": clock, "end": d["lots"][opt["lot"]]["valid_until"]},
            )
            record(trace, "O11", "CandidateMatch", match, target)
            record(
                trace,
                "H00",
                "QualifiedCandidate",
                dict(
                    candidate_ref=target,
                    eligibility="pass",
                    snapshot_id="scope-" + db.digest(d)[:16],
                    inputs=[dict(id=target, revision=1)],
                    policy_epoch=db.revision(conn),
                    rule_results=[
                        dict(
                            rule_id="technical-and-participation",
                            verdict="pass",
                            reason=reason,
                            source_refs=[target],
                        )
                    ],
                    expires_at=match["validity"]["end"],
                    scenario_set=scenario_id,
                ),
                "qualified-" + opt["id"],
            )
    opts = usable
    s = scenario
    n = len(opts)
    lower, upper, integer, row_ids, rows, lows, highs, costs, co2 = compile_problem(
        d, s, opts
    )
    ids = (
        ["input-" + o["id"] for o in opts]
        + ["trip-" + o["id"] for o in opts]
        + ["virgin"]
    )
    rid = db.digest([d, s, [o["id"] for o in opts], db.revision(conn)])
    i = s["id"]

    def build_model():
        cand = [dict(id="qualified-" + o["id"], revision=1) for o in opts]
        vars_ = [
            dict(
                id=k,
                domain="binary" if b else "continuous",
                lower=float(lo),
                upper=float(hi),
                unit="trip" if b else "t dry",
                role="dispatch" if b else "mass",
                resource_ref=None,
            )
            for k, b, lo, hi in zip(ids, integer, lower, upper)
        ]
        cons = [
            dict(
                id=k,
                lower=finite(lo),
                upper=finite(hi),
                unit=unit(k),
                terms=terms(ids, vs),
                source_refs=["snapshot-" + rid[:12]],
            )
            for k, vs, lo, hi in zip(row_ids, rows, lows, highs)
        ]
        model = dict(
            instance_id=i,
            scenario_id=i,
            scope_hash=rid,
            variables=vars_,
            rows=cons,
            objectives=[
                dict(
                    id="system-cost",
                    sense="min",
                    unit="EGP",
                    constant=0,
                    terms=terms(ids, costs),
                )
            ],
            epsilon_limits=[],
            currency="EGP",
            candidate_refs=cand,
            all_inputs=[dict(id="scope-" + rid[:16], revision=1)],
            route_mode="certified_lanes",
            solver_family="MILP",
        )
        return model

    model = build_model()
    record(trace, "H01", "OptimizationInput", model, "model-" + rid[:12])
    from .workflow import execute

    executed = execute("X1", ["H02"], {"H02": {"OptimizationInput": [model]}}, {})
    if executed["status"] != "completed":
        raise ValueError(executed.get("reason", "Allocation workflow failed"))
    solved = executed["outputs"]["H02"]
    record(trace, "H02", "OptimizationResult", solved, "result-" + rid[:12])
    r = dict(
        scenario=i,
        fixture_hash=db.digest(d),
        instance_hash=rid,
        solver="SciPy milp / bundled HiGHS",
        scipy_version=solved["solver_version"],
        native_status=solved["native_status"],
        status=solved["status"],
        has_incumbent=solved["has_incumbent"],
        best_bound=solved["best_bound"],
        relative_gap=solved["relative_gap"],
        solve_seconds=solved["solve_seconds"],
        row_ids=row_ids,
    )

    def certify():
        values = {item["var"]: item["value"] for item in solved["values"]}
        x = [values[k] for k in ids]
        r["objective_EGP"] = solved["objective"]
        r["plan"] = checked_plan(d, s, opts, x[:n], x[n : 2 * n], x[-1])
        from .domain.decisions import H07

        witness = H07(
            {"OptimizationInput": [model], "OptimizationResult": [solved]}, {}
        )
        if (
            witness["validation"] != "pass"
            or abs(r["plan"]["cost_EGP"] - r["objective_EGP"]) > 1e-7
        ):
            raise ValueError("Independent optimization replay failed")
        p = r["plan"]
        checks = []
        for k, vs, lo, hi in zip(row_ids, rows, lows, highs):
            v = float(sum(a * b for a, b in zip(vs, x)))
            checks.append(
                dict(
                    id=k,
                    activity=v,
                    lower=finite(lo),
                    upper=finite(hi),
                    violation=float(max(0, lo - v, v - hi)),
                    unit=unit(k),
                )
            )
        vref = "checked-" + rid[:12]
        b = d["baseline"]
        demand = d["buyer"]["required_output_t"]
        if p["violations"] or any(c["violation"] > 1e-7 for c in checks):
            raise ValueError("Independent replay failed")
        record(
            trace,
            "H07",
            "ValidatedPlan",
            dict(
                instance_id=i,
                result_ref="result-" + rid[:12],
                validation="pass",
                row_checks=checks,
                max_residual=max(c["violation"] for c in checks),
                unit_residuals=[
                    metric(
                        "residual",
                        max(c["violation"] for c in checks if c["unit"] == u),
                        u,
                    )
                    for u in sorted({c["unit"] for c in checks})
                ],
                financials=[
                    metric("cost", p["cost_EGP"], "EGP"),
                    metric("saving", p["net_saving_EGP"], "EGP"),
                ],
                environment=[metric("footprint", p["kgCO2e"], "kgCO2e")],
                subproblem_witnesses=["prebooked-lanes"],
                checks=[
                    dict(
                        rule_id="source-replay",
                        verdict="pass",
                        reason="Recomputed stock, yield, demand, trips and both party floors",
                        source_refs=["model-" + rid[:12]],
                    )
                ],
            ),
            vref,
        )
        bref = "all-virgin"
        footprint = demand * b["virgin_kgco2e_per_t"]
        record(
            trace,
            "H08",
            "ScenarioComparison",
            dict(
                baseline_id=bref,
                functional_unit=f"{demand:g} dry tonnes delivered",
                plan_refs=[vref, bref],
                metrics=[
                    dict(
                        plan_ref=vref,
                        metrics=[
                            metric("cost", p["cost_EGP"], "EGP"),
                            metric("footprint", p["kgCO2e"], "kgCO2e"),
                        ],
                        status=r["status"],
                    ),
                    dict(
                        plan_ref=bref,
                        metrics=[
                            metric("cost", demand * b["virgin_cost_per_t"], "EGP"),
                            metric("footprint", footprint, "kgCO2e"),
                        ],
                        status="infeasible"
                        if s["emissions_cap_kg"] is not None
                        and footprint > s["emissions_cap_kg"]
                        else "feasible",
                    ),
                ],
                non_dominated=[vref],
                preference="minimum-external-cost",
                selected_id=vref,
                limitations=["Synthetic baseline and quoted prebooked lanes."],
            ),
            "comparison-" + rid[:12],
        )
        notes = {
            "mathematical": (
                "checked",
                "Solver status, bound, gap and row activities captured.",
            ),
            "technical": (
                "checked",
                "Cotton interval, basis, evidence expiry and sorting yield replayed.",
            ),
            "financial": ("checked", "Buyer and supplier floors evaluated separately."),
            "logistics": (
                "checked",
                "Quoted payload and delivery windows checked for this one-day model.",
            ),
            "environmental": (
                "conditional",
                "Illustrative emission factors and virgin baseline.",
            ),
            "regulatory": (
                "conditional",
                "No jurisdictional permits or chain-of-custody approvals supplied.",
            ),
            "risk": (
                "conditional",
                "No measured probability or factory performance history.",
            ),
            "traceability": (
                "checked",
                "Versioned scope, instance fingerprint and contract digests.",
            ),
            "execution": (
                "conditional",
                "Manual approval and real counterparty confirmation required.",
            ),
        }
        record(
            trace,
            "H09",
            "DecisionCertificate",
            dict(
                instance_id=i,
                plan_ref=vref,
                scenario_ref="comparison-" + rid[:12],
                scope_hash=rid,
                status=r["status"],
                bound=r["best_bound"],
                gap=r["relative_gap"],
                evidence_sections=[
                    dict(kind=k, status=v[0], refs=[vref], detail=v[1])
                    for k, v in notes.items()
                ],
                selection_reason="Minimum external cost within the authorized scenario and quoted inputs.",
                exclusions=[g["option"] for g in gates if g["verdict"] != "pass"],
                approval_state="proposed",
                valid_until=min(
                    [lot["valid_until"] for lot in d["lots"].values()]
                    + ["2026-12-10T00:00:00Z"]
                ),
            ),
        )

    if solved["has_incumbent"]:
        certify()
    result = r
    return dict(
        data_class="synthetic",
        as_of=clock,
        scenario=scenario,
        baseline=d["baseline"],
        demand_t=d["buyer"]["required_output_t"],
        gates=gates,
        result=result,
        trace=trace,
    )
