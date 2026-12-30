const products = require('./products');

const classroomNow = Date.parse('2027-01-15T00:00:00.000Z');
const coupons = {
  SAVE10: Date.parse('2027-02-01T00:00:00.000Z'),
  OLD10: Date.parse('2027-01-01T00:00:00.000Z')
};

function quote(request) {
  const legacy = Array.isArray(request);
  if (!legacy && (!request || typeof request !== 'object' || Array.isArray(request)))
    throw new RangeError('Send an array of cart items or an object with items');
  const items = legacy ? request : request.items;
  if (!Array.isArray(items)) throw new RangeError('Send an array of cart items');

  let code = '';
  if (!legacy && Object.prototype.hasOwnProperty.call(request, 'code')) {
    if (typeof request.code !== 'string') throw new RangeError('Coupon code must be text');
    code = request.code.trim().toUpperCase();
    if (/\s/.test(code)) throw new RangeError('Use one coupon code');
    if (code && !Object.prototype.hasOwnProperty.call(coupons, code))
      throw new RangeError('Unknown coupon code');
    if (code && classroomNow >= coupons[code])
      throw new RangeError('Coupon has expired');
  }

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

  if (legacy) return { totalCents };
  if (!items.length) code = '';
  const discountCents = code === 'SAVE10' && totalCents >= 2500
    ? Math.floor((totalCents + 5) / 10)
    : 0;
  return {
    subtotalCents: totalCents,
    discountCents,
    totalCents: totalCents - discountCents,
    code
  };
}
module.exports = { quote };
