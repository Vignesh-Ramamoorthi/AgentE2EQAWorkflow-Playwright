const { test, expect } = require('@playwright/test');
const { addBackpack, enterValidCheckoutDetails, openCart, signIn } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

async function expectNoHorizontalOverflow(page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test('should keep checkout usable at a mobile viewport', async ({ page }) => {
  await addBackpack(page);
  await openCart(page);
  await expectNoHorizontalOverflow(page);
  await expect(page.locator('#checkout')).toBeVisible();

  await page.locator('#checkout').click();
  await enterValidCheckoutDetails(page);
  await page.locator('#continue').click();
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await expectNoHorizontalOverflow(page);
  await expect(page.locator('#finish')).toBeVisible();
});
