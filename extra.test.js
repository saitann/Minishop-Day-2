const test = require('node:test');
const assert = require('node:assert/strict');
const { quote } = require('./quote');
test('two notebooks alone total 2400 cents', () => {
  assert.equal(quote([{ id: 'book', quantity: 2 }]).totalCents, 2400);
});
test('three pencils keep the fractional dollar amount', () => {
  assert.equal(quote([{ id: 'pencil', quantity: 3 }]).totalCents, 450);
});
