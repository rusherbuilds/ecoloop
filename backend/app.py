import os
from contextlib import asynccontextmanager
from datetime import timedelta
from typing import Any, Literal
from fastapi import FastAPI, HTTPException, Depends, Request, Response, UploadFile, File
from fastapi.responses import JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import insert, select, update, delete
from . import storage as db, accounts, workflow
from .catalog import INDEX, NODES, MASTER, SCHEMA, ROOT, WORKFLOW_ROOT, config, inventory, graph
from .workflow_package import WorkflowPackageError, workflow_package_status, require_workflow_package
from .showcase.guide import asset_paths, describe_view, practice
from .fixtures import DATA, DEMO_ACCOUNTS, seed, project
from .planning import calculate
from .ingest import parse, save_observations, MAX_BYTES
from .domain.base import ts
from .solver_examples import example, invoke
from ecoloop_runtime.errors import WorkflowError


class Fields(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)


class Login(Fields):
    username: str = Field(max_length=90)
    password: str = Field(max_length=250)


class Solve(Fields):
    scenario: str = "nominal"
    quantity: float | None = Field(None, gt=0, le=1000)
    carbon: float | None = Field(None, ge=0, le=1e8)
    sorter: float | None = Field(None, ge=0, le=1000)


class Grant(Fields):
    active: bool
    version: int = Field(ge=1)
    audience: Literal["exchange"] = "exchange"
    purpose: Literal["evaluate"] = "evaluate"


class Decision(Fields):
    decision: Literal["approve", "decline"]


class WorkflowRun(Fields):
    selection: list[str] | None = None
    bindings: dict[str, dict[str, list[dict]]] = Field(default_factory=dict)
    sample: bool = False
    site: str | None = None


class Lot(Fields):
    lot_id: str = Field(pattern=r"^[A-Za-z0-9_-]{1,50}$")
    site: str
    material: str = Field(min_length=1, max_length=80)
    available_t: float = Field(ge=0, le=1e8)
    basis: Literal["dry", "wet", "as_received"] = "dry"
    cotton: tuple[float, float] | None = None
    method: str = "operator"
    sample_ref: str | None = None
    valid_until: str


class Site(Fields):
    site_id: str = Field(pattern=r"^[a-z0-9_-]{2,40}$")
    name: str = Field(min_length=2, max_length=80)
    kind: Literal[
        "supplier", "buyer", "processor", "carrier", "laboratory", "warehouse"
    ]


class EntityRegistration(Fields):
    name: str = Field(min_length=2, max_length=120)
    sector: str = Field(min_length=2, max_length=40)
    capabilities: list[str] = Field(min_length=1, max_length=12)
    cluster: str | None = None
    capacity_t_day: float | None = Field(None, ge=0, le=1e8)
    description: str | None = Field(None, max_length=500)


class NetworkAnalysis(Fields):
    objective: Literal["balanced", "cost", "carbon", "recovery"] = "balanced"


class Observed(Fields):
    actual_cost: float = Field(ge=0)
    delivered_t: float = Field(ge=0)
    training_opt_in: bool = False
    verification_ref: str = Field(min_length=3, max_length=100)


class Manual(Fields):
    lot: str
    attribute: str
    value: float
    unit: str
    observed_at: str


