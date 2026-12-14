"""Deterministic synthetic industrial ecosystem and network-wide H02 optimization.

The generated dataset is a presentation fixture, not real company or geospatial data.
It deliberately uses the existing ECOLOOP workflow runtime and H02 MILP adapter.
"""
from __future__ import annotations

import json
import math
import random
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "demo" / "connection_ground_200.json"
SEED = 20261210

SECTORS = [
    ("textiles", "Textiles & Fibres", "cotton_clippings", "Cotton clipping"),
    ("food", "Food & Beverage", "organic_residue", "Organic residue"),
    ("petrochemicals", "Petrochemicals", "polymer_offcuts", "Polymer offcuts"),
    ("metals", "Metals & Foundries", "ferrous_scrap", "Ferrous scrap"),
    ("cement", "Cement & Minerals", "mineral_fines", "Mineral fines"),
    ("paper", "Paper & Pulp", "paper_fibre", "Recovered paper fibre"),
    ("plastics", "Plastics & Packaging", "pet_regrind", "PET regrind"),
    ("glass", "Glass Manufacturing", "glass_cullet", "Glass cullet"),
    ("pharma", "Pharmaceuticals", "solvent_recovery", "Recoverable solvent"),
    ("agri", "Agriculture & Bio-resources", "biomass_residue", "Biomass residue"),
]
SECTOR_BY_ID = {x[0]: x for x in SECTORS}
CLUSTERS = [
    {"id": "CL-01", "name": "Textile & Fibre Park", "sector": "textiles", "x": -38, "z": -25},
    {"id": "CL-02", "name": "Food Processing Park", "sector": "food", "x": -12, "z": -34},
    {"id": "CL-03", "name": "Petrochemical Zone", "sector": "petrochemicals", "x": 17, "z": -33},
    {"id": "CL-04", "name": "Metals & Foundry Zone", "sector": "metals", "x": 42, "z": -20},
    {"id": "CL-05", "name": "Cement & Minerals Zone", "sector": "cement", "x": -43, "z": 5},
    {"id": "CL-06", "name": "Paper & Pulp Park", "sector": "paper", "x": -15, "z": 8},
    {"id": "CL-07", "name": "Plastics & Packaging Park", "sector": "plastics", "x": 15, "z": 7},
    {"id": "CL-08", "name": "Glass Manufacturing Zone", "sector": "glass", "x": 43, "z": 9},
    {"id": "CL-09", "name": "Pharma & Chemicals Zone", "sector": "pharma", "x": -20, "z": 34},
    {"id": "CL-10", "name": "Bio-resources Park", "sector": "agri", "x": 20, "z": 34},
]

CATEGORY_COUNTS = {
    "manufacturer": 100,
    "processor": 20,
    "recycler": 15,
    "laboratory": 10,
    "carrier": 20,
    "warehouse": 10,
    "waste_manager": 10,
    "supplier": 5,
    "trader": 5,
    "treatment": 5,
}

CATEGORY_LABELS = {
    "manufacturer": "Manufacturer",
    "processor": "Processing facility",
    "recycler": "Recycling facility",
    "laboratory": "Laboratory",
    "carrier": "Transportation provider",
    "warehouse": "Warehouse",
    "waste_manager": "Waste management provider",
    "supplier": "Material supplier",
    "trader": "Material trader",
    "treatment": "Treatment facility",
}

CAPABILITY_LABELS = {
    "manufacturing": "Manufacturing",
    "waste_generation": "Waste generation",
    "material_consumption": "Material consumption",
    "material_processing": "Material processing",
    "recycling": "Recycling",
    "laboratory_testing": "Laboratory testing",
    "quality_certification": "Quality certification",
    "transportation": "Transportation",
    "reverse_logistics": "Reverse logistics",
    "storage": "Storage",
    "cross_docking": "Cross-docking",
    "waste_collection": "Waste collection",
    "sorting": "Sorting",
    "raw_material_supply": "Raw material supply",
    "material_trading": "Material trading",
    "waste_treatment": "Waste treatment",
    "hazardous_material_handling": "Hazardous material handling",
}


def _distance(a: dict, b: dict) -> float:
    return math.hypot(float(a["x"]) - float(b["x"]), float(a["z"]) - float(b["z"])) * 1.65


def _cluster_for_sector(sector: str) -> dict:
    return next(c for c in CLUSTERS if c["sector"] == sector)


def _place(rng: random.Random, cluster: dict, spread: float = 7.0) -> tuple[float, float]:
    return (
        round(cluster["x"] + rng.uniform(-spread, spread), 3),
        round(cluster["z"] + rng.uniform(-spread, spread), 3),
    )


