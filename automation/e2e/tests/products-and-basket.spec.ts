import { expect } from '@playwright/test';
import { test } from '#drill4j-integration';
import {
  addFirstProductToBasketFromList,
  createUniqueUser,
  openBasket,
  openProducts,
  signUp,
} from './helpers';

test.describe('Products & basket', () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('E2E-004 Product list shows cards and opens details', { annotation: [{ type: 'tms', description: 'TC-CAT-01' }] }, async ({ page }) => {
    await page.goto('/products');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();

    const firstCard = page.locator('article.product-card').first();
    await expect(firstCard.locator('img')).toBeVisible();
    await expect(firstCard.getByRole('heading')).toBeVisible();
    await expect(firstCard.locator('.price')).toBeVisible();

    const cardName = (await firstCard.getByRole('heading').innerText()).trim();
    await firstCard.getByRole('link', { name: 'Details' }).click();
    await expect(page).toHaveURL(/\/products\/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(cardName);
    await expect(page.getByText(/In stock|Out of stock/)).toBeVisible();
  });

  test('E2E-005 Add to basket from list requires auth (redirect to sign in)', { annotation: [{ type: 'tms', description: 'TC-CAT-18' }, { type: 'tms', description: 'TC-JRN-08' }] }, async ({ page }) => {
    await page.goto('/products');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
    const firstCard = page.locator('article.product-card').first();
    await firstCard.getByRole('button', { name: 'Add to basket' }).click();
    await expect(page).toHaveURL(/\/signin$/);
  });

  test('E2E-006 Add to basket from list as signed-in user; basket shows item and totals', { annotation: [{ type: 'tms', description: 'TC-BSK-06' }, { type: 'tms', description: 'TC-CAT-19' }] }, async ({ page }, testInfo) => {
    const user = createUniqueUser(testInfo);
    await signUp(page, user);

    await addFirstProductToBasketFromList(page);
    await openBasket(page);

    await expect(page.getByRole('heading', { name: 'Basket' })).toBeVisible();
    await expect(page.locator('.list-row')).toHaveCount(1);
    await expect(page.getByText('Items:')).toBeVisible();
    await expect(page.getByText('Subtotal:')).toBeVisible();
  });

  test('E2E-007 Product details: set quantity and add to basket', { annotation: [{ type: 'tms', description: 'TC-CAT-25' }] }, async ({ page }, testInfo) => {
    const user = createUniqueUser(testInfo);
    await signUp(page, user);

    await openProducts(page);
    const firstCard = page.locator('article.product-card').first();
    await firstCard.getByRole('link', { name: 'Details' }).click();

    await expect(page.getByText(/In stock|Out of stock/)).toBeVisible();
    await page.getByLabel('Quantity').fill('2');
    await page.getByRole('button', { name: 'Add to basket' }).click();

    await openBasket(page);
    await expect(page.locator('.list-row')).toHaveCount(1);
    await expect(page.locator('.list-row input[type="number"]')).toHaveValue('2');
  });

  test('E2E-008 Basket update/remove updates UI', { annotation: [{ type: 'tms', description: 'TC-BSK-11' }, { type: 'tms', description: 'TC-BSK-14' }] }, async ({ page }, testInfo) => {
    const user = createUniqueUser(testInfo);
    await signUp(page, user);

    await addFirstProductToBasketFromList(page);
    await openBasket(page);

    const qtyInput = page.locator('.list-row input[type="number"]').first();
    await expect(qtyInput).toHaveValue('1');
    await qtyInput.fill('2');
    await expect(qtyInput).toHaveValue('2');

    await qtyInput.fill('1');
    await expect(qtyInput).toHaveValue('1');

    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('Your basket is empty.')).toBeVisible();
  });

  test('C1 Select category filter updates product list', { annotation: [{ type: 'tms', description: 'TC-CAT-13' }] }, async ({ page }) => {
    await page.goto('/products');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
    await expect(page.locator('article.product-card').first()).toBeVisible();

    await page.getByRole('button', { name: 'Gaming', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Gaming', exact: true })).toHaveAttribute('aria-pressed', 'true');

    // Gaming has 4 products in the seed (REQ-CAT-06); the count assertion waits for the filtered list.
    const cards = page.locator('article.product-card');
    await expect(cards).toHaveCount(4);
    await expect(cards.filter({ hasNotText: 'Gaming' })).toHaveCount(0);
  });

  test('C2 Add valid quantity within stock from product details', { annotation: [{ type: 'tms', description: 'TC-CAT-25' }] }, async ({ page }, testInfo) => {
    const user = createUniqueUser(testInfo);
    await signUp(page, user);
    await page.goto('/products');
    const card = page.locator('article.product-card').first();
    await card.getByRole('link', { name: 'Details' }).click();
    await expect(page).toHaveURL(/\/products\/[^/]+$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const qty = page.getByLabel('Quantity');
    await qty.fill('2');
    await expect(qty).toHaveValue('2');
    await page.getByRole('button', { name: /add to basket/i }).click();
    await openBasket(page);
    await expect(page.locator('.list-row input[type="number"]').first()).toHaveValue('2');
  });
});
