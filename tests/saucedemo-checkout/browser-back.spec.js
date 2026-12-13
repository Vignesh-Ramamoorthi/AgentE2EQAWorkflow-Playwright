const { test, expect } = require('@playwright/test');
const { enterValidCheckoutDetails, startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should return to checkout information when browser Back is used', async ({ page }) => {
  await enterValidCheckoutDetails(page);
  await page.locator('#continue').click();
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  await page.goBack();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(page.locator('#first-name')).toBeVisible();
  await expect(page.locator('#last-name')).toBeVisible();
  await expect(page.locator('#postal-code')).toBeVisible();
});
