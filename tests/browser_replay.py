"""Run with a local demo server and Playwright Chromium."""

import os
from playwright.sync_api import sync_playwright

url = os.getenv("DEMO_URL", "http://127.0.0.1:8001")
with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path=os.getenv("CHROMIUM"),
        args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    )
    page = b.new_page(viewport={"width": 1520, "height": 920})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: print(m.text[:200]) if m.type == "error" else None)
    page.route(
        "**/*",
        lambda r: r.continue_() if r.request.url.startswith(url + "/") else r.abort(),
    )
    page.goto(url)
    page.locator("nav button").nth(1).click()

    def snap(name):
        page.wait_for_timeout(550)
        page.screenshot(path="evidence/v21/replay_" + name + ".png")
        print(name, page.locator("body").inner_text()[:180], errors, flush=True)

    page.locator(".go").wait_for(timeout=30000)
    page.locator(".go").click()
    assert page.locator(".pin").count() == 12
    assert page.locator(".pin").evaluate_all(
        "(els)=>els.map(e=>e.getBoundingClientRect()).every((a,i,r)=>r.every((b,j)=>i===j||a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom))"
    )
    page.locator("[data-node=H00]").click()
    assert page.locator(".out").count() == 24
    snap("eligibility")
    page.locator("[data-node=H02]").click()
    assert "16,326" in page.locator(".metric").inner_text()
    snap("solver")
    page.locator(".track button").last.click()
    assert "F09" in page.locator(".telemetry").inner_text()
    snap("decision")
    page.locator(".transport select").select_option("4")
    page.locator(".go").click()
    page.locator(".track .now").filter(has_text="O12").wait_for()
    page.locator(".strip button").last.click()
    page.locator(".node").first.wait_for(timeout=20000)
    snap("architecture")
    page.locator(".node").first.click()
    page.locator("aside").wait_for()
    page.locator("section button").first.click()
    page.wait_for_function("document.querySelectorAll('.node').length===94")
    page.locator("nav button").last.click()
    page.locator("canvas").wait_for()
    snap("city")
    for x in range(760, 950, 15):
        page.mouse.move(x, 462)
        label = page.locator(".canvas label").inner_text()
        if label:
            break
    print(label, flush=True)
    assert label
    page.mouse.click(x, 462)
    assert label.split(" · ")[1] in page.locator("aside").inner_text()
    page.locator(".run").click()
    page.locator("details").first.wait_for(timeout=8000)
    snap("match")
    assert len(page.locator("details").all()) == 9
    page.locator("details summary").last.click()
    page.locator("details .link").first.click()
    page.locator("section select").first.select_option(label="معمل")
    assert "10 من 60" in page.locator("section").inner_text()
    assert not errors
    print("PASS")
    b.close()