def build_demo_network() -> dict[str, Any]:
    rng = random.Random(SEED)
    entities: list[dict[str, Any]] = []
    by_category: dict[str, list[dict[str, Any]]] = {k: [] for k in CATEGORY_COUNTS}
    sector_factories: dict[str, list[dict[str, Any]]] = {x[0]: [] for x in SECTORS}

    # 100 manufacturers: each sector receives 10 factories, with 6 suppliers and
    # 6 demanders (two factories participate on both sides).
    for si, sector in enumerate(SECTORS):
        sid, sector_name, material, material_label = sector
        cluster = _cluster_for_sector(sid)
        for local in range(10):
            idx = si * 10 + local + 1
            x, z = _place(rng, cluster)
            has_offer = local < 6
            has_demand = local >= 4
            capabilities = ["manufacturing"]
            if has_offer:
                capabilities.append("waste_generation")
            if has_demand:
                capabilities.append("material_consumption")
            if local in (1, 6, 8):
                capabilities.append("quality_control")
            offer = None
            demand = None
            if has_offer:
                available = round(rng.uniform(9, 74), 2)
                purity = round(rng.uniform(0.76, 0.995), 3)
                contamination = round(1 - purity, 3)
                offer = {
                    "id": f"OFF-{idx:03d}",
                    "material": material,
                    "material_label": material_label,
                    "available_t": available,
                    "purity": purity,
                    "contamination": contamination,
                    "asking_price_egp_t": round(rng.uniform(80, 390), 2),
                    "requires_processing": contamination > 0.13,
                    "assay_required": contamination > 0.10 or local % 3 == 0,
                    "valid_days": rng.choice([7, 14, 21, 30]),
                    "basis": "dry_mass",
                }
            if has_demand:
                demand = {
                    "id": f"DEM-{idx:03d}",
                    "material": material,
                    "material_label": material_label,
                    "required_t": round(rng.uniform(8, 68), 2),
                    "minimum_purity": round(rng.uniform(0.82, 0.94), 3),
                    "maximum_contamination": round(rng.uniform(0.06, 0.15), 3),
                    "virgin_material_cost_egp_t": round(rng.uniform(1700, 4700), 2),
                    "delivery_window_days": rng.choice([7, 14, 21]),
                }
            entity = {
                "id": f"MFG-{idx:03d}",
                "name": f"{sector_name.split('&')[0].strip()} Works {idx:03d}",
                "category": "manufacturer",
                "category_label": CATEGORY_LABELS["manufacturer"],
                "kind": "manufacturer",
                "sector": sid,
                "sector_label": sector_name,
                "cluster": cluster["id"],
                "cluster_name": cluster["name"],
                "x": x,
                "z": z,
                "capabilities": capabilities,
                "offers": [offer] if offer else [],
                "demands": [demand] if demand else [],
                "capacity_t_day": round(rng.uniform(80, 420), 2),
                "reliability": round(rng.uniform(0.84, 0.995), 3),
                "permit_status": "simulated_recorded",
                "profile_status": "complete",
                "synthetic": True,
            }
            entities.append(entity)
            by_category["manufacturer"].append(entity)
            sector_factories[sid].append(entity)

    # Processing facilities and recyclers are assigned material capabilities.
    processor_pool: dict[str, list[dict[str, Any]]] = {x[2]: [] for x in SECTORS}
    for category, count, prefix in [("processor", 20, "PRC"), ("recycler", 15, "REC")]:
        for i in range(1, count + 1):
            sector = SECTORS[(i * 3 + (0 if category == "processor" else 4)) % len(SECTORS)]
            sid, sector_name, material, material_label = sector
            cluster = _cluster_for_sector(sid)
            x, z = _place(rng, cluster, 10.0)
            # Each facility can accept its primary material and one adjacent material.
            adjacent = SECTORS[(SECTORS.index(sector) + 1) % len(SECTORS)]
            accepted = [material, adjacent[2]]
            entity = {
                "id": f"{prefix}-{i:03d}",
                "name": f"{sector_name.split('&')[0].strip()} {CATEGORY_LABELS[category]} {i:02d}",
                "category": category,
                "category_label": CATEGORY_LABELS[category],
                "kind": category,
                "sector": sid,
                "sector_label": sector_name,
                "cluster": cluster["id"],
                "cluster_name": cluster["name"],
                "x": x,
                "z": z,
                "capabilities": ["material_processing", "recycling"] if category == "recycler" else ["material_processing"],
                "accepted_materials": accepted,
                "output_materials": accepted,
                "capacity_t_day": round(rng.uniform(28, 150), 2),
                "processing_cost_egp_t": round(rng.uniform(240, 720), 2),
                "yield_rate": round(rng.uniform(0.82, 0.96), 3),
                "reliability": round(rng.uniform(0.82, 0.99), 3),
                "permit_status": "simulated_recorded",
                "profile_status": "complete",
                "synthetic": True,
            }
            entities.append(entity)
            by_category[category].append(entity)
            for m in accepted:
                processor_pool[m].append(entity)

    for i in range(1, CATEGORY_COUNTS["laboratory"] + 1):
        sector = SECTORS[(i * 2) % len(SECTORS)]
        cluster = _cluster_for_sector(sector[0])
        x, z = _place(rng, cluster, 12.0)
        entity = {
            "id": f"LAB-{i:03d}",
            "name": f"Industrial Materials Laboratory {i:02d}",
            "category": "laboratory", "category_label": CATEGORY_LABELS["laboratory"], "kind": "laboratory",
            "sector": sector[0], "sector_label": sector[1], "cluster": cluster["id"], "cluster_name": cluster["name"],
            "x": x, "z": z,
            "capabilities": ["laboratory_testing", "quality_certification"],
            "test_methods": ["composition", "moisture", "purity", "contamination"],
            "capacity_t_day": round(rng.uniform(25, 120), 2),
            "test_fee_egp": round(rng.uniform(450, 1600), 2),
            "turnaround_hours": rng.choice([8, 12, 24, 36, 48]),
            "reliability": round(rng.uniform(0.9, 0.999), 3),
            "permit_status": "simulated_recorded", "profile_status": "complete", "synthetic": True,
        }
        entities.append(entity); by_category["laboratory"].append(entity)

    for i in range(1, CATEGORY_COUNTS["carrier"] + 1):
        cluster = CLUSTERS[(i * 3) % len(CLUSTERS)]
        x, z = _place(rng, cluster, 15.0)
        entity = {
            "id": f"TRN-{i:03d}", "name": f"Regional Industrial Logistics {i:02d}",
            "category": "carrier", "category_label": CATEGORY_LABELS["carrier"], "kind": "carrier",
            "sector": cluster["sector"], "sector_label": SECTOR_BY_ID[cluster["sector"]][1],
            "cluster": cluster["id"], "cluster_name": cluster["name"], "x": x, "z": z,
            "capabilities": ["transportation", "reverse_logistics"],
            "capacity_t_day": round(rng.uniform(90, 520), 2),
            "cost_egp_t_km": round(rng.uniform(0.65, 1.85), 3),
            "fixed_trip_cost_egp": round(rng.uniform(180, 620), 2),
            "vehicle_types": rng.sample(["covered", "bulk", "tanker", "flatbed", "reefer"], 2),
            "reliability": round(rng.uniform(0.82, 0.995), 3),
            "permit_status": "simulated_recorded", "profile_status": "complete", "synthetic": True,
        }
        entities.append(entity); by_category["carrier"].append(entity)

    for i in range(1, CATEGORY_COUNTS["warehouse"] + 1):
        cluster = CLUSTERS[(i * 7) % len(CLUSTERS)]
        x, z = _place(rng, cluster, 12.0)
        entity = {
            "id": f"WH-{i:03d}", "name": f"Industrial Storage Hub {i:02d}",
            "category": "warehouse", "category_label": CATEGORY_LABELS["warehouse"], "kind": "warehouse",
            "sector": cluster["sector"], "sector_label": SECTOR_BY_ID[cluster["sector"]][1],
            "cluster": cluster["id"], "cluster_name": cluster["name"], "x": x, "z": z,
            "capabilities": ["storage", "cross_docking"],
            "capacity_t_day": round(rng.uniform(45, 260), 2),
            "storage_cost_egp_t_day": round(rng.uniform(12, 48), 2),
            "reliability": round(rng.uniform(0.86, 0.995), 3),
            "permit_status": "simulated_recorded", "profile_status": "complete", "synthetic": True,
        }
        entities.append(entity); by_category["warehouse"].append(entity)

    extras = [
        ("waste_manager", "WST", "waste_collection", "Waste collection & sorting"),
        ("supplier", "SUP", "raw_material_supply", "Secondary material supply"),
        ("trader", "TRD", "material_trading", "Industrial material trading"),
        ("treatment", "TMT", "waste_treatment", "Waste treatment"),
    ]
    for category, prefix, capability, label in extras:
        for i in range(1, CATEGORY_COUNTS[category] + 1):
            cluster = CLUSTERS[(i * 5 + len(entities)) % len(CLUSTERS)]
            x, z = _place(rng, cluster, 13.0)
            caps = [capability]
            if category == "waste_manager": caps.append("sorting")
            if category == "treatment": caps.append("hazardous_material_handling")
            entity = {
                "id": f"{prefix}-{i:03d}", "name": f"{label} Operator {i:02d}",
                "category": category, "category_label": CATEGORY_LABELS[category], "kind": category,
                "sector": cluster["sector"], "sector_label": SECTOR_BY_ID[cluster["sector"]][1],
                "cluster": cluster["id"], "cluster_name": cluster["name"], "x": x, "z": z,
                "capabilities": caps, "capacity_t_day": round(rng.uniform(25, 180), 2),
                "reliability": round(rng.uniform(0.8, 0.99), 3),
                "permit_status": "simulated_recorded", "profile_status": "complete", "synthetic": True,
            }
            entities.append(entity); by_category[category].append(entity)

    # Create a set of candidate pathways. These are potential links, not commitments.
    offers = [(e, o) for e in by_category["manufacturer"] for o in e["offers"]]
    demands = [(e, d) for e in by_category["manufacturer"] for d in e["demands"]]
    carriers = by_category["carrier"]
    labs = by_category["laboratory"]
    warehouses = by_category["warehouse"]
    candidates: list[dict[str, Any]] = []
    for source, offer in offers:
        compatible = [(buyer, demand) for buyer, demand in demands if buyer["id"] != source["id"] and demand["material"] == offer["material"]]
        compatible.sort(key=lambda pair: _distance(source, pair[0]))
        for buyer, demand in compatible[:3]:
            direct_ok = offer["purity"] >= demand["minimum_purity"] and offer["contamination"] <= demand["maximum_contamination"] and not offer["requires_processing"]
            routes: list[dict[str, Any]] = []
            if direct_ok:
                routes.append({"processor": None, "yield": 1.0, "processing_cost": 0.0, "path_type": "direct"})
                # Keep a processed alternative for some streams so the solver can compare pathways.
                if (int(source["id"].split("-")[-1]) + int(buyer["id"].split("-")[-1])) % 4 == 0:
                    pool = processor_pool.get(offer["material"], [])
                    if pool:
                        p = min(pool, key=lambda v: _distance(source, v) + _distance(v, buyer))
                        routes.append({"processor": p, "yield": p["yield_rate"], "processing_cost": p["processing_cost_egp_t"], "path_type": "processed"})
            else:
                pool = processor_pool.get(offer["material"], [])
                if pool:
                    p = min(pool, key=lambda v: _distance(source, v) + _distance(v, buyer))
                    routes.append({"processor": p, "yield": p["yield_rate"], "processing_cost": p["processing_cost_egp_t"], "path_type": "processed"})
            for route in routes:
                processor = route["processor"]
                path_distance = _distance(source, buyer)
                if processor:
                    path_distance = _distance(source, processor) + _distance(processor, buyer)
                carrier = min(carriers, key=lambda v: _distance(source, v) + _distance(v, buyer))
                needs_lab = bool(offer["assay_required"] or not direct_ok or processor)
                lab = min(labs, key=lambda v: _distance(source, v) + _distance(v, buyer)) if needs_lab else None
                warehouse = None
                if path_distance > 48 or (int(source["id"].split("-")[-1]) % 5 == 0):
                    warehouse = min(warehouses, key=lambda v: _distance(source, v) + _distance(v, buyer))
                transport_cost = path_distance * carrier["cost_egp_t_km"]
                lab_cost = (lab["test_fee_egp"] / max(10.0, offer["available_t"])) if lab else 0.0
                storage_cost = warehouse["storage_cost_egp_t_day"] * 1.5 if warehouse else 0.0
                supplier_price = offer["asking_price_egp_t"]
                prep_cost = rng.uniform(45, 135)
                virgin_value = demand["virgin_material_cost_egp_t"]
                yield_rate = route["yield"]
                net_benefit = yield_rate * virgin_value - supplier_price - route["processing_cost"] - transport_cost - lab_cost - storage_cost - prep_cost
                fixed_cost = carrier["fixed_trip_cost_egp"] + (lab["test_fee_egp"] * 0.18 if lab else 0)
                cid = f"CAND-{len(candidates)+1:04d}"
                candidates.append({
                    "id": cid,
                    "offer_id": offer["id"], "demand_id": demand["id"],
                    "source_id": source["id"], "buyer_id": buyer["id"],
                    "material": offer["material"], "material_label": offer["material_label"],
                    "processor_id": processor["id"] if processor else None,
                    "carrier_id": carrier["id"], "lab_id": lab["id"] if lab else None,
                    "warehouse_id": warehouse["id"] if warehouse else None,
                    "path_type": route["path_type"], "yield_rate": round(yield_rate, 4),
                    "distance_km": round(path_distance, 2),
                    "transport_cost_egp_t": round(transport_cost, 2),
                    "processing_cost_egp_t": round(route["processing_cost"], 2),
                    "supplier_price_egp_t": round(supplier_price, 2),
                    "lab_cost_egp_t": round(lab_cost, 2),
                    "storage_cost_egp_t": round(storage_cost, 2),
                    "prep_cost_egp_t": round(prep_cost, 2),
                    "virgin_value_egp_t": round(virgin_value, 2),
                    "net_benefit_egp_t": round(net_benefit, 2),
                    "fixed_cost_egp": round(fixed_cost, 2),
                    "supply_t": offer["available_t"], "demand_t": demand["required_t"],
                    "processor_capacity_t": processor["capacity_t_day"] if processor else None,
                    "carrier_capacity_t": carrier["capacity_t_day"],
                    "lab_capacity_t": lab["capacity_t_day"] if lab else None,
                    "warehouse_capacity_t": warehouse["capacity_t_day"] if warehouse else None,
                    "min_batch_t": 1.0,
                    "technical_status": "pass" if direct_ok or processor else "hold",
                    "technical_reason": "Direct quality gate passed" if direct_ok and not processor else "Processing pathway required; yield and capacity applied",
                    "synthetic": True,
                })

    # Material-flow connections from the candidate pathways.
    edge_map: dict[tuple, dict] = {}
    def add_edge(source: str, target: str, kind: str, material: str | None = None, tonnes: float | None = None, candidate_id: str | None = None):
        if source == target:
            return
        key = (source, target, kind, material or "")
        if key not in edge_map:
            edge_map[key] = {
                "id": f"EDGE-{len(edge_map)+1:05d}", "source": source, "target": target,
                "kind": kind, "material": material, "tonnes": round(tonnes, 2) if tonnes else None,
                "candidate_ids": [], "synthetic": True,
            }
        if candidate_id and candidate_id not in edge_map[key]["candidate_ids"]:
            edge_map[key]["candidate_ids"].append(candidate_id)

    for c in candidates:
        if c["processor_id"]:
            add_edge(c["source_id"], c["processor_id"], "material_to_processing", c["material"], c["supply_t"], c["id"])
            add_edge(c["processor_id"], c["buyer_id"], "processed_material_to_demand", c["material"], c["demand_t"], c["id"])
        else:
            add_edge(c["source_id"], c["buyer_id"], "direct_material_match", c["material"], min(c["supply_t"], c["demand_t"]), c["id"])
        add_edge(c["carrier_id"], c["source_id"], "transport_service", c["material"], None, c["id"])
        if c["lab_id"]:
            add_edge(c["lab_id"], c["source_id"], "quality_service", c["material"], None, c["id"])
        if c["warehouse_id"]:
            add_edge(c["warehouse_id"], c["buyer_id"], "storage_service", c["material"], None, c["id"])

    # Extra service coverage edges keep all infrastructure visible in the network map.
    manufacturers = by_category["manufacturer"]
    for cat in ("processor", "recycler", "laboratory", "carrier", "warehouse", "waste_manager", "supplier", "trader", "treatment"):
        for provider in by_category[cat]:
            nearest = sorted(manufacturers, key=lambda m: _distance(provider, m))[:2]
            edge_kind = {
                "processor": "processing_service", "recycler": "recycling_service",
                "laboratory": "testing_service", "carrier": "transport_service",
                "warehouse": "storage_service", "waste_manager": "collection_service",
                "supplier": "supply_service", "trader": "trading_service", "treatment": "treatment_service",
            }[cat]
            for factory in nearest:
                add_edge(provider["id"], factory["id"], edge_kind, None, None, None)

    # A handful of inter-cluster corridors make the city-scale layout readable.
    for i, cluster in enumerate(CLUSTERS):
        next_cluster = CLUSTERS[(i + 1) % len(CLUSTERS)]
        a = min((e for e in entities if e["cluster"] == cluster["id"]), key=lambda e: e["id"])
        b = min((e for e in entities if e["cluster"] == next_cluster["id"]), key=lambda e: e["id"])
        add_edge(a["id"], b["id"], "industrial_corridor", None, None, None)

    summary = {
        "entity_count": len(entities),
        "connection_count": len(edge_map),
        "manufacturer_count": CATEGORY_COUNTS["manufacturer"],
        "service_provider_count": len(entities) - CATEGORY_COUNTS["manufacturer"],
        "sector_count": len(SECTORS),
        "cluster_count": len(CLUSTERS),
        "offer_count": sum(len(e.get("offers", [])) for e in entities),
        "demand_count": sum(len(e.get("demands", [])) for e in entities),
        "candidate_path_count": len(candidates),
        "category_counts": CATEGORY_COUNTS,
        "sector_counts": {sid: len(sector_factories[sid]) for sid, *_ in SECTORS},
    }
    return {
        "network_id": "ECOLOOP-CG-200-SYNTHETIC",
        "title": "Simulated Industrial Ecosystem",
        "region_label": "Egypt industrial corridor · schematic simulation",
        "simulation": True,
        "notice": "All entities, coordinates, quantities, prices, capacities, permits and connections in this network are synthetic demo data. They are not real companies or verified geographic records.",
        "summary": summary,
        "sectors": [{"id": s[0], "name": s[1], "material": s[2], "material_label": s[3]} for s in SECTORS],
        "clusters": CLUSTERS,
        "entities": entities,
        "connections": list(edge_map.values()),
        "candidate_paths": candidates,
    }


