// @ts-check
import { test, expect } from '@playwright/test';

test('follow links and go back', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/index.html');

  await page.getByRole('link', { name: 'Login page' }).click();
  await expect(page).toHaveURL('https://www.w3schools.com/playwright/practice/login.html');

  await page.getByRole('link', { name: 'Shop' }).click();
  await expect(page).toHaveURL(/shop\.html$/);

  await page.goBack();
  await expect(page).toHaveURL(/login\.html$/);

  await page.goForward();
  await expect(page).toHaveURL(/shop\.html$/);

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Shop' })).toBeVisible();
});