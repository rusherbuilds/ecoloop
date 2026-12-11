import unittest

from fastapi.testclient import TestClient

from backend.app import create_app
from backend.connection_ground import load_demo_network, analyze_network


class ConnectionGroundDatasetTests(unittest.TestCase):
    def test_demo_network_has_two_hundred_entities_and_ten_sectors(self):
        network = load_demo_network()
        self.assertEqual(len(network["entities"]), 200)
        self.assertEqual(network["summary"]["sector_count"], 10)
        self.assertEqual(network["summary"]["manufacturer_count"], 100)
        self.assertEqual(network["summary"]["service_provider_count"], 100)
        self.assertEqual(network["summary"]["connection_count"], 586)
        self.assertEqual(network["summary"]["candidate_path_count"], 196)
        self.assertTrue(all(entity["synthetic"] for entity in network["entities"]))

    def test_network_wide_analysis_runs_through_x1_h02(self):
        result = analyze_network(load_demo_network(), "balanced")
        self.assertEqual(result["status"], "optimal")
        self.assertEqual(result["solver"]["workflow"], "X1")
        self.assertEqual(result["solver"]["component"], "H02")
        self.assertTrue(result["verification"]["passed"])
        self.assertGreater(result["summary"]["selected_count"], 0)
        self.assertGreater(result["summary"]["recovered_t"], 0)


class ConnectionGroundApiTests(unittest.TestCase):
    def test_unified_registration_is_private_and_capability_based(self):
        app = create_app("sqlite:///:memory:", demo=True)
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/auth/login",
                json={"username": "planner", "password": "ecoloop-demo"},
            )
            self.assertEqual(login.status_code, 200)
            csrf = login.json()["csrf"]
            headers = {"X-CSRF-Token": csrf}
            created = client.post(
                "/api/v1/connection-ground/entities",
                headers=headers,
                json={
                    "name": "Multi Capability Demo Entity",
                    "sector": "textiles",
                    "cluster": "CL-01",
                    "capabilities": ["manufacturing", "waste_generation", "material_processing"],
                    "capacity_t_day": 25,
                },
            )
            self.assertEqual(created.status_code, 201)
            self.assertEqual(len(created.json()["capabilities"]), 3)
            network = client.get("/api/v1/connection-ground").json()
            self.assertEqual(network["summary"]["entity_count"], 201)
            registered = next(e for e in network["entities"] if e["id"] == created.json()["id"])
            self.assertFalse(registered["synthetic"])
            self.assertEqual(registered["profile_status"], "needs_operational_profile")


    def test_workflow_package_removal_blocks_runtime_and_reports_status(self):
        from pathlib import Path
        package = Path(__file__).resolve().parents[1] / "ecoloop-workflows" / "ECOLOOP_AI_Workflows_v0.3"
        moved = package.with_name("ECOLOOP_AI_Workflows_v0.3.disabled-test")
        app = create_app("sqlite:///:memory:", demo=True)
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/auth/login",
                json={"username": "planner", "password": "ecoloop-demo"},
            )
            headers = {"X-CSRF-Token": login.json()["csrf"]}
            package.rename(moved)
            try:
                status = client.get("/api/v1/workflow-package/status", headers=headers)
                self.assertEqual(status.status_code, 200)
                self.assertFalse(status.json()["available"])
                blocked = client.post(
                    "/api/v1/connection-ground/analyze",
                    headers=headers,
                    json={"objective": "balanced"},
                )
                self.assertEqual(blocked.status_code, 503, blocked.text)
                self.assertEqual(blocked.json()["code"], "WORKFLOW_PACKAGE_UNAVAILABLE")
            finally:
                moved.rename(package)

    def test_analysis_endpoint_returns_h02_trace(self):
        app = create_app("sqlite:///:memory:", demo=True)
        with TestClient(app) as client:
            login = client.post(
                "/api/v1/auth/login",
                json={"username": "planner", "password": "ecoloop-demo"},
            )
            headers = {"X-CSRF-Token": login.json()["csrf"]}
            response = client.post(
                "/api/v1/connection-ground/analyze",
                headers=headers,
                json={"objective": "balanced"},
            )
            self.assertEqual(response.status_code, 200, response.text)
            payload = response.json()
            self.assertEqual(payload["solver"]["component"], "H02")
            self.assertEqual(payload["solver"]["workflow"], "X1")
            self.assertTrue(payload["verification"]["passed"])


if __name__ == "__main__":
    unittest.main()
