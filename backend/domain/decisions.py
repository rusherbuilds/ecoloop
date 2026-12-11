"""Optimization boundaries, independent verification, decision memory and learning."""

from datetime import timedelta
from .base import (
    need,
    bound,
    ref,
    rev,
    ts,
    active,
    worst,
    check,
    AwaitingInput,
    digest,
    verified_envelope,
)
from ..planning import metric


def H00(p, c):
    m = need(p, "CandidateMatch")
    a = need(p, "PolicyDecision")
    eco = need(p, "PartyEconomics")
    use = need(p, "ResourceIncidence")
    route = need(p, "RouteOption")
    sc = need(p, "ScenarioSet")
    tests = [
        (
            "current-scope",
            a["allow"]
            and a["action"] == "solve"
            and a["epoch"] == c["epoch"]
            and ts(a["valid_until"]) > ts(c["clock"]),
        ),
        (
            "candidate",
            all(x["candidate_id"] == m["candidate_id"] for x in [eco, use, route]),
        ),
        ("technical", bool(m["technical_pass_ref"]) and active(m["validity"], c)),
        (
            "party-floors",
            bool(eco["cashflows"])
            and all(f["benefit"] >= f["floor"] for f in eco["cashflows"]),
        ),
        ("transport", route["load_cap_t"] > 0 and active(route["validity"], c)),
    ]
    checks = [check(k, "pass" if v else "fail", k, [ref(m)]) for k, v in tests]
    return dict(
        candidate_ref=m["candidate_id"],
        eligibility=worst([r["verdict"] for r in checks]),
        snapshot_id=use["snapshot_id"],
        inputs=[rev(ref(x)) for x in (m, a, eco, use, route, sc)],
        policy_epoch=c["epoch"],
        rule_results=checks,
        expires_at=min(
            [m["validity"]["end"], a["valid_until"], route["validity"]["end"]], key=ts
        ),
        scenario_set=sc["set_id"],
    )


def H01(p, c):
    passed = [
        v
        for v in p.get("QualifiedCandidate", [])
        if v["eligibility"] == "pass"
        and v["policy_epoch"] == c["epoch"]
        and ts(v["expires_at"]) > ts(c["clock"])
    ]
    inputs = bound(c, "economic_inputs")
    demands = bound(c, "demand_limits")
    stocks = bound(c, "stock_limits")
    variables = []
    rows = []
    cost = []
    stockterms = {k: [] for k in stocks}
    demandterms = {k: [] for k in demands}

    def term(var, k):
        return dict(var=var, coefficient=k)

    def row(id, lo, hi, unit, terms_):
        return dict(
            id=id,
            lower=lo,
            upper=hi,
            unit=unit,
            terms=terms_,
            source_refs=[bound(c, "snapshot_id")],
        )

    for q in passed:
        k = q["candidate_ref"]
        v = inputs.get(k)
        if (
            not v
            or q["snapshot_id"] != c["snapshot_id"]
            or any(v[a] < 0 for a in ("stock", "quoted_payload", "fixed", "yield"))
        ):
            raise ValueError("Candidate economics are missing or outside snapshot")
        x = "mass-" + k
        b = "trip-" + k
        variables.extend(
            [
                dict(
                    id=x,
                    domain="continuous",
                    lower=0,
                    upper=v["stock"],
                    unit="t",
                    role="mass",
                    resource_ref=v["lot"],
                ),
                dict(
                    id=b,
                    domain="binary",
                    lower=0,
                    upper=1,
                    unit="trip",
                    role="dispatch",
                    resource_ref=k,
                ),
            ]
        )
        cost.extend([term(x, v["variable"]), term(b, v["fixed"])])
        rows.append(
            row(
                "payload-" + k,
                None,
                0,
                "t",
                [term(x, 1), term(b, -v["quoted_payload"])],
            )
        )
        stockterms[v["lot"]].append(term(x, 1))
        demandterms[v["demand"]].append(term(x, v["yield"]))
    if not variables:
        raise AwaitingInput("No current qualified candidates")
    rows.extend(
        row("stock-" + k, None, cap, "t", stockterms[k]) for k, cap in stocks.items()
    )
    rows.extend(
        row("demand-" + k, amount, amount, "t", demandterms[k])
        for k, amount in demands.items()
    )
    for cut in p.get("RepairCut", []):
        if cut["kind"] == "proven_cut" and cut["proof_ref"] in c.get(
            "accepted_cut_proofs", []
        ):
            rows.append(cut["row"])
    return dict(
        instance_id=ref([variables, rows, cost]),
        scenario_id=bound(c, "scenario_id"),
        scope_hash=digest([c["epoch"], passed, inputs, rows]),
        variables=variables,
        rows=rows,
        objectives=[
            dict(id="external-cost", sense="min", unit="EGP", constant=0, terms=cost)
        ],
        epsilon_limits=[],
        currency="EGP",
        candidate_refs=[rev(q["candidate_ref"]) for q in passed],
        all_inputs=[r for q in passed for r in q["inputs"]],
        route_mode="certified_lanes",
        solver_family="MILP",
    )


