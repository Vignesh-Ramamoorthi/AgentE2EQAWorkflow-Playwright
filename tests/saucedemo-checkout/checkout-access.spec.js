const { test, expect } = require('@playwright/test');
const { APP_URL } = require('./helpers');

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should require login to access checkout', async ({ page }) => {
  await page.goto(`${APP_URL}/checkout-step-one.html`);
  await expect(page).toHaveURL(`${APP_URL}/`);
  await expect(page.locator('#login-button')).toBeVisible();
});
