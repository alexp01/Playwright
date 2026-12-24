// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy milk');
  await input.press('Enter');
  await input.fill('Walk the dog');
  await input.press('Enter');
});

test('shows two todos', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveCount(2);
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');
});

test('can complete a todo', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Complete Buy milk' }).check();
  await expect(page.getByTestId('todo-count')).toHaveText('1 item left');
});

test('can delete a todo', async ({ page }) => {
  await page.getByRole('button', { name: 'Delete Walk the dog' }).click();
  await expect(page.getByRole('listitem')).toHaveCount(1);
});