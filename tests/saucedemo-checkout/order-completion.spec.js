const { test, expect } = require('@playwright/test');
const { enterValidCheckoutDetails, openCart, startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should confirm the order and clear the cart', async ({ page }) => {
  await enterValidCheckoutDetails(page);
  await page.locator('#continue').click();
  await page.locator('#finish').click();

  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.getByText('Thank you for your order!', { exact: true })).toBeVisible();
  await expect(page.locator('#back-to-products')).toBeVisible();

  await page.locator('#back-to-products').click();
  await openCart(page);
  await expect(page.locator('.cart_item')).toHaveCount(0);
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});
