import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { addBackpack, enterValidCheckoutDetails, openCart, signIn } from './helpers';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page);
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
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
