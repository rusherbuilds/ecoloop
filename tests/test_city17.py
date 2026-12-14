from backend.showcase.city import snapshot
from backend.showcase.match import optimize


def test_profiles_and_references():
    data = snapshot()
    index = {e["id"]: e for e in data["entities"]}
    assert len(index) == len(data["entities"]) == 60
    assert len({(e["x"], e["z"]) for e in index.values()}) == 60
    for e in index.values():
        assert all(
            e[k] is not None
            for k in (
                "name",
                "sector",
                "material",
                "capacity",
                "quantity",
                "price",
                "document",
                "window",
                "frequency",
                "reliability",
                "emission",
            )
        )
        assert 0 < e["quantity"] <= e["capacity"]
        assert e["kind"] != "F" or e["production"] > e["quantity"]
        assert e["kind"] != "P" or e["gain"] > 0
    result = optimize(data)
    assert result["status"] == "optimal"
    for o in result["options"]:
        assert set(o["route"]) == set(o["ids"]) <= index.keys()
    winner = result["options"][result["selected"]]
    assert winner["benefit"] == max(
        o["benefit"] for o in result["options"] if not o["reasons"]
    )
    assert optimize(data)["selected"] == result["selected"]
    index[winner["ids"][0]]["price"] *= 10
    changed = optimize(data)
    assert changed["selected"] != result["selected"]
    for e in index.values():
        if e["kind"] == "T":
            e["capacity"] = 1
    assert optimize(data)["selected"] is None
