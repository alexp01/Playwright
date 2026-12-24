// @ts-check
import { test, expect } from '@playwright/test';

test('get all products', async ({ request }) => {
  const response = await request.get('api/products.php');
  await expect(response).toBeOK();

  const data = await response.json();
  expect(data.products).toHaveLength(5);
  expect(data.products[0]).toEqual({ id: 1, name: 'Laptop Stand', price: 29.99 });
});

test('get one product', async ({ request }) => {
  const response = await request.get('api/products.php', { params: { id: 2 } });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual({ id: 2, name: 'USB-C Cable', price: 9.5 });
});