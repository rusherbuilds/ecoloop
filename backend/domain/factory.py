import math
from .base import need, bound, ref, window, measure, ts, worst, AwaitingInput, digest
from datetime import timezone


def A01(p, c):
    b = need(p, "SourceBatch")
    if len(b["rows"]) != 1 or len(b["rows"][0]["fields"]) != 1:
        raise AwaitingInput("Fan out source records and fields before dispatch")
    r = b["rows"][0]
    f = r["fields"][0]
    return dict(
        source_key=b["source_key"],
        source_revision=r["revision"],
        subject_raw=r["key"],
        field_raw=f["path"],
        value_raw=f["value"],
        unit_raw=f["unit"],
        source_time=r["observed_at"],
        method="api" if b["source_kind"] not in ("CSV", "EXCEL") else "native",
        span_refs=[],
        missing_reason="empty field" if f["value"] is None else None,
    )


def A02(p, c):
    d = need(p, "DocumentObject")
    region = bound(c, "document_region")
    if (
        d["scope_id"] != c["site"]
        or d["sha256"] != bound(c, "document_digest")
        or not 1 <= region["page"] <= d["pages"]
    ):
        raise AwaitingInput("Document binding mismatch")
    return dict(
        document_id=d["object_ref"],
        page=region["page"],
        region_id=ref(region),
        kind=region["kind"],
        region=region["box"],
        content_ref=region["content_ref"],
        rotation_deg=region.get("rotation_deg", 0),
    )


def A03(p, c):
    d = need(p, "DocumentPage")
    if d["kind"] != "native":
        raise AwaitingInput("Native PDF text layer required")
    spans = bound(c, "native_spans").get(d["content_ref"])
    if not spans:
        raise AwaitingInput("Native page text unavailable")
    return dict(
        document_id=d["document_id"],
        page=d["page"],
        spans=spans,
        engine_revision="pypdf-native-v1",
        origin="native",
    )


def A07(p, c):
    d = need(p, "DocumentPage")
    if d["kind"] != "raster":
        raise AwaitingInput("Raster page required")
    return dict(
        document_id=d["document_id"],
        page=d["page"],
        pixel_ref=d["content_ref"],
        regions=bound(c, "line_boxes"),
        language_hint=c.get("language"),
        coordinate_frame="page-pixels",
    )


def A05(p, c):
    d = need(p, "TextSpanSet")
    m = bound(c, "document_field")
    spans = [s for s in d["spans"] if s["span_id"] in m["span_ids"]]
    if not spans:
        raise AwaitingInput("Evidence span not found")
    raw = " ".join(s["text"] for s in spans)
    return dict(
        source_key=d["document_id"],
        source_revision=ref(d),
        subject_raw=m["subject"],
        field_raw=m["attribute"],
        value_raw=raw,
        unit_raw=m["unit"],
        source_time=m.get("time"),
        method="ocr" if d["origin"] == "ocr" else "native",
        span_refs=[s["span_id"] for s in spans],
        missing_reason=None,
    )


def A06(p, c):
    d = need(p, "OperatorEntry")
    m = d["measurement"]
    return dict(
        source_key=d["actor_id"],
        source_revision=ref(d),
        subject_raw=d["subject_id"],
        field_raw=d["attribute"],
        value_raw=m["value"],
        unit_raw=m["unit"],
        source_time=c["clock"],
        method="operator",
        span_refs=[],
        missing_reason=m["missing_reason"]
        or ("interval requires review" if m["value"] is None else None),
    )


def M01(p, c):
    r = need(p, "RawExtractionResult")
    h = digest(r)
    return dict(
        source_key=r["source_key"],
        source_revision=r["source_revision"],
        object_hash=h,
        protected_ref="local-" + h,
        extraction=dict(
            subject_raw=r["subject_raw"],
            attribute=r["field_raw"],
            raw_value=r["value_raw"],
            unit=r["unit_raw"],
            basis=c.get("basis"),
            observed_at=r["source_time"],
            missing_reason=r["missing_reason"],
            span_refs=r["span_refs"],
            method=r["method"],
        ),
    )


def N01(p, c):
    r = need(p, "EvidenceRecord")["extraction"]
    mp = need(p, "TermMapping")
    item = next(
        (
            m
            for m in mp["attribute_map"]
            if m["source_path"] == r["attribute"]
            and (m["source_unit"] in (None, r["unit"]))
        ),
        None,
    )
    return dict(
        subject_raw=r["subject_raw"],
        attribute_id=item["canonical_id"] if item else "unmapped",
        mapping_rev=mp["dictionary_rev"],
        original_value=r["raw_value"],
        original_unit=r["unit"],
        source_time=r["observed_at"],
        missing_reason=r["missing_reason"]
        or (None if item else "missing field crosswalk"),
    )


