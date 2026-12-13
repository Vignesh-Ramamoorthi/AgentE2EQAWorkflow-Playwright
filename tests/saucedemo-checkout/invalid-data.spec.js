const { test, expect } = require('@playwright/test');
const { startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should reject malformed checkout information', async ({ page }) => {
  await page.locator('#first-name').fill('!!!');
  await page.locator('#last-name').fill('@@@');
  await page.locator('#postal-code').fill('!!!');
  await page.locator('#continue').click();

  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
