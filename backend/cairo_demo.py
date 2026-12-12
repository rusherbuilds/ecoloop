"""Deterministic Cairo-region synthetic industrial network for the ECOLOOP demo.

All names, coordinates, permits, prices, capacities, assays and emissions are
synthetic scenario data. The geography is schematic and not a live GIS dataset.
"""
from __future__ import annotations
import json, math, random
from functools import lru_cache
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "demo" / "cairo_industrial_network.json"
SEED = 20261212

SECTORS = [
    ("petrochemicals", "Petrochemicals", ["polymer_offcuts", "mixed_polyolefin", "spent_solvent", "catalyst_residue", "rubber_compound"]),
    ("food_beverage", "Food & Beverage", ["organic_residue", "spent_grain", "whey", "molasses", "used_cooking_oil", "starch_residue"]),
    ("cement", "Cement & Minerals", ["fly_ash", "kiln_dust", "mineral_fines", "gypsum_residue", "slag"]),
    ("pharma", "Pharmaceuticals", ["recoverable_solvent", "packaging_polymer", "glass_vials", "neutralized_salt", "process_water"]),
    ("automotive_electronics", "Automotive & Electronics", ["ferrous_scrap", "nonferrous_scrap", "copper_cable", "e_waste_fraction", "rubber_offcuts", "glass_cullet"]),
    ("textiles", "Textiles & Fibres", ["cotton_clippings", "polyester_offcuts", "textile_lint", "dye_sludge", "mixed_fabric"]),
    ("metals_steel", "Metals & Steel", ["steel_turnings", "ferrous_scrap", "foundry_sand", "mill_scale", "slag", "aluminium_dross"]),
    ("pulp_paper", "Pulp & Paper", ["recovered_paper_fibre", "cardboard_bales", "paper_sludge", "wood_fibre", "black_liquor"]),
    ("water_wastewater", "Water & Wastewater", ["treated_process_water", "brine", "recovered_salts", "dewatered_sludge", "mineral_scale"]),
    ("energy_utilities", "Energy & Utilities", ["fly_ash", "bottom_ash", "waste_heat", "biomass_residue", "spent_catalyst", "gypsum_residue"]),
]
ZONES = [
    ("10th_ramadan", "10th of Ramadan Industrial City", 30.30, 31.74),
    ("obour", "El Obour Industrial Zone", 30.23, 31.48),
    ("badr", "Badr Industrial City", 30.14, 31.72),
    ("shorouk", "El Shorouk Industrial Area", 30.13, 31.62),
    ("sixth_october", "6th of October Industrial City", 29.95, 30.92),
    ("abu_rawash", "Abu Rawash Industrial Area", 30.06, 31.04),
    ("shubra_kheima", "Shubra El-Kheima Industrial Area", 30.13, 31.24),
    ("mostorod", "Mostorod Industrial Area", 30.15, 31.33),
    ("15_may", "15th of May Industrial Area", 29.85, 31.36),
    ("qalyub", "Qalyub Industrial Area", 30.18, 31.20),
]


def _round(v: float, n: int = 2) -> float: return round(v, n)


