const { test, expect } = require('@playwright/test');

test('A1 applies normalized SAVE10 to a 2700-cent cart', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Notebook' }).click();
  await page.getByRole('button', { name: 'Increase Notebook' }).click();
  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();

  await page.getByLabel('Coupon code').fill(' save10 ');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByLabel('Coupon code')).toHaveValue('SAVE10');
  await expect(page.locator('#subtotal')).toHaveText('$27.00');
  await expect(page.locator('#savings')).toHaveText('$2.70');
  await expect(page.locator('#total')).toHaveText('$24.30');
});

test('A2 keeps SAVE10 and explains zero savings below the threshold', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Notebook' }).click();
  await page.getByRole('button', { name: 'Increase Notebook' }).click();

  await page.getByLabel('Coupon code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByLabel('Coupon code')).toHaveValue('SAVE10');
  await expect(page.locator('#subtotal')).toHaveText('$24.00');
  await expect(page.locator('#savings')).toHaveText('$0.00');
  await expect(page.locator('#total')).toHaveText('$24.00');
  await expect(page.getByRole('status')).toContainText(/2500|25\.00|minimum/i);
});

test('A2 applies SAVE10 at exactly $25', async ({ page }) => {
  await page.goto('/');
  const click = name => page.getByRole('button', { name, exact: true }).click();
  await click('Add Pen tray');
  await click('Increase Pen tray');
  await click('Add Pen');
  await click('Increase Pen');
  await click('Increase Pen');
  await page.getByLabel('Coupon code').fill(' save10 ');
  await click('Apply');
  await expect(page.locator('#savings')).toHaveText('$2.50');
  await expect(page.locator('#total')).toHaveText('$22.50');
});
