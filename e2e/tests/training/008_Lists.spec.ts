// @ts-check
import { test, expect } from '@playwright/test';

test('filter, chain and pick', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  const input = page.getByPlaceholder('What needs to be done?');
  for (const text of ['Buy milk', 'Walk the dog', 'Buy bread']) {
    await input.fill(text);
    await input.press('Enter');
  }

  const items = page.getByRole('listitem');
  await expect(items).toHaveCount(3);

  // Filter by text, then chain to the checkbox inside
  await items.filter({ hasText: 'Walk the dog' }).getByRole('checkbox').check();

  // Filter by a child element
  const doneItems = items.filter({ has: page.getByRole('checkbox', { checked: true }) });
  await expect(doneItems).toHaveCount(1);
  await expect(doneItems).toContainText('Walk the dog');

  // First, last and nth
  await expect(items.first()).toContainText('Buy milk');
  await expect(items.last()).toContainText('Buy bread');
  await expect(items.nth(1)).toContainText('Walk the dog');
});

test('chain locators in the shop', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  const webcam = page.getByTestId('product').filter({ hasText: 'Webcam' });
  await webcam.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await expect(page.getByTestId('cart-total')).toHaveText('$39.90');
});