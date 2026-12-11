"""Scoped search, material quality, process paths, logistics and economics."""

import math
from collections import deque
from .base import need, bound, ref, rev, active, ts, worst, check, AwaitingInput


def O02(p, c):
    s = need(p, "NetworkSlice")
    visible = {n["id"] for n in s["allowed_nodes"]}
    market = [
        v
        for v in bound(c, "market_book")
        if v["public_listing_id"] in visible
        and v["status"] == "active"
        and active(v["window"], c)
    ]
    links = {
        (r["input_concept"], r["output_concept"])
        for pack in p.get("RulePack", [])
        for r in pack["recipes"]
    }
    pairs = sorted(
        (
            o["public_listing_id"],
            d["public_listing_id"],
            o["material_id"] == d["material_id"],
        )
        for o in market
        for d in market
        if o["side"] == "offer"
        and d["side"] == "demand"
        and o["public_entity_id"] != d["public_entity_id"]
        and (
            o["material_id"] == d["material_id"]
            or (o["material_id"], d["material_id"]) in links
        )
    )
    if not pairs:
        raise AwaitingInput("No rule-supported opportunity within authorized slice")
    o, d, exact = pairs[c.get("pair_index", 0)]
    return dict(
        offer_id=o,
        demand_id=d,
        method="rule",
        score=None,
        index_rev=s["snapshot_id"],
        reason_ids=["same-concept" if exact else "published-recipe"],
    )


def M06(p, c):
    v = need(p, "EmbeddingVector")
    a = need(p, "PolicyDecision")
    if (
        not a["allow"]
        or a["action"] != "search"
        or a["epoch"] != c["epoch"]
        or a["purpose"] != c["purpose"]
        or ts(a["valid_until"]) <= ts(c["clock"])
        or ts(v["expires_at"]) <= ts(c["clock"])
    ):
        raise AwaitingInput("Vector search denied")

    def norm(x):
        return math.sqrt(sum(i * i for i in x))

    scored = []
    for item in bound(c, "vector_index"):
        if (
            item["scope_partition"] != v["scope_partition"]
            or item["model_revision"] != v["model_revision"]
            or ts(item["expires_at"]) <= ts(c["clock"])
            or item["text_id"] == v["text_id"]
        ):
            continue
        den = norm(v["vector"]) * norm(item["vector"])
        if den:
            scored.append(
                (
                    sum(a * b for a, b in zip(v["vector"], item["vector"])) / den,
                    item["text_id"],
                )
            )
    if not scored:
        raise AwaitingInput("No authorized indexed target")
    score, d = max(scored)
    return dict(
        offer_id=v["text_id"],
        demand_id=d,
        method="dense",
        score=score,
        index_rev=v["model_revision"],
        reason_ids=["cosine"],
    )


def O18(p, c):
    s = need(p, "NetworkSlice")
    vocab = bound(c, "token_vocabulary")
    texts = bound(c, "public_text")
    ids = []
    rows = []
    masks = []
    cuts = []
    limit = c.get("max_tokens", 64)
    for n in s["allowed_nodes"]:
        if n["id"] not in texts:
            continue
        words = texts[n["id"]].casefold().split()
        r = [vocab.get(w, vocab["[UNK]"]) for w in words[:limit]]
        ids.append(n["id"])
        rows.append(r)
        masks.append([1] * len(r))
        cuts.append(len(words) > limit)
    if not ids:
        raise AwaitingInput("No approved text in slice")
    return dict(
        text_ids=ids,
        token_ids=rows,
        attention_masks=masks,
        truncated=cuts,
        tokenizer_revision=bound(c, "tokenizer_revision"),
    )


def O05(p, c):
    hits = p.get("OpportunityHit", [])
    pairs = sorted({(v["offer_id"], v["demand_id"]) for v in hits})
    if not pairs:
        raise AwaitingInput("No candidate hits")
    o, d = pairs[c.get("pair_index", 0)]
    match = [v for v in hits if (v["offer_id"], v["demand_id"]) == (o, d)]
    return dict(
        offer=rev(o),
        demand=rev(d),
        hit_refs=sorted({ref(v) for v in match}),
        search_policy="scoped-dedup-v1",
        depth_limit=c.get("depth_limit", 2),
        top_k=c.get("top_k"),
    )


