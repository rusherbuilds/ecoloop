"""Run against an isolated local demo after the package-absence test finishes."""

import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.getenv("DEMO_URL", "http://127.0.0.1:8001")
out = Path("evidence/v21")
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path=os.getenv("CHROMIUM"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    )
    page = b.new_page(viewport={"width": 1520, "height": 940})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "console",
        lambda m: print(m.text[:300], flush=True) if m.type == "error" else None,
    )
    page.route(
        "**/*",
        lambda r: r.continue_() if r.request.url.startswith(url + "/") else r.abort(),
    )
    page.goto(url)

    def snap(name):
        page.wait_for_timeout(480)
        page.screenshot(path=out / (name + ".png"))
        print(name, errors, flush=True)

    seen = set()
    root = Path("ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3")
    index = json.loads(
        (root / "workflows/workflow_index.json").read_text(encoding="utf8")
    )
    flows = {
        f["workflow_id"]: json.loads((root / f["path"]).read_text(encoding="utf8"))
        for f in index["workflows"]
    }

    def branch(k):
        page.locator("[data-flow=" + k + "]").click()
        page.locator("[data-workflow=" + k + "] .wfNode").first.wait_for(timeout=10000)

    def check_diagram(key):
        w = flows[key]
        assert sorted(
            page.locator(".wfNode").evaluate_all("a=>a.map(n=>n.dataset.unit)")
        ) == sorted(w["nodes"])
        assert sorted(
            page.locator(".wfLinks g").evaluate_all("a=>a.map(n=>n.dataset.arc)")
        ) == sorted(e["from"] + "-" + e["to"] for e in w["edges"])
        assert page.locator(".wfLine[marker-end]").count() == len(w["edges"])
        assert page.locator(".wfFrame").evaluate(
            "n=>n.scrollWidth<=n.clientWidth+1"
        ), key
        clipped = page.locator(".wfName").evaluate_all("""els=>els.filter(el=>{
            const t=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();
            return t.bottom>b.bottom+1||t.left<b.left-1||t.right>b.right+1||el.scrollWidth>el.clientWidth+1;
        }).map(n=>n.innerText)""")
        assert not clipped, (key, clipped)

    def check_routes():
        keys = page.locator(".branch").evaluate_all("(e)=>e.map(b=>b.dataset.flow)")
        for key in keys:
            branch(key)
            check_diagram(key)
            if key in ("I0", "I7", "O2", "X1", "X2", "G9"):
                snap(key)

            assert key in page.locator(".reader>.bar").inner_text()
            assert page.locator(".io>div").count() == 2
            assert page.locator(".yaml").get_attribute("href").endswith("=" + key)
            seen.update(
                page.locator(".inventory .chip").evaluate_all(
                    "(e)=>e.map(b=>b.dataset.id)"
                )
            )
            page.locator(".phases button").nth(1).click()
            assert (
                page.locator(".lesson h3").first.evaluate(
                    "(e)=>e.nextElementSibling.textContent.length"
                )
                > 15
            )
            assert page.locator(".focusRow option").count() >= 2
        print("checked", keys, len(seen), flush=True)

    def no_overflow():
        assert page.evaluate(
            "()=>[document.documentElement,...document.querySelectorAll('.guide,.sheet,.reader')].every(e=>e.scrollWidth<=e.clientWidth+1)"
        )

    page.locator(".portal").first.wait_for()
    assert page.locator(".guide button").count() == 2
    snap("overview")
    page.set_viewport_size({"width": 390, "height": 844})
    no_overflow()
    snap("mobile")
    page.locator(".portal").first.click()
    no_overflow()
    page.locator(".wfNode").first.wait_for()
    snap("mobile_inner")
    branch("I0")
    page.locator(".wfColumn button").last.click()
    page.wait_for_timeout(550)
    assert page.locator(".wfFrame").evaluate("e=>e.scrollLeft<-20")
    assert "10" in page.locator(".wfFoot").inner_text()
    no_overflow()
    snap("mobile_end")

    page.locator(".bread button").first.click()
    page.set_viewport_size({"width": 1520, "height": 940})
    page.locator(".portal").first.click()
    assert page.locator(".branch").count() == 8
    page.locator(".wfNode").first.wait_for()
    snap("inner")
    branch("I0")
    page.set_viewport_size({"width": 1877, "height": 915})
    snap("I0_desktop")
    page.set_viewport_size({"width": 1366, "height": 768})
    snap("I0_laptop")
    check_diagram("I0")
    page.set_viewport_size({"width": 1520, "height": 940})
    page.locator(".wfPlay").click()
    page.locator(".wfColumn.chosen").filter(has_text="02").wait_for(timeout=6000)
    page.locator(".wfPlay").click()
    assert "M01" == page.locator(".wfNode.lit").get_attribute("data-unit")
    page.locator(".wfActions button").nth(1).click()
    assert page.locator(".wfNode.lit").get_attribute("data-unit") == "A01"
    page.locator(".wfActions button").nth(2).click()
    page.locator(".wfColumn button").nth(7).click()
    assert set(
        page.locator(".wfNode.lit").evaluate_all("els=>els.map(n=>n.dataset.unit)")
    ) == {"I05", "P01"}
    snap("parallel")
    page.locator(".wfActions button").last.click()
    # A horizontal SVG line has a zero-height client box. Use the centre of the stroke.
    x, y = page.locator("[data-arc=A01-M01] .wfHit").evaluate("""el=>{
      const rect=el.getBoundingClientRect();
      return [rect.x+rect.width/2,rect.y+rect.height/2];
    }""")
    page.mouse.move(x, y)
    page.locator(".wfFoot").filter(has_text="RawExtractionResult").wait_for(
        timeout=2400
    )
    assert "RawExtractionResult" in page.locator(".wfFoot").inner_text()
    page.locator("[data-unit=V03]").click()
    assert "V03" in page.locator("dialog").inner_text()
    page.keyboard.press("Escape")
    branch("I1")
    page.locator("[data-tech=A04]").click()
    assert "OCR" in page.locator("dialog").inner_text()
    assert page.locator('dialog a[href*="tuning"]').count() == 1
    page.keyboard.press("Escape")
    page.locator(".handoffs button").filter(has_text="I2").first.click()
    assert "I2" in page.locator(".reader>.bar").first.inner_text()
    page.locator(".phases button").last.click()
    page.locator(".labActions button").first.click()
    page.locator(".execRow").first.wait_for()
    assert page.locator(".execRow").count() == 9
    snap("checked")
    page.locator(".labActions button").last.click()
    page.get_by_text("توقّف عند التحقق", exact=False).wait_for()
    check_routes()
    page.locator(".bread button").first.click()
    page.locator(".portal").last.click()
    assert page.locator(".branch").count() == 27
    check_routes()
    assert len(seen) == 94, len(seen)
    branch("X2")
    assert page.locator("[data-arc=H05-H01] .wfLine.back").count() == 1
    page.locator(".wfPlay").click()
    branch("O2")
    assert page.locator(".wfColumn.chosen").count() == 0
    page.locator("[data-unit=O19]").click()
    assert "Feature Extraction" in page.locator("dialog").inner_text()
    page.keyboard.press("Escape")

    page.locator("[data-tech=O19]").click()
    assert "huggingface.co" in page.locator("dialog a").last.get_attribute("href")
    snap("model")
    page.keyboard.press("Escape")
    page.locator(".phases button").nth(1).click()
    assert "I2" not in page.locator(".lesson").inner_text()
    page.locator(".focusRow select").select_option("O19")
    with page.expect_download() as dl:
        page.locator(".exportScope").click()
    payload = json.loads(dl.value.path().read_text())
    assert payload["component"]["id"] == "O19"
    assert payload["edges"] and all(
        "O19" in (e["from"], e["to"]) for e in payload["edges"]
    )
    snap("context")
    page.locator("[data-flow=X1]").click()
    page.locator(".phases button").last.click()
    page.locator(".labActions button").first.click()
    page.locator(".execRow").first.wait_for()
    assert "H02" in page.locator(".trial").inner_text()
    page.locator(".phases button").first.click()
    page.locator(".draw").click()
    page.locator(".node").first.wait_for()
    assert page.locator(".node").count() == 12
    page.locator("select").first.select_option("S0")
    page.wait_for_function("document.querySelectorAll('.node').length===8")
    assert page.locator("polyline[stroke-dasharray]").count() == 2
    snap("S0")
    page.locator("header>button").click()
    assert "X1" in page.locator(".reader>.bar").first.inner_text()
    page.locator("nav button").last.click()
    page.locator("canvas").wait_for()
    snap("city")
    for i, n in [(0, "airport"), (1, "stadium"), (2, "mall"), (6, "downtown")]:
        page.locator(".places select").first.select_option(str(i))
        snap(n)
    page.locator(".places select").last.select_option("F09")
    assert "F09" in page.locator("aside").inner_text()
    page.locator(".run").click()
    page.locator("details").first.wait_for()
    snap("match")
    stops = page.locator(".routeStop")
    assert stops.count() == 6 and page.locator(".routeStop:visible").count() == 6
    assert stops.all_inner_texts() == [
        "1 · T01",
        "2 · F09",
        "3 · L01",
        "4 · P01",
        "5 · W01",
        "6 · F02",
    ]
    stops.nth(1).click()
    assert "F09" in page.locator("aside").inner_text()
    assert not errors, errors
    b.close()
    print("PASS")
