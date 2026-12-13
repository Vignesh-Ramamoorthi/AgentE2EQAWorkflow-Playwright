const { test, expect } = require('@playwright/test');
const { addBackpack, openCart, signIn } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await signIn(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should prevent checkout when the cart is empty', async ({ page }) => {
  await addBackpack(page);
  await openCart(page);
  await page.locator('#remove-sauce-labs-backpack').click();
  await expect(page.locator('.cart_item')).toHaveCount(0);

  await page.locator('#checkout').click();
  await expect(page).toHaveURL(/cart\.html/);
});
