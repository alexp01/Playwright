// @ts-check
import { test, expect } from '@playwright/test';

test('soft assertions', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  await expect.soft(page.getByRole('status')).toHaveText('6 products');
  await expect.soft(page.getByTestId('cart-total')).toHaveText('$0.00');
  await expect.soft(page.getByTestId('cart-count')).toHaveText('1');
  await page.getByLabel('Search products').fill('Webcam');
  await expect(page.getByTestId('product')).toHaveCount(1);
});