def build_network() -> dict[str, Any]:
    r = random.Random(SEED)
    entities: list[dict[str, Any]] = []
    sector_counts = [200] * 10
    materials = sorted({m for _, _, ms in SECTORS for m in ms})
    material_specs = {
        m: {"unit": "tonne", "basis": r.choice(["dry_mass", "as_received"]), "handling_class": "controlled" if any(k in m for k in ("solvent", "catalyst", "sludge", "dross", "e_waste")) else "general"}
        for m in materials
    }
    def loc(i: int, zone_index: int | None = None):
        zi = zone_index if zone_index is not None else r.randrange(len(ZONES))
        zid, zn, lat, lon = ZONES[zi]
        return {"zone_id": zid, "zone_name": zn, "governorate": "Cairo Metropolitan Region", "latitude_schematic": _round(lat+r.uniform(-.025,.025),6), "longitude_schematic": _round(lon+r.uniform(-.025,.025),6), "geo_precision": "synthetic_zone_offset"}
    def profile_common(eid, category, sector_id, sector_name, zone):
        return {"id":eid,"category":category,"sector_id":sector_id,"sector":sector_name,"location":loc(len(entities),zone),"profile_status":"complete_synthetic","data_quality_score":_round(r.uniform(.91,.995),3),"reliability_score":_round(r.uniform(.82,.995),3),"operating_calendar":{"days":["Sun","Mon","Tue","Wed","Thu","Sat"],"shifts_per_day":r.choice([1,2,3]),"timezone":"Africa/Cairo"},"commercial":{"currency":"EGP","payment_terms_days":r.choice([15,30,45,60]),"tax_profile":"synthetic_not_legal_evidence"},"evidence_refs":[f"SYN-{eid}-PROFILE",f"SYN-{eid}-CAPACITY"],"synthetic":True}
    # 2,000 manufacturers with full plant, process, resource, by-product and demand envelopes.
    for i in range(1,2001):
        si=(i-1)//sector_counts[0]; sid,sname,stream_types=SECTORS[si]; zi=(i*7+si*3)%len(ZONES)
        material=stream_types[(i*3)%len(stream_types)]; alt=stream_types[(i*3+1)%len(stream_types)]
        capacity=_round(r.uniform(35,850),2); production=_round(capacity*r.uniform(.48,.91),2)
        waste_rate=_round(r.uniform(.025,.22),4); waste_qty=_round(production*waste_rate,2)
        purity=_round(r.uniform(.72,.995),3); moisture=_round(r.uniform(.005,.24),3); contamin=_round(max(0,1-purity),3)
        offer={"offer_id":f"CG-OFF-{i:05d}","material_code":material,"material_name":material.replace("_"," ").title(),"quantity_available_t_month":waste_qty*25,"quantity_available_t_day":waste_qty,"minimum_lot_t":_round(max(.5,waste_qty*.08),2),"quality":{"purity_fraction":purity,"moisture_fraction":moisture,"contamination_fraction":contamin,"heating_value_mj_kg":_round(r.uniform(4,28),2),"particle_size_mm":_round(r.uniform(.1,35),2),"composition":{"organic":_round(r.uniform(.02,.9),3),"mineral":_round(r.uniform(.01,.8),3),"polymer":_round(r.uniform(.01,.85),3)}},"basis":material_specs[material]["basis"],"price_egp_t":_round(r.uniform(150,5200),2),"availability_start":"2026-12-01","availability_end":"2027-03-31","supply_regularity":"continuous" if i%3 else "batch","shelf_life_days":r.choice([30,60,90,180,365]),"storage_requirements":["covered_dry"] if moisture<.1 else ["covered","moisture_control"],"hazard_class":material_specs[material]["handling_class"],"requires_preprocessing":purity<.84,"assay_required":True,"sample_ref":f"SYN-LAB-SAMPLE-{i:05d}"}
        demand={"demand_id":f"CG-DEM-{i:05d}","material_code":alt,"required_quantity_t_month":_round(r.uniform(10,180),2),"minimum_purity_fraction":_round(r.uniform(.82,.96),3),"maximum_moisture_fraction":_round(r.uniform(.04,.18),3),"maximum_contamination_fraction":_round(r.uniform(.02,.12),3),"virgin_material_price_egp_t":_round(r.uniform(1800,12000),2),"substitution_ratio":_round(r.uniform(.65,1.0),3),"delivery_window_days":r.choice([7,14,21,30]),"receiving_capacity_t_day":_round(r.uniform(5,65),2),"approved_material_codes":[alt]}
        e=profile_common(f"MFG-{i:05d}","manufacturer",sid,sname,zi)
        e.update({"name":f"{sname} Industrial Plant {i:04d}","legal_entity":{"registration_ref":f"SYN-COM-{i:05d}","industrial_license_ref":f"SYN-LIC-{i:05d}","permit_status":"simulated_recorded_not_verified"},"plant":{"plant_type":"manufacturing","processes":[f"{sname.lower()}_primary_process", "utilities", "packaging", "wastewater_treatment"],"production_capacity_t_month":_round(capacity*25,2),"actual_production_t_month":_round(production*25,2),"capacity_utilization":_round(production/capacity,3),"shift_output_t_day":_round(production,2),"maintenance_window_days_per_month":r.choice([1,2,3,4]),"shutdown_calendar":"synthetic"},"resource_profile":{"energy_kwh_t":_round(r.uniform(90,1800),2),"water_m3_t":_round(r.uniform(.2,16),2),"steam_t_t":_round(r.uniform(0,.9),3),"fuel_gj_t":_round(r.uniform(.05,3.5),2),"raw_material_inputs":[{"material_code":alt,"consumption_t_day":_round(production*r.uniform(.3,1.2),2)}]},"offers":[offer],"demands":[demand],"waste_profile":{"generation_t_day":waste_qty,"generation_rate":waste_rate,"classification":"by_product_or_recoverable_residue","handling_class":offer["hazard_class"],"current_destination":r.choice(["disposal","internal_reuse","third_party_recovery"]),"segregation_status":r.choice(["segregated","partially_segregated"]),"storage_capacity_t":_round(waste_qty*r.uniform(2,15),2)},"operations":{"erp":"synthetic_connected","mes":"synthetic_connected","scada_plc":"synthetic_connected","wms":"synthetic_connected","lims_qms":"synthetic_connected","cmms_eam":"synthetic_connected","ehs":"synthetic_connected"},"environment":{"scope1_kgco2e_t":_round(r.uniform(30,950),2),"waste_disposal_kgco2e_t":_round(r.uniform(20,600),2),"water_stress_factor":_round(r.uniform(.2,.95),2)},"commercial":{"offer_price_egp_t":offer["price_egp_t"],"virgin_input_cost_egp_t":demand["virgin_material_price_egp_t"],"preprocessing_cost_egp_t":_round(r.uniform(100,1400),2),"minimum_margin_egp_t":_round(r.uniform(50,500),2)},"compliance":{"environmental_permit":"simulated_recorded_not_verified","waste_manifest":"synthetic_reference_available","hazardous_waste_controls":offer["hazard_class"]=="controlled","industrial_activity_code":f"SYN-{si+1:02d}"},"risk":{"supply_variability_cv":_round(r.uniform(.03,.28),3),"quality_variability_cv":_round(r.uniform(.01,.18),3),"business_continuity_score":_round(r.uniform(.7,.99),3),"single_source_dependency":bool(i%7==0)}})
        entities.append(e)
    # 1,000 independent labs with methods, ranges, turnaround, accreditation status and throughput.
    test_methods=["XRF","ICP-OES","GC-MS","HPLC","FTIR","moisture_analysis","particle_size","COD_BOD","heavy_metals","calorific_value","purity_assay","microbiology"]
    for i in range(1,1001):
        si=(i*7)%10; sid,sname,_=SECTORS[si]; zi=(i*3+2)%10
        e=profile_common(f"LAB-{i:05d}","laboratory",sid,sname,zi)
        e.update({"name":f"Cairo Industrial Testing Laboratory {i:04d}","laboratory":{"methods":r.sample(test_methods,k=r.randint(4,8)),"scope_materials":r.sample(materials,k=r.randint(5,12)),"daily_sample_capacity":r.randint(15,240),"turnaround_hours":r.choice([8,12,24,36,48,72]),"test_fee_egp_per_sample":_round(r.uniform(350,4800),2),"sampling_service":bool(i%4),"chain_of_custody":True,"calibration_due_days":r.randint(15,300),"accreditation_status":"simulated_accredited" if i%5 else "simulated_pending","accreditation_ref":f"SYN-ACC-{i:05d}","quality_system":"ISO_17025_simulated"},"service_coverage":{"pickup_zones":[ZONES[zi][0],ZONES[(zi+1)%10][0],ZONES[(zi+2)%10][0]],"onsite_sampling":bool(i%3),"digital_certificate":True},"risk":{"result_repeatability_score":_round(r.uniform(.9,.999),3),"capacity_utilization":_round(r.uniform(.2,.92),3)}})
        entities.append(e)
    # 300 carriers and logistics operators with fleet, route, cost and handling envelopes.
    vehicle_types=["covered_truck","flatbed","bulk_tanker","reefer","tipper","container_truck","hazmat_tanker"]
    for i in range(1,301):
        zi=(i*5)%10; sid,sname,_=SECTORS[(i*3)%10]
        e=profile_common(f"LOG-{i:04d}","logistics_provider",sid,sname,zi)
        fleet=[{"vehicle_id":f"LOG-{i:04d}-V{j:02d}","vehicle_type":r.choice(vehicle_types),"payload_t":_round(r.uniform(5,32),2),"volume_m3":_round(r.uniform(18,90),2),"availability":"available" if (i+j)%4 else "limited","tracking":"GPS_simulated"} for j in range(1,r.randint(4,13))]
        e.update({"name":f"Cairo Circular Logistics Operator {i:03d}","logistics":{"fleet":fleet,"fleet_capacity_t_day":_round(sum(v["payload_t"] for v in fleet)*r.uniform(.35,.8),2),"service_modes":r.sample(["road_full_truckload","road_less_than_truckload","bulk","tanker","reverse_logistics","multi_drop","cross_dock"],k=4),"vehicle_types":sorted({v["vehicle_type"] for v in fleet}),"coverage_zones":r.sample([z[0] for z in ZONES],k=r.randint(4,10)),"route_matrix_profile":"synthetic_road_network_v1","average_speed_kmh":_round(r.uniform(25,65),1),"cost_egp_t_km":_round(r.uniform(.7,4.8),3),"fixed_trip_cost_egp":_round(r.uniform(450,4200),2),"loading_cost_egp_t":_round(r.uniform(20,180),2),"unloading_cost_egp_t":_round(r.uniform(20,160),2),"empty_backhaul_probability":_round(r.uniform(.08,.65),3),"on_time_rate":_round(r.uniform(.78,.99),3),"insurance_limit_egp":_round(r.uniform(500000,12000000),2),"hazmat_authorization":"simulated_recorded" if i%3 else "not_available","temperature_control":bool(i%4==0),"warehouse_access":bool(i%2==0)},"environment":{"fuel_l_km":_round(r.uniform(.18,.52),3),"kgco2e_t_km":_round(r.uniform(.035,.19),4)},"compliance":{"operating_license":"synthetic_not_verified","vehicle_inspection":"synthetic_current","driver_training":"synthetic_recorded"}})
        entities.append(e)
    # Complementary industrial service nodes to support processing/storage/treatment pathways.
    support_specs=[("processor",45,"PRC","material_processing"),("recycler",35,"REC","recycling"),("warehouse",25,"WH","storage"),("waste_manager",20,"WST","waste_collection"),("treatment",15,"TMT","waste_treatment"),("trader",10,"TRD","material_trading")]
    for cat,count,prefix,capability in support_specs:
        for i in range(1,count+1):
            si=(i*3+len(entities))%10; sid,sname,streams=SECTORS[si]; zi=(i*7+si)%10
            e=profile_common(f"{prefix}-{i:04d}",cat,sid,sname,zi)
            e.update({"name":f"{sname} {cat.replace('_',' ').title()} {i:03d}","service":{"capabilities":[capability,"sorting" if cat in ("processor","recycler") else capability],"accepted_material_codes":streams,"capacity_t_day":_round(r.uniform(15,450),2),"processing_yield":_round(r.uniform(.72,.98),3),"processing_cost_egp_t":_round(r.uniform(180,2200),2),"storage_capacity_t":_round(r.uniform(100,4000),2),"storage_cost_egp_t_day":_round(r.uniform(12,95),2),"lead_time_days":r.randint(1,12),"residual_streams":[r.choice(streams)],"operating_status":"available" if i%5 else "limited"},"compliance":{"permit_status":"simulated_recorded_not_verified","scope":"synthetic_service_scope"}})
            entities.append(e)
    counts={}
    for e in entities: counts[e["category"]]=counts.get(e["category"],0)+1
    return {"network_id":"CAIRO-INDUSTRIAL-SYNTHETIC-2026-12","version":"1.0-demo","generated_at":"2026-12-12T00:00:00+02:00","seed":SEED,"synthetic":True,"geography":{"name":"Cairo Metropolitan Industrial Simulation","zones":[{"id":z[0],"name":z[1],"latitude_schematic":z[2],"longitude_schematic":z[3]} for z in ZONES],"notice":"Schematic synthetic zone locations, not surveyed coordinates."},"sector_catalogue":[{"id":s[0],"name":s[1],"material_streams":s[2]} for s in SECTORS],"material_catalogue":material_specs,"summary":{"entity_count":len(entities),"counts_by_category":counts,"factory_count":counts.get("manufacturer",0),"laboratory_count":counts.get("laboratory",0),"logistics_provider_count":counts.get("logistics_provider",0),"support_provider_count":sum(v for k,v in counts.items() if k not in ("manufacturer","laboratory","logistics_provider")),"sector_count":len(SECTORS),"zone_count":len(ZONES)},"entities":entities}


