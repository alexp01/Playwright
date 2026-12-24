---
name: new-playwright-test
description: Use when creating a new Playwright test in this project (UI, API or network-mocking test in tests/training), or when asked to "write/add/create a test". Covers file naming, URLs, file layout and how to verify the test.
---

# Creating a new Playwright test

## 1. Pick the file name

Training tests live in `tests/training/` and are numbered in order:
`001.spec.ts`, `002_all_expects.spec.ts`, … `021_api.spec.ts`.

Find the highest number and use the next one:

```sh
ls tests/training | sort | tail -1
```

Name the file `0NN_<short_snake_case_topic>.spec.ts`, e.g. `022_file_upload.spec.ts`.
Never overwrite an existing file.

## 2. File layout

Match the existing files:

```ts
// @ts-check
import { test, expect } from '@playwright/test';

test('describes what the user sees', async ({ page }) => {
  await page.goto('shop.html');
  await expect(page.getByRole('heading', { name: 'Shop' })).toBeVisible();
});
```

- Prefer user-facing locators: `getByRole`, `getByLabel`, `getByText`, `getByTestId`. Avoid CSS/XPath unless nothing else works.
- Use web-first assertions (`await expect(locator).toBeVisible()`), never fixed `waitForTimeout`.
- Group related tests with `test.describe` and share setup with `test.beforeEach`.

## 3. URLs

`playwright.config.ts` sets:

```ts
baseURL: 'https://www.w3schools.com/playwright/practice/'
```

So use **relative paths with no leading slash**: `page.goto('shop.html')`,
`request.get('api/products.php')`. A leading `/` would drop the `/playwright/practice/` part.
Full URLs still work for other sites.

Practice pages available: `index.html`, `login.html`, `todo.html`, `shop.html`, `form.html`, `actions.html`.
Open the page first (browser snapshot or fetch) to check the real elements before writing locators. Don't guess.

## 4. Test types

**API test**: use the `request` fixture:

```ts
test('get one product', async ({ request }) => {
  const response = await request.get('api/products.php', { params: { id: 2 } });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual({ id: 2, name: 'USB-C Cable', price: 9.5 });
});
```

**Network mock**: register `page.route` *before* `page.goto`:

```ts
await page.route('**/api/products.php', route =>
  route.fulfill({ json: { products: [{ id: 1, name: 'Test Phone', price: 100 }] } }),
);
await page.goto('shop.html');
```

## 5. Verify: Chromium only

Run only the new file, only on Chromium:

```sh
npx playwright test tests/training/0NN_<topic>.spec.ts --project=chromium
```

Don't run Firefox/WebKit unless asked. Fix failures until it passes, then report the result.

### If you see `unable to get local issuer certificate`

The corporate Zscaler proxy re-signs HTTPS. `playwright.config.ts` sets `NODE_EXTRA_CA_CERTS`
to `~/.zscaler-root.pem` when that file exists. If it's missing, recreate it:

```sh
security find-certificate -a -c "Zscaler Root CA" -p /Library/Keychains/System.keychain > ~/.zscaler-root.pem
```

Don't "fix" it with `ignoreHTTPSErrors: true`.
