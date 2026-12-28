import { expect, type Page } from '@playwright/test';
import { test } from '#drill4j-integration';
import { createUniqueUser, signOutViaHeader, signUp, type TestUser } from '../helpers';

const PRODUCT_ID = 'p-1001';
const EMPTY_TEXT = 'Your wishlist is empty.';

async function registerAndSignOut(page: Page, user: TestUser) {
  await signUp(page, user);
  await signOutViaHeader(page);
}

// The shared signIn helper expects /products, but this app returns the user to the
// protected page that sent them to sign-in. Submit the form on the current page instead.
async function submitSignIn(page: Page, user: TestUser) {
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.getByLabel('Email').fill(user.email);
  await page.getByLabel('Password').fill(user.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).not.toHaveURL(/\/signin/);
  await expect(page.getByRole('link', { name: new RegExp(user.email) })).toBeVisible();
}

async function openProductDetails(page: Page): Promise<string> {
  const loaded = page.waitForResponse(
    r => r.url().endsWith(`/api/v1/products/${PRODUCT_ID}`) && r.request().method() === 'GET' && r.ok(),
  );
  await page.goto(`/products/${PRODUCT_ID}`);
  const { name } = (await (await loaded).json()) as { name: string };
  expect(name).toBeTruthy();
  await expect(page.getByRole('heading', { name })).toBeVisible();
  return name;
}

function wishlistButton(page: Page) {
  return page.getByRole('button', { name: /wishlist|save for later/i });
}

async function expectRedirectedToSignIn(page: Page) {
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByText(EMPTY_TEXT)).toHaveCount(0);
}

test.describe('Wishlist', () => {
  test('TC-WSH-01 Signed-out visitor to /wishlist is redirected to sign-in, including after sign-out', { annotation: [{ type: 'tms', description: 'TC-WSH-01' }] }, async ({ page }, testInfo) => {
    const user = createUniqueUser(testInfo);
    await registerAndSignOut(page, user);
    await page.context().clearCookies();

    await page.goto('/wishlist');
    await expectRedirectedToSignIn(page);

    await submitSignIn(page, user);

    await page.goto('/wishlist');
    await expect(page.getByText(EMPTY_TEXT)).toBeVisible();

    await signOutViaHeader(page);

    await page.goto('/wishlist');
    await expectRedirectedToSignIn(page);
  });

});