@lru_cache(maxsize=1)
def load_network() -> dict[str, Any]:
    if not DATA_FILE.exists():
        DATA_FILE.parent.mkdir(parents=True,exist_ok=True)
        DATA_FILE.write_text(json.dumps(build_network(),ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


def build_showcase_network(payload: dict[str, Any] | None = None) -> dict[str, Any]:
    """Build one transaction with several route alternatives from Cairo population."""
    from collections import defaultdict
    data = payload or load_network()
    factories = [e for e in data["entities"] if e["category"] == "manufacturer"]
    labs = [e for e in data["entities"] if e["category"] == "laboratory"]
    carriers = [e for e in data["entities"] if e["category"] == "logistics_provider"]
    offers_by_material: dict[str, list[tuple[dict, dict]]] = defaultdict(list)
    demands_by_material: dict[str, list[tuple[dict, dict]]] = defaultdict(list)
    lab_by_material: dict[str,list[dict]] = defaultdict(list)
    for f in factories:
        for o in f.get("offers", []): offers_by_material[o["material_code"]].append((f,o))
        for d in f.get("demands", []): demands_by_material[d["material_code"]].append((f,d))
    for lab in labs:
        for m in lab.get("laboratory",{}).get("scope_materials",[]): lab_by_material[m].append(lab)
    def km(a,b):
        la1,lo1=a["location"]["latitude_schematic"],a["location"]["longitude_schematic"]
        la2,lo2=b["location"]["latitude_schematic"],b["location"]["longitude_schematic"]
        p1,p2=math.radians(la1),math.radians(la2); dp=math.radians(la2-la1); dl=math.radians(lo2-lo1)
        h=math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2
        return 6371*2*math.asin(min(1,math.sqrt(h)))
    feasible_pairs=[]
    for material in sorted(set(offers_by_material)&set(demands_by_material)):
        for source,offer in offers_by_material[material]:
            q=offer["quality"]
            for buyer,demand in demands_by_material[material]:
                if source["id"]==buyer["id"]: continue
                supply=float(offer["quantity_available_t_day"])
                demand_t=float(demand["required_quantity_t_month"])/25.0
                if demand_t<0.5 or supply+1e-9<demand_t: continue
                if q["purity_fraction"]<demand["minimum_purity_fraction"] or q["moisture_fraction"]>demand["maximum_moisture_fraction"] or q["contamination_fraction"]>demand["maximum_contamination_fraction"]: continue
                lab_pool=lab_by_material.get(material,[])
                if not lab_pool: continue
                carrier_pool=[c for c in carriers if source["location"]["zone_id"] in c["logistics"]["coverage_zones"] and buyer["location"]["zone_id"] in c["logistics"]["coverage_zones"]]
                if not carrier_pool: carrier_pool=carriers
                if not carrier_pool: continue
                feasible_pairs.append((source,offer,buyer,demand,lab_pool,carrier_pool,supply,demand_t))
    if not feasible_pairs:
        raise RuntimeError("No synthetic Cairo material exchange passed the technical and capacity gates")
    # Choose one representative exchange with high substitution value and adequate quantity.
    feasible_pairs.sort(key=lambda p:(-(float(p[3]["virgin_material_price_egp_t"])*float(p[3]["substitution_ratio"])-float(p[1]["price_egp_t"])),p[0]["id"],p[2]["id"]))
    source,offer,buyer,demand,lab_pool,carrier_pool,supply,demand_t=feasible_pairs[0]
    material=offer["material_code"]; quality=offer["quality"]
    route_options=[]; selected_entities={source["id"]:source,buyer["id"]:buyer}
    combos=[]
    for carrier in carrier_pool:
        for lab in lab_pool:
            dist=km(source,buyer)
            cost=dist*float(carrier["logistics"]["cost_egp_t_km"])
            assay=float(lab["laboratory"]["test_fee_egp_per_sample"])/max(10.0,float(lab["laboratory"]["daily_sample_capacity"])/3)
            fixed=float(carrier["logistics"]["fixed_trip_cost_egp"])
            net=float(demand["substitution_ratio"])*float(demand["virgin_material_price_egp_t"])-float(offer["price_egp_t"])-cost-assay-85.0
            if float(carrier["logistics"]["fleet_capacity_t_day"])>=demand_t and max(10.0,float(lab["laboratory"]["daily_sample_capacity"])*8.0)>=demand_t and net>0:
                combos.append((cost+assay+fixed,carrier,lab,dist,cost,assay,net))
    combos.sort(key=lambda x:(x[0],x[1]["id"],x[2]["id"]))
    for idx,(route_cost,carrier,lab,dist,transport,assay,benefit) in enumerate(combos[:6],1):
        cid=f"CAIRO-ROUTE-{idx:02d}"
        route_options.append({"id":cid,"offer_id":offer["offer_id"],"demand_id":demand["demand_id"],"source_id":source["id"],"buyer_id":buyer["id"],"material":material,"material_label":offer["material_name"],"processor_id":None,"carrier_id":carrier["id"],"lab_id":lab["id"],"warehouse_id":None,"path_type":"direct_assayed","yield_rate":float(demand["substitution_ratio"]),"distance_km":round(dist,2),"transport_cost_egp_t":round(transport,2),"processing_cost_egp_t":0.0,"supplier_price_egp_t":round(float(offer["price_egp_t"]),2),"lab_cost_egp_t":round(assay,2),"storage_cost_egp_t":0.0,"prep_cost_egp_t":85.0,"virgin_value_egp_t":round(float(demand["virgin_material_price_egp_t"]),2),"net_benefit_egp_t":round(benefit,2),"fixed_cost_egp":float(carrier["logistics"]["fixed_trip_cost_egp"]),"supply_t":round(supply,3),"demand_t":round(demand_t,3),"processor_capacity_t":None,"carrier_capacity_t":round(float(carrier["logistics"]["fleet_capacity_t_day"]),3),"lab_capacity_t":round(max(10.0,float(lab["laboratory"]["daily_sample_capacity"])*8.0),3),"warehouse_capacity_t":None,"min_batch_t":0.25,"technical_status":"pass","technical_reason":"Synthetic material identity, purity, moisture and contamination checks passed. A real transaction still requires a valid laboratory assay and human approval.","evidence_refs":[f"synthetic-offer:{offer['offer_id']}",f"synthetic-demand:{demand['demand_id']}",f"synthetic-sample:{offer['sample_ref']}",f"synthetic-lab:{lab['id']}",f"synthetic-carrier:{carrier['id']}",f"synthetic-source-profile:{source['id']}",f"synthetic-buyer-profile:{buyer['id']}",f"synthetic-route:{cid}"],"synthetic":True,"source_quality":quality,"demand_specification":demand})
        selected_entities[carrier["id"]]=carrier; selected_entities[lab["id"]]=lab
    summary={"manufacturer_count":len(factories),"service_provider_count":len(data["entities"])-len(factories)}
    return {"network_id":data["network_id"],"entities":list(selected_entities.values()),"connections":[],"candidate_paths":route_options,"summary":summary,"showcase_transaction":{"source_id":source["id"],"buyer_id":buyer["id"],"material":material,"offer_id":offer["offer_id"],"demand_id":demand["demand_id"],"alternative_routes":len(route_options)}}
