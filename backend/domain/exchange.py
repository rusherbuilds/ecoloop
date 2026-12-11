"""Registry, policy enforcement and permissioned exchange projections."""
from ..catalog import VALIDATOR

import hashlib, hmac
from .base import (
    need,
    bound,
    ref,
    rev,
    window,
    ts,
    active,
    digest,
    verified_envelope,
    AwaitingInput,
)


def E01(p, c):
    claim = need(p, "RegistrationClaim")
    valid = bound(c, "registrations").get(claim["site_ref"])
    ok = (
        valid
        and valid["organization"] == claim["organization_ref"]
        and valid["representative"] == claim["representative_ref"]
        and set(claim["attestation_refs"]).issubset(valid["attestations"])
        and bool(claim["attestation_refs"])
    )
    return dict(
        organization_id=claim["organization_ref"],
        site_id=claim["site_ref"],
        roles=claim["roles"],
        representative_id=claim["representative_ref"],
        status="verified" if ok else "pending",
        validity=window(c),
    )


def change(p, c, allowed):
    ch = need(p, "ReferenceChange")
    obj = bound(c, "steward_changes").get(ch["source_ref"])
    if (
        ch["kind"] not in allowed
        or not obj
        or obj["owner"] != ch["owner_id"]
        or obj["approval"] != ch.get("approval_ref")
        or not active(ch["effective"], c)
    ):
        raise AwaitingInput("Steward-approved, effective revision required")
    return ch, obj


def T01(p, c):
    ch, obj = change(p, c, {"mapping", "unit"})
    return dict(
        dictionary_rev=ch["change_id"],
        source_namespace=obj["namespace"],
        attribute_map=obj["rows"],
        effective=ch["effective"],
    )


def T02(p, c):
    ch, obj = change(p, c, {"concept", "relation"})
    k = {x["id"] for x in obj["concepts"]}
    if any(r["source"] not in k or r["target"] not in k for r in obj["relations"]):
        raise ValueError("Unknown ontology relation endpoint")
    return dict(
        ontology_rev=ch["change_id"],
        concepts=obj["concepts"],
        relations=obj["relations"],
        effective=ch["effective"],
        steward_id=ch["owner_id"],
    )


def T03(p, c):
    ch, obj = change(p, c, {"buyer_spec", "recipe"})
    if any(
        r["min"] is not None and r["max"] is not None and r["min"] > r["max"]
        for r in obj["rules"]
    ):
        raise ValueError("Inverted specification interval")
    return dict(
        pack_id=ch["change_id"],
        revision=obj["revision"],
        rules=obj["rules"],
        recipes=obj["recipes"],
        authority_id=ch["owner_id"],
        jurisdiction=obj["jurisdiction"],
        effective=ch["effective"],
    )


def G01(p, c):
    d = need(p, "CommercialIntent")
    e = need(p, "EntityIdentity")
    f = need(p, "FactoryDigitalProfile")
    if (
        e["status"] != "verified"
        or f["site_id"] != d["site_id"]
        or e["site_id"] != d["site_id"]
        or d["site_id"] != c["site"]
        or not active(d["window"], c)
    ):
        raise AwaitingInput("Listing ownership, identity or validity mismatch")
    passports = [
        v for v in p.get("MaterialPassport", []) if v["lot_id"] == d.get("lot_id")
    ]
    return dict(
        owner_id=e["organization_id"],
        intent_ref=ref(d),
        side=d["side"],
        material_id=d["material_id"],
        mass=d["quantity"],
        terms=d["terms"],
        window=d["window"],
        profile_ref=ref(f),
        passport_ref=ref(passports[0]) if passports else None,
        spec_ref=d["spec_id"],
    )


def G02(p, c):
    e = need(p, "EntityIdentity")
    d = need(p, "CapabilityDeclaration")
    ats = [
        a
        for a in c.get("attestations", [])
        if a["id"] in d["evidence_refs"] and active(a["validity"], c)
    ]
    ok = (
        e["status"] == "verified"
        and e["site_id"] == d["site_id"] == c["site"]
        and active(d["validity"], c)
        and bool(ats)
    )
    return dict(
        owner_id=e["organization_id"],
        entity_id=e["site_id"],
        resources=[d["resource"]],
        services=d["services"],
        qualifications=ats,
        quotes=c.get("service_quotes", []),
        verified=bool(ok),
    )


