import { test, expect } from '@playwright/test';

test('generic assertions', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  await expect(page.getByTestId('product')).toHaveCount(5);

  const names = await page.getByTestId('product').getByRole('heading').allTextContents();
  expect(names.length).toBe(5);
  expect(names[0]).toBe('Laptop Stand');
  expect(names).toContain('Webcam');
  expect(names.slice(0, 2)).toEqual(['Laptop Stand', 'USB-C Cable']);
});