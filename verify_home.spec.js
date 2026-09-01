const { test, expect } = require('@playwright/test');
const path = require('path');

test('Home Page Visual Verification', async ({ page }) => {
  const filePath = `file://${path.resolve('index.html')}`;
  await page.goto(filePath);

  // Verify main heading
  const heading = await page.locator('h1');
  await expect(heading).toHaveText('Digital Scriptorium');

  // Verify manuscript list items
  const items = await page.locator('.manuscript-item');
  await expect(items).toHaveCount(2);

  // Take screenshot
  await page.screenshot({ path: 'home_page_verification.png', fullPage: true });

  // Test Focus Mode toggle
  const focusBtn = await page.locator('#focus-mode-toggle');
  await focusBtn.click();

  // Verify focus mode class
  const body = await page.locator('body');
  await expect(body).toHaveClass(/focus-mode-active/);

  await page.screenshot({ path: 'home_page_focus_mode.png', fullPage: true });
});