def G03(p, c):
    g = need(p, "SharingDirective")
    if (
        g["owner_id"] != c["site"]
        or g["action"] != "grant"
        or g["epoch"] != c["epoch"]
        or ts(g["expires_at"]) <= ts(c["clock"])
    ):
        raise AwaitingInput("Current owner instruction required")
    if "MaterialPassport" in p:
        x = need(p, "MaterialPassport")
        alias = bound(c, "public_aliases").get(x["lot_id"])
        if not alias:
            raise AwaitingInput("Missing public lot alias")
        assays = [
            dict(
                analyte=a["analyte"],
                sample_alias=ref([alias, a["sample_id"]]),
                lot_alias=alias,
                result=a["result"],
                method_id=a["method_id"],
                sampled_at=a["sampled_at"],
                valid_until=a["valid_until"],
                attestation_alias=ref([alias, a["evidence_ref"]]),
            )
            for a in x["assays"]
        ]
        projection = dict(
            kind="passport",
            lot_alias=alias,
            passport_version=c.get("version", 1),
            concept_id=x["concept_id"],
            mass=x["mass"],
            assays=assays,
            missing_properties=x["missing_properties"],
            validity=x["validity"],
        )
    else:
        # Pre-reviewed public variant selected by the hash of a private source.
        source = next(
            (
                x[0]
                for k, x in p.items()
                if k not in ("SharingDirective", "EntityIdentity") and x
            ),
            None,
        )
        projection = bound(c, "approved_projections").get(ref(source))
        if not projection:
            raise AwaitingInput("No reviewed projection for this private record")
    VALIDATOR.validate("Projection", projection)
    if not set(projection).issubset(g["allowed_fields"]):
        raise AwaitingInput("Grant omits a required field for this projection")
    return dict(
        request_id=ref([g["grant_id"], projection]),
        issuer_id=g["owner_id"],
        grant_id=g["grant_id"],
        epoch=g["epoch"],
        audience=c["audience"],
        purpose=c["purpose"],
        fields=sorted(projection),
        projection=projection,
        payload_hash=digest(projection),
        expires_at=g["expires_at"],
    )


def G04(p, c):
    g = need(p, "SharingDirective")
    trusted = c.get("trusted_grants", {}).get(g["grant_id"])
    pub = p.get("PublicationRequest", [])
    if pub:
        q = pub[0]
        fields = q["fields"]
        h = q["payload_hash"]
        action = "publish"
        aud = q["audience"]
        purpose = q["purpose"]
        epoch = q["epoch"]
        integrity = (
            h == digest(q["projection"])
            and set(fields) == set(q["projection"])
            and q["grant_id"] == g["grant_id"]
            and q["issuer_id"] == g["owner_id"]
        )
    else:
        q = need(p, "AccessRequest")
        fields = q["requested_fields"]
        h = q["object_hash"]
        action = q["action"]
        aud = q["audience"]
        purpose = q["purpose"]
        epoch = q["epoch"]
        integrity = q["subject_id"] == c.get("actor") and h in c.get(
            "authorized_hashes", []
        )
    allow = bool(
        trusted == digest(g)
        and integrity
        and g["action"] == "grant"
        and action in g["actions"]
        and aud in g["audiences"]
        and purpose in g["purposes"]
        and set(fields) <= set(g["allowed_fields"])
        and epoch == g["epoch"] == c["epoch"]
        and ts(g["expires_at"]) > ts(c["clock"])
    )
    return dict(
        request_hash=h,
        action=action,
        allow=allow,
        allowed_fields=sorted(fields) if allow else [],
        grant_id=g["grant_id"],
        audience=aud,
        purpose=purpose,
        epoch=epoch,
        policy_revision="owner-v1",
        valid_until=g["expires_at"],
        reason_codes=["current-owner-grant" if allow else "grant-or-scope-mismatch"],
    )


def G05(p, c):
    q = need(p, "PublicationRequest")
    a = need(p, "PolicyDecision")
    if (
        not a["allow"]
        or a["action"] != "publish"
        or a["request_hash"] != q["payload_hash"]
        or digest(q["projection"]) != q["payload_hash"]
        or set(q["projection"]) != set(q["fields"])
        or not set(q["fields"]) <= set(a["allowed_fields"])
        or any(q[k] != a[k] for k in ("epoch", "audience", "purpose", "grant_id"))
        or q["epoch"] != c["epoch"]
        or min(ts(a["valid_until"]), ts(q["expires_at"])) <= ts(c["clock"])
    ):
        raise AwaitingInput("Publication denied")
    e = dict(
        public_id=ref(q),
        issuer_alias=bound(c, "issuer_alias"),
        grant_id=q["grant_id"],
        epoch=q["epoch"],
        audience=q["audience"],
        purpose=q["purpose"],
        projection=q["projection"],
        payload_hash=q["payload_hash"],
        expires_at=min([q["expires_at"], a["valid_until"]], key=ts),
    )
    e["signature_ref"] = hmac.new(
        bound(c, "signing_key"), digest(e).encode(), hashlib.sha256
    ).hexdigest()
    return e