def assess(p, c, stage=False):
    head = need(p, "PassportHead")
    pack = need(p, "RulePack")
    pid = need(p, "ProcessPath")["pair_id"] if stage else ref(need(p, "PairCandidate"))
    assays = bound(c, "stage_assays") if stage else head["assays"]
    results = []
    for r in pack["rules"]:
        if not r["mandatory"]:
            continue
        matching = [
            a
            for a in assays
            if a["analyte"] == r["subject_property"]
            and a["result"]["unit"] == r["unit"]
            and a["result"]["basis"] == r["basis"]
            and a["method_id"] in r["allowed_methods"]
            and ts(a["valid_until"]) > ts(c["clock"])
        ]
        verdict = "hold"
        why = "Missing current assay with matching method, unit and basis"
        if (
            not active(r["validity"], c)
            or not active(pack["effective"], c)
            or not active(head["validity"], c)
            or head["status"] in ("withdrawn", "superseded")
        ):
            why = "Rule, pack or passport unavailable"
        elif not matching and r["action_on_missing"] == "fail":
            verdict = "fail"
        elif matching:
            states = []
            for a in matching:
                m = a["result"]
                lo = m["lower"] if m["lower"] is not None else m["value"]
                hi = m["upper"] if m["upper"] is not None else m["value"]
                if lo is None or hi is None:
                    states.append("hold")
                    continue
                if (r["min"] is not None and hi < r["min"]) or (
                    r["max"] is not None and lo > r["max"]
                ):
                    states.append("fail")
                elif (r["min"] is None or lo >= r["min"]) and (
                    r["max"] is None or hi <= r["max"]
                ):
                    states.append("pass")
                else:
                    states.append("hold")
            verdict = worst(states)
            why = "Compared the entire assay interval with the signed specification"
        results.append(check(r["id"], verdict, why, [ref(head), ref(pack)]))
    if not results:
        results = [
            check(
                "specification",
                "hold",
                "No mandatory specification rows supplied",
                [ref(pack)],
            )
        ]
    if stage and not need(p, "ProviderCandidates")["provider_ids"]:
        results.append(check("service", "hold", "No verified provider", []))
    return dict(
        pair_id=pid,
        path_id=need(p, "ProcessPath")["path_id"] if stage else "direct-" + pid,
        stage_id=c.get("stage_id") if stage else None,
        verdict=worst([r["verdict"] for r in results]),
        rule_results=results,
        passport_rev=head["passport_rev"],
        pack_rev=pack["revision"],
        valid_until=min([head["validity"]["end"], pack["effective"]["end"]], key=ts),
    )


def O06(p, c):
    return assess(p, c)


def O09(p, c):
    return assess(p, c, True)


def O07(p, c):
    pair = need(p, "PairCandidate")
    pack = need(p, "RulePack")
    start, end = bound(c, "material_pair")
    queue = deque([(start, [], [start])])
    depth = min(pair["depth_limit"], 6)
    while queue:
        material, steps, states = queue.popleft()
        if material == end and steps:
            return dict(
                pair_id=ref(pair),
                path_id=ref([pair, steps]),
                steps=steps,
                material_states=states,
                validity=pack["effective"],
                search_depth=len(steps),
            )
        if len(steps) >= depth:
            continue
        for r in sorted(pack["recipes"], key=lambda v: v["id"]):
            if r["input_concept"] != material or r["output_concept"] in states:
                continue
            params = c.get("recipe_resources", {}).get(r["id"])
            if not params:
                continue
            step = dict(
                stage_id=r["id"],
                in_material=material,
                out_material=r["output_concept"],
                yield_low=r["yield_low"],
                yield_high=r["yield_high"],
                residual_material=r["residual_id"],
                resource_class=params["class"],
                duration_min=params["minutes"],
            )
            queue.append(
                (r["output_concept"], steps + [step], states + [r["output_concept"]])
            )
    raise AwaitingInput("No qualified process path within depth limit")


def O08(p, c):
    path = need(p, "ProcessPath")
    s = need(p, "NetworkSlice")
    step = path["steps"][c.get("stage_index", 0)]
    ids = {n["id"] for n in s["allowed_nodes"]}
    choices = [
        v
        for v in p.get("CapabilityIndex", [])
        if v["public_entity_id"] in ids
        and active(v["validity"], c)
        and v["resource"]["type"] == step["resource_class"]
        and v["attestations"]
    ]
    return dict(
        path_id=path["path_id"],
        stage_id=step["stage_id"],
        provider_ids=[v["public_entity_id"] for v in choices],
        resource_ids=[v["resource"]["resource_alias"] for v in choices],
        qualification_refs=[a["alias"] for v in choices for a in v["attestations"]],
        snapshot_id=s["snapshot_id"],
    )


