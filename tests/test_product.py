import io, json, os, tempfile, threading, unittest, uuid
os.environ["ECOLOOP_TEST_ALLOW_DEMO_LOGIN"] = "1"
from pathlib import Path
from sqlalchemy import create_engine, select, update, text
from sqlalchemy.engine import make_url
from fastapi.testclient import TestClient
from openpyxl import Workbook
from pypdf import PdfWriter
from backend.app import create_app
from backend import storage as db
from backend.catalog import INDEX, VALIDATOR
from backend.fixtures import DATA, DEMO_PASSWORD
from backend.workflow import describe, implementations, sample_batch
from backend.solver_examples import example, invoke
from backend.dispatch import schedule, route
from backend.domain.decisions import H07

BASE = "/api/v1"


class ProductTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        url = os.environ.get("ECOLOOP_TEST_POSTGRES")
        self.eng_admin = None
        if url:
            self.eng_admin = create_engine(url)
            schema = "qa_" + uuid.uuid4().hex
            with self.eng_admin.begin() as c:
                c.execute(text("CREATE SCHEMA " + schema))

            def drop():
                with self.eng_admin.begin() as c:
                    c.execute(text("DROP SCHEMA " + schema + " CASCADE"))
                self.eng_admin.dispose()

            self.addCleanup(drop)
            url = (
                make_url(url)
                .update_query_dict({"options": "-csearch_path=" + schema})
                .render_as_string(hide_password=False)
            )
        else:
            url = "sqlite:///" + str(Path(self.temp.name) / "qa.sqlite3")
        self.url = url
        self.app = create_app(url, True)
        self.client = TestClient(self.app)
        self.client.__enter__()
        self.addCleanup(self.client.__exit__, None, None, None)
        self.login("planner")

    def login(self, actor, client=None):
        client = client or self.client
        r = client.post(
            BASE + "/auth/login", json={"username": actor, "password": DEMO_PASSWORD}
        )
        self.assertEqual(r.status_code, 200, r.text)
        client.headers.update({"X-CSRF-Token": r.json()["csrf"]})

    def get(self, path):
        return self.client.get(BASE + path)

    def post(self, path, payload):
        return self.client.post(BASE + path, json=payload)

    def current(self):
        return self.get("/runs").json()[0]["id"]

    def test_all_maps_graph_contracts_and_readiness(self):
        a = self.get("/architecture").json()
        self.assertEqual(
            a["inventory"],
            dict(
                components=94, edges=202, maps=36, definitions=175, models=10, solvers=4
            ),
        )
        self.assertEqual(len(implementations()), 69)
        for d in INDEX["workflows"]:
            w = self.get("/workflows/" + d["workflow_id"]).json()
            self.assertEqual(len(w["workflow"]["edges"]), d["edge_count"])
        for d in a["contracts"]:
            self.assertEqual(self.get("/contracts/" + d).status_code, 200)
        self.assertFalse(describe("S0")["ready"])

    def test_four_fresh_scenarios(self):
        for sid, cost, co2 in [
            ("nominal", 1760, 830),
            ("carbon-budget", 2000, 590),
            ("sorter-disruption", 3260, 1410),
            ("infeasible-carbon-budget", None, None),
        ]:
            r = self.post("/runs", {"scenario": sid})
            self.assertEqual(r.status_code, 201, r.text)
            k = r.json()["id"]
            data = self.get("/runs/" + k).json()["data"]
            native = data["result"]
            for t in data["trace"]:
                VALIDATOR.validate(t["contract"], t["payload"])
            if cost is None:
                self.assertEqual(native["status"], "infeasible")
                self.assertFalse(native["has_incumbent"])
                self.assertEqual(
                    self.get("/runs/" + k + "/certificate").status_code, 409
                )
            else:
                self.assertEqual(native["plan"]["cost_EGP"], cost)
                self.assertEqual(native["plan"]["kgCO2e"], co2)
                self.assertEqual(native["plan"]["violations"], {})
                cert = self.get("/runs/" + k + "/certificate").json()
                self.assertEqual(cert["sha256"], db.digest(cert["certificate"]))
                self.assertEqual(cert["certificate"]["gap"], 0)
                ids = {x["record_id"] for x in data["trace"]}
                self.assertIn(cert["certificate"]["plan_ref"], ids)
                self.assertIn(cert["certificate"]["scenario_ref"], ids)

    def test_scenario_edits_change_solution_and_replay(self):
        k = self.post("/runs", {"quantity": 4, "carbon": 500}).json()["id"]
        d = self.get("/runs/" + k).json()["data"]
        self.assertEqual(d["result"]["plan"]["delivered_t"], 4)
        a = self.post("/runs", {"quantity": 4, "carbon": 500}).json()["id"]
        self.assertEqual(
            d["result"]["instance_hash"],
            self.get("/runs/" + a).json()["data"]["result"]["instance_hash"],
        )
        self.assertEqual(self.post("/runs", {"quantity": -5}).status_code, 422)

    def test_screening_and_private_ref_exclusion(self):
        d = self.get("/runs/" + self.current()).json()["data"]
        g = {x["option"]: x["verdict"] for x in d["gates"]}
        self.assertEqual(
            [g["B-direct"], g["B-sorted"], g["C-direct"], g["A-remote"]],
            ["fail", "pass", "hold", "fail"],
        )
        self.assertNotIn("D-direct", json.dumps(d))
        self.assertNotIn("assay-A-01", json.dumps(d))
        self.assertNotIn("sample_ref", str(self.get("/lots").json()))

    def test_owner_and_foreign_site(self):
        self.login("steward")
        d = self.get("/lots").json()
        self.assertIn("PET-01", {x["id"] for x in d})
        self.assertNotIn("D", {x["id"] for x in d})
        self.assertEqual(self.get("/evidence/delta").status_code, 404)
        self.assertEqual(
            self.client.put(
                BASE + "/lots/B/grant", json={"active": False, "version": 1}
            ).status_code,
            404,
        )
        self.login("delta-steward")
        self.assertIn("D", {x["id"] for x in self.get("/lots").json()})

    def test_withdrawal_blocks_prior_artifacts_and_replay(self):
        old = self.current()
        self.login("steward")
        p = self.client.put(
            BASE + "/lots/A/grant", json={"active": False, "version": 1}
        )
        self.assertEqual(p.status_code, 200, p.text)
        self.assertEqual(
            self.client.put(
                BASE + "/lots/A/grant", json={"active": True, "version": 1}
            ).status_code,
            409,
        )
        self.login("planner")
        self.assertEqual(self.get("/runs/" + old + "/certificate").status_code, 404)
        k = self.post("/runs", {}).json()["id"]
        new = self.get("/runs/" + k).json()["data"]
        self.assertNotIn("A-road", str(new))
        self.assertNotIn("A", set(x["id"] for x in self.get("/lots").json()))

    def test_tampered_envelope_denies_publication(self):
        with self.app.state.engine.begin() as c:
            r = c.scalar(
                select(db.envelopes.c.document).where(db.envelopes.c.lot == "A")
            )
            r["projection"]["mass"]["value"] = 100
            c.execute(
                update(db.envelopes).where(db.envelopes.c.lot == "A").values(document=r)
            )
        self.assertNotIn("A", [x["id"] for x in self.get("/lots").json()])

    def test_auth_role_csrf_and_logout(self):
        self.client.headers.pop("X-CSRF-Token")
        self.assertEqual(self.post("/runs", {}).status_code, 403)
        self.login("viewer")
        self.assertEqual(self.post("/runs", {}).status_code, 403)
        self.assertEqual(self.post("/auth/logout", {}).status_code, 200)
        self.assertEqual(self.get("/lots").status_code, 401)

    def test_site_private_lot_and_opt_in(self):
        self.login("steward")
        s = self.post(
            "/sites", dict(site_id="aux", name="Secondary plant", kind="supplier")
        )
        self.assertEqual(s.status_code, 201)
        p = self.post(
            "/lots",
            dict(
                lot_id="NEW",
                site="aux",
                material="PET",
                available_t=7,
                valid_until="2026-12-11T00:00:00Z",
            ),
        )
        self.assertFalse(p.json()["published"])
        self.login("planner")
        self.assertNotIn("aux", [x["id"] for x in self.get("/sites").json()])
        self.login("steward")
        self.assertEqual(
            self.client.put(
                BASE + "/lots/NEW/grant", json={"active": True, "version": 1}
            ).status_code,
            200,
        )
        self.login("planner")
        self.assertIn("NEW", {x["id"] for x in self.get("/lots").json()})

    def test_atomic_reservations_replay_and_training_rights(self):
        first = self.current()
        second = self.post("/runs", {}).json()["id"]
        self.login("approver")
        for _ in range(2):
            self.assertEqual(
                self.post(
                    "/runs/" + first + "/decision", {"decision": "approve"}
                ).status_code,
                200,
            )
        self.assertEqual(
            self.post(
                "/runs/" + second + "/decision", {"decision": "approve"}
            ).status_code,
            409,
        )
        o = {
            "actual_cost": 1800,
            "delivered_t": 10,
            "verification_ref": "weigh-slip-4",
            "training_opt_in": False,
        }
        rid = self.post("/runs/" + first + "/outcomes", o).json()["id"]
        self.assertEqual(self.post("/runs/" + first + "/outcomes", o).json()["id"], rid)
        self.assertFalse(self.get("/outcomes").json()[0]["data"]["training_opt_in"])
        self.login("planner")
        k = self.post("/runs", {}).json()["id"]
        self.assertEqual(
            self.get("/runs/" + k).json()["data"]["result"]["plan"]["virgin_t"], 10
        )
        self.assertEqual(
            self.post("/models/evaluate", {"sample": False}).status_code, 422
        )

    def test_concurrent_approval(self):
        keys = [self.current(), self.post("/runs", {}).json()["id"]]
        clients = [TestClient(self.app), TestClient(self.app)]
        for c in clients:
            self.login("approver", c)
        barrier = threading.Barrier(2)
        results = []

        def approve(i):
            barrier.wait()
            results.append(
                clients[i]
                .post(
                    BASE + "/runs/" + keys[i] + "/decision",
                    json={"decision": "approve"},
                )
                .status_code
            )

        threads = [threading.Thread(target=approve, args=(i,)) for i in (0, 1)]
        for t in threads:
            t.start()
        for t in threads:
            t.join(15)
        for c in clients:
            c.close()
        self.assertEqual(sorted(results), [200, 409])

    def test_workflow_ports_validation_blocked_and_history(self):
        r = self.post("/workflows/I1/run", {"sample": True}).json()
        self.assertEqual([x["node"] for x in r["trace"]], ["S01", "A01", "M01"])
        for key in ("S0", "X3"):
            self.assertEqual(
                self.post("/workflows/" + key + "/run", {}).json()["status"], "blocked"
            )
        bad = self.post(
            "/workflows/I1/run",
            {"selection": ["S01"], "bindings": {"S01": {"SourceBatch": [{"rows": 3}]}}},
        ).json()
        self.assertEqual(bad["status"], "blocked")
        self.assertEqual(len(self.get("/workflow-history").json()), 4)

    def test_source_upload_and_manual_normalization(self):
        self.login("steward")
        q = dict(
            lot="A", attribute="mass", value=6500, unit="kg", observed_at=DATA["as_of"]
        )
        self.assertEqual(self.post("/evidence/nile/manual", q).json()["new"], 1)
        self.assertEqual(self.post("/evidence/nile/manual", q).json()["duplicate"], 1)
        rec = self.get("/evidence/nile").json()[0]["data"]["record"]
        self.assertEqual(rec["fact"]["measurement"]["value"], 6.5)
        self.assertEqual(
            self.post("/evidence/nile/manual", dict(q, lot="absent")).json()["review"],
            1,
        )
        self.assertEqual(
            self.post("/evidence/nile/manual", dict(q, value=-2)).json()["review"], 1
        )
        self.assertEqual(
            self.post(
                "/evidence/nile/manual", dict(q, observed_at="2026-12-09")
            ).status_code,
            422,
        )
        header = ["lot", "attribute", "value", "unit", "observed_at"]
        row = ["A", "mass", 5000, "kg", DATA["as_of"]]
        files = []
        files.append(
            (
                "example.csv",
                (",".join(header) + "\n" + ",".join(map(str, row))).encode(),
            )
        )
        w = Workbook()
        w.active.append(header)
        w.active.append(row)
        b = io.BytesIO()
        w.save(b)
        files.append(("example.xlsx", b.getvalue()))
        f = PdfWriter()
        f.add_blank_page(width=200, height=200)
        b = io.BytesIO()
        f.write(b)
        files.append(("example.pdf", b.getvalue()))
        for n, blob in files:
            r = self.client.post(
                BASE + "/evidence/nile/upload", files={"file": (n, blob)}
            )
            self.assertEqual(r.status_code, 200, r.text)
            self.assertEqual(r.json()["new"], 1)
        body = (
            ",".join(header)
            + "\nA,mass,77,kg,"
            + DATA["as_of"]
            + "\nA,mass,oops,kg,"
            + DATA["as_of"]
        ).encode()
        before = len(self.get("/evidence/nile").json())
        self.assertEqual(
            self.client.post(
                BASE + "/evidence/nile/upload", files={"file": ("mixed.csv", body)}
            ).status_code,
            422,
        )
        self.assertEqual(len(self.get("/evidence/nile").json()), before)

    def test_releases_heldout_promote_infer_scope(self):
        self.login("engineer")
        v = self.post("/models/evaluate", {"sample": True}).json()
        self.assertEqual(v["evaluation"]["holdout"], 9)
        r = v["id"]
        self.assertEqual(
            self.post("/models/" + r + "/release", {"action": "promote"}).status_code,
            200,
        )
        snapshot = dict(
            site_id="nile",
            target="delivered_t",
            cutoff=DATA["as_of"],
            horizon={"start": DATA["as_of"], "end": "2026-12-10T00:00:00Z"},
            features=[],
            event_refs=[],
            feature_version="v1",
        )
        out = self.post("/models/" + r + "/predict", snapshot)
        self.assertEqual(out.status_code, 200, out.text)
        VALIDATOR.validate("ForecastBand", out.json())
        self.assertEqual(
            self.post(
                "/workflows/I5/run",
                {
                    "selection": ["I06"],
                    "bindings": {"I06": {"TemporalSnapshot": [snapshot]}},
                },
            ).json()["status"],
            "completed",
        )
        self.assertEqual(
            self.post(
                "/models/" + r + "/predict", dict(snapshot, site_id="delta")
            ).status_code,
            422,
        )
        self.post("/models/" + r + "/release", {"action": "retire"})
        self.assertEqual(
            self.post("/models/" + r + "/predict", snapshot).status_code, 409
        )
        self.assertEqual(
            self.post("/models/" + r + "/release", {"action": "rollback"}).status_code,
            200,
        )

    def test_database_survives_restart(self):
        before = self.current()
        with TestClient(create_app(self.url, True)) as other:
            self.login("planner", other)
            rr = other.get(BASE + "/runs").json()
            self.assertEqual(len(rr), 1)
            self.assertEqual(rr[0]["id"], before)

    def test_solver_examples_and_independent_replay(self):
        for code, obj in [("H02", 12), ("H03", 13), ("H04", 21), ("H06", 12)]:
            r = self.post("/solvers/" + code, example(code))
            self.assertEqual(r.status_code, 200, r.text)
            self.assertTrue(r.json()["has_incumbent"])
            self.assertEqual(r.json()["objective"], obj)
        p = example("H02")
        r = invoke("H02", p)
        r["values"][0]["value"] = 200
        self.assertEqual(
            H07({"OptimizationInput": [p], "OptimizationResult": [r]}, {})[
                "validation"
            ],
            "fail",
        )

    def test_optimization_rejects_unmodeled_constraints(self):
        p = example("H02")
        p["epsilon_limits"] = [
            dict(objective_id="missing", lower=None, upper=5, unit="kg")
        ]
        r = self.post("/solvers/H02", p)
        self.assertEqual(r.status_code, 422)
        q = example("H06")
        q["rows"][0]["terms"][0]["coefficient"] = 3
        self.assertEqual(self.post("/solvers/H06", q).status_code, 422)
        q = example("H04")
        q["dispatch"]["travel"].pop()
        self.assertEqual(self.post("/solvers/H04", q).status_code, 422)

    def test_schedule_and_route_windows_payload_and_linked_solution(self):
        p = example("H04")
        s = schedule(p)
        rr = route({"OptimizationInput": [p], "ScheduleResult": [s]})
        self.assertTrue(rr["has_incumbent"])
        tour = rr["routes"][0]
        self.assertEqual(tour["stop_ids"], ["depot", "pickup", "mill", "depot"])
        self.assertEqual(tour["loads_t"], [0, 4, 0, 0])
        self.assertEqual(tour["arrival_min"][1], s["assignments"][0]["start_min"])
        p["dispatch"]["jobs"][0]["mass_t"] = 9
        self.assertFalse(schedule(p)["has_incumbent"])
        self.assertFalse(route(p)["has_incumbent"])

    def test_archive_console_and_openapi(self):
        self.assertEqual(self.client.get("/").status_code, 200)
        self.assertIn(
            "/api/v1/runs", self.client.get("/api/openapi.json").json()["paths"]
        )
        self.assertEqual(self.get("/twins/not-in-scope").status_code, 404)

    def test_atomic_checkpointed_export_and_cursor_retry(self):
        from backend.adapters import sync, read_source, source_batch

        root = Path(self.temp.name)
        f = root / "scale.csv"
        profile = dict(id="qa-meter", site="nile", mode="export", file="scale.csv")
        f.write_text(
            "lot,attribute,value,unit,observed_at\nA,mass,5500,kg," + DATA["as_of"]
        )
        result = sync(self.app.state.engine, profile, root)
        self.assertEqual(result["new"], 1)
        self.assertEqual(sync(self.app.state.engine, profile, root)["new"], 0)
        f.write_text(
            "lot,attribute,value,unit,observed_at\nA,mass,broken,kg," + DATA["as_of"]
        )
        with self.assertRaises(ValueError):
            sync(self.app.state.engine, profile, root)
        with self.app.state.engine.connect() as c:
            self.assertEqual(c.scalar(select(db.cursors.c.cursor)), result["cursor"])
        with self.assertRaises(ValueError):
            read_source(dict(profile, file="../escape.csv"), root)
        self.assertEqual(source_batch(sample_batch("nile"))[2], "row-1")

    def test_verified_measurement_changes_public_mass_and_next_allocation(self):
        prior = self.current()
        self.login("steward")
        self.post(
            "/evidence/nile/manual",
            dict(
                lot="A",
                attribute="mass",
                value=3000,
                unit="kg",
                observed_at=DATA["as_of"],
            ),
        )
        key = self.get("/evidence/nile").json()[0]["id"]
        url = "/evidence/nile/" + key + "/apply"
        self.assertEqual(self.post(url, {"version": 0}).status_code, 422)
        self.assertEqual(self.post(url, {"version": 1}).json()["status"], "applied")
        self.assertEqual(
            self.post(url, {"version": 1}).json()["status"], "already applied"
        )
        self.login("planner")
        self.assertEqual(self.get("/runs/" + prior).status_code, 404)
        pub = self.get("/lots/A/passport").json()
        self.assertEqual(pub["public_envelope"]["projection"]["mass"]["value"], 3)
        new = self.post("/runs", {}).json()["id"]
        self.assertEqual(
            self.get("/runs/" + new).json()["data"]["result"]["plan"]["virgin_t"], 3
        )

    def test_market_discovery_and_private_supply_and_demand(self):
        pairs = self.get("/opportunities").json()
        self.assertEqual(
            {p["offer"]: p["gate"] for p in pairs},
            {"offer-A": "pass", "offer-B": "fail", "offer-C": "hold"},
        )
        self.login("steward")
        order = dict(
            site="nile",
            side="demand",
            material="PET-film",
            quantity_t=2,
            expires="2026-12-10T00:00:00Z",
        )
        key = self.post("/listings", order).json()["id"]
        self.login("planner")
        self.assertNotIn(key, str(self.get("/listings").json()))
        self.login("steward")
        self.assertEqual(
            self.client.put(
                BASE + "/listings/" + key + "/grant",
                json={"version": 1, "active": True},
            ).status_code,
            200,
        )
        self.login("planner")
        self.assertIn(key, str(self.get("/listings").json()))

    def test_queue_idempotency_current_scope_and_result(self):
        from time import sleep

        req = {
            "kind": "optimization",
            "parameters": {"scenario": "carbon-budget"},
            "idempotency_key": "reference-carbon",
        }
        job = self.post("/jobs", req)
        self.assertEqual(job.status_code, 202, job.text)
        key = job.json()["id"]
        for _ in range(100):
            state = self.get("/jobs/" + key).json()
            if state["state"] != "queued":
                break
            sleep(0.05)
        self.assertEqual(state["state"], "completed", state)
        self.assertIn("id", state["result"])
        self.assertEqual(self.post("/jobs", req).json()["id"], key)
        self.assertEqual(
            self.post(
                "/jobs", dict(req, parameters={"scenario": "nominal"})
            ).status_code,
            409,
        )
        self.assertEqual(len(self.get("/runs").json()), 2)

    def test_stale_execution_access_and_durable_reservations(self):
        w = self.post("/workflows/I1/run", {"sample": True}).json()["id"]
        old = self.current()
        self.login("approver")
        self.assertEqual(
            self.post(
                "/runs/" + old + "/decision", {"decision": "approve"}
            ).status_code,
            200,
        )
        self.login("steward")
        self.client.put(BASE + "/lots/A/grant", json={"active": False, "version": 1})
        self.login("planner")
        self.assertEqual(self.get("/executions/" + w).status_code, 404)
        self.assertFalse(self.get("/workflow-history").json())
        with self.app.state.engine.begin() as c:
            self.assertGreater(len(list(c.scalars(select(db.reservations.c.id)))), 0)

    def test_configuration_and_settings(self):
        ready = self.get("/system/readiness").json()
        self.assertEqual(ready["registered_handlers"], 69)
        self.assertFalse(ready["external_model_calls"])
        self.assertEqual(
            self.get("/components/O06").json()["configuration"]["component_id"], "O06"
        )
        self.assertEqual(len(self.get("/solvers").json()), 4)
        self.assertEqual(len(self.get("/workflows").json()), 36)

    def test_schema_format_and_secondary_objective(self):
        from ecoloop_runtime.errors import ContractValidationError

        with self.assertRaises(ContractValidationError):
            VALIDATOR.validate("Window", {"start": "invalid", "end": DATA["as_of"]})
        p = example("H02")
        p["objectives"].append(
            dict(
                id="carbon",
                sense="min",
                unit="kg",
                constant=2,
                terms=[dict(var="lane", coefficient=1)],
            )
        )
        p["epsilon_limits"] = [
            dict(objective_id="carbon", lower=None, upper=5, unit="kg")
        ]
        r = self.post("/solvers/H02", p)
        self.assertEqual(r.status_code, 200, r.text)
        self.assertEqual(r.json()["status"], "infeasible")
