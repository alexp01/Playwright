// @ts-check
import { test, expect } from '@playwright/test';

test.describe('todo list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  });

  test('starts empty', async ({ page }) => {
    await expect(page.getByTestId('todo-count')).toHaveText('0 items left');
  });

  test.describe('with one todo', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByPlaceholder('What needs to be done?').fill('Buy milk');
      await page.getByRole('button', { name: 'Add' }).click();
    });

    test('shows the todo', async ({ page }) => {
      await expect(page.getByRole('listitem')).toContainText('Buy milk');
    });

    test('can complete it', async ({ page }) => {
      await page.getByRole('checkbox', { name: 'Complete Buy milk' }).check();
      await expect(page.getByTestId('todo-count')).toHaveText('0 items left');
    });
  });
});