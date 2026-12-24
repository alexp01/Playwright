// @ts-check
import { test, expect } from '@playwright/test';

test('take screenshots', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await page.getByPlaceholder('What needs to be done?').fill('Learn Playwright');
  await page.getByRole('button', { name: 'Add' }).click();

  await page.screenshot({ path: 'screenshots/todo.png' });
  await page.screenshot({ path: 'screenshots/todo-full.png', fullPage: true });
  await page.getByRole('list', { name: 'Todos' }).screenshot({ path: 'screenshots/todo-list.png' });
});