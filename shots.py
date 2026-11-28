"""Take StatAtlas screenshots in headless Chromium and report console errors
and external requests. Run from the entry repo root."""
import json
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8080"
SHOTS = [
    ("1-home-desktop.jpg", 1280, 900, "#/"),
    ("2-country-desktop.jpg", 1280, 900, "#/country/JPN"),
    ("3-rankings-desktop.jpg", 1280, 900, "#/rankings"),
    ("4-home-phone.jpg", 390, 844, "#/"),
]

errors = []
external = []
failed = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, w, h, route in SHOTS:
        page = browser.new_page(viewport={"width": w, "height": h})
        page.on("console", lambda m: errors.append((name, m.type, m.text)) if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: errors.append((name, "pageerror", str(e))))
        page.on("request", lambda r: external.append((name, r.url)) if not r.url.startswith(BASE) else None)
        page.on("requestfailed", lambda r: failed.append((name, r.url, r.failure or "")))
        page.goto(BASE + "/" + route, wait_until="networkidle")
        page.wait_for_timeout(400)
        page.screenshot(path=f"screenshots/{name}", type="jpeg", quality=82)
        # exercise the controls on the rankings page: sort by GDP per capita
        if "rankings" in name:
            page.click("button[data-sort='gdppc']")
            page.wait_for_timeout(200)
            first = page.locator("table.data tbody tr td.country-cell a").first.inner_text()
            print("rankings sorted by GDP per capita, first row:", first)
        # exercise compare selects on the phone shot page? (home has none) - skip
        page.close()
    browser.close()

print("console errors/warnings:", json.dumps(errors, indent=1) if errors else "NONE")
print("external requests:", json.dumps(external, indent=1) if external else "NONE")
print("failed requests:", json.dumps(failed, indent=1) if failed else "NONE")
