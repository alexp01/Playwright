import { test, expect } from '@playwright/test';

test('custom message and timeout', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await page.getByPlaceholder('What needs to be done?').fill('Buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  await expect(
    page.getByTestId('todo-count'),
    'The counter should include the new todo'
  ).toHaveText('2 items left', { timeout: 2000 });
});