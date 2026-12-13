import { expect, test } from '@playwright/test';
import { APP_URL } from './helpers';

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});

test('should require login to access checkout', async ({ page }) => {
  await page.goto(`${APP_URL}/checkout-step-one.html`);
  await expect(page).toHaveURL(`${APP_URL}/`);
  await expect(page.locator('#login-button')).toBeVisible();
});
