import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeEmpty();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();

  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('toto1');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('toto2');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('toto3');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'toto2' }).getByLabel('Toggle Todo').check();
  await page.getByRole('listitem').filter({ hasText: 'toto3' }).getByLabel('Toggle Todo').check();
  await expect(page.getByRole('listitem').filter({ hasText: 'toto1' }).getByLabel('Toggle Todo')).not.toBeChecked();
  await expect(page.getByRole('listitem').filter({ hasText: 'toto2' }).getByLabel('Toggle Todo')).toBeChecked();
  await page.getByRole('link', { name: 'Completed' }).click();

  // Only the 2 completed todos should be visible after filtering
  const todoItems = page.getByTestId('todo-item');
  await expect(todoItems).toHaveCount(2);
  await expect(todoItems).toHaveText(['toto2', 'toto3']);
  console.log('header of a custom console log:');
  console.log('Number of completed items:', await todoItems.count());
  console.log('Completed items:', await todoItems.allTextContents());
  for (const text of await todoItems.allTextContents()) {
    console.log('-', text);
  }


  // Close the page explicitly (Playwright also does this automatically after each test)
  await page.close();
});