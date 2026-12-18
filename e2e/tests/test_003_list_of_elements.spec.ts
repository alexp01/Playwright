import { test, expect } from '@playwright/test';
import { debugRepl } from '../helpers/debugRepl';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Item 1');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Item 2');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Item 3');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.locator('html').click();
  
  await debugRepl({ page, expect }); // ⏸ pause here and try commands live

  // Verify that radio button is not ticked.
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Item 1' }).getByLabel('Toggle Todo')
  ).not.toBeChecked();

  await page.getByRole('link', { name: 'Completed' }).click();
  // Verify that the list is empty as all Completed items are filtered out.
  await expect(page.getByTestId('todo-item')).toHaveCount(0);

});