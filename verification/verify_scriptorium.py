import asyncio
from playwright.async_api import async_playwright
import os
import subprocess
import time

async def verify_scriptorium():
    # Start a local server
    server = subprocess.Popen(["python3", "-m", "http.server", "8000"])
    time.sleep(2)  # Wait for server to start

    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            page = await browser.new_page()

            # Verify Home Page
            await page.goto("http://localhost:8000")
            await page.screenshot(path="verification/home_page.png")
            print("Home page screenshot saved.")

            # Verify Article Page
            await page.goto("http://localhost:8000/src/articles/2peter1-1.html")
            await page.screenshot(path="verification/article_page.png", full_page=True)
            print("Article page screenshot saved.")

            # Verify Focus Mode
            await page.click(".focus-mode-toggle")
            time.sleep(1)
            await page.screenshot(path="verification/article_focus_mode.png")
            print("Focus mode screenshot saved.")

            # Verify Citation Tool
            await page.click("#copy-citation-btn")
            # We can't easily verify clipboard in headless but we can check if it stays on page
            await page.screenshot(path="verification/article_citation_clicked.png")
            print("Citation button clicked screenshot saved.")

            await browser.close()
    finally:
        server.terminate()

if __name__ == "__main__":
    asyncio.run(verify_scriptorium())