def N02(p, c):
    r = need(p, "MappedObservation")
    u = r["original_unit"] or "unknown"
    val = r["original_value"]
    reason = r["missing_reason"]
    units = {
        "kg": ("t", 0.001),
        "t": ("t", 1),
        "g": ("t", 1e-6),
        "%": ("1", 0.01),
        "1": ("1", 1),
        "kWh": ("kWh", 1),
        "m3": ("m3", 1),
    }
    target, mult = units.get(u, (u, None))
    observed = r["source_time"]
    canonical = None
    if observed:
        try:
            parsed = ts(observed)
            if parsed.tzinfo:
                canonical = parsed.astimezone(timezone.utc).isoformat()
        except ValueError:
            pass
    try:
        value = float(val) * mult
        if not math.isfinite(value):
            raise ValueError
    except (TypeError, ValueError):
        value = None
        reason = reason or "unknown conversion or nonnumeric value"
    if canonical is None:
        reason = reason or "missing timezone-aware source time"
    basis = c.get("basis", "other")
    return dict(
        subject_raw=r["subject_raw"],
        attribute_id=r["attribute_id"],
        measure=measure(value, target, basis, reason, "unit-registry-v1"),
        source_time=observed,
        canonical_time=canonical,
        original_basis=basis,
        conversion_ref=None if mult is None else u + "-to-" + target,
    )


def N03(p, c):
    r = need(p, "NormalizedIndustrialRecord")
    ids = c.get("lot_links", {}).get(r["subject_raw"], [])
    resolved = len(ids) == 1
    return dict(
        site_id=c["site"],
        lot_id=ids[0] if resolved else None,
        asset_id=None,
        attribute_id=r["attribute_id"],
        measure=r["measure"],
        link_state="resolved" if resolved else "ambiguous" if ids else "unresolved",
        candidate_ids=ids,
        effective=window(c),
    )


def finding(r, rule, verdict, reason, res=None):
    return dict(
        target_id=ref(r),
        rule_id=rule,
        rule_revision="v1",
        verdict=verdict,
        reasons=[reason],
        residual=res,
        residual_unit=r["measure"]["unit"] if res is not None else None,
        evidence_refs=[ref(r)],
    )


def V01(p, c):
    r = need(p, "LinkedRecord")
    ok = (
        r["link_state"] == "resolved"
        and r["measure"]["state"] != "missing"
        and r["attribute_id"] != "unmapped"
    )
    return finding(
        r,
        "structure",
        "pass" if ok else "hold",
        "Linked evidence" if ok else "Resolve site identity, time, mapping and unit",
    )


def V02(p, c):
    r = need(p, "LinkedRecord")
    m = r["measure"]
    v = m["value"]
    if v is None:
        return finding(r, "physical", "hold", "No checked scalar measurement")
    upper = 1 if m["unit"] == "1" and r["attribute_id"] == "cotton_fraction" else None
    residual = max(0, -v, v - upper if upper is not None else 0)
    return finding(
        r,
        "physical",
        "fail" if residual else "pass",
        "Checked physical bounds",
        residual,
    )


def V03(p, c):
    r = need(p, "LinkedRecord")
    fs = [f for f in p.get("ValidationFinding", []) if f["target_id"] == ref(r)]
    verdict = worst([f["verdict"] for f in fs])
    if {f["rule_id"] for f in fs} != {"structure", "physical"} and verdict != "fail":
        verdict = "hold"
    return dict(
        linked_ref=ref(r),
        site_id=r["site_id"],
        lot_id=r["lot_id"],
        fact=dict(
            attribute=r["attribute_id"],
            subject_id=r["lot_id"] or ref(r),
            measurement=r["measure"],
            evidence_refs=[ref(r)],
        ),
        verdict=verdict,
        finding_refs=[ref(f) for f in fs],
        rule_revision="v1",
    )


def V04(p, c):
    reasons = []
    target = None
    for family, items in p.items():
        for v in items:
            state = v.get("verdict", v.get("decision", v.get("quality_state")))
            if state in ("fail", "hold", "review", "partial", "disputed"):
                target = ref(v)
                reasons.append(family + "-" + state)
    if not target:
        raise AwaitingInput("No exception for review")
    return dict(
        target_id=target,
        reason_codes=reasons,
        assignee_role="steward",
        due_at=None,
        state="open",
    )


def I01(p, c):
    facts = [f for f in p.get("ValidatedMaterialRecord", []) if f["verdict"] == "pass"]
    ids = sorted({f["fact"]["subject_id"] for f in facts})
    edges = [
        e
        for e in c.get("process_edges", [])
        if e["source"] in ids and e["target"] in ids
    ]
    return dict(
        site_id=c["site"],
        as_of=c["clock"],
        nodes=[dict(id=k, kind="stream", concept_id=None) for k in ids],
        edges=edges,
        unbalanced_stream_ids=[
            i for i in ids if not any(i in (e["source"], e["target"]) for e in edges)
        ],
    )


def I02(p, c):
    d = need(p, "ValidatedMaterialRecord")
    o = need(p, "OntologyRelease")
    lab = c.get("source_label", d["fact"]["subject_id"])
    hits = []
    for v in o["concepts"]:
        if any(lab.casefold() == x.get("label", "").casefold() for x in v["labels"]):
            hits.append(dict(id=v["id"], score=1, reason="exact-label"))
    return dict(
        source_label=lab,
        sector=c.get("sector", "industrial"),
        ontology_revision=o["ontology_rev"],
        method="exact",
        items=hits,
    )


