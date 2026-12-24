// @ts-check
import { test, expect } from '@playwright/test';

test('shows mocked products', async ({ page }) => {
  await page.route('**/api/products.php', async route => {
    await route.fulfill({
      json: {
        products: [
          { id: 1, name: 'Test Phone', price: 100 },
          { id: 2, name: 'Test Tablet', price: 200 },
        ],
      },
    });
  });

  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  await expect(page.getByTestId('product')).toHaveCount(2);
  await expect(page.getByRole('heading', { name: 'Test Phone' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('2 products');
});