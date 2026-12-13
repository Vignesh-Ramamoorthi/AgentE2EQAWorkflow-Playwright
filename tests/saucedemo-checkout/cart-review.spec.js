const { test, expect } = require('@playwright/test');
const { addBackpack, openCart, signIn } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await signIn(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should show the added product details and allow continuing shopping or checkout', async ({ page }) => {
  await addBackpack(page);
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await openCart(page);

  const cartItem = page.locator('.cart_item');
  await expect(cartItem.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect(cartItem.locator('.inventory_item_desc')).toContainText('Sly Pack');
  await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
  await expect(cartItem.locator('.inventory_item_price')).toHaveText('$29.99');
  await expect.soft(page.getByText('Total: $29.99', { exact: true })).toBeVisible();
  await expect(page.locator('#continue-shopping')).toBeVisible();
  await expect(page.locator('#checkout')).toBeVisible();

  await page.locator('#continue-shopping').click();
  await expect(page).toHaveURL(/inventory\.html/);
  await openCart(page);
  await page.locator('#checkout').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
});
