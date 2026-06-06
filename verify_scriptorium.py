import asyncio
from playwright.async_api import async_playwright

async def verify():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context()
        # Grant clipboard permissions for CiteTool testing
        await context.grant_permissions(['clipboard-read', 'clipboard-write'])
        page = await context.new_page()

        url = "http://localhost:8000/src/articles/2peter1-1.html"
        await page.goto(url)

        # 1. Check Background Color
        bg_color = await page.evaluate("window.getComputedStyle(document.body).backgroundColor")
        print(f"Background color: {bg_color}")

        # 2. Check Header Color (Oxblood)
        h1_color = await page.evaluate("window.getComputedStyle(document.querySelector('h1')).color")
        print(f"H1 color: {h1_color}")

        # 3. Check Amharic Line Height
        am_lh = await page.evaluate("window.getComputedStyle(document.querySelector('[lang=\"am\"]')).lineHeight")
        print(f"Amharic line height: {am_lh}")

        # 4. Check Progress Bar visibility
        pb_exists = await page.locator('.progress-bar-fill').is_visible()
        print(f"Progress bar exists: {pb_exists}")

        # 5. Check Focus Mode Toggle
        await page.click('button[aria-label="Toggle Focus Mode"]')
        is_focus_active = await page.evaluate("document.body.classList.contains('focus-mode-active')")
        print(f"Focus Mode active after click: {is_focus_active}")

        await page.screenshot(path="scriptorium_verification.png", full_page=True)
        print("Screenshot saved to scriptorium_verification.png")

        # 6. Check Citation Tool
        await page.click('#copy-citation-btn')
        citation_text = await page.inner_text('#copy-citation-btn')
        print(f"Citation button text after click: {citation_text}")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
