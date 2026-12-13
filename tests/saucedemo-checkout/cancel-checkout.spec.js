const { test, expect } = require('@playwright/test');
const { startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should return to the cart when checkout is cancelled from the information page', async ({ page }) => {
  await page.locator('#cancel').click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.locator('.cart_item')).toHaveCount(1);
});
