import asyncio
from playwright.async_api import async_playwright

async def run_verification():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Load the article
        await page.goto('file:///app/src/articles/2peter1-1.html')
        await asyncio.sleep(2) # Allow for font loading/layout

        # 1. Verify Typography/Colors
        body_font = await page.evaluate("window.getComputedStyle(document.body).fontFamily")
        amharic_font = await page.evaluate("window.getComputedStyle(document.querySelector('[lang=\"am\"]')).fontFamily")
        bg_color = await page.evaluate("window.getComputedStyle(document.body).backgroundColor")

        print(f"Body Font: {body_font}")
        print(f"Amharic Font: {amharic_font}")
        print(f"BG Color: {bg_color}")

        # 2. Verify Focus Mode
        await page.screenshot(path='pre_focus.png')
        # Use a more specific selector for the global toggle
        await page.click('.focus-mode-toggle')
        await asyncio.sleep(1)

        is_focus_active = await page.evaluate("document.body.classList.contains('focus-mode-active')")
        # In focus mode, max-width is 65ch. Check computed width.
        article_max_width = await page.evaluate("window.getComputedStyle(document.querySelector('.scriptorium-article')).maxWidth")
        print(f"Focus Mode Active: {is_focus_active}")
        print(f"Article Max Width in Focus: {article_max_width}")

        await page.screenshot(path='post_focus.png')

        # 3. Verify Citation Copy (using force click if intercepted)
        await page.click('#copy-citation-btn', force=True)
        btn_text = await page.inner_text('#copy-citation-btn')
        print(f"Copy Button Text after click: {btn_text}")

        # 4. Verify Progress Bar
        await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await asyncio.sleep(1)
        progress_width = await page.evaluate("document.querySelector('.progress-bar-fill').style.width")
        print(f"Progress Bar Width at bottom: {progress_width}")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run_verification())