def H05(p, c):
    facts = [x for k in ("ScheduleResult", "RouteResult") for x in p.get(k, [])]
    if not facts or all(x["has_incumbent"] for x in facts):
        raise AwaitingInput("No failed subproblem for repair")
    failed = next(x for x in facts if not x["has_incumbent"])
    return dict(
        instance_id=failed["instance_id"],
        kind="retry",
        row=None,
        proof_ref=None,
        reason="Subproblem has no incumbent; no valid master cut has been proved.",
        iteration=c.get("iteration", 1),
    )


def H07(p, c):
    model = need(p, "OptimizationInput")
    r = need(p, "OptimizationResult")
    vals = {v["var"]: v["value"] for v in r["values"]}
    variables = {v["id"]: v for v in model["variables"]}
    if (
        not r["has_incumbent"]
        or r["scope_hash"] != model["scope_hash"]
        or r["instance_id"] != model["instance_id"]
        or set(vals) != set(variables)
        or len(vals) != len(r["values"])
    ):
        raise AwaitingInput("Missing or mismatched incumbent")
    checks = []

    def add(k, v, lo, hi, u):
        checks.append(
            dict(
                id=k,
                activity=float(v),
                lower=lo,
                upper=hi,
                violation=float(
                    max(
                        0,
                        lo - v if lo is not None else 0,
                        v - hi if hi is not None else 0,
                    )
                ),
                unit=u,
            )
        )

    def lin(terms):
        return sum(vals[t["var"]] * t["coefficient"] for t in terms)

    for k, v in variables.items():
        add("bound-" + k, vals[k], v["lower"], v["upper"], v["unit"])
        if v["domain"] != "continuous":
            add("integrality-" + k, abs(vals[k] - round(vals[k])), 0, 0, v["unit"])
        if v["domain"] == "binary":
            add("binary-" + k, vals[k], 0, 1, v["unit"])
    for line in model["rows"]:
        add(line["id"], lin(line["terms"]), line["lower"], line["upper"], line["unit"])
    objectives = {o["id"]: o for o in model["objectives"]}
    for eps in model["epsilon_limits"]:
        o = objectives[eps["objective_id"]]
        add(
            "epsilon-" + o["id"],
            lin(o["terms"]) + o["constant"],
            eps["lower"],
            eps["upper"],
            o["unit"],
        )
    obj = model["objectives"][0]
    add(
        "replayed-objective",
        lin(obj["terms"]) + obj["constant"],
        r["objective"],
        r["objective"],
        obj["unit"],
    )
    witnesses = [
        x
        for f in ("ScheduleResult", "RouteResult")
        for x in p.get(f, [])
        if x["instance_id"] == r["instance_id"] and x["has_incumbent"]
    ]
    residual = max(v["violation"] for v in checks)
    v = (
        "fail"
        if residual > 1e-7
        else "hold"
        if model["route_mode"] == "detailed"
        and len({x["solver"] for x in witnesses}) < 2
        else "pass"
    )
    return dict(
        instance_id=r["instance_id"],
        result_ref=ref(r),
        validation=v,
        row_checks=checks,
        max_residual=residual,
        unit_residuals=[
            metric(
                "max-residual", max(x["violation"] for x in checks if x["unit"] == u), u
            )
            for u in sorted({x["unit"] for x in checks})
        ],
        financials=[metric("cost", r["objective"], obj["unit"])]
        if obj["unit"] == "EGP"
        else [],
        environment=c.get("environment_metrics", []),
        subproblem_witnesses=[ref(x) for x in witnesses],
        checks=[
            check(
                "replay",
                v,
                "Rechecked variable domains, rows, objective and required subproblems",
                [ref(model), ref(r)],
            )
        ],
    )


