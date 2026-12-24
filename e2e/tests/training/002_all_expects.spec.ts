import { test, expect } from '@playwright/test';

test('all expects', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Docs: https://playwright.dev/docs/writing-tests

  // Scope is to test several types of expects:
  // expect(locator).toBeChecked()	Checkbox is checked
  // expect(locator).toBeEnabled()	Control is enabled
  // expect(locator).toBeVisible()	Element is visible
  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
  // expect(locator).toContainText()	Element contains text
  await expect(page.getByRole('banner')).toContainText('One API to drive Chromium, Firefox, and WebKit — in your tests, your scripts, and your agent workflows. Available for TypeScript, Python, .NET, and Java.');
  // expect(locator).toHaveAttribute()	Element has attribute
  // expect(locator).toHaveCount()	List of elements has given length
  // expect(locator).toHaveText()	Element matches text
  // expect(locator).toHaveValue()	Input element has value
  // expect(page).toHaveTitle()	Page has title
  await expect(page).toHaveTitle(/Playwright/);
  // expect(page).toHaveURL()	Page has URL

  
  
});