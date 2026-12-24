// @ts-check
import { test, expect } from '@playwright/test';

// This test is doing a console print of a value to see it before executing the expect check.

test('can log in', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/login.html');
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('w3schools');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('welcome')).toHaveText('Welcome, student!');
});

test('shows an error for a wrong password', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/login.html');
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('wrong');
  await page.getByRole('button', { name: 'Log in' }).click();


  // Check what is the value by using a variable and a console log.
  // You can check is the locator is good by stopping with a breakpoint in Debug mode.
  // But you can't execute in Live a command as Node.Js is in pause mode
  // Another solution is to use : await page.pause();
  const alertText = await page.getByRole('alert').textContent();
  console.log('Alert text:', alertText);

  
  // expect(page.getByRole('alert')).toHaveText('Wrong username or password.');
  // replace the above by just executing the variable: alertText
  alertText
  // await page.pause()
  console.log('header of a custom console log:');
});