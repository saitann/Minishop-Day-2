const test = require('node:test');
const assert = require('node:assert/strict');
const products = require('../products');
const { quote } = require('../quote');

const book = products.find(product => product.id === 'book');
const originalPriceCents = book.priceCents;

function checkBoundary(subtotalCents, discountCents, totalCents) {
  book.priceCents = subtotalCents;
  try {
    assert.deepEqual(quote({ items: [{ id: 'book', quantity: 1 }], code: 'SAVE10' }), {
      subtotalCents,
      discountCents,
      totalCents,
      code: 'SAVE10'
    });
  } finally {
    book.priceCents = originalPriceCents;
  }
}

test('SAVE10 below its 2500-cent threshold earns no savings at 2499 cents', () => {
  checkBoundary(2499, 0, 2499);
});

test('SAVE10 applies at its 2500-cent threshold', () => {
  checkBoundary(2500, 250, 2250);
});

test('SAVE10 rounds a 2505-cent discount half up', () => {
  checkBoundary(2505, 251, 2254);
});