def create_app(database_url=None, demo=False):
    engine = db.database(database_url)
    prefix = "/api/v1"
    from .jobs import Runner

    queue = Runner(engine)

    @asynccontextmanager
    async def life(app):
        from .migrations import upgrade

        upgrade(engine)
        with engine.begin() as c:
            seed(c, demo)
            if demo:
                from .market import seed_market

                seed_market(c)
            if demo and not c.scalar(select(db.runs.c.id).limit(1)):
                result = calculate(c, {"owner": "exchange"}, DATA["as_of"], "nominal")
                c.execute(
                    insert(db.runs).values(
                        id=db.uid(),
                        owner="exchange",
                        epoch=db.revision(c),
                        created=db.now(),
                        state="proposed",
                        data=result,
                    )
                )
        queue.start()
        try:
            yield
        finally:
            queue.close()
            engine.dispose()

    app = FastAPI(
        title="ECOLOOP NEXUS",
        version="3.0",
        lifespan=life,
        docs_url="/api/docs",
        openapi_url="/api/openapi.json",
    )
    app.state.engine = engine

    def tx():
        with engine.begin() as c:
            yield c

    def user(req: Request, c=Depends(tx)):
        actor = accounts.current(c, req)
        if demo and actor.get("id") == "demo-guest":
            allowed = (
                req.method == "GET" and req.url.path in {
                    prefix + "/architecture",
                    prefix + "/architecture/asset",
                    prefix + "/city",
                    prefix + "/connection-ground/ai-status",
                    prefix + "/connection-ground/cairo",
                    prefix + "/connection-ground/cairo/map",
                }
            ) or (
                req.method == "GET"
                and req.url.path.startswith(prefix + "/connection-ground/cairo/entities/")
            ) or (
                req.method == "POST"
                and req.url.path in {prefix + "/connection-ground/matching-demo", prefix + "/city/match", prefix + "/architecture/practice"}
            )
            if not allowed:
                raise HTTPException(403, "Demo guest access is limited to architecture exploration and the matching showcase")
        return actor

    def clock():
        return DATA["as_of"] if demo else db.now()

    def visible_run(c, u, key, lock=False):
        epoch = db.revision(c, lock)
        r = db.row(
            c,
            select(db.runs).where(
                db.runs.c.id == key,
                db.runs.c.owner == u["owner"],
                db.runs.c.epoch == epoch,
            ),
        )
        if not r:
            raise HTTPException(404, "Run unavailable in the current scope")
        return dict(r)

    def public_user(u):
        return {k: u[k] for k in ("id", "role", "owner")}

    def active_releases(c, u):
        return {
            r["slot"]: r
            for r in db.rows(
                c,
                select(db.models).where(
                    db.models.c.owner == u["owner"], db.models.c.state == "active"
                ),
            )
            if r["data"]["epoch"] == db.revision(c)
        }

    @app.exception_handler(WorkflowPackageError)
    async def workflow_package_unavailable(request, e):
        return JSONResponse({"detail": str(e), "code": "WORKFLOW_PACKAGE_UNAVAILABLE"}, status_code=503)

    @app.exception_handler(ValueError)
    @app.exception_handler(WorkflowError)
    async def invalid(request, e):
        return JSONResponse({"detail": str(e)}, status_code=422)

    @app.get(prefix + "/workflow-package/status")
    def workflow_package_status_route(u=Depends(user)):
        return workflow_package_status()

    @app.get(prefix + "/health")
    def health():
        return {"service": "ECOLOOP NEXUS", "version": "3.0", "demo": demo, "workflow_package": workflow_package_status()}

    @app.get(prefix + "/auth/options")
    def options():
        return {"demo": demo, "accounts": []}

    def set_session_cookie(response, token):
        response.set_cookie(
            "nexus_session",
            token,
            httponly=True,
            samesite="strict",
            secure=os.environ.get("ECOLOOP_SECURE_COOKIE", "1" if os.environ.get("RAILWAY_ENVIRONMENT_NAME") else "0") == "1",
            max_age=8 * 3600,
            path="/",
        )

    @app.post(prefix + "/auth/demo-session")
    def demo_session(request: Request, response: Response, c=Depends(tx)):
        if not demo:
            raise HTTPException(404, "Guest access is available only in isolated demo mode")
        previous = request.cookies.get("nexus_session")
        if previous:
            c.execute(delete(db.sessions).where(db.sessions.c.id == accounts.token_hash(previous)))
        token, csrf, who = accounts.create_session(c, "demo-guest")
        set_session_cookie(response, token)
        return dict(user=who, csrf=csrf)

    @app.post(prefix + "/auth/login")
    def login(data: Login, response: Response, c=Depends(tx)):
        if demo and os.environ.get("ECOLOOP_TEST_ALLOW_DEMO_LOGIN") != "1":
            raise HTTPException(404, "Password login is disabled in the isolated showcase")
        token, csrf, who = accounts.login(c, data.username, data.password)
        set_session_cookie(response, token)
        return dict(user=who, csrf=csrf)

    @app.get(prefix + "/auth/me")
    def me(u=Depends(user)):
        return dict(user=public_user(u), csrf=u["csrf"])

    @app.post(prefix + "/auth/logout")
    def logout(req: Request, res: Response, u=Depends(user), c=Depends(tx)):
        c.execute(
            delete(db.sessions).where(
                db.sessions.c.id == accounts.token_hash(req.cookies["nexus_session"])
            )
        )
        res.delete_cookie("nexus_session", path="/")
        return {"ok": True}

    if demo:
        from .showcase.city import snapshot
        from .showcase.match import optimize

        @app.get(prefix + "/city")
        def city(u=Depends(user)):
            data = snapshot()
            return dict(**data, snapshot=db.digest(data))

        @app.post(prefix + "/city/match")
        def city_match(u=Depends(user)):
            require_workflow_package()
            return optimize(snapshot())

        @app.get(prefix + "/architecture/asset")
        def architecture_asset(component: str, category: str, u=Depends(user)):
            require_workflow_package()
            path = asset_paths().get((component, category))
            if not path or not path.is_file():
                raise HTTPException(404, "الملف غير متاح")
            return Response(path.read_bytes(), media_type="text/plain",
                            headers={"X-Content-Type-Options": "nosniff"})

        @app.post(prefix + "/architecture/practice")
        def practice_run(system: Literal["inner", "outer"], linked: bool, u=Depends(user)):
            require_workflow_package()
            return practice(system, linked)

    @app.get(prefix + "/architecture")
    def architecture(u=Depends(user), c=Depends(tx), compact: bool = False):
        states = workflow.architecture_states()
        active = active_releases(c, u)
        if compact:
            fields = ("name", "kind", "contract", "architecture_pattern")
            return dict(
                components=[
                    dict(id=k, map=v["preferred_map"],
                         status="active" if k in active else states[k],
                         **{field: v.get(field) for field in fields})
                    for k, v in NODES.items()
                ],
                views=[describe_view(item) for item in INDEX["workflows"]],
                stages=graph("S0")["nodes"],
                edges=MASTER["edges"],
            )
        return dict(
            inventory=inventory(),
            maps=INDEX["workflows"],
            views=[describe_view(item) for item in INDEX["workflows"]],
            stages=graph("S0")["nodes"],
            components=[
                dict(
                    id=k,
                    name=v["name"],
                    kind=v["kind"],
                    purpose=v["purpose"],
                    contract=v["contract"],
                    map=v["preferred_map"],
                    views=v.get("views", []),
                    architecture_pattern=v.get("architecture_pattern"),
                    rationale=v.get("rationale"),
                    inputs=v.get("inputs", []),
                    outputs=v.get("outputs", []),
                    dispatch=v.get("dispatch", {}),
                    status="active" if k in active else states[k],
                )
                for k, v in NODES.items()
            ],
            edges=MASTER["edges"],
            contracts=list(SCHEMA["$defs"]),
        )

    @app.get(prefix + "/contracts/{key}")
    def contract(key: str, u=Depends(user)):
        if key not in SCHEMA["$defs"]:
            raise HTTPException(404, "Unknown contract")
        return SCHEMA["$defs"][key]

    @app.get(prefix + "/workflows/{key}")
    def get_work(key: str, u=Depends(user), c=Depends(tx)):
        try:
            w = graph(key)
        except KeyError:
            raise HTTPException(404, "Unknown map")
        return dict(
            workflow=w, plan=workflow.describe(key, enabled=active_releases(c, u))
        )

    @app.get(prefix + "/sites")
    def sites(u=Depends(user), c=Depends(tx)):
        from .market import book

        visible = {r["site"] for r in project(c, u, clock())} | {
            r["site"] for r in book(c, u, clock())
        }
        rr = db.rows(c, select(db.sites))
        return [
            dict(
                id=s["id"],
                name=s["name"],
                kind=s["kind"],
                data=s["data"],
                owned=s["owner"] == u["owner"],
            )
            for s in rr
            if s["owner"] == u["owner"]
            or s["id"] in visible
            or s["data"].get("public_profile", False)
        ]

    @app.post(prefix + "/sites", status_code=201)
    def newsite(q: Site, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward", "engineer")
        db.revision(c, True)
        if c.scalar(select(db.sites.c.id).where(db.sites.c.id == q.site_id)):
            raise HTTPException(409, "Unavailable site ID")
        c.execute(
            insert(db.sites).values(
                id=q.site_id,
                owner=u["owner"],
                name=q.name,
                kind=q.kind,
                data={"sector": "industrial", "public_profile": False},
            )
        )
        db.log(c, u, "register-site", q.site_id)
        return {"id": q.site_id}

    @app.get(prefix + "/lots")
    def lots(u=Depends(user), c=Depends(tx)):
        return project(c, u, clock())

    @app.post(prefix + "/lots", status_code=201)
    def newlot(q: Lot, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward", "engineer")
        accounts.own_site(c, u, q.site)
        db.revision(c, True)
        if ts(q.valid_until).tzinfo is None or ts(q.valid_until) <= ts(clock()):
            raise ValueError("Future timezone-aware expiry required")
        if q.cotton is not None and not 0 <= q.cotton[0] <= q.cotton[1] <= 1:
            raise ValueError("Cotton fraction must be an ordered interval within 0–1")
        if c.scalar(select(db.lots.c.id).where(db.lots.c.id == q.lot_id)):
            raise HTTPException(409, "Unavailable lot ID")
        c.execute(
            insert(db.lots).values(
                id=q.lot_id,
                site=q.site,
                version=1,
                data=q.model_dump(exclude={"lot_id", "site"}),
            )
        )
        db.log(c, u, "create-private-lot", q.lot_id)
        return {"id": q.lot_id, "published": False}

    @app.put(prefix + "/lots/{key}/grant")
    def share(key: str, q: Grant, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward")
        epoch = db.revision(c, True)
        lot = db.row(c, select(db.lots).where(db.lots.c.id == key))
        if not lot:
            raise HTTPException(404, "Lot unavailable")
        accounts.own_site(c, u, lot["site"])
        if q.version != lot["version"]:
            raise HTTPException(409, "Lot changed; refresh before sharing")
        if q.active and ts(lot["data"]["valid_until"]) <= ts(clock()):
            raise HTTPException(409, "Passport expired")
        old = db.row(c, select(db.grants).where(db.grants.c.lot == key))
        if bool(old and old["active"]) == q.active:
            return {"active": q.active, "epoch": epoch, "version": q.version}
        vals = dict(
            active=int(q.active),
            audience=q.audience,
            purpose=q.purpose,
            expires=lot["data"]["valid_until"],
            epoch=epoch + 1,
        )
        if old:
            c.execute(update(db.grants).where(db.grants.c.lot == key).values(**vals))
        else:
            c.execute(insert(db.grants).values(lot=key, **vals))
        c.execute(
            update(db.lots).where(db.lots.c.id == key).values(version=q.version + 1)
        )
        from .publication import publish

        if q.active:
            publish(c, key, clock())
        db.advance(c)
        db.log(c, u, "publish" if q.active else "withdraw", key)
        return {"active": q.active, "epoch": epoch + 1, "version": q.version + 1}

    @app.get(prefix + "/network")
    def network(u=Depends(user), c=Depends(tx)):
        nodes = sites(u, c)
        permitted = {s["id"] for s in nodes}
        public = project(c, {"owner": "exchange"}, clock())
        has = {r["id"] for r in public}
        lanes = [
            ("nile", "cairo", "A", "direct"),
            ("delta", "recovery", "B", "sorting"),
            ("recovery", "cairo", "B", "recovered"),
            ("nile", "lab", "C", "assay"),
        ]
        return dict(
            nodes=nodes,
            edges=[
                dict(source=a, target=b, lot=k, kind=kind)
                for a, b, k, kind in lanes
                if k in has and a in permitted and b in permitted
            ],
            epoch=db.revision(c),
            as_of=clock(),
        )

    @app.get(prefix + "/connection-ground")
    def connection_ground(u=Depends(user), c=Depends(tx)):
        if not demo:
            raise HTTPException(409, "The 200-entity synthetic Connection Ground is available only in isolated demo mode")
        from .connection_ground import load_demo_network, add_registered_entities

        base = load_demo_network()
        custom = db.rows(
            c,
            select(db.connection_entities).where(db.connection_entities.c.owner == u["owner"]),
        )
        payload = add_registered_entities(base, custom)
        payload.pop("candidate_paths", None)
        return payload

    @app.get(prefix + "/connection-ground/cairo")
    def cairo_connection_ground(page: int = 1, page_size: int = 50, category: str | None = None, sector: str | None = None, q: str | None = None, u=Depends(user)):
        if not demo:
            raise HTTPException(409, "Cairo synthetic network is available only in isolated demo mode")
        from .cairo_demo import load_network
        payload = load_network()
        rows = payload["entities"]
        if category:
            rows = [x for x in rows if x.get("category") == category]
        if sector:
            rows = [x for x in rows if x.get("sector_id") == sector]
        if q:
            term = q.casefold()
            rows = [x for x in rows if term in x.get("name", "").casefold() or term in x.get("id", "").casefold()]
        page_size = max(1, min(page_size, 100))
        page = max(1, page)
        start = (page - 1) * page_size
        return {"network_id": payload["network_id"], "summary": payload["summary"], "geography": payload["geography"], "sector_catalogue": payload["sector_catalogue"], "material_catalogue": payload["material_catalogue"], "total_filtered": len(rows), "page": page, "page_size": page_size, "entities": rows[start:start+page_size]}

    @app.get(prefix + "/connection-ground/cairo/map")
    def cairo_connection_ground_map(u=Depends(user)):
        """Return a compact, public-to-demo map projection for the synthetic Cairo network."""
        if not demo:
            raise HTTPException(409, "Cairo synthetic network is available only in isolated demo mode")
        from .cairo_demo import load_network
        payload = load_network()
        markers = []
        for entity in payload["entities"]:
            location = entity.get("location") or {}
            lat = location.get("latitude_schematic")
            lon = location.get("longitude_schematic")
            if lat is None or lon is None:
                continue
            markers.append({
                "id": entity["id"],
                "name": entity.get("name", entity["id"]),
                "category": entity.get("category", "industrial_entity"),
                "sector": entity.get("sector", "Unclassified"),
                "zone_id": location.get("zone_id"),
                "zone_name": location.get("zone_name"),
                "latitude": lat,
                "longitude": lon,
                "geo_precision": location.get("geo_precision", "synthetic_zone_offset"),
                "synthetic": True,
            })
        return {
            "network_id": payload["network_id"],
            "summary": payload["summary"],
            "geography": payload["geography"],
            "marker_count": len(markers),
            "markers": markers,
            "coordinate_notice": "Synthetic entity coordinates distributed around industrial-zone centroids for visualization only; they are not surveyed company addresses or navigation coordinates.",
        }

    @app.get(prefix + "/connection-ground/cairo/entities/{entity_id}")
    def cairo_entity_detail(entity_id: str, u=Depends(user)):
        if not demo:
            raise HTTPException(409, "Cairo synthetic network is available only in isolated demo mode")
        from .cairo_demo import load_network
        payload = load_network()
        entity = next((x for x in payload["entities"] if x["id"] == entity_id), None)
        if not entity:
            raise HTTPException(404, "Entity not found")
        return entity

    @app.post(prefix + "/connection-ground/matching-demo")
    def cairo_matching_demo(q: NetworkAnalysis, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "planner", "engineer", "viewer")
        if not demo:
            raise HTTPException(409, "Synthetic matching showcase is available only in isolated demo mode")
        from .connection_ground import analyze_network
        from .cairo_demo import load_network, build_showcase_network
        cairo = load_network()
        # Candidate discovery is drawn from the complete 3,450-entity Cairo population;
        # the resulting bounded candidate set is solved by the existing X1/H02 workflow.
        showcase_network = build_showcase_network(cairo)
        result = analyze_network(showcase_network, q.objective)
        result["demo_scope"] = {"network_id": cairo["network_id"], "full_network_entities": cairo["summary"]["entity_count"], "factories": cairo["summary"]["factory_count"], "laboratories": cairo["summary"]["laboratory_count"], "logistics_providers": cairo["summary"]["logistics_provider_count"], "optimization_scope": "candidate_set_discovered_from_full_cairo_population", "candidate_set_size": len(showcase_network.get("candidate_paths", [])), "showcase_transaction": showcase_network.get("showcase_transaction"), "note": "Candidate discovery scans the full synthetic Cairo population; the MILP solves the bounded feasible candidate set generated for this showcase, not every possible route or a production live network."}
        matches = result.get("selected_matches", [])
        best = matches[0] if matches else None
        entity_by_id = {e["id"]: e for e in showcase_network.get("entities", [])}
        selected_candidate = next((x for x in showcase_network.get("candidate_paths", []) if best and x["id"] == best["candidate_id"]), {})
        source_entity = entity_by_id.get(best.get("source_id"), {}) if best else {}
        buyer_entity = entity_by_id.get(best.get("buyer_id"), {}) if best else {}
        lab_entity = entity_by_id.get(best.get("lab_id"), {}) if best else {}
        carrier_entity = entity_by_id.get(best.get("carrier_id"), {}) if best else {}
        source_offer = (source_entity.get("offers") or [{}])[0]
        buyer_demand = (buyer_entity.get("demands") or [{}])[0]
        quality = selected_candidate.get("source_quality", source_offer.get("quality", {}))
        result["validation_dossier"] = {
            "mathematical": {"status": "passed" if result.get("verification",{}).get("passed") else "failed", "method": "X1 workflow / H02 MILP (SciPy HiGHS)", "objective": q.objective, "candidate_count": result.get("summary",{}).get("candidate_count",0), "selected_route_count": result.get("summary",{}).get("selected_count",0), "solver_gap": result.get("solver",{}).get("relative_gap"), "independent_recheck": result.get("verification",{})},
            "technical": {"status": "passed" if best and best.get("technical_status")=="pass" else "review", "material": best.get("material_label") if best else None, "quality_gate": best.get("technical_status") if best else "no_selected_match", "measured_synthetic_quality": quality, "required_specification": selected_candidate.get("demand_specification", buyer_demand), "laboratory": {"id": lab_entity.get("id"), "name": lab_entity.get("name"), "methods": lab_entity.get("laboratory",{}).get("methods"), "turnaround_hours": lab_entity.get("laboratory",{}).get("turnaround_hours"), "assay_status": "synthetic_assay_reference_pending_real_sample"}, "process_yield": best.get("yield_rate") if best else None},
            "financial": {"status": "calculated_synthetic", "estimated_cost_egp": result.get("summary",{}).get("estimated_cost_egp",0), "virgin_substitution_value_egp": round(sum(x.get("virgin_substitution_value_egp",0) for x in matches),2), "net_savings_egp": result.get("summary",{}).get("net_savings_egp",0), "unit_costs_egp_t": {k:selected_candidate.get(k) for k in ("supplier_price_egp_t","transport_cost_egp_t","lab_cost_egp_t","prep_cost_egp_t","processing_cost_egp_t","storage_cost_egp_t")}},
            "logistics": {"status": "calculated_synthetic", "selected_routes": [{"source":x.get("source_name"),"buyer":x.get("buyer_name"),"carrier":x.get("carrier_name"),"processor":x.get("processor_name"),"laboratory":x.get("lab_name"),"distance_km":x.get("distance_km"),"fleet_capacity_t_day":carrier_entity.get("logistics",{}).get("fleet_capacity_t_day"),"vehicle_types":carrier_entity.get("logistics",{}).get("vehicle_types"),"coverage_zones":carrier_entity.get("logistics",{}).get("coverage_zones"),"cost_egp_t_km":carrier_entity.get("logistics",{}).get("cost_egp_t_km"),"on_time_rate":carrier_entity.get("logistics",{}).get("on_time_rate"),"processing_decision":"Direct reuse; no processing step required because the synthetic quality gate passes.","storage_decision":"Direct dispatch; no intermediate warehouse selected for this showcase transaction."} for x in matches]},
            "environmental": {"status": "estimated_synthetic", "recovered_material_t": result.get("summary",{}).get("recovered_t",0), "avoided_co2e_kg": result.get("summary",{}).get("avoided_co2e_kg",0), "baseline": "synthetic scenario factors; no measured plant baseline"},
            "regulatory": {"status": "simulation_gate_only", "factory_permit_status": source_entity.get("legal_entity",{}).get("permit_status"), "environmental_permit_status": source_entity.get("compliance",{}).get("environmental_permit"), "carrier_license_status": carrier_entity.get("compliance",{}).get("operating_license"), "checks": ["material handling class", "simulated permit presence", "hazardous handling capability", "evidence freshness"], "notice": "No real permit, license or legal compliance verification is claimed."},
            "risk_reliability": {"status": "screened_synthetic", "supplier_reliability": source_entity.get("reliability_score"), "buyer_reliability": buyer_entity.get("reliability_score"), "carrier_on_time_rate": carrier_entity.get("logistics",{}).get("on_time_rate"), "laboratory_repeatability": lab_entity.get("risk",{}).get("result_repeatability_score"), "supply_variability_cv": source_entity.get("risk",{}).get("supply_variability_cv"), "quality_variability_cv": source_entity.get("risk",{}).get("quality_variability_cv"), "factors": ["supply variability", "quality variation", "supplier continuity", "carrier reliability", "laboratory repeatability"]},
            "evidence_traceability": {"status": "synthetic_evidence_linked", "references": sorted({ref for m in matches for ref in m.get("evidence_refs",[]) } | set(source_entity.get("evidence_refs",[])) | set(buyer_entity.get("evidence_refs",[])) | set(lab_entity.get("evidence_refs",[])) | set(carrier_entity.get("evidence_refs",[]))), "solver_scope_hash": result.get("solver",{}).get("scope_hash"), "workflow_trace": result.get("pipeline_trace",[])},
        }
        db.log(c, u, "cairo-matching-showcase", cairo["network_id"], {"objective": q.objective, "candidate_count": result.get("summary",{}).get("candidate_count"), "selected_count": result.get("summary",{}).get("selected_count"), "solver": result.get("solver",{}).get("component")})
        return result

    @app.get(prefix + "/connection-ground/ai-status")
    def connection_ground_ai_status(u=Depends(user)):
        require_workflow_package()
        model_slots = []
        model_root = WORKFLOW_ROOT / "configs" / "models"
        for path in sorted(model_root.glob("*.yaml")):
            if path.stem == "index":
                continue
            try:
                import yaml
                raw = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
                model_slots.append({
                    "id": path.stem,
                    "name": raw.get("component_name", path.stem),
                    "enabled": bool(raw.get("enabled", False)),
                    "model_id": raw.get("model_id"),
                    "artifact_path": raw.get("artifact_path"),
                    "status": "bound" if raw.get("enabled") and (raw.get("model_id") or raw.get("artifact_path")) else "unbound",
                })
            except Exception:
                model_slots.append({"id": path.stem, "name": path.stem, "enabled": False, "status": "configuration_error"})
        h02 = config("solvers", "H02")
        return {
            "workflow_runtime": "connected",
            "workflow_map": "X1",
            "allocation_component": "H02",
            "allocation_engine": h02.get("package", "SciPy / HiGHS"),
            "allocation_enabled": bool(h02.get("enabled")),
            "candidate_retrieval": "deterministic_demo_fallback",
            "neural_models": model_slots,
            "bound_neural_models": sum(1 for m in model_slots if m["status"] == "bound"),
            "notice": "Neural model slots remain unbound in the supplied architecture. The demo uses deterministic retrieval and the connected H02 MILP workflow.",
        }

    @app.post(prefix + "/connection-ground/analyze")
    def analyze_connection_ground(q: NetworkAnalysis, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "planner", "engineer")
        if not demo:
            raise HTTPException(409, "Synthetic network optimization is available only in isolated demo mode")
        from .connection_ground import load_demo_network, analyze_network

        network_data = load_demo_network()
        result = analyze_network(network_data, q.objective)
        db.log(c, u, "connection-ground-optimize", network_data["network_id"], {
            "objective": q.objective,
            "candidate_count": result.get("summary", {}).get("candidate_count"),
            "selected_count": result.get("summary", {}).get("selected_count"),
            "solver": result.get("solver", {}).get("component"),
            "status": result.get("status"),
        })
        return result

    @app.post(prefix + "/connection-ground/entities", status_code=201)
    def register_connection_entity(q: EntityRegistration, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "planner", "engineer", "steward")
        if not demo:
            raise HTTPException(409, "Demo entity registration is available only in isolated demo mode")
        from .connection_ground import (
            SECTOR_BY_ID, CLUSTERS, CATEGORY_LABELS, CAPABILITY_LABELS,
        )
        allowed = set(CAPABILITY_LABELS)
        capabilities = list(dict.fromkeys(q.capabilities))
        unknown = sorted(set(capabilities) - allowed)
        if unknown:
            raise ValueError("Unsupported capabilities: " + ", ".join(unknown))
        if q.sector not in SECTOR_BY_ID:
            raise ValueError("Unknown industrial sector")
        cluster = next((x for x in CLUSTERS if x["id"] == q.cluster), None) if q.cluster else next(x for x in CLUSTERS if x["sector"] == q.sector)
        if not cluster:
            raise ValueError("Unknown industrial cluster")
        category_order = [
            ("manufacturing", "manufacturer"), ("waste_generation", "manufacturer"),
            ("material_consumption", "manufacturer"), ("recycling", "recycler"),
            ("material_processing", "processor"), ("laboratory_testing", "laboratory"),
            ("quality_certification", "laboratory"), ("transportation", "carrier"),
            ("reverse_logistics", "carrier"), ("storage", "warehouse"),
            ("cross_docking", "warehouse"), ("waste_collection", "waste_manager"),
            ("sorting", "waste_manager"), ("raw_material_supply", "supplier"),
            ("material_trading", "trader"), ("waste_treatment", "treatment"),
            ("hazardous_material_handling", "treatment"),
        ]
        category = next((cat for cap, cat in category_order if cap in capabilities), "manufacturer")
        entity_id = "ENT-" + db.uid()[:10].upper()
        import random
        seed_value = int(entity_id[-8:], 16)
        rng = random.Random(seed_value)
        data = {
            "category": category,
            "category_label": CATEGORY_LABELS[category],
            "sector_label": SECTOR_BY_ID[q.sector][1],
            "cluster": cluster["id"],
            "cluster_name": cluster["name"],
            "x": round(cluster["x"] + rng.uniform(-6, 6), 3),
            "z": round(cluster["z"] + rng.uniform(-6, 6), 3),
            "capacity_t_day": q.capacity_t_day,
            "description": q.description,
            "profile_status": "needs_operational_profile",
            "visibility": "private",
            "synthetic": False,
        }
        c.execute(insert(db.connection_entities).values(
            id=entity_id, owner=u["owner"], name=q.name, sector=q.sector,
            capabilities=capabilities, data=data, created=db.now(),
        ))
        db.log(c, u, "register-connection-entity", entity_id, {"category": category, "capabilities": capabilities})
        return {"id": entity_id, "name": q.name, "category": category, "capabilities": capabilities, "profile_status": "needs_operational_profile", "visible": True}

    @app.get(prefix + "/scenarios")
    def scenarios(u=Depends(user)):
        return DATA["scenarios"] if demo else []

    @app.get(prefix + "/runs")
    def runs(u=Depends(user), c=Depends(tx)):
        rr = db.rows(
            c,
            select(db.runs)
            .where(db.runs.c.owner == u["owner"], db.runs.c.epoch == db.revision(c))
            .order_by(db.runs.c.created.desc())
            .limit(100),
        )
        return [
            dict(
                id=r["id"],
                created=r["created"],
                state=r["state"],
                scenario=r["data"]["scenario"]["id"],
                status=r["data"]["result"]["status"],
                cost=r["data"]["result"].get("objective_EGP"),
                carbon=r["data"]["result"].get("plan", {}).get("kgCO2e"),
            )
            for r in rr
        ]

    @app.post(prefix + "/runs", status_code=201)
    def solve(q: Solve, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "planner")
        epoch = db.revision(c, True)
        if not demo:
            raise HTTPException(
                409,
                "Install a commissioned planning fixture and site rules before running live allocation",
            )
        data = calculate(c, u, clock(), q.scenario, q.quantity, q.carbon, q.sorter)
        key = db.uid()
        c.execute(
            insert(db.runs).values(
                id=key,
                owner=u["owner"],
                epoch=epoch,
                created=db.now(),
                state="proposed" if data["result"]["has_incumbent"] else "no_plan",
                data=data,
            )
        )
        db.log(c, u, "solve", key, {"scenario": q.scenario})
        return {"id": key, "status": data["result"]["status"]}

    @app.get(prefix + "/runs/{key}")
    def detail(key: str, u=Depends(user), c=Depends(tx)):
        return visible_run(c, u, key)

    @app.get(prefix + "/runs/{key}/certificate")
    def certificate(key: str, u=Depends(user), c=Depends(tx)):
        r = visible_run(c, u, key)
        raw = next(
            (t["payload"] for t in r["data"]["trace"] if t["node"] == "H09"), None
        )
        if not raw:
            raise HTTPException(409, "No independently verified incumbent")
        cert = dict(raw, approval_state=r["state"])
        return dict(
            run_id=key,
            data_class=r["data"]["data_class"],
            certificate=cert,
            sha256=db.digest(cert),
            trace=[
                {k: v for k, v in t.items() if k != "payload"}
                for t in r["data"]["trace"]
            ],
        )

    @app.post(prefix + "/runs/{key}/decision")
    def decide(key: str, q: Decision, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "approver")
        r = visible_run(c, u, key, True)
        dest = "approved" if q.decision == "approve" else "declined"
        if r["state"] == dest:
            return {"state": dest}
        if r["state"] != "proposed":
            raise HTTPException(409, "Only a current verified proposal can be decided")
        cert = certificate(key, u, c)["certificate"]
        if ts(cert["valid_until"]) <= ts(clock()):
            raise HTTPException(409, "Certificate expired")
        if dest == "approved":
            caps = {o["id"]: o for o in DATA["options"]}
            resources = {}
            for item in r["data"]["result"]["plan"]["allocations"]:
                o = caps[item["option"]]
                k = "lot-" + o["lot"]
                resources[k] = resources.get(k, 0) + item["input_t"]
                resources["lane-" + o["id"]] = item["trips"]
                if o["step"] == "sort":
                    resources["sorter-P"] = (
                        resources.get("sorter-P", 0) + item["input_t"]
                    )
            for k, amt in resources.items():
                cap = (
                    DATA["processor"]["input_capacity_t"]
                    if k == "sorter-P"
                    else 1
                    if k.startswith("lane-")
                    else c.scalar(select(db.lots.c.data).where(db.lots.c.id == k[4:]))[
                        "available_t"
                    ]
                )
                used = sum(
                    float(x)
                    for x in c.scalars(
                        select(db.reservations.c.amount).where(
                            db.reservations.c.resource == k
                        )
                    )
                )
                if used + amt > cap + 1e-7:
                    raise HTTPException(409, "Capacity already committed for " + k)
            for k, amt in resources.items():
                c.execute(
                    insert(db.reservations).values(
                        id=db.uid(), run=key, resource=k, amount=str(amt)
                    )
                )
        c.execute(update(db.runs).where(db.runs.c.id == key).values(state=dest))
        db.log(c, u, dest, key, {"proposed_certificate_sha256": db.digest(cert)})
        return {"state": dest}

    @app.post(prefix + "/runs/{key}/outcomes")
    def outcome(key: str, q: Observed, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "approver")
        r = visible_run(c, u, key, True)
        if r["state"] != "approved":
            raise HTTPException(409, "Approve before recording an outcome")
        existing = db.row(c, select(db.outcomes).where(db.outcomes.c.run == key))
        if existing:
            if existing["data"] == q.model_dump():
                return {"id": existing["id"]}
            raise HTTPException(409, "A verified outcome already exists")
        oid = db.uid()
        c.execute(
            insert(db.outcomes).values(
                id=oid, run=key, owner=u["owner"], created=db.now(), data=q.model_dump()
            )
        )
        db.log(c, u, "record-outcome", key)
        return {"id": oid}

    @app.get(prefix + "/outcomes")
    def outcomes(u=Depends(user), c=Depends(tx)):
        return db.rows(
            c,
            select(db.outcomes)
            .join(db.runs, db.runs.c.id == db.outcomes.c.run)
            .where(
                db.outcomes.c.owner == u["owner"], db.runs.c.epoch == db.revision(c)
            ),
        )

    @app.get(prefix + "/evidence/{site}")
    def evidence(site: str, u=Depends(user), c=Depends(tx)):
        accounts.own_site(c, u, site)
        return db.rows(
            c,
            select(db.evidence)
            .where(db.evidence.c.site == site)
            .order_by(db.evidence.c.created.desc())
            .limit(150),
        )

    @app.post(prefix + "/evidence/{site}/manual")
    def manual(site: str, q: Manual, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward", "engineer")
        accounts.own_site(c, u, site)
        db.revision(c, True)
        return save_observations(c, u, site, "manual", [q.model_dump()])

    @app.post(prefix + "/evidence/{site}/upload")
    def upload(site: str, file: UploadFile = File(...), u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward", "engineer")
        accounts.own_site(c, u, site)
        blob = file.file.read(MAX_BYTES + 1)
        try:
            kind, items = parse(file.filename or "", blob)
        except Exception as exc:
            raise HTTPException(422, "Unreadable input: " + str(exc))
        db.revision(c, True)
        return save_observations(c, u, site, kind, items)

    @app.post(prefix + "/workflows/{key}/run")
    def run_workflow(key: str, q: WorkflowRun, u=Depends(user), c=Depends(tx)):
        accounts.require(u, "steward", "engineer", "planner")
        site = q.site or u["owner"]
        if q.site:
            accounts.own_site(c, u, site)
        try:
            graph(key)
        except KeyError:
            raise HTTPException(404, "Unknown map")
        links = {
            r["id"]: [r["id"]]
            for r in project(c, u, clock())
            if r["owner_view"] and r["site"] == site
        }
        ctx = workflow.site_context(
            site, clock(), (ts(clock()) + timedelta(days=1)).isoformat(), links
        )
        ctx["epoch"] = db.revision(c)
        ctx["releases"] = active_releases(c, u)
        ctx["actor"] = u["id"]
        selection = q.selection
        bindings = q.bindings
        if q.sample:
            if key != "I1" or not demo:
                raise ValueError("The supplied acquisition replay belongs to map I1")
            selection = ["S01", "A01", "M01"]
            bindings = {"S01": {"SourceBatch": [workflow.sample_batch(site)]}}
        result = workflow.execute(key, selection, bindings, ctx)
        rid = db.uid()
        c.execute(
            insert(db.workflow_runs).values(
                id=rid,
                scope_epoch=db.revision(c),
                owner=u["owner"],
                site=site,
                workflow=key,
                created=db.now(),
                data=result,
            )
        )
        db.log(c, u, "workflow-" + result["status"], key, {"run": rid})
        return dict(id=rid, **result)

    @app.get(prefix + "/workflow-history")
    def work_history(u=Depends(user), c=Depends(tx)):
        rr = db.rows(
            c,
            select(db.workflow_runs)
            .where(
                db.workflow_runs.c.owner == u["owner"],
                db.workflow_runs.c.scope_epoch == db.revision(c),
            )
            .order_by(db.workflow_runs.c.created.desc())
            .limit(60),
        )
        return [
            dict(
                id=x["id"],
                site=x["site"],
                workflow=x["workflow"],
                created=x["created"],
                status=x["data"]["status"],
                trace=x["data"]["trace"],
                reason=x["data"].get("reason"),
            )
            for x in rr
        ]

    @app.get(prefix + "/solvers/{key}")
    def solver(key: str, u=Depends(user)):
        if key not in ("H02", "H03", "H04", "H06"):
            raise HTTPException(404)
        return dict(config=config("solvers", key), example=example(key))

    @app.post(prefix + "/solvers/{key}")
    def solve_one(key: str, q: dict[str, Any], u=Depends(user), c=Depends(tx)):
        accounts.require(u, "planner", "engineer")
        if (
            len(q.get("variables", [])) > 1000
            or len(q.get("rows", [])) > 1500
            or len(q.get("dispatch", {}).get("jobs", [])) > 60
        ):
            raise ValueError("Interactive instance limit exceeded")
        if key not in ("H02", "H03", "H04", "H06"):
            raise HTTPException(404)
        res = invoke(key, q)
        rid = db.uid()
        c.execute(
            insert(db.workflow_runs).values(
                id=rid,
                scope_epoch=db.revision(c),
                owner=u["owner"],
                site=u["owner"],
                workflow=key,
                created=db.now(),
                data=dict(
                    status=res["status"],
                    trace=[
                        {"node": key, "status": res["status"], "hash": db.digest(res)}
                    ],
                    input=q,
                    result=res,
                ),
            )
        )
        db.log(c, u, "solve-" + key, rid)
        return res

    @app.get(prefix + "/audit")
    def audit(u=Depends(user), c=Depends(tx)):
        return db.rows(
            c,
            select(db.audit)
            .where(db.audit.c.owner == u["owner"])
            .order_by(db.audit.c.created.desc())
            .limit(200),
        )

    from .jobs import mount as mount_jobs

    mount_jobs(app, prefix, tx, user, queue, solve, run_workflow, Solve, WorkflowRun)
    from .market import mount as mount_market
    from .inspection import mount as mount_inspection

    mount_market(app, prefix, tx, user, clock)
    mount_inspection(app, prefix, tx, user, clock, engine, demo)
    from .twins import mount as mount_twins

    mount_twins(app, prefix, user, tx, sites, network, lots)
    from .learning import mount

    mount(app, prefix, tx, user, clock, demo)
    public = ROOT / "frontend" / "dist"

    @app.get("/connection-ground", include_in_schema=False)
    def connection_ground_console():
        return RedirectResponse(url="/", status_code=307)

    if public.is_dir():
        app.mount("/", StaticFiles(directory=public, html=True), name="console")
    return app
