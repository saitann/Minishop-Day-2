const {test,expect}=require('@playwright/test');
test('Day 1 cart rejects a third notebook and keeps the original $27',async({page})=>{
  await page.goto('/');
  const click=name=>page.getByRole('button',{name,exact:true}).click();
  await click('Add Notebook');
  await click('Increase Notebook');
  await click('Add Pen');
  await expect(page.locator('#total')).toHaveText('$27.00');
  await click('Increase Notebook');
  await expect(page.getByRole('status')).toContainText(/stock/i);
  await expect(page.locator('#cart')).toContainText('Notebook × 2');
  await expect(page.locator('#total')).toHaveText('$27.00');
});
