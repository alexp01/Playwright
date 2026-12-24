// @ts-check
import { test, expect } from '@playwright/test';

test('web-first assertions on the todo list', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await expect(page).toHaveTitle('Todo List | Playwright Practice');
  await expect(page).toHaveURL(/todo\.html/);

  const input = page.getByPlaceholder('What needs to be done?');
  await expect(input).toBeEnabled();
  await input.fill('Buy milk');
  await expect(input).toHaveValue('Buy milk');
  await input.press('Enter');

  const item = page.getByRole('listitem');
  await expect(item).toHaveCount(1);
  await expect(item).toContainText('Buy milk');

  await page.getByRole('checkbox', { name: 'Complete Buy milk' }).check();
  await expect(page.getByRole('checkbox', { name: 'Complete Buy milk' })).toBeChecked();
  await expect(item).toHaveClass('done');
  await expect(page.getByTestId('todo-count')).toHaveText('0 items left');

  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByRole('button', { name: 'Done' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'All' })).not.toHaveAttribute('aria-pressed', 'true');
});

test('enabled and disabled', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/actions.html');
  const save = page.getByRole('button', { name: 'Save note' });
  await expect(save).toBeDisabled();
  await page.getByLabel('Notes').fill('Buy milk');
  await expect(save).toBeEnabled();
  await expect(page.getByRole('tooltip')).not.toBeVisible();
});