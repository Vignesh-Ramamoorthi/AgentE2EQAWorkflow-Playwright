const { test, expect } = require('@playwright/test');
const { startCheckout } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await startCheckout(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should identify each missing required checkout field', async ({ page }) => {
  const error = page.locator('[data-test="error"]');

  await page.locator('#continue').click();
  await expect(error).toHaveText('Error: First Name is required');
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await page.locator('#first-name').fill('QA');
  await page.locator('#continue').click();
  await expect(error).toHaveText('Error: Last Name is required');

  await page.locator('#last-name').fill('Tester');
  await page.locator('#continue').click();
  await expect(error).toHaveText('Error: Postal Code is required');
  await expect(page).toHaveURL(/checkout-step-one\.html/);
});
