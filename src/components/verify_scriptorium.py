import asyncio
from playwright.async_api import async_playwright
import os
import subprocess
import time

async def verify_scriptorium():
    # Start a local server
    server_process = subprocess.Popen(['python3', '-m', 'http.server', '8000'])
    time.sleep(2)  # Give the server time to start

    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            # Need to grant clipboard permissions
            context = await browser.new_context(
                permissions=['clipboard-read', 'clipboard-write']
            )
            page = await context.new_page()

            # 1. Verify Article Page
            print("Verifying 2 Peter 1:1 article...")
            await page.goto("http://localhost:8000/src/articles/2peter1-1.html")

            # Check for key elements
            assert await page.query_selector('.hero-section h1'), "Hero title missing"
            assert await page.query_selector('.article-metadata'), "Metadata missing"
            assert await page.query_selector('.the-defense'), "Main article wrapper missing"
            assert await page.query_selector('.drop-cap'), "Drop cap missing"
            assert await page.query_selector('.sidenote'), "Sidenote missing"
            assert await page.query_selector('.artifact-viewer'), "Artifact viewer missing"
            assert await page.query_selector('#copy-citation-btn'), "Citation button missing"
            assert await page.query_selector('.focus-mode-toggle'), "Focus mode toggle missing"

            # Check Amharic typography
            amharic_h1 = await page.query_selector('h1[lang="am"]')
            font_family = await amharic_h1.evaluate("el => window.getComputedStyle(el).fontFamily")
            print(f"Amharic Font Family: {font_family}")
            assert 'Noto Serif Ethiopic' in font_family or 'Abyssinica SIL' in font_family

            # Test Citation Tool FIRST (before hiding it with Focus Mode)
            # Use dispatchEvent to ensure it clicks even if there's some overlay issue
            await page.eval_on_selector('#copy-citation-btn', 'el => el.click()')
            # Wait for text change
            await page.wait_for_function('document.getElementById("copy-citation-btn").innerText.includes("✓")')
            btn_text = await page.inner_text('#copy-citation-btn')
            print(f"Citation button text after click: {btn_text}")
            assert '✓' in btn_text, "Citation tool feedback failed"

            # Test Focus Mode
            await page.click('.focus-mode-toggle')
            is_focus_active = await page.evaluate("() => document.body.classList.contains('focus-mode-active')")
            assert is_focus_active, "Focus mode failed to activate"

            # Test Artifact Viewer Translate Toggle
            # First check interlinear-row state
            await page.click('.artifact-button[aria-label="Translate manuscript"]')
            is_side_by_side = await page.evaluate("() => document.querySelector('.interlinear-row').classList.contains('side-by-side')")
            assert is_side_by_side, "Translate toggle failed"

            # Take a screenshot
            await page.screenshot(path="scriptorium_verification.png", full_page=True)
            print("Verification successful. Screenshot saved as scriptorium_verification.png")

            await browser.close()
    finally:
        server_process.terminate()

if __name__ == "__main__":
    asyncio.run(verify_scriptorium())
