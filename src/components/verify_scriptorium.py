from playwright.sync_api import sync_playwright
import os

def run_verification(page):
    # Navigate to the article page
    page.goto("http://localhost:8000/src/articles/2peter1-1.html")
    page.wait_for_timeout(1000)

    # 1. Verify Scribe Header (Progress Bar)
    page.evaluate("window.scrollTo(0, document.body.scrollHeight / 2)")
    page.wait_for_timeout(500)
    page.screenshot(path="/home/jules/verification/screenshots/progress_bar.png")

    # 2. Verify Focus Mode
    toggle_button = page.locator(".focus-mode-toggle")
    toggle_button.click()
    page.wait_for_timeout(1000)
    page.screenshot(path="/home/jules/verification/screenshots/focus_mode_active.png")

    # Toggle off
    toggle_button.click()
    page.wait_for_timeout(500)

    # 3. Verify Artifact Viewer "Parched" border and controls
    artifact = page.locator(".artifact-viewer")
    artifact.scroll_into_view_if_needed()
    page.wait_for_timeout(500)
    page.screenshot(path="/home/jules/verification/screenshots/artifact_viewer.png")

    # 4. Verify Citation Tool (Inline Tooltip)
    tooltip_trigger = page.locator(".cite-tooltip-container").first
    tooltip_trigger.hover()
    page.wait_for_timeout(500)
    page.screenshot(path="/home/jules/verification/screenshots/cite_tooltip.png")

    # Click for feedback
    tooltip_trigger.click()
    page.wait_for_timeout(500)
    page.screenshot(path="/home/jules/verification/screenshots/cite_tooltip_copied.png")

    # 5. Verify Global Citation Button
    copy_btn = page.locator("#copy-citation-btn")
    copy_btn.scroll_into_view_if_needed()
    page.wait_for_timeout(500)
    copy_btn.click()
    page.wait_for_timeout(500)
    page.screenshot(path="/home/jules/verification/screenshots/global_citation_copied.png")

    # Final overview screenshot
    page.goto("http://localhost:8000/src/articles/2peter1-1.html")
    page.wait_for_timeout(1000)
    page.screenshot(path="/home/jules/verification/screenshots/verification.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_verification(page)
        finally:
            context.close()
            browser.close()