def I04(p, c):
    g = need(p, "ProcessGraph")
    h = need(p, "ConceptCandidates")
    exact = [x for x in h["items"] if h["method"] == "exact" and x["score"] == 1]
    k = c.get("stream_id", h["source_label"])
    ok = len(exact) == 1 and k in [n["id"] for n in g["nodes"]]
    return dict(
        stream_id=k,
        process_ref=ref(g),
        role=c.get("stream_role", "unknown"),
        concept_id=exact[0]["id"] if ok else None,
        decision="approved" if ok else "review",
        mapping_ref=ref(h) if ok else None,
    )


def I05(p, c):
    facts = [
        x["fact"]
        for x in p.get("ValidatedMaterialRecord", [])
        if x["site_id"] == c["site"] and x["verdict"] == "pass"
    ]
    return dict(
        site_id=c["site"],
        effective=window(c),
        streams=[s["stream_id"] for s in p.get("ClassifiedStream", [])],
        physical_stock=[f for f in facts if f["attribute"] == "mass"],
        resource_use=[f for f in facts if f["attribute"] in ("energy", "water")],
        demands=[f for f in facts if f["attribute"] == "demand"],
        capacity=c.get("capacity", []),
        process_refs=[ref(x) for x in p.get("ProcessGraph", [])],
    )


def M02(p, c):
    fs = [
        x["fact"]
        for x in p.get("ValidatedMaterialRecord", [])
        if x["verdict"] == "pass" and x["site_id"] == c["site"]
    ]
    times = c.get("event_times", {})
    features = []
    for f in fs:
        if ref(f) in times and ts(times[ref(f)]) <= ts(c["clock"]):
            features.append(
                dict(fact=f, event_time=times[ref(f)], recorded_time=c["clock"])
            )
    return dict(
        site_id=c["site"],
        target=c.get("target", "mass"),
        cutoff=c["clock"],
        horizon=window(c),
        features=features,
        event_refs=[ref(f) for f in features],
        feature_version="v1",
    )


def I08(p, c):
    b = need(p, "ForecastBand")
    release = need(p, "ModelRelease")
    ok = (
        release["state"] == "active"
        and c.get("calibration_ref")
        and b["sample_count"] > 0
        and b["missing_reason"] is None
        and b["model_id"] == release["release_id"]
    )
    return dict(
        site_id=b["site_id"],
        target=b["target"],
        horizon=b["horizon"],
        unit=b["unit"],
        band_ref=ref(b),
        quantiles=[b["low"], b["median"], b["high"]] if ok else [None] * 3,
        champion_rev=release["release_id"],
        calibration_ref=c.get("calibration_ref"),
        use="planning" if ok else "abstain",
    )


def I09(p, c):
    f = need(p, "ProfileFacts")
    roles = c.get("stream_roles", {})
    groups = {
        k: [sid for sid in f["streams"] if roles.get(sid) == v]
        for k, v in [
            ("input_streams", "input"),
            ("products", "product"),
            ("byproducts", "byproduct"),
            ("waste_streams", "waste"),
        ]
    }
    return dict(
        site_id=f["site_id"],
        as_of=c["clock"],
        process_refs=f["process_refs"],
        resource_facts=f["resource_use"],
        stock=f["physical_stock"],
        demands=f["demands"],
        capacity=f["capacity"],
        forecast_refs=[
            ref(b) for b in p.get("SupplyForecast", []) if b["use"] == "planning"
        ],
        **groups,
    )


def P01(p, c):
    fact = need(p, "ValidatedMaterialRecord")
    lot = fact["lot_id"]
    if not lot:
        raise AwaitingInput("Lot must be resolved")
    assays = [
        a
        for a in c.get("assays", [])
        if a["lot_id"] == lot and ts(a["valid_until"]) > ts(c["clock"])
    ]
    keys = {}
    conflicts = []
    for a in assays:
        k = (a["sample_id"], a["analyte"], a["method_id"])
        if k in keys and keys[k] != a["result"]:
            conflicts.append(a["sample_id"])
        keys[k] = a["result"]
    return dict(
        lot_id=lot,
        sample_ids=sorted({a["sample_id"] for a in assays}),
        assays=assays,
        conflicts=conflicts,
        custody_refs=[a["evidence_ref"] for a in assays],
        validity=window(c),
    )


def P02(p, c):
    b = need(p, "AssayBundle")
    s = need(p, "ClassifiedStream")
    mandatory = set(c.get("mandatory_properties", ["cotton_fraction"]))
    missing = sorted(mandatory - {a["analyte"] for a in b["assays"]})
    mass = bound(c, "lot_mass")
    return dict(
        lot_id=b["lot_id"],
        concept_id=s["concept_id"] if s["decision"] == "approved" else None,
        mass=mass,
        assays=b["assays"],
        quality_state="disputed"
        if b["conflicts"]
        else "partial"
        if missing or s["decision"] != "approved" or mass["state"] == "missing"
        else "complete",
        missing_properties=missing,
        validity=b["validity"],
        supersedes=c.get("supersedes"),
    )
