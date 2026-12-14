"""Regression checks for the city, branch guide and measurement gate."""

from itertools import combinations
from unittest.mock import patch

from fastapi.testclient import TestClient
from backend.app import create_app
from backend.showcase.city import snapshot
from backend.showcase.guide import practice, asset_paths
from backend.showcase.match import optimize
from backend.showcase.streets import Streets


def test_landmarks_and_spacing():
    d = snapshot()
    rules = d["rules"]
    coords = [(e["x"], e["z"]) for e in d["entities"]]
    assert len(coords) == 60
    assert (
        min((a - x) ** 2 + (b - z) ** 2 for (a, b), (x, z) in combinations(coords, 2))
        >= 4
    )
    for x, z in coords:
        assert x not in rules["river"]
        for l in rules["landmarks"]:
            a, b, w, h = l["bounds"]
            assert not (a <= x < a + w and b <= z < b + h)
    streets = Streets(d["roads"])
    for x, z, i, j in d["roads"]:
        if x != i and x in rules["river"]:
            assert z == j and j in rules["bridges"]
    for x, z in coords:
        assert streets.leg((0, 0), (x, z + 1))[-1] == (x, z + 1)


def test_route_matches_streets_and_memo_is_run_local():
    d = snapshot()
    o = optimize(d)
    entities = {e["id"]: e for e in d["entities"]}
    pairs = set()
    for candidate in o["options"]:
        r = candidate["route"]
        pairs.update(zip(r, r[1:]))
        path = Streets(d["roads"]).itinerary([entities[k] for k in r])
        assert candidate["km"] == round((len(path) - 1) * d["rules"]["kmPerBlock"], 3)
        if "path" in candidate:
            assert candidate["path"] == path
    calls = 5 * len(o["options"])
    assert o["routing"] == {
        "searches": len(pairs),
        "requests": calls,
        "reused": calls - len(pairs),
    }
    assert o["routing"]["reused"] > 0
    assert optimize(d)["routing"] == o["routing"]
    winner = o["options"][o["selected"]]
    assert winner["path"] and winner["benefit"] == 16326.8 and winner["km"] == 22.95


def test_handoff_and_evidence_gate():
    with patch("backend.showcase.guide.optimize") as solver:
        for system in ["inner", "outer"]:
            refused = practice(system, False)
            assert refused["shared"] is None and "winner" not in refused
            assert refused["verdict"] != "pass"
        solver.assert_not_called()
    inner = practice("inner", True)
    outer = practice("outer", True)
    base = optimize(snapshot())
    assert inner["shared"] == outer["shared"]
    assert inner["shared"]["quantity"] == inner["kg"] / 1000 == 12
    assert inner["snapshot"] == outer["snapshot"] == base["snapshot"]
    assert outer["winner"] == base["options"][base["selected"]]
    assert len(inner["trace"]) == 9 and outer["trace"][0]["node"] == "H02"
    assert not {"evidence", "kg", "normalized"}.intersection(outer)


def test_guide_api_and_assets():
    paths = asset_paths()
    assert len(paths) == 158 and all(p.is_file() for p in paths.values())
    with TestClient(create_app("sqlite:///:memory:", demo=True)) as client:
        base = "/api/v1/architecture"
        session = client.post("/api/v1/auth/demo-session").json()
        old = client.get(base)
        compact = client.get(base + "?compact=true")
        assert compact.status_code == old.status_code == 200
        assert len(compact.content) < len(old.content)
        print("architecture bytes", len(old.content), len(compact.content))
        payload = compact.json()
        assert payload["views"] == old.json()["views"] and len(payload["views"]) == 36
        assert len(payload["components"]) == 94
        for uid, cat in [
            ("A04", "tuning"),
            ("I1", "branch"),
            ("H02", "solvers"),
            ("O19", "models"),
        ]:
            response = client.get(
                base + "/asset", params={"component": uid, "category": cat}
            )
            assert response.content == paths[uid, cat].read_bytes()
        assert (
            client.get(base + "/asset?component=../config&category=tuning").status_code
            == 404
        )
        assert (
            client.post(
                base + "/practice?system=outer&linked=false",
                headers={"X-CSRF-Token": session["csrf"]},
            ).json()["shared"]
            is None
        )
