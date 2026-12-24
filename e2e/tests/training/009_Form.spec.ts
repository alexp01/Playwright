// @ts-check
import { test, expect } from '@playwright/test';

test('fill in the sign up form', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/form.html');

  await page.getByLabel('Full name').fill('Ada Lovelace');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByLabel('Age').fill('36');
  await page.getByLabel('Course').selectOption('JavaScript');
  // await page.getByLabel('Course').selectOption({ value: 'js' });
  // await page.getByLabel('Course').selectOption({ label: 'JavaScript' });
  await page.getByLabel('Start date').fill('2027-01-15');
  await page.getByLabel('Advanced').check();
  await page.getByLabel('Profile photo').setInputFiles('tests/fixtures/image1.jpeg');
  await page.getByLabel('About you').fill('I like puzzles.');
  await page.getByLabel('I accept the terms').check();

  await page.getByRole('button', { name: 'Sign up' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Thank you, Ada Lovelace! You signed up for JavaScript. Photo: photo.png.'
  );
});