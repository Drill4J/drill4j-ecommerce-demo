// Not yet run against the application. Assumptions not confirmed by the supplied inputs
// (check these first if a test fails):
//  - GET /api/products is zero-based, and 100 items cover P-IN and P-OUT.
//  - Products expose id, name, category and price; the UI shows the price with two decimals.
//  - Stock text reads "in stock" / "out of stock".
//  - Each wishlist entry has its own "Remove" button.
import { expect, type Page } from '@playwright/test';
import { test } from '#drill4j-integration';
import { createUniqueUser, signUp } from '../helpers';

type CatalogProduct = { id: string; name: string; category: string; price: number };

const OUT_OF_STOCK = /out of stock/i;
const IN_STOCK = /in stock/i;

async function openProductDetails(page: Page, product: CatalogProduct) {
  await page.goto(`/products/${product.id}`);
  await expect(page.getByRole('heading', { name: product.name, exact: true })).toBeVisible();
}

// Stock state is read from the details page, so no stock field name of the API is assumed.
async function findProduct(page: Page, stockText: RegExp): Promise<CatalogProduct> {
  const response = await page.request.get('/api/products?page=0&size=100');
  expect(response.ok()).toBeTruthy();
  const products = (await response.json()) as CatalogProduct[];

  for (const product of products) {
    await openProductDetails(page, product);
    if (await page.getByText(stockText).first().isVisible()) {
      return product;
    }
  }
  throw new Error(`Precondition not met: no product showing ${stockText} in the catalog`);
}

// Runs fetch inside the browser so the request is traced like the UI's own calls.
async function addToWishlistViaApi(page: Page, productId: string) {
  const status = await page.evaluate(async id => {
    const token = document.cookie
      .split('; ')
      .find(c => c.startsWith('access_token='))
      ?.slice('access_token='.length);
    const response = await fetch('/api/wishlist/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${decodeURIComponent(token ?? '')}`,
      },
      body: JSON.stringify({ productId: id }),
    });
    return response.status;
  }, productId);
  expect(status, 'adding to the wishlist through the API').toBeLessThan(300);
}

function wishlistEntry(page: Page, product: CatalogProduct) {
  return page
    .getByRole('link', { name: product.name, exact: true })
    .locator('xpath=ancestor::*[.//button][1]');
}

test.describe('Wishlist', () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('TC-WSH-10 Out-of-stock product can be wishlisted', { annotation: [{ type: 'tms', description: 'TC-WSH-10' }] }, async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    const user = createUniqueUser(testInfo);
    await signUp(page, user);
    const outOfStock = await findProduct(page, OUT_OF_STOCK);

    await openProductDetails(page, outOfStock);
    await expect(page.getByText(OUT_OF_STOCK).first()).toBeVisible();
    const addButton = page.getByRole('button', { name: /wishlist/i });
    await expect(addButton).toBeEnabled();

    await addButton.click();
    await expect(page.getByText('Added to wishlist')).toBeVisible();

    await page.goto('/wishlist');
    const entry = wishlistEntry(page, outOfStock);
    await expect(entry).toContainText(OUT_OF_STOCK);
  });

  test('TC-WSH-11 Wishlist lists each item with name link, category, price and stock text', { annotation: [{ type: 'tms', description: 'TC-WSH-11' }] }, async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    const user = createUniqueUser(testInfo);
    await signUp(page, user);
    const inStock = await findProduct(page, IN_STOCK);
    const outOfStock = await findProduct(page, OUT_OF_STOCK);
    await addToWishlistViaApi(page, inStock.id);
    await addToWishlistViaApi(page, outOfStock.id);

    await page.goto('/wishlist');
    await expect(page.getByRole('button', { name: /remove/i })).toHaveCount(2);
    const inEntry = wishlistEntry(page, inStock);
    const outEntry = wishlistEntry(page, outOfStock);

    await expect(inEntry.getByRole('link', { name: inStock.name, exact: true })).toBeVisible();
    await expect(inEntry).toContainText(inStock.category);
    await expect(inEntry).toContainText(Number(inStock.price).toFixed(2));
    await expect(inEntry).toContainText(IN_STOCK);

    await expect(outEntry.getByRole('link', { name: outOfStock.name, exact: true })).toBeVisible();
    await expect(outEntry).toContainText(outOfStock.category);
    await expect(outEntry).toContainText(Number(outOfStock.price).toFixed(2));
    await expect(outEntry).toContainText(OUT_OF_STOCK);

    await inEntry.getByRole('link', { name: inStock.name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/products/${inStock.id}$`));
    await expect(page.getByRole('heading', { name: inStock.name, exact: true })).toBeVisible();
  });
});
