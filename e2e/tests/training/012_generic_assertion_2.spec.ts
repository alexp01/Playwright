// @ts-check
import { test, expect } from '@playwright/test';

test('generic assertions do not wait', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/login.html');
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('w3schools');
  await page.getByRole('button', { name: 'Log in' }).click();

  const visible = await page.getByTestId('welcome').isVisible();
  // expect(visible).toBe(true); // will fail as a generic assertion does not wait.
  await expect(page.getByTestId('welcome')).toBeVisible(); // will pass as it waits
});