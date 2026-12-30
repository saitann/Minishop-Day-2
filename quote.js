const products = require('./products');
function quote(items) {
  if (!Array.isArray(items)) throw new RangeError('Send an array of cart items');
  let totalCents = 0;
  const seen = new Set();
  for (const row of items) {
    const product = products.find(p => p.id === row?.id);
    if (!product) throw new RangeError('Unknown product');
    if (seen.has(product.id)) throw new RangeError('Use one row per product');
    seen.add(product.id);
    if (!Number.isInteger(row.quantity) || row.quantity < 1)
      throw new RangeError('Use a positive whole number');
    if (row.quantity > product.stock) throw new RangeError('Not enough stock');
    totalCents += product.priceCents * row.quantity;
  }
  return { totalCents };
}
module.exports = { quote };
