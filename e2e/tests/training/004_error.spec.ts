// @ts-check
import { test, expect } from '@playwright/test';

// This test is giving an error as a searched test is not matching.

test('has title', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await expect(page).toHaveTitle(/Todo List/);
});

test('can add a todo', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await page.getByPlaceholder('What needs to be done?').fill('Learn Playwright');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Learn Playwright')).toBeVisible();
  await expect(page.getByTestId('todo-count')).toHaveText('6 item left');
  // correct is just 1 element
  // await expect(page.getByTestId('todo-count')).toHaveText('1 item left');
});