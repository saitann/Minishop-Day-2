const find = id => document.getElementById(id);
const money = cents => '$' + (cents / 100).toFixed(2);
let products = [];
let cart = [];
let busy = false;
let activeCode = '';
const key = 'minishop-day1';
function el(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
function button(label, action, description) {
  const b = el('button', label);
  b.disabled = busy;
  b.addEventListener('click', action);
  if (description) b.setAttribute('aria-label', description);
  return b;
}
function showProducts() {
  const term = find('query').value.trim().toLowerCase();
  const category = find('category').value;
  const order = find('sort').value;
  const visible = products.filter(p => p.name.toLowerCase().includes(term) &&
    (!category || p.category === category));
  if (order) visible.sort((a, b) => (a.priceCents - b.priceCents) * (order === 'asc' ? 1 : -1));
  const list = find('products');
  list.replaceChildren();
  if (!visible.length) list.append(el('p', 'No products match.'));
  for (const p of visible) {
    const card = el('article', '');
    const add = button(p.stock ? 'Add to cart' : 'Out of stock', () => change(p.id, 1), 'Add ' + p.name);
    add.disabled = busy || !p.stock;
    card.append(el('small', p.category + ' / ' + p.stock + ' in stock'), el('h3', p.name),
      el('span', p.detail), el('strong', money(p.priceCents)), add);
    list.append(card);
  }
}
function showCart() {
  const list = find('cart');
  list.replaceChildren();
  if (!cart.length) list.append(el('p', 'Your cart is empty.'));
  for (const row of cart) {
    const p = products.find(item => item.id === row.id);
    const line = el('div', '');
    line.className = 'row';
    line.append(el('div', p.name + ' × ' + row.quantity + ' = ' + money(p.priceCents * row.quantity)),
      button('−', () => change(p.id, -1), 'Decrease ' + p.name),
      button('+', () => change(p.id, 1), 'Increase ' + p.name),
      button('Remove', () => change(p.id, -row.quantity), 'Remove ' + p.name));
    list.append(line);
  }
}
function change(id, delta) {
  const next = cart.map(item => ({ ...item }));
  const row = next.find(item => item.id === id);
  if (row) row.quantity += delta;
  else next.push({ id, quantity: delta });
  return update(next.filter(item => item.quantity > 0));
}
async function update(next, nextCode = activeCode) {
  if (busy) return;
  busy = true;
  showCart();
  showProducts();
  find('notice').textContent = '';
  find('coupon-code').disabled = true;
  find('apply-coupon').disabled = true;
  find('remove-coupon').disabled = true;
  try {
    const response = await fetch('/api/quote', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: next, code: nextCode })
    });
    const answer = await response.json();
    if (!response.ok) throw new Error(answer.error);
    cart = next.map(({ id, quantity }) => ({ id, quantity }));
    activeCode = answer.code;
    find('coupon-code').value = activeCode;
    find('applied-code').textContent = activeCode || 'None';
    find('subtotal').textContent = money(answer.subtotalCents);
    find('savings').textContent = money(answer.discountCents);
    find('total').textContent = money(answer.totalCents);
    if (activeCode === 'SAVE10' && answer.subtotalCents < 2500 && cart.length)
      find('notice').textContent = 'SAVE10 requires a $25.00 subtotal to earn savings.';
    try { localStorage.setItem(key, JSON.stringify(cart)); }
    catch { find('notice').textContent = 'Cart changes will last until you reload.'; }
  } catch (error) {
    find('notice').textContent = error.message;
  } finally {
    busy = false;
    find('coupon-code').disabled = false;
    find('apply-coupon').disabled = false;
    find('remove-coupon').disabled = false;
    showProducts();
    showCart();
  }
}
find('coupon-form').addEventListener('submit', event => {
  event.preventDefault();
  update(cart.map(item => ({ ...item })), find('coupon-code').value);
});
find('remove-coupon').addEventListener('click', () => update(cart.map(item => ({ ...item })), ''));
async function start() {
  products = await (await fetch('/api/products')).json();
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch { saved = []; }
  await update(saved);
}
for (const id of ['query', 'category', 'sort']) find(id).addEventListener('input', showProducts);
start().catch(() => { find('notice').textContent = 'Cannot load products. Check the server.'; });