def load_demo_network() -> dict[str, Any]:
    if DATA_FILE.exists():
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    return build_demo_network()


def add_registered_entities(network: dict[str, Any], rows: list[dict[str, Any]]) -> dict[str, Any]:
    result = dict(network)
    entities = list(network["entities"])
    for row in rows:
        data = dict(row["data"] or {})
        entities.append({
            "id": row["id"], "name": row["name"],
            "category": data.get("category", "manufacturer"),
            "category_label": data.get("category_label", "Registered entity"),
            "kind": data.get("category", "manufacturer"),
            "sector": row["sector"], "sector_label": data.get("sector_label", row["sector"]),
            "cluster": data.get("cluster", "CL-01"), "cluster_name": data.get("cluster_name", "Custom cluster"),
            "x": data.get("x", 0), "z": data.get("z", 0),
            "capabilities": row["capabilities"], "offers": [], "demands": [],
            "capacity_t_day": data.get("capacity_t_day"), "profile_status": "needs_operational_profile",
            "synthetic": False, "owned": True,
        })
    result["entities"] = entities
    result["summary"] = dict(network["summary"], entity_count=len(entities), registered_entity_count=len(rows))
    return result


def _build_optimization_input(candidates: list[dict[str, Any]], network: dict[str, Any], objective: str = "balanced") -> dict[str, Any]:
    from .storage import digest

    variables: list[dict[str, Any]] = []
    rows: list[dict[str, Any]] = []
    objectives: list[dict[str, Any]] = []
    offer_groups: dict[str, list[dict]] = {}
    demand_groups: dict[str, list[dict]] = {}
    processor_groups: dict[str, list[dict]] = {}
    carrier_groups: dict[str, list[dict]] = {}
    lab_groups: dict[str, list[dict]] = {}
    warehouse_groups: dict[str, list[dict]] = {}
    max_by_id: dict[str, float] = {}

    for c in candidates:
        qid, yid = "Q_" + c["id"], "Y_" + c["id"]
        max_input = min(float(c["supply_t"]), float(c["demand_t"]) / max(float(c["yield_rate"]), 0.01))
        if c.get("processor_id"):
            max_input = min(max_input, float(c["processor_capacity_t"]))
        max_input = min(max_input, float(c["carrier_capacity_t"]))
        if c.get("lab_id"):
            max_input = min(max_input, float(c["lab_capacity_t"]))
        if c.get("warehouse_id"):
            max_input = min(max_input, float(c["warehouse_capacity_t"]))
        max_input = max(0.0, max_input)
        max_by_id[c["id"]] = max_input
        variables.extend([
            {"id": qid, "domain": "continuous", "lower": 0.0, "upper": max_input, "unit": "t", "role": "material_flow", "resource_ref": None},
            {"id": yid, "domain": "binary", "lower": 0.0, "upper": 1.0, "unit": "route", "role": "route_activation", "resource_ref": None},
        ])
        offer_groups.setdefault(c["offer_id"], []).append(c)
        demand_groups.setdefault(c["demand_id"], []).append(c)
        if c.get("processor_id"): processor_groups.setdefault(c["processor_id"], []).append(c)
        carrier_groups.setdefault(c["carrier_id"], []).append(c)
        if c.get("lab_id"): lab_groups.setdefault(c["lab_id"], []).append(c)
        if c.get("warehouse_id"): warehouse_groups.setdefault(c["warehouse_id"], []).append(c)

    def add_row(rid: str, terms: list[dict], lower=None, upper=None, unit="t"):
        rows.append({"id": rid, "lower": lower, "upper": upper, "unit": unit, "terms": terms, "source_refs": ["CG200-SYNTHETIC-SNAPSHOT"]})

    for offer_id, group in offer_groups.items():
        add_row("SUP_" + offer_id, [{"var": "Q_" + c["id"], "coefficient": 1.0} for c in group], upper=max(float(c["supply_t"]) for c in group))
    for demand_id, group in demand_groups.items():
        add_row("DEM_" + demand_id, [{"var": "Q_" + c["id"], "coefficient": float(c["yield_rate"])} for c in group], upper=max(float(c["demand_t"]) for c in group))
    for group_name, groups, field in [
        ("PROC", processor_groups, "processor_capacity_t"),
        ("CARR", carrier_groups, "carrier_capacity_t"),
        ("LAB", lab_groups, "lab_capacity_t"),
        ("WH", warehouse_groups, "warehouse_capacity_t"),
    ]:
        for entity_id, group in groups.items():
            cap = min(float(c[field]) for c in group if c.get(field) is not None)
            add_row(f"{group_name}_{entity_id}", [{"var": "Q_" + c["id"], "coefficient": 1.0} for c in group], upper=cap)

    objective_terms: list[dict] = []
    for c in candidates:
        qid, yid = "Q_" + c["id"], "Y_" + c["id"]
        max_input = max_by_id[c["id"]]
        add_row("ACT_" + c["id"], [{"var": qid, "coefficient": 1.0}, {"var": yid, "coefficient": -max_input}], upper=0.0, unit="t")
        add_row("MIN_" + c["id"], [{"var": qid, "coefficient": 1.0}, {"var": yid, "coefficient": -float(c["min_batch_t"])}], lower=0.0, unit="t")
        benefit = float(c["net_benefit_egp_t"])
        if objective == "cost":
            operating_cost = (
                float(c["supplier_price_egp_t"]) + float(c["processing_cost_egp_t"])
                + float(c["transport_cost_egp_t"]) + float(c["lab_cost_egp_t"])
                + float(c["storage_cost_egp_t"]) + float(c["prep_cost_egp_t"])
            )
            benefit = max(1.0, 4500.0 - operating_cost)
        elif objective == "recovery":
            benefit = float(c["yield_rate"]) * 1000.0 + benefit * 0.12
        elif objective == "carbon":
            benefit = float(c["avoided_kgco2e_t"]) * 4.0 + benefit * 0.25
        objective_terms.append({"var": qid, "coefficient": benefit})
        objective_terms.append({"var": yid, "coefficient": -float(c["fixed_cost_egp"])})

    objectives.append({"id": "network-value", "sense": "max", "unit": "EGP-equivalent", "constant": 0.0, "terms": objective_terms})
    model = {
        "instance_id": "CG200-NETWORK-WIDE",
        "scenario_id": objective,
        "scope_hash": "0" * 64,
        "variables": variables,
        "rows": rows,
        "objectives": objectives,
        "epsilon_limits": [],
        "currency": "EGP",
        "candidate_refs": [{"id": c["id"], "revision": 1} for c in candidates],
        "all_inputs": [{"id": "CG200-SYNTHETIC-SNAPSHOT", "revision": 1}],
        "route_mode": "certified_lanes",
        "solver_family": "MILP",
    }
    model["scope_hash"] = digest({k: v for k, v in model.items() if k != "scope_hash"})
    return model


