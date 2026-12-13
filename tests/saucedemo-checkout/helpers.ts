import type { Page } from '@playwright/test';

const APP_URL = 'https://www.saucedemo.com';

async function signIn(page: Page): Promise<void> {
  await page.goto(APP_URL);
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();
  await page.waitForURL(/inventory\.html/);
}

async function addBackpack(page: Page): Promise<void> {
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('.shopping_cart_badge').waitFor();
}

async function openCart(page: Page): Promise<void> {
  await page.locator('.shopping_cart_link').click();
  await page.waitForURL(/cart\.html/);
}

async function startCheckout(page: Page): Promise<void> {
  await signIn(page);
  await addBackpack(page);
  await openCart(page);
  await page.locator('#checkout').click();
  await page.waitForURL(/checkout-step-one\.html/);
}

async function enterValidCheckoutDetails(page: Page): Promise<void> {
  await page.locator('#first-name').fill('QA');
  await page.locator('#last-name').fill('Tester');
  await page.locator('#postal-code').fill('12345');
}

export {
  APP_URL,
  addBackpack,
  enterValidCheckoutDetails,
  openCart,
  signIn,
  startCheckout,
};
