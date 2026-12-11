import json
import shutil
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PKG = ROOT / "ecoloop-workflows" / "ECOLOOP_AI_Workflows_v0.3"


class PackageTests(unittest.TestCase):
    def test_master_counts(self):
        d = json.loads((PKG / "workflows/master/master_graph.json").read_text(encoding="utf-8"))
        self.assertEqual(len(d["nodes"]), 94)
        self.assertEqual(len(d["edges"]), 202)

    def test_partition_count(self):
        d = json.loads((PKG / "workflows/workflow_index.json").read_text(encoding="utf-8"))
        self.assertEqual(d["workflow_count"], 36)

    def test_model_slots_exist_and_disabled(self):
        import yaml
        for mid in ["A04", "I03", "I06", "I07", "O03", "O04", "O16", "L04", "L05", "O19"]:
            cfg = yaml.safe_load((PKG / f"configs/models/{mid}.yaml").read_text(encoding="utf-8"))
            self.assertFalse(cfg["enabled"])
            self.assertIsNone(cfg["model_id"])
            self.assertTrue((PKG / f"configs/customizations/models/{mid}.yaml").exists())

    def test_workflow_edges_reference_nodes(self):
        idx = json.loads((PKG / "workflows/workflow_index.json").read_text(encoding="utf-8"))
        for item in idx["workflows"]:
            wf = json.loads((PKG / item["path"]).read_text(encoding="utf-8"))
            ids = set(wf["nodes"])
            for edge in wf["edges"]:
                self.assertIn(edge["from"], ids)
                self.assertIn(edge["to"], ids)

    def test_sealed_workflow_package_is_verified(self):
        from backend.workflow_package import verify_workflow_package
        status = verify_workflow_package()
        self.assertTrue(status["available"])
        self.assertEqual(status["version"], "0.3.0")
        self.assertEqual(status["architecture_inventory"]["workflows"], 36)


    def test_standalone_runtime_loads_the_fixed_package(self):
        from ecoloop_runtime.engine import WorkflowEngine
        engine = WorkflowEngine(PKG)
        result = engine.run("X1", {}, dry_run=True)
        self.assertEqual(result["workflow_id"], "X1")
        self.assertEqual(result["mode"], "dry_run")

    def test_missing_or_tampered_package_fails_closed(self):
        from backend.workflow_package import verify_workflow_package, WorkflowPackageError
        with tempfile.TemporaryDirectory() as tmp:
            missing = Path(tmp) / "missing"
            with self.assertRaises(WorkflowPackageError):
                verify_workflow_package(missing)
            copy = Path(tmp) / "copy"
            shutil.copytree(PKG, copy)
            target = copy / "workflows" / "workflow_index.json"
            target.write_text(target.read_text(encoding="utf-8") + " ", encoding="utf-8")
            with self.assertRaises(WorkflowPackageError):
                verify_workflow_package(copy)


if __name__ == "__main__":
    unittest.main()
