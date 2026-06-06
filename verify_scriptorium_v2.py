import asyncio
from playwright.async_api import async_playwright

async def verify():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context()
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

        # 3. Scroll down to trigger progress bar
        await page.evaluate("window.scrollTo(0, document.body.scrollHeight / 2)")
        await page.wait_for_timeout(500)
        pb_width = await page.evaluate("document.querySelector('.progress-bar-fill').style.width")
        print(f"Progress bar width after scroll: {pb_width}")

        # 4. Check Global Focus Mode Toggle (it should be the one at the end of body)
        # Global toggle has class .focus-mode-toggle
        await page.click('.focus-mode-toggle')
        is_focus_active = await page.evaluate("document.body.classList.contains('focus-mode-active')")
        print(f"Global Focus Mode active: {is_focus_active}")

        # 5. Check if nav is hidden in focus mode
        nav_display = await page.evaluate("window.getComputedStyle(document.querySelector('nav')).display")
        print(f"Nav display in focus mode: {nav_display}")

        await page.screenshot(path="scriptorium_focus_mode.png", full_page=True)
        print("Screenshot saved to scriptorium_focus_mode.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