def H08(p, c):
    plans = [x for x in p.get("ValidatedPlan", []) if x["validation"] == "pass"]
    if not plans:
        raise AwaitingInput("No validated plan")
    metrics = []
    pairs = []
    for x in plans:
        fs = x["financials"] + x["environment"]
        items = {v["name"]: v["value"] for v in fs}
        if "cost" not in items:
            raise AwaitingInput("Comparable financial objective required")
        metrics.append(dict(plan_ref=ref(x), metrics=fs, status="feasible"))
        pairs.append((ref(x), items["cost"], items.get("footprint")))
    comparable = len({q[2] is None for q in pairs}) == 1
    if not comparable:
        raise AwaitingInput("Mixed availability of environmental metrics")
    frontier = [
        i
        for i, a, b in pairs
        if not any(
            x <= a and (b is None or y <= b) and (x < a or (b is not None and y < b))
            for _, x, y in pairs
        )
    ]
    selected = min(pairs, key=lambda q: (q[1], q[2] if q[2] is not None else 0, q[0]))[
        0
    ]
    return dict(
        baseline_id=bound(c, "baseline_id"),
        functional_unit=bound(c, "functional_unit"),
        plan_refs=[ref(x) for x in plans],
        metrics=metrics,
        non_dominated=frontier,
        preference="minimize-cost",
        selected_id=selected,
        limitations=[
            "Comparison applies only to the supplied common service and baseline."
        ],
    )


def H09(p, c):
    comp = need(p, "ScenarioComparison")
    w = bound(c, "certificate_witnesses")
    if comp["selected_id"] != w["validated_ref"] or not comp["selected_id"]:
        raise AwaitingInput("Selected plan and witness mismatch")
    sections = w["sections"]
    if any(i["status"] == "failed" for i in sections):
        raise AwaitingInput("Certificate contains a failed evidence dimension")
    return dict(
        instance_id=w["instance"],
        plan_ref=w["validated_ref"],
        scenario_ref=ref(comp),
        scope_hash=w["scope_hash"],
        status=w["status"],
        bound=w.get("bound"),
        gap=w.get("gap"),
        evidence_sections=sections,
        selection_reason=comp["preference"],
        exclusions=w["exclusions"],
        approval_state="proposed",
        valid_until=c["until"],
    )


def H10(p, c):
    cert = need(p, "DecisionCertificate")
    approval = need(p, "DecisionApproval")
    a = need(p, "PolicyDecision")
    if (
        approval["certificate_hash"] != digest(cert)
        or not a["allow"]
        or a["action"] != "reserve"
        or a["request_hash"] != digest(cert)
        or a["epoch"] != c["epoch"]
        or min(
            ts(cert["valid_until"]), ts(approval["expires_at"]), ts(a["valid_until"])
        )
        <= ts(c["clock"])
    ):
        raise AwaitingInput(
            "Fresh approved certificate and reserve permission required"
        )
    if approval["decision"] == "decline":
        return dict(
            certificate_ref=ref(cert),
            reservation_id=ref(approval),
            status="declined",
            resource_versions=[],
            expires_at=cert["valid_until"],
            idempotency_key=digest([cert, approval]),
        )
    receipt = bound(c, "reservation_service")(cert, approval)
    return dict(
        certificate_ref=ref(cert),
        reservation_id=receipt["id"],
        status=receipt["status"],
        resource_versions=receipt["resources"],
        expires_at=cert["valid_until"],
        idempotency_key=digest([cert, approval]),
    )


def M03(p, c):
    e, x = verified_envelope(p, c, "outcome")
    return dict(
        history_id=ref(e),
        as_of=c["clock"],
        permitted_events=[x["event"]],
        training_grant_refs=c.get("training_grants", []),
        epoch=c["epoch"],
    )


def M04(p, c):
    cert = need(p, "DecisionCertificate")
    return dict(
        decision_id=ref(cert),
        certificate_ref=ref(cert),
        instance_ref=cert["instance_id"],
        artifact_hashes=[digest(cert)],
        reservation_refs=[
            r["reservation_id"]
            for r in p.get("ReservationResult", [])
            if r["certificate_ref"] == ref(cert)
        ],
        scope_id=c["site"],
        access_until=cert["valid_until"],
    )


def M05(p, c):
    r = need(p, "ModelRelease")
    if r["scope_id"] != c["site"] or r["artifact_hash"] not in bound(
        c, "known_artifact_hashes"
    ):
        raise AwaitingInput("Artifact unavailable in this scope")
    return dict(r)


def L01(p, c):
    e = need(p, "ExecutionObservation")
    return dict(
        scope="factory",
        task=c.get("target", "mass"),
        decision_or_prediction_ref=e.get("decision_id")
        or ref(need(p, "SupplyForecast")),
        actual_ref=e["event_id"],
        label_state="censored"
        if e["verification"] == "rejected"
        else e["verification"],
        values=e["actuals"],
        event_time=bound(c, "event_time"),
        known_at=c["clock"],
        grant_ref=c.get("training_grant"),
    )


