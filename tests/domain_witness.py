"""One typed synthetic invocation per deterministic component. No external service or plant credentials."""

from datetime import datetime, timedelta
from backend.catalog import NODES, VALIDATOR
from backend.workflow import implementations, site_context, sample_batch, mapping
from backend.domain.base import ref, rev, measure, window, digest
from backend.publication import FIELDS
from backend.solver_examples import example, invoke


def replay():
    c = site_context("nile", links={"A": ["A"]})
    c.update(
        actor="user",
        public_aliases={"A": "A"},
        issuer_alias="nile",
        version=1,
        signing_key=b"synthetic-test-authority",
        snapshot_id="snap",
        baseline_id="virgin",
        functional_unit="4 dry tonnes",
    )
    w = window(c)
    clock = c["clock"]
    done = {}
    fns = implementations()

    def run(k, **ports):
        vals = {name: v if isinstance(v, list) else [v] for name, v in ports.items()}
        for name, items in vals.items():
            if name not in {x["contract"] for x in NODES[k]["inputs"]}:
                raise AssertionError((k, "undeclared input", name))
            for item in items:
                VALIDATOR.validate(name, item)
        try:
            d = fns[k](vals, c)
            VALIDATOR.validate(NODES[k]["contract"], d)
            done[k] = d
            return d
        except Exception as e:
            raise AssertionError(k + " " + str(e)) from e

    def signed_change(kind, obj):
        change = dict(
            change_id="revision-" + kind,
            kind=kind,
            owner_id="nile",
            effective=w,
            source_ref="change-" + kind,
            approval_ref="steward-approved",
        )
        c.setdefault("steward_changes", {})[change["source_ref"]] = dict(
            obj, owner="nile", approval="steward-approved"
        )
        return change

    raw = run("A01", SourceBatch=sample_batch("nile"))
    evid = run("M01", RawExtractionResult=raw)
    m = run(
        "T01",
        ReferenceChange=signed_change(
            "mapping", dict(namespace="factory", rows=mapping(c)["attribute_map"])
        ),
    )
    obs = run("N01", EvidenceRecord=evid, TermMapping=m)
    normal = run("N02", MappedObservation=obs, TermMapping=m)
    linked = run("N03", NormalizedIndustrialRecord=normal)
    f1 = run("V01", LinkedRecord=linked)
    f2 = run("V02", LinkedRecord=linked)
    fact = run("V03", LinkedRecord=linked, ValidationFinding=[f1, f2])
    run("V04", ValidatedMaterialRecord=dict(fact, verdict="hold"))
    manual = dict(
        subject_id="A",
        attribute="mass",
        measurement=measure(6),
        actor_id="user",
        reason="scale reading",
    )
    run("A06", OperatorEntry=manual)
    box = dict(x=0, y=0, width=90, height=120)
    c.update(
        document_digest=digest("synthetic-pdf"),
        document_region=dict(page=1, kind="native", box=box, content_ref="page-one"),
    )
    page = run(
        "A02",
        DocumentObject=dict(
            object_ref="doc",
            mime_type="application/pdf",
            sha256=c["document_digest"],
            pages=1,
            scope_id="nile",
        ),
    )
    c["native_spans"] = {
        "page-one": [
            dict(
                text="6", box=box, raw_ocr_score=None, direction="ltr", span_id="span-1"
            )
        ]
    }
    spans = run("A03", DocumentPage=page)
    c["line_boxes"] = [box]
    run("A07", DocumentPage=dict(page, kind="raster"))
    c["document_field"] = dict(
        span_ids=["span-1"], subject="A", attribute="mass", unit="t", time=clock
    )
    run("A05", TextSpanSet=spans)
    ont = run(
        "T02",
        ReferenceChange=signed_change(
            "concept",
            dict(
                concepts=[
                    dict(id=k, kind="material", labels=[dict(lang="en", label=k)])
                    for k in ("cotton", "sorted-cotton")
                ],
                relations=[],
            ),
        ),
    )
    rule = dict(
        id="min-cotton",
        subject_property="cotton_fraction",
        min=0.95,
        max=1,
        unit="1",
        basis="dry",
        allowed_methods=["LAB-Q1"],
        mandatory=True,
        action_on_missing="hold",
        owner="buyer",
        validity=w,
    )
    recipe = dict(
        id="sort",
        input_concept="cotton",
        output_concept="sorted-cotton",
        yield_low=0.8,
        yield_high=0.82,
        residual_id="offcut",
        stage_rule_ids=["min-cotton"],
    )
    rules = run(
        "T03",
        ReferenceChange=signed_change(
            "recipe",
            dict(revision=1, rules=[rule], recipes=[recipe], jurisdiction="synthetic"),
        ),
    )
    graph = run("I01", ValidatedMaterialRecord=fact)
    c.update(
        source_label="cotton",
        stream_id="A",
        stream_role="byproduct",
        stream_roles={"A": "byproduct"},
    )
    found = run("I02", ValidatedMaterialRecord=fact, OntologyRelease=ont)
    stream = run(
        "I04", ProcessGraph=graph, ConceptCandidates=found, OntologyRelease=ont
    )
    profilefacts = run(
        "I05", ValidatedMaterialRecord=fact, ClassifiedStream=stream, ProcessGraph=graph
    )
    c["event_times"] = {ref(fact["fact"]): clock}
    snapshot = run("M02", ValidatedMaterialRecord=fact)
    release = dict(
        artifact_hash=digest("local-baseline"),
        task="mass",
        scope_id="nile",
        release_id="approved-model",
        state="active",
        prior_release=None,
        evaluation_ref="eval",
        approver_ref="engineer",
        feature_rev="v1",
    )
    band = dict(
        site_id="nile",
        target="mass",
        horizon=w,
        unit="t",
        low=4,
        median=5,
        high=6,
        levels=[0.05, 0.5, 0.95],
        model_id="approved-model",
        sample_count=42,
        missing_reason=None,
    )
    c["calibration_ref"] = "heldout-calibration"
    forecast = run("I08", ForecastBand=band, ModelRelease=release)
    full = run("I09", ProfileFacts=profilefacts, SupplyForecast=forecast)
    assay = dict(
        analyte="cotton_fraction",
        sample_id="lab-A",
        lot_id="A",
        result=dict(measure(None, "1", "dry", method="LAB-Q1"), lower=0.96, upper=0.98),
        lab_ref="lab",
        method_id="LAB-Q1",
        sampled_at=clock,
        valid_until=c["until"],
        evidence_ref="private-lab-record",
    )
    c.update(assays=[assay], lot_mass=measure(6))
    ab = run("P01", EvidenceRecord=evid, ValidatedMaterialRecord=fact)
    passport = run("P02", ClassifiedStream=stream, AssayBundle=ab, RulePack=rules)
    c["registrations"] = {
        "nile": dict(
            organization="nile", representative="user", attestations=["identity-doc"]
        )
    }
    identity = run(
        "E01",
        RegistrationClaim=dict(
            organization_ref="nile",
            site_ref="nile",
            roles=["supplier"],
            representative_ref="user",
            attestation_refs=["identity-doc"],
        ),
    )
    terms = dict(
        currency="EGP",
        price_per_t=120,
        price_basis="per-tonne",
        fixed_fee=2,
        participant_floor=0,
        validity=w,
        quote_ref="quote",
    )
    listing = run(
        "G01",
        CommercialIntent=dict(
            site_id="nile",
            side="offer",
            material_id="cotton",
            quantity=measure(6),
            window=w,
            spec_id="buyer-cotton",
            terms=terms,
            lot_id="A",
        ),
        FactoryDigitalProfile=full,
        MaterialPassport=passport,
        EntityIdentity=identity,
    )
    resource = dict(
        resource_id="sorter",
        site_id="nile",
        type="sorter",
        capacity=measure(5),
        window=w,
        downtime=[],
    )
    c["attestations"] = [
        dict(id="att", issuer="lab", scope="sorter", digest=digest("att"), validity=w)
    ]
    cap = run(
        "G02",
        CapabilityDeclaration=dict(
            site_id="nile",
            resource=resource,
            roles=["processor"],
            services=["sorting"],
            evidence_refs=["att"],
            validity=w,
        ),
        EntityIdentity=identity,
        RulePack=rules,
    )
    basegrant = dict(
        grant_id="grant-A",
        owner_id="nile",
        action="grant",
        actions=["publish", "read", "solve", "train", "search", "reserve"],
        allowed_fields=FIELDS,
        audiences=["exchange"],
        purposes=["evaluate"],
        expires_at=c["until"],
        epoch=1,
    )

    def envelope(family, source, proj=None):
        grant = dict(basegrant, allowed_fields=list(proj) if proj else FIELDS)
        c["trusted_grants"] = {grant["grant_id"]: digest(grant)}
        if proj:
            c["approved_projections"] = {ref(source): proj}
        req = run("G03", **{family: source, "SharingDirective": grant})
        pol = run("G04", SharingDirective=grant, PublicationRequest=req)
        return run("G05", PublicationRequest=req, PolicyDecision=pol)

    pub = envelope("MaterialPassport", passport)
    head = run("G06", SharedEnvelope=pub)
    receipt = run("G09", SharedEnvelope=pub)
    sharedterms = dict(
        currency="EGP",
        price_per_t=120,
        price_basis="per-tonne",
        fixed_fee=2,
        floor_ref=None,
        negotiated_floor=None,
        quote_ref="public-quote",
        validity=w,
    )
    lp = dict(
        kind="listing",
        listing_alias="offer",
        entity_alias="supplier",
        side="offer",
        material_id="cotton",
        quantity=measure(6),
        window=w,
        spec_alias="spec",
        terms=sharedterms,
        lot_alias="A",
    )
    offer = run("G07", SharedEnvelope=envelope("PrivateListing", listing, lp))
    demand = dict(
        offer, public_listing_id="demand", public_entity_id="buyer", side="demand"
    )
    cr = dict(
        resource_alias="sorter",
        type="sorter",
        capacity=measure(5),
        window=w,
        downtime=[],
    )
    caps = run(
        "G08",
        SharedEnvelope=envelope(
            "PrivateCapability",
            cap,
            dict(
                kind="capability",
                entity_alias="processor",
                resource=cr,
                service_ids=["sorting"],
                qualifications=[
                    dict(
                        alias="qa",
                        issuer_alias="lab",
                        scope="sorter",
                        validity=w,
                        digest=digest("att"),
                    )
                ],
                terms=sharedterms,
                validity=w,
            ),
        ),
    )
    c["public_relations"] = [
        dict(
            source="offer",
            target="demand",
            predicate="supplies",
            evidence_ref=ref(receipt),
        )
    ]
    snap = run(
        "G10",
        PassportHead=head,
        MarketListing=[offer, demand],
        CapabilityIndex=caps,
        LineageReceipt=receipt,
        OntologyRelease=ont,
    )

    def permit(obj, action):
        req = dict(
            subject_id="user",
            object_id=ref(obj),
            object_hash=digest(obj),
            purpose=c["purpose"],
            action=action,
            audience=c["audience"],
            requested_fields=[],
            epoch=1,
        )
        c.update(
            authorized_hashes=[req["object_hash"]],
            trusted_grants={basegrant["grant_id"]: digest(basegrant)},
        )
        return req, run("G04", AccessRequest=req, SharingDirective=basegrant)

    req, pa = permit(snap, "read")
    c["visible_nodes"] = snap["node_refs"]
    slice_ = run("O01", PolicyDecision=pa, NetworkSnapshot=snap)
    req, pa = permit(evid, "read")
    run("M07", AccessRequest=req, PolicyDecision=pa, EvidenceRecord=evid)
    c.update(
        market_book=[offer, demand],
        public_text={"offer": "cotton demand"},
        token_vocabulary={"[UNK]": 0, "cotton": 1, "demand": 2},
        tokenizer_revision="fixture-v1",
    )
    hit = run("O02", NetworkSlice=slice_, RulePack=rules, OntologyRelease=ont)
    run("O18", NetworkSlice=slice_)
    vec = dict(
        text_id="offer",
        vector=[1.0] + [0.0] * 383,
        model_revision="checked",
        scope_partition="exchange",
        expires_at=c["until"],
    )
    _, pa = permit(vec, "search")
    c["vector_index"] = [dict(vec, text_id="demand")]
    dense = run("M06", EmbeddingVector=vec, PolicyDecision=pa)
    pair = run("O05", OpportunityHit=[hit, dense])
    direct = run(
        "O06",
        PairCandidate=pair,
        PassportHead=head,
        RulePack=rules,
        NetworkSlice=slice_,
    )
    c.update(
        material_pair=("cotton", "sorted-cotton"),
        recipe_resources={"sort": {"class": "sorter", "minutes": 20}},
        pair=pair,
        provider_quotes={"processor": "quote"},
    )
    path = run("O07", RulePack=rules, NetworkSlice=slice_, PairCandidate=pair)
    providers = run("O08", CapabilityIndex=caps, NetworkSlice=slice_, ProcessPath=path)
    c.update(stage_assays=head["assays"], stage_id="sort")
    quality = run(
        "O09",
        RulePack=rules,
        PassportHead=head,
        ProcessPath=path,
        ProviderCandidates=providers,
    )
    service = run("O10", ProcessPath=path, ProviderCandidates=providers)
    match = run("O11", CompatibilityAssessment=quality, ServiceOption=service)
    incidence = run("O12", ServiceOption=service, CandidateMatch=match)
    c["quotes"] = {
        path["path_id"]: dict(
            currency="EGP",
            date=clock,
            variable=100,
            fixed=10,
            ref="q",
            baseline_id="virgin",
            party_lines=[
                dict(
                    party_alias="buyer",
                    switch_cost=200,
                    baseline_cost=1000,
                    transfer_net=0,
                    floor=0,
                )
            ],
        )
    }
    econ = run("O13", NetworkSlice=slice_, ServiceOption=service, CandidateMatch=match)
    c["lanes"] = {
        path["path_id"]: dict(
            lane_id="road",
            from_alias="offer",
            to_alias="demand",
            distance_km=12,
            travel_min=30,
            window=w,
            equipment_class="covered",
            quote_ref="q",
            emission_factor_ref=None,
        )
    }
    lane = run(
        "O14",
        CapabilityIndex=caps,
        NetworkSlice=slice_,
        ServiceOption=service,
        CandidateMatch=match,
    )
    c["route_quote"] = dict(usage=[], payload=5, fixed=10, currency="EGP")
    rte = run("O15", CandidateMatch=match, LaneOption=lane)
    c["scenario_parameters"] = [
        dict(
            id="nominal",
            mode="nominal",
            values=[dict(key="capacity", value=5, unit="t", source_ref="quote")],
        )
    ]
    scenario = run("O17", RouteOption=rte)
    _, pa = permit(match, "solve")
    qual = run(
        "H00",
        RulePack=rules,
        PolicyDecision=pa,
        CandidateMatch=match,
        ResourceIncidence=incidence,
        PartyEconomics=econ,
        RouteOption=rte,
        ScenarioSet=scenario,
    )
    c.update(
        scenario_id="nominal",
        economic_inputs={
            match["candidate_id"]: dict(
                stock=6,
                quoted_payload=5,
                fixed=10,
                variable=100,
                lot="A",
                demand="buyer",
                **{"yield": 0.8},
            )
        },
        demand_limits={"buyer": 4},
        stock_limits={"A": 6},
    )
    model = run("H01", QualifiedCandidate=qual)
    sol = invoke("H02", model)
    checked = run(
        "H07",
        OptimizationInput=model,
        OptimizationResult=sol,
        PolicyDecision=pa,
        RulePack=rules,
        LineageReceipt=receipt,
    )
    assert checked["validation"] == "pass" and sol["objective"] == 510
    comp = run("H08", ValidatedPlan=checked)
    c["certificate_witnesses"] = dict(
        validated_ref=ref(checked),
        instance=model["instance_id"],
        scope_hash=model["scope_hash"],
        status=sol["status"],
        bound=sol["best_bound"],
        gap=sol["relative_gap"],
        sections=[
            dict(
                kind="mathematical",
                status="checked",
                refs=[ref(checked)],
                detail="Independent replay",
            )
        ],
        exclusions=[],
    )
    cert = run("H09", ScenarioComparison=comp)
    _, pa = permit(cert, "reserve")
    assert pa["allow"]
    c["reservation_service"] = lambda cert, approval: dict(
        id="fixture-hold", resources=[rev("A")], status="held"
    )
    reserve = run(
        "H10",
        DecisionApproval=dict(
            certificate_hash=digest(cert),
            actor_id="user",
            party_id="buyer",
            decision="approve",
            expires_at=c["until"],
            signature_ref="fixture-signature",
        ),
        PolicyDecision=pa,
        DecisionCertificate=cert,
    )
    hist = run("M04", DecisionCertificate=cert, ReservationResult=reserve)
    c["known_artifact_hashes"] = [release["artifact_hash"]]
    run("M05", ModelRelease=release)
    failed = invoke("H03", example("H03"))
    failed.update(
        status="no_solution",
        native_status="timeout",
        has_incumbent=False,
        assignments=[],
        objective=None,
        best_bound=None,
        relative_gap=None,
    )
    run("H05", ScheduleResult=failed)
    c["event_time"] = clock
    c["training_grant"] = basegrant["grant_id"]
    obs = dict(
        event_id="actual",
        lot_ref="A",
        event_kind="weighed",
        actuals=[fact["fact"]],
        verification="verified",
        decision_id=hist["decision_id"],
    )
    local_feedback = run(
        "L01",
        ExecutionObservation=obs,
        TemporalSnapshot=snapshot,
        SupplyForecast=forecast,
    )
    event = dict(
        event_alias="weighed-A",
        decision_alias=hist["decision_id"],
        lot_alias="A",
        kind="weighed",
        measures=[
            dict(
                attribute="mass",
                value=4,
                unit="t",
                basis="dry",
                source_attestation="receipt",
                missing_reason=None,
            )
        ],
        state="verified",
        reason_code=None,
        event_time=clock,
    )
    c["training_grants"] = [basegrant["grant_id"]]
    history = run(
        "M03",
        SharedEnvelope=envelope(
            "ExecutionObservation",
            obs,
            dict(kind="outcome", event=event, attestations=["receipt"]),
        ),
    )
    _, pa = permit(history, "train")
    feedback = run(
        "L02", PolicyDecision=pa, OutcomeHistory=history, HistoricalDecision=hist
    )
    fs = []
    for i in range(12):
        t = (
            datetime.fromisoformat(clock.replace("Z", "+00:00"))
            - timedelta(days=15 - i)
        ).isoformat()
        fs.append(
            dict(feedback, event_time=t, known_at=t, actual_ref="actual-" + str(i))
        )
    split = run("L03", PolicyDecision=pa, LearningFeedbackRecord=fs)
    candidate = dict(
        artifact_hash=digest("challenger"),
        task="mass",
        scope_id="nile",
        split_ref=ref(split),
        baseline_ref="naive",
        feature_rev="v1",
        seed=42,
        calibration_ref="cal",
    )
    c["evaluation_measurements"] = dict(
        candidate_hash=candidate["artifact_hash"],
        checks=[dict(value=0.3, limit=0.6, name="MAE", unit="t")],
        refs=["holdout"],
    )
    evaluation = run(
        "L06", ModelRelease=release, TrainingSplit=split, ModelCandidate=candidate
    )
    c["promotion_approval"] = dict(
        actor="human",
        scope="nile",
        evaluation=ref(evaluation),
        task="mass",
        feature_rev="v1",
    )
    run("L07", EvaluationReport=evaluation)
    if set(done) != set(fns):
        raise AssertionError("Missing witnesses: " + str(set(fns) - set(done)))
    return {
        k: {"contract": NODES[k]["contract"], "payload_sha256": digest(v)}
        for k, v in sorted(done.items())
    }
