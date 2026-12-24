import { test, expect } from '@playwright/test';
import { debugRepl } from '../../helpers/debugRepl';

// This test is to see how can you execute a command on Live and have a feedback on browser.
// It needs 2 Terminals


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
  
  // This will pause the test when executed from terminal 1
  // And then in another terminal you can fire additional commands.

  // await debugRepl({ page, expect }); // ⏸ pause here and try commands live

  // details:
  // Add as header: import { debugRepl } from '../helpers/debugRepl';
  // As a breakpoint : await debugRepl({ page, expect }); // ⏸ pause here and try commands live
  // In terminal execute your test : npx playwright test tests/test_003 --project chromium --headed
  // Wait for this in T1: ⏸  Test paused. In another terminal run:  nc localhost 5001
  // Your test will pause.
  // Open a new terminal and type : "nc localhost 5001" -> you will see "pw>"
  // here you can execute commands that will imediatly have an impact on your Debug Browser.

  // await page.pause(); // this is a normal pause.
  await debugRepl({ page, expect });

  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Item 99');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');

  // Verify that radio button is not ticked.
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Item 1' }).getByLabel('Toggle Todo')
  ).not.toBeChecked();

  await page.getByRole('link', { name: 'Completed' }).click();
  // Verify that the list is empty as all Completed items are filtered out.
  await expect(page.getByTestId('todo-item')).toHaveCount(0);

});