def analyze_network(network: dict[str, Any], objective: str = "balanced") -> dict[str, Any]:
    """Run deterministic discovery then the actual NEXUS X1/H02 workflow solver."""
    from . import workflow
    from .storage import digest

    candidates = [c for c in network.get("candidate_paths", []) if c.get("net_benefit_egp_t", 0) > 0 and c.get("technical_status") in ("pass", "hold")]
    # Environmental baseline is synthetic and explicitly carried as a scenario assumption.
    for c in candidates:
        c["avoided_kgco2e_t"] = round(max(0.0, c["yield_rate"] * 920.0 - c["distance_km"] * 0.9), 3)
    model = _build_optimization_input(candidates, network, objective)
    execution = workflow.execute("X1", ["H02"], {"H02": {"OptimizationInput": [model]}}, {})
    if execution.get("status") != "completed":
        raise RuntimeError(execution.get("reason", "NEXUS H02 workflow failed"))
    solved = execution["outputs"]["H02"]
    if not solved.get("has_incumbent"):
        return {
            "status": solved.get("status", "no_solution"),
            "solver": solved,
            "selected_matches": [],
            "summary": {"candidate_count": len(candidates), "selected_count": 0, "recovered_t": 0.0, "net_savings_egp": 0.0, "avoided_co2e_kg": 0.0},
            "pipeline_trace": execution.get("trace", []),
        }
    values = {x["var"]: float(x["value"]) for x in solved.get("values", [])}
    selected = []
    for c in candidates:
        input_t = values.get("Q_" + c["id"], 0.0)
        active = values.get("Y_" + c["id"], 0.0)
        if active > 0.5 and input_t > 0.05:
            output_t = input_t * c["yield_rate"]
            gross_avoided = output_t * c["virgin_value_egp_t"]
            costs = input_t * (c["supplier_price_egp_t"] + c["processing_cost_egp_t"] + c["transport_cost_egp_t"] + c["lab_cost_egp_t"] + c["storage_cost_egp_t"] + c["prep_cost_egp_t"]) + c["fixed_cost_egp"]
            savings = gross_avoided - costs
            selected.append({
                "candidate_id": c["id"], "source_id": c["source_id"], "buyer_id": c["buyer_id"],
                "offer_id": c["offer_id"], "demand_id": c["demand_id"], "material": c["material"],
                "material_label": c["material_label"], "path_type": c["path_type"],
                "processor_id": c["processor_id"], "carrier_id": c["carrier_id"],
                "lab_id": c["lab_id"], "warehouse_id": c["warehouse_id"],
                "input_t": round(input_t, 3), "output_t": round(output_t, 3),
                "yield_rate": c["yield_rate"], "distance_km": c["distance_km"],
                "estimated_cost_egp": round(costs, 2), "virgin_substitution_value_egp": round(gross_avoided, 2),
                "net_savings_egp": round(savings, 2),
                "avoided_co2e_kg": round(output_t * c["avoided_kgco2e_t"], 2),
                "technical_status": c["technical_status"], "technical_reason": c["technical_reason"],
                "evidence_refs": c.get("evidence_refs") or ["synthetic-offer:" + c["offer_id"], "synthetic-demand:" + c["demand_id"], "synthetic-route:" + c["id"]],
                "synthetic": True,
            })
    entity_by_id = {e["id"]: e for e in network["entities"]}
    for match in selected:
        match["source_name"] = entity_by_id.get(match["source_id"], {}).get("name", match["source_id"])
        match["buyer_name"] = entity_by_id.get(match["buyer_id"], {}).get("name", match["buyer_id"])
        match["processor_name"] = entity_by_id.get(match["processor_id"], {}).get("name") if match["processor_id"] else None
        match["carrier_name"] = entity_by_id.get(match["carrier_id"], {}).get("name")
        match["lab_name"] = entity_by_id.get(match["lab_id"], {}).get("name") if match["lab_id"] else None
        match["warehouse_name"] = entity_by_id.get(match["warehouse_id"], {}).get("name") if match["warehouse_id"] else None
    # Independent arithmetic checks reconstruct shared resource usage, not only per-route limits.
    checks = []
    grouped_usage: dict[tuple[str, str], float] = {}
    grouped_caps: dict[tuple[str, str], float] = {}
    for c in candidates:
        q = values.get("Q_" + c["id"], 0.0)
        y = values.get("Y_" + c["id"], 0.0)
        checks.append(q <= _build_upper(c) + 1e-5)
        checks.append(q <= _build_upper(c) * y + 1e-5)
        checks.append(q + 1e-5 >= c["min_batch_t"] * y)
        for key, field in [("offer", "offer_id"), ("demand", "demand_id"), ("processor", "processor_id"), ("carrier", "carrier_id"), ("lab", "lab_id"), ("warehouse", "warehouse_id")]:
            entity_id = c.get(field)
            if not entity_id:
                continue
            group_key = (key, str(entity_id))
            grouped_usage[group_key] = grouped_usage.get(group_key, 0.0) + (q * c["yield_rate"] if key == "demand" else q)
            cap_field = {"offer": "supply_t", "demand": "demand_t", "processor": "processor_capacity_t", "carrier": "carrier_capacity_t", "lab": "lab_capacity_t", "warehouse": "warehouse_capacity_t"}[key]
            cap = float(c[cap_field])
            grouped_caps[group_key] = min(grouped_caps.get(group_key, cap), cap)
    for group_key, used in grouped_usage.items():
        checks.append(used <= grouped_caps[group_key] + 1e-5)
    recovered = sum(x["output_t"] for x in selected)
    savings_total = sum(x["net_savings_egp"] for x in selected)
    cost_total = sum(x["estimated_cost_egp"] for x in selected)
    avoided = sum(x["avoided_co2e_kg"] for x in selected)
    total_candidate_paths = len(network.get("candidate_paths", []))
    technical_pass_count = sum(1 for c in candidates if c.get("technical_status") == "pass")
    technical_hold_count = sum(1 for c in candidates if c.get("technical_status") == "hold")
    deal_snapshot = network.get("showcase_transaction", {})
    network_summary = network.get("summary", {})
    full_network_entities = int(network_summary.get("manufacturer_count", 0)) + int(network_summary.get("service_provider_count", 0))
    offer_refs = sorted({str(c.get("offer_id")) for c in network.get("candidate_paths", []) if c.get("offer_id")})
    demand_refs = sorted({str(c.get("demand_id")) for c in network.get("candidate_paths", []) if c.get("demand_id")})
    trace = [
        {"stage": "CD-00", "name": "Candidate deal intake", "status": "completed", "detail": f"One representative supplier-to-buyer deal was identified from a synthetic {full_network_entities}-entity industrial network. The deal references {len(offer_refs)} material offer and {len(demand_refs)} demand record, with {total_candidate_paths} feasible service-route alternatives prepared.", "network_entities_scanned": full_network_entities, "offer_refs": offer_refs, "demand_refs": demand_refs, "candidate_deal": deal_snapshot, "route_alternatives": total_candidate_paths},
        {"stage": "G9", "name": "Industrial network snapshot", "status": "completed", "detail": f"The selected deal scope contains {len(network['entities'])} participating entity profiles and {total_candidate_paths} candidate service routes; source population: {full_network_entities} synthetic entities."},
        {"stage": "O03-FALLBACK", "name": "Opportunity retrieval", "status": "completed", "detail": f"Deterministic material ontology fallback generated {total_candidate_paths} candidate pathways; {len(candidates)} passed the initial economic and technical admission filter; neural retrieval slots remain unbound."},
        {"stage": "O06", "name": "Technical feasibility gate", "status": "completed", "detail": f"Material identity, quality thresholds and processing pathways checked. {technical_pass_count} candidates passed and {technical_hold_count} remain conditional/hold.", "passed": technical_pass_count, "hold": technical_hold_count},
        {"stage": "O10-O11", "name": "Multi-party route assembly", "status": "completed", "detail": "Processor, carrier, laboratory and warehouse alternatives attached where required.", "with_processor": sum(1 for c in candidates if c.get("processor_id")), "with_laboratory": sum(1 for c in candidates if c.get("lab_id")), "with_warehouse": sum(1 for c in candidates if c.get("warehouse_id")), "with_carrier": sum(1 for c in candidates if c.get("carrier_id"))},
        {"stage": "H01", "name": "MILP model construction", "status": "completed", "detail": f"Built a mixed-integer linear model with {len(model['variables'])} decision variables and {len(model['rows'])} constraints across {len(candidates)} qualified candidate pathways.", "decision_variables": len(model["variables"]), "constraints": len(model["rows"]), "candidate_refs": len(model["candidate_refs"]), "objective": objective},
        {"stage": "X1/H02", "name": "Network-wide MILP optimization", "status": solved.get("status", "unknown"), "detail": "Executed through the existing ECOLOOP workflow runtime and H02 SciPy/HiGHS adapter.", "solver_hash": solved.get("scope_hash"), "objective_value": solved.get("objective"), "best_bound": solved.get("best_bound"), "relative_gap": solved.get("relative_gap"), "solve_seconds": solved.get("solve_seconds")},
        {"stage": "H07-CHECK", "name": "Independent feasibility recheck", "status": "passed" if all(checks) else "failed", "detail": f"{len(checks)} arithmetic and shared-capacity checks evaluated.", "checks_count": len(checks), "failed_checks": checks.count(False)},
    ]
    return {
        "status": solved.get("status", "unknown") if all(checks) else "verification_failed",
        "objective": objective,
        "simulation": True,
        "solver": {
            "workflow": "X1", "component": "H02", "engine": "SciPy milp / HiGHS",
            "native_status": solved.get("native_status"), "status": solved.get("status"),
            "objective_value": solved.get("objective"), "best_bound": solved.get("best_bound"),
            "relative_gap": solved.get("relative_gap"), "solve_seconds": solved.get("solve_seconds"),
            "scope_hash": solved.get("scope_hash"),
        },
        "summary": {
            "candidate_count": len(candidates), "selected_count": len(selected),
            "recovered_t": round(recovered, 3), "input_t": round(sum(x["input_t"] for x in selected), 3),
            "estimated_cost_egp": round(cost_total, 2), "net_savings_egp": round(savings_total, 2),
            "avoided_co2e_kg": round(avoided, 2),
            "manufacturers_in_network": network["summary"]["manufacturer_count"],
            "service_providers_in_network": network["summary"]["service_provider_count"],
        },
        "selected_matches": sorted(selected, key=lambda x: x["net_savings_egp"], reverse=True),
        "verification": {"passed": all(checks), "checks_count": len(checks), "failed_checks": checks.count(False)},
        "pipeline_trace": trace,
        "candidate_lifecycle": {
            "candidate_deal_count": 1 if deal_snapshot else 0,
            "network_entities_scanned": full_network_entities,
            "offer_ref_count": len(offer_refs),
            "demand_ref_count": len(demand_refs),
            "route_alternatives": total_candidate_paths,
            "qualified_candidate_count": len(candidates),
            "technical_pass_count": technical_pass_count,
            "technical_hold_count": technical_hold_count,
            "excluded_before_optimization": max(0, total_candidate_paths - len(candidates)),
            "candidate_deal": deal_snapshot,
            "model": {"decision_variables": len(model["variables"]), "constraints": len(model["rows"]), "candidate_refs": len(model["candidate_refs"]), "objective": objective},
        },
        "ai_mode": {
            "orchestration": "connected_to_existing_workflow_runtime",
            "candidate_retrieval": "deterministic_fallback",
            "neural_checkpoints": "unbound_not_executed",
            "solver": "H02_active",
        },
        "notice": "Synthetic demonstration only. No real company, material assay, permit, price, route or emissions claim is represented.",
    }


def _build_upper(c: dict) -> float:
    upper = min(float(c["supply_t"]), float(c["demand_t"]) / max(float(c["yield_rate"]), 0.01), float(c["carrier_capacity_t"]))
    if c.get("processor_id"):
        upper = min(upper, float(c["processor_capacity_t"]))
    if c.get("lab_id"):
        upper = min(upper, float(c["lab_capacity_t"]))
    if c.get("warehouse_id"):
        upper = min(upper, float(c["warehouse_capacity_t"]))
    return upper


def _max_capacity(c: dict) -> float:
    return _build_upper(c)


def write_demo_dataset(path: Path | None = None) -> Path:
    target = path or DATA_FILE
    target.parent.mkdir(parents=True, exist_ok=True)
    data = build_demo_network()
    target.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return target


if __name__ == "__main__":
    print(write_demo_dataset())
