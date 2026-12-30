// Public acceptance checks for MS-42. Keep the Day 1 tests as well.
const test = require('node:test');
const assert = require('node:assert/strict');
const { quote } = require('../quote');
const { createServer } = require('../server');
const items = [{ id: 'book', quantity: 2 }, { id: 'pen', quantity: 1 }];
const get = code => quote({ items, code });
test('Day 2: normalize the code and save 270 cents', () => {
  const result = get('  save10 ');
  assert.equal(result.subtotalCents, 2700);
  assert.equal(result.discountCents, 270);
  assert.equal(result.totalCents, 2430);
  assert.equal(result.code, 'SAVE10');
});
test('Day 2: below minimum, keep the code with zero savings', () => {
  const result = quote({ items: [items[0]], code: 'SAVE10' });
  assert.equal(result.discountCents, 0);
  assert.equal(result.totalCents, 2400);
  assert.equal(result.code, 'SAVE10');
});
test('Day 2: remove, omit or clear code', () => {
  for (const r of [get('  '), quote({ items })]) {
    assert.equal(r.code, '');
    assert.equal(r.totalCents, 2700);
  }
  assert.equal(quote({ items: [], code: 'SAVE10' }).code, '');
});
test('Day 2: bad or expired codes need a clear reason', () => {
  assert.throws(() => get('OLD10'), /expir/i);
  for (const code of ['UNKNOWN', 'SAVE10 SAVE10', 10, null, ['SAVE10']])
    assert.throws(() => get(code), /code|coupon/i);
});
test('Day 2: use server prices and reject bad quantities', () => {
  const forged = items.map(row => ({ ...row, priceCents: 1 }));
  const r = quote({ items: forged, code: 'SAVE10', discountCents: 2700, totalCents: 0 });
  assert.equal(r.totalCents, 2430);
  assert.throws(() => quote({ items: [{ id: 'book', quantity: 3 }], code: 'SAVE10' }), /stock/i);
});
test('Day 2: HTTP quote, bad code and legacy cart', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = 'http://127.0.0.1:' + server.address().port + '/api/quote';
  const post = data => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data) });
  const result = await post({ items, code: 'SAVE10' });
  assert.equal(result.status, 200);
  assert.equal((await result.json()).totalCents, 2430);
  const rejected = await post({ items, code: 'OLD10' });
  assert.equal(rejected.status, 400);
  assert.match((await rejected.json()).error, /expir/i);
  assert.equal((await (await post(items)).json()).totalCents, 2700);
});