def L02(p, c):
    h = need(p, "OutcomeHistory")
    d = need(p, "HistoricalDecision")
    a = need(p, "PolicyDecision")
    if (
        not a["allow"]
        or a["action"] != "train"
        or a["epoch"] != c["epoch"]
        or a["grant_id"] not in h["training_grant_refs"]
    ):
        raise AwaitingInput("Separate scoped training permission required")
    e = next(
        (x for x in h["permitted_events"] if x["decision_alias"] == d["decision_id"]),
        None,
    )
    if not e:
        raise AwaitingInput("No realized outcome for this decision")
    facts = [
        dict(
            attribute=m["attribute"],
            subject_id=e["lot_alias"] or e["event_alias"],
            measurement=dict(
                state="observed",
                value=m["value"],
                lower=None,
                upper=None,
                unit=m["unit"],
                basis=m["basis"],
                missing_reason=None,
                method_ref=None,
            ),
            evidence_refs=[m["source_attestation"]],
        )
        for m in e["measures"]
        if m["value"] is not None and m["source_attestation"]
    ]
    return dict(
        scope="network",
        task="material-outcome",
        decision_or_prediction_ref=d["decision_id"],
        actual_ref=e["event_alias"],
        label_state=e["state"],
        values=facts,
        event_time=e["event_time"],
        known_at=c["clock"],
        grant_ref=a["grant_id"],
    )


def L03(p, c):
    a = need(p, "PolicyDecision")
    if (
        not a["allow"]
        or a["action"] != "train"
        or a["epoch"] != c["epoch"]
        or ts(a["valid_until"]) <= ts(c["clock"])
    ):
        raise AwaitingInput("Valid training grant required")
    data = sorted(
        [
            x
            for x in p.get("LearningFeedbackRecord", [])
            if x["grant_ref"] == a["grant_id"]
            and x["label_state"] == "verified"
            and max(ts(x["known_at"]), ts(x["event_time"])) <= ts(c["clock"])
        ],
        key=lambda x: (ts(x["event_time"]), ref(x)),
    )
    if len(data) < 5:
        raise AwaitingInput("At least five verified examples required")
    n = len(data)
    i = int(n * 0.6)
    j = int(n * 0.8)
    days = c.get("purge_days", 0)
    gap = timedelta(days=days)
    tr = [
        ref(x)
        for x in data[:i]
        if ts(x["event_time"]) + gap < ts(data[i]["event_time"])
    ]
    cal = [
        ref(x)
        for x in data[i:j]
        if ts(x["event_time"]) + gap < ts(data[j]["event_time"])
    ]
    if not tr or not cal:
        raise AwaitingInput("Purge gap leaves an empty partition")
    return dict(
        scope_id=c["site"],
        snapshot_hash=digest(data),
        train_refs=tr,
        calibration_refs=cal,
        holdout_refs=[ref(x) for x in data[j:]],
        cutoff=c["clock"],
        purge_days=days,
        feature_rev="v1",
        rights_epoch=c["epoch"],
    )


def L06(p, c):
    m = need(p, "ModelCandidate")
    split = need(p, "TrainingSplit")
    ev = bound(c, "evaluation_measurements")
    if (
        m["scope_id"] != split["scope_id"]
        or m["split_ref"] != ref(split)
        or not split["holdout_refs"]
        or ev["candidate_hash"] != m["artifact_hash"]
    ):
        raise AwaitingInput("Independent holdout evidence missing")
    failed = sum(x["value"] > x["limit"] for x in ev["checks"])
    return dict(
        candidate_hash=m["artifact_hash"],
        scope_id=m["scope_id"],
        holdout_ref=ref(split["holdout_refs"]),
        metrics=[metric(v["name"], v["value"], v["unit"]) for v in ev["checks"]],
        hard_failures=failed,
        decision="fail" if failed else "pass" if ev["checks"] else "hold",
        review_evidence=ev["refs"],
    )


def L07(p, c):
    e = need(p, "EvaluationReport")
    a = bound(c, "promotion_approval")
    if (
        e["decision"] != "pass"
        or e["hard_failures"]
        or a["evaluation"] != ref(e)
        or a["scope"] != e["scope_id"]
    ):
        raise AwaitingInput(
            "Promotion requires passing independent evaluation and matching human approval"
        )
    return dict(
        artifact_hash=e["candidate_hash"],
        task=a["task"],
        scope_id=a["scope"],
        release_id=ref([e, a]),
        state="active",
        prior_release=a.get("prior"),
        evaluation_ref=ref(e),
        approver_ref=a["actor"],
        feature_rev=a["feature_rev"],
    )
