from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(r"C:\Users\justi\Desktop\terminal-forge\store-submission\images\screenshots")
out.mkdir(parents=True, exist_ok=True)
seed = (
    "localStorage.setItem('terminal-forge-state-v2', "
    "JSON.stringify({schemaVersion:1,lang:'en',completed:[],checks:[],"
    "onboarded:true,userName:'Alex',trackId:1,lessonId:'t1-pwd'}));"
)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1920, "height": 1080})
    page.add_init_script(seed)
    page.goto("http://127.0.0.1:4174/", wait_until="networkidle", timeout=60000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(out / "01-guided-lesson-1920x1080.png"), full_page=False)
    page.locator(".prompt input").fill("Get-Location")
    page.get_by_role("button", name="Run command").click()
    page.wait_for_timeout(500)
    page.screenshot(path=str(out / "02-lab-alternative-1920x1080.png"), full_page=False)
    browser.close()

print("shots ok")
