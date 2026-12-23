// @ts-check
import { test, expect } from '@playwright/test';

test('log in with built-in locators', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/login.html');
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  await page.getByLabel('Username').fill('student');
  await page.getByPlaceholder('Enter your password').fill('w3schools');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Welcome, student!')).toBeVisible();
  await expect(page.getByTestId('welcome')).toHaveText('Welcome, student!');
});

test('find by alt text and title', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/actions.html');
  await expect(page.getByAltText('Green circle')).toBeVisible();
  await expect(page.getByTitle('Notes saved today')).toHaveText('0');
});