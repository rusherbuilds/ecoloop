"""Starts a fresh local instance and drives the shipped console with an installed Chromium."""

import json, os, sys, tempfile, time, socket, subprocess, urllib.request, argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--browser")
    parser.add_argument("--evidence", type=Path)
    args = parser.parse_args()
    if args.evidence:
        args.evidence.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        url = f"http://127.0.0.1:{port}"
        env = dict(os.environ, ECOLOOP_DATA=tmp)
        env.pop("DATABASE_URL", None)
        with open(Path(tmp) / "service.log", "w+") as log:
            proc = subprocess.Popen(
                [sys.executable, "start.py", "--demo", "--port", str(port)],
                cwd=ROOT,
                env=env,
                stdout=log,
                stderr=log,
            )
            try:
                for i in range(100):
                    try:
                        with urllib.request.urlopen(url + "/api/v1/health", timeout=1):
                            break
                    except OSError:
                        time.sleep(0.1)
                else:
                    log.seek(0)
                    raise RuntimeError(log.read())
                with sync_playwright() as pw:
                    browser = pw.chromium.launch(
                        executable_path=args.browser or None,
                        headless=True,
                        args=[
                            "--no-sandbox",
                            "--disable-dev-shm-usage",
                            "--use-gl=angle",
                            "--use-angle=swiftshader",
                            "--enable-unsafe-swiftshader",
                            "--ignore-gpu-blocklist",
                            "--enable-webgl",
                        ],
                    )
                    page = browser.new_page(
                        viewport={"width": 1440, "height": 1000},
                        device_scale_factor=1,
                        accept_downloads=True,
                    )
                    errors = []
                    page.on("pageerror", lambda e: errors.append(str(e)))
                    page.goto(url)
                    page.get_by_role("button", name="Enter workspace").click()
                    expect(
                        page.get_by_role("heading", name="Command center", exact=True)
                    ).to_be_visible()
                    expect(page.get_by_text("1,760", exact=True)).to_be_visible()
                    expect(page.locator("canvas")).to_have_count(1)
                    assert page.locator("canvas").evaluate(
                        "(c)=>!!(c.getContext('webgl2')||c.getContext('webgl'))"
                    )
                    expect(page.locator(".maplabel").first).to_be_visible()
                    if args.evidence:
                        page.screenshot(path=str(args.evidence / "command-center.png"))
                    page.get_by_role("button", name="2D", exact=True).click()
                    expect(page.get_by_label("2D network map")).to_be_visible()
                    page.get_by_role("link", name="Scenario lab", exact=True).click()
                    page.get_by_label("Scenario", exact=True).select_option(
                        "carbon-budget"
                    )
                    page.get_by_role("button", name="Run optimization").click()
                    expect(
                        page.get_by_role("heading", name="EGP 2,000")
                    ).to_be_visible()
                    with page.expect_download() as d:
                        page.get_by_role("button", name="Download certificate").click()
                    cert = json.loads(Path(d.value.path()).read_text())
                    assert (
                        cert["certificate"]["bound"] == 2000
                        and len(cert["certificate"]["evidence_sections"]) == 9
                    )
                    page.get_by_label("Scenario", exact=True).select_option(
                        "infeasible-carbon-budget"
                    )
                    page.get_by_role("button", name="Run optimization").click()
                    expect(
                        page.get_by_role("heading", name="No feasible allocation")
                    ).to_be_visible()
                    page.get_by_role("link", name="Workflow operations").click()
                    page.get_by_role("button", name="Execute workflow").click()
                    expect(
                        page.get_by_text("RawExtractionResult", exact=True)
                    ).to_be_visible()
                    page.get_by_role("link", name="Architecture explorer").click()
                    expect(
                        page.locator(".archgraph g[role=button]").first
                    ).to_be_visible()
                    if args.evidence:
                        page.screenshot(
                            path=str(args.evidence / "workflow-explorer.png")
                        )
                    page.get_by_role("link", name="Contract catalog").click()
                    page.get_by_placeholder("Search 175 definitions").fill(
                        "ForecastBand"
                    )
                    page.get_by_role("button", name="ForecastBand").click()
                    expect(
                        page.get_by_role("heading", name="ForecastBand")
                    ).to_be_visible()
                    page.get_by_role("link", name="Solver center").click()
                    page.get_by_role("button", name="H06 · Min-cost flow").click()
                    page.wait_for_function(
                        "document.querySelector('.jsoninput')?.value.includes('FLOW')"
                    )
                    page.get_by_role("button", name="Run solver").click()
                    expect(page.get_by_text("optimal", exact=True)).to_be_visible()
                    page.get_by_role("button", name="Sign out").click()
                    page.locator('select[aria-label="Account"]').select_option("steward")
                    page.get_by_role("button", name="Enter workspace").click()
                    page.get_by_role("link", name="Data intake").click()
                    page.get_by_role("button", name="Record measurement").click()
                    expect(page.get_by_text("pass", exact=True)).to_be_visible()
                    page.get_by_role("link", name="Factory twin").click()
                    expect(
                        page.get_by_text("Private factory view.", exact=False)
                    ).to_be_visible()
                    page.set_viewport_size({"width": 390, "height": 844})
                    page.get_by_role("button", name="☰").click()
                    page.get_by_role("link", name="Sharing controls").click()
                    expect(
                        page.get_by_role("button", name="Withdraw").first
                    ).to_be_visible()
                    assert page.evaluate(
                        "document.documentElement.scrollWidth<=window.innerWidth+2"
                    )
                    if args.evidence:
                        page.screenshot(path=str(args.evidence / "mobile-factory.png"))
                    assert not errors, errors
                    browser.close()
                    print(
                        "PASS browser: real WebGL, 2D, dashboard, carbon run, certificate, infeasible run, workflow, architecture, schema, H06, roles, ingestion, factory twin, mobile navigation and scoped sharing"
                    )
            finally:
                proc.terminate()
                proc.wait(timeout=15)


if __name__ == "__main__":
    main()