def O10(p, c):
    path = need(p, "ProcessPath")
    picks = []
    resources = []
    quotes = []
    for s in path["steps"]:
        v = next(
            (
                x
                for x in p.get("ProviderCandidates", [])
                if x["path_id"] == path["path_id"]
                and x["stage_id"] == s["stage_id"]
                and x["provider_ids"]
                and x["resource_ids"]
            ),
            None,
        )
        if not v:
            raise AwaitingInput("Missing stage provider")
        alias = v["provider_ids"][0]
        quote = bound(c, "provider_quotes").get(alias)
        if not quote:
            raise AwaitingInput("Missing stage quote")
        picks.append(alias)
        quotes.append(quote)
        resources.append(
            dict(
                resource_id=v["resource_ids"][0],
                period_id=c["clock"],
                coefficient=1,
                unit="t",
                basis="per_input_t",
            )
        )
    return dict(
        path_id=path["path_id"],
        option_id=ref([picks, path]),
        provider_aliases=picks,
        resources=resources,
        stages=path["steps"],
        quote_refs=quotes,
        validity=path["validity"],
    )


def O11(p, c):
    a = need(p, "CompatibilityAssessment")
    pair = bound(c, "pair")
    if a["verdict"] != "pass" or ts(a["valid_until"]) <= ts(c["clock"]):
        raise AwaitingInput("Technical pass required")
    opts = [
        s
        for s in p.get("ServiceOption", [])
        if s["path_id"] == a["path_id"] and active(s["validity"], c)
    ]
    if a["stage_id"] and not opts:
        raise AwaitingInput("Missing service option")
    service = opts[0] if opts else None
    return dict(
        candidate_id=ref([pair, a, service]),
        offer=pair["offer"],
        demand=pair["demand"],
        path_id=a["path_id"],
        service_option=service["option_id"] if service else None,
        technical_pass_ref=ref(a),
        yield_ratio=math.prod(x["yield_low"] for x in service["stages"])
        if service
        else 1,
        proof_refs=[ref(a)] + ([ref(service)] if service else []),
        validity={"start": c["clock"], "end": a["valid_until"]},
    )


def O12(p, c):
    x = need(p, "CandidateMatch")
    occ = dict(
        resource_id=x["offer"]["id"],
        period_id=c["clock"],
        coefficient=1,
        unit="t",
        basis="per_input_t",
    )
    service = [
        u
        for o in p.get("ServiceOption", [])
        if o["option_id"] == x["service_option"]
        for u in o["resources"]
    ]
    return dict(
        candidate_id=x["candidate_id"],
        coefficients=[occ] + service,
        stock_ref=x["offer"]["id"],
        demand_ref=x["demand"]["id"],
        snapshot_id=bound(c, "snapshot_id"),
    )


def O13(p, c):
    m = need(p, "CandidateMatch")
    q = bound(c, "quotes")[m["path_id"]]
    cash = []
    for a in q["party_lines"]:
        gain = a["baseline_cost"] - a["switch_cost"] + a["transfer_net"]
        cash.append(dict(a, benefit=gain))
    if abs(sum(a["transfer_net"] for a in cash)) > 1e-7:
        raise ValueError("Internal cash transfers do not balance")
    return dict(
        candidate_id=m["candidate_id"],
        currency=q["currency"],
        price_date=q["date"],
        per_input_t_external_cost=q["variable"],
        fixed_external_cost=q["fixed"],
        cashflows=cash,
        baseline_id=q["baseline_id"],
        terms_refs=[q["ref"]],
    )


def O14(p, c):
    m = need(p, "CandidateMatch")
    s = need(p, "NetworkSlice")
    lane = bound(c, "lanes")[m["path_id"]]
    visible = {n["id"] for n in s["allowed_nodes"]}
    if not {lane["from_alias"], lane["to_alias"]} <= visible or not active(
        lane["window"], c
    ):
        raise AwaitingInput("Lane outside scope or expired")
    return lane


def O15(p, c):
    m = need(p, "CandidateMatch")
    lanes = p.get("LaneOption", [])
    if not lanes or any(
        a["to_alias"] != b["from_alias"] for a, b in zip(lanes, lanes[1:])
    ):
        raise AwaitingInput("A continuous ordered set of legs is required")
    quote = bound(c, "route_quote")
    return dict(
        route_id=ref(lanes),
        candidate_id=m["candidate_id"],
        ordered_legs=[l["lane_id"] for l in lanes],
        pickup_window=lanes[0]["window"],
        delivery_window=lanes[-1]["window"],
        resource_use=quote["usage"],
        load_cap_t=quote["payload"],
        fixed_cost=quote["fixed"],
        currency=quote["currency"],
        validity=m["validity"],
    )


def O17(p, c):
    route = need(p, "RouteOption")
    params = bound(c, "scenario_parameters")
    s = [
        dict(id=r["id"], weight=None, mode=r["mode"], values=r["values"])
        for r in params
    ]
    if not s:
        raise AwaitingInput("At least one declared scenario required")
    return dict(
        set_id=ref([route, s]),
        mode="stress" if any(r["mode"] == "stress" for r in s) else "nominal",
        scenarios=s,
        dependence_method="declared-scenarios",
        baseline_id=bound(c, "baseline_id"),
    )
