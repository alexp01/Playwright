// @ts-check
import { test, expect } from '@playwright/test';

test('click a disabled button', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/actions.html');
  await page.getByRole('button', { name: 'Save note' }).click({ timeout: 2000 });
});