def G06(p, c):
    e, x = verified_envelope(p, c, "passport")
    return dict(
        public_lot_id=x["lot_alias"],
        passport_rev=x["passport_version"],
        material_id=x["concept_id"],
        mass=x["mass"],
        assays=x["assays"],
        missing_properties=x["missing_properties"],
        status="partial" if x["missing_properties"] else "active",
        validity=x["validity"],
    )


def G07(p, c):
    e, x = verified_envelope(p, c, "listing")
    return dict(
        public_listing_id=x["listing_alias"],
        public_entity_id=x["entity_alias"],
        side=x["side"],
        material_id=x["material_id"],
        available=x["quantity"],
        window=x["window"],
        spec_id=x["spec_alias"],
        terms=x["terms"],
        lot_ref=x["lot_alias"],
        status="active",
    )


def G08(p, c):
    e, x = verified_envelope(p, c, "capability")
    return dict(
        public_entity_id=x["entity_alias"],
        resource=x["resource"],
        service_ids=x["service_ids"],
        attestations=x["qualifications"],
        terms=x["terms"],
        validity=x["validity"],
    )


def G09(p, c):
    e, x = verified_envelope(p, c)
    return dict(
        entity_ref=e["public_id"],
        activity_ref=e["grant_id"],
        agent_alias=e["issuer_alias"],
        source_attestations=[e["signature_ref"]],
        digest=e["payload_hash"],
        verification="valid",
        validity={"start": c["clock"], "end": e["expires_at"]},
    )


def G10(p, c):
    ids = set()
    revs = []
    for k, key, ver in [
        ("PassportHead", "public_lot_id", "passport_rev"),
        ("MarketListing", "public_listing_id", None),
        ("CapabilityIndex", "public_entity_id", None),
    ]:
        for v in p.get(k, []):
            if v.get("status", "active") in ("withdrawn", "closed", "superseded"):
                continue
            validity = v.get("validity", v.get("window"))
            if not active(validity, c):
                continue
            ids.add(v[key])
            revs.append(rev(v[key], v[ver] if ver else 1))
    edges = [
        e
        for e in c.get("public_relations", [])
        if e["source"] in ids and e["target"] in ids
    ]
    return dict(
        snapshot_id=ref([sorted(ids), edges, c["epoch"]]),
        as_of=c["clock"],
        epoch=c["epoch"],
        audience=c["audience"],
        node_refs=sorted(ids),
        edges=edges,
        source_revisions=revs,
        expires_at=c["until"],
    )


def O01(p, c):
    snap = need(p, "NetworkSnapshot")
    a = need(p, "PolicyDecision")
    if (
        not a["allow"]
        or a["action"] not in ("read", "search", "solve")
        or a["epoch"] != snap["epoch"]
        or a["epoch"] != c["epoch"]
        or a["audience"] != snap["audience"]
        or a["purpose"] != c["purpose"]
        or min(ts(a["valid_until"]), ts(snap["expires_at"])) <= ts(c["clock"])
    ):
        raise AwaitingInput("Network slice denied")
    ids = set(snap["node_refs"]) & set(bound(c, "visible_nodes"))
    return dict(
        snapshot_id=snap["snapshot_id"],
        subject_alias=c["actor"],
        purpose=a["purpose"],
        epoch=a["epoch"],
        allowed_nodes=[dict(id=k, kind="public", concept_id=None) for k in sorted(ids)],
        allowed_edges=[
            e for e in snap["edges"] if e["source"] in ids and e["target"] in ids
        ],
        expires_at=min([a["valid_until"], snap["expires_at"]], key=ts),
    )


def M07(p, c):
    a = need(p, "PolicyDecision")
    q = need(p, "AccessRequest")
    ok = (
        a["allow"]
        and a["action"] == q["action"]
        and a["request_hash"] == q["object_hash"]
        and a["epoch"] == q["epoch"] == c["epoch"]
        and a["purpose"] == q["purpose"]
        and a["audience"] == q["audience"]
        and ts(a["valid_until"]) > ts(c["clock"])
    )
    eligible = [
        v
        for family, arr in p.items()
        if family not in ("AccessRequest", "PolicyDecision")
        for v in arr
        if digest(v) == q["object_hash"]
    ]
    return dict(
        purpose=q["purpose"],
        scope_id=c["site"],
        as_of=c["clock"],
        authorized_handles=[rev(ref(v)) for v in eligible] if ok else [],
        redactions=[] if ok else ["policy-denied"],
        policy_ref=ref(a),
    )
