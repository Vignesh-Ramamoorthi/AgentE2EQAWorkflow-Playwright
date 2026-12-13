const { test, expect } = require('@playwright/test');
const { enterValidCheckoutDetails, startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should show order items, payment, shipping, subtotal, tax, and total', async ({ page }) => {
  await enterValidCheckoutDetails(page);
  await page.locator('#continue').click();
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
  await expect(page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
  await expect(page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
  await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();

  await page.locator('#cancel').click();
  await expect(page).toHaveURL(/cart\.html/);
});
