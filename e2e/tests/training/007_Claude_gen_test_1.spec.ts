import { test, expect } from '@playwright/test';
// This is a Claude generated code using Playright MCP

const LOGIN_URL = 'https://www.w3schools.com/playwright/practice/login.html';
const VALID_USER = 'student';
const VALID_PASSWORD = 'w3schools';

test.describe('Login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  });

  test('wrong username shows an error and does not log in', async ({ page }) => {
    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log in' }).click();

    // An error is raised
    await expect(page.getByRole('alert')).toHaveText('Wrong username or password.');

    // Login did not work: still on the login form, no welcome message
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
    await expect(page.getByTestId('welcome')).toBeHidden();
  });

  test('wrong password shows an error and does not log in', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Log in' }).click();

    // An error is raised
    await expect(page.getByRole('alert')).toHaveText('Wrong username or password.');

    // Login did not work: still on the login form, no welcome message
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
    await expect(page.getByTestId('welcome')).toBeHidden();
  });

  test('correct username and password log in and show a welcome message', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log in' }).click();

    // Login worked: the page switches to "My account" and no error is shown
    await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();
    await expect(page.getByRole('alert')).toBeHidden();

    // The welcome message contains the user ID used to log in
    await expect(page.getByTestId('welcome')).toHaveText(`Welcome, ${VALID_USER}!`);
  });
});
