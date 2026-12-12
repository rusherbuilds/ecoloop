from backend.cairo_demo import load_network, build_showcase_network
from backend.connection_ground import analyze_network


def test_cairo_demo_population_and_profiles():
    data = load_network()
    assert data["summary"]["factory_count"] == 2000
    assert data["summary"]["laboratory_count"] == 1000
    assert data["summary"]["logistics_provider_count"] == 300
    assert data["summary"]["entity_count"] == 3450
    factory = next(x for x in data["entities"] if x["category"] == "manufacturer")
    lab = next(x for x in data["entities"] if x["category"] == "laboratory")
    carrier = next(x for x in data["entities"] if x["category"] == "logistics_provider")
    assert {"plant", "resource_profile", "offers", "demands", "waste_profile", "commercial", "environment", "compliance", "risk"} <= set(factory)
    assert {"methods", "scope_materials", "daily_sample_capacity", "turnaround_hours", "accreditation_status"} <= set(lab["laboratory"])
    assert {"fleet", "coverage_zones", "cost_egp_t_km", "fixed_trip_cost_egp", "on_time_rate"} <= set(carrier["logistics"])


def test_cairo_matching_runs_existing_x1_h02_on_cairo_candidates():
    data = load_network()
    network = build_showcase_network(data)
    assert len(network["candidate_paths"]) > 0
    result = analyze_network(network, "balanced")
    assert result["status"] == "optimal"
    assert result["verification"]["passed"] is True
    assert result["summary"]["selected_count"] == 1
    assert result["solver"]["workflow"] == "X1"
    assert result["solver"]["component"] == "H02"
    assert all(x["technical_status"] == "pass" for x in result["selected_matches"])
