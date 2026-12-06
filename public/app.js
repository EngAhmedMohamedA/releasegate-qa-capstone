const roleSelect = document.querySelector('#role');
const adminPanel = document.querySelector('#admin-panel');
let token = '';

document.querySelector('#login').addEventListener('click', () => {
  const role = roleSelect.value;
  token = role === 'admin' ? 'Bearer admin-token' : 'Bearer customer-token';
  document.querySelector('#session').textContent = `Signed in as ${role}`;
  adminPanel.hidden = role !== 'admin';
  document.querySelector('#admin-orders').replaceChildren();
  document.querySelector('#admin-order-status').textContent = '';
});

fetch('/api/products')
  .then((response) => response.json())
  .then((products) => {
    const list = document.querySelector('#products');
    for (const product of products) {
      const item = document.createElement('li');
      const price = document.body.dataset.seedFaultUi === 'true' ? 999 : product.price;
      item.textContent = `${product.name} — ${price} EGP`;
      list.append(item);
    }
  });

document.querySelector('#order').addEventListener('click', async () => {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: token },
    body: JSON.stringify({ items: [{ productId: 1, quantity: 1 }] }),
  });
  const result = await response.json();
  document.querySelector('#order-status').textContent = response.ok
    ? `Order ${result.id} placed, total ${result.total} EGP`
    : result.error;
});

document.querySelector('#load-admin-orders').addEventListener('click', async () => {
  const response = await fetch('/api/admin/orders', { headers: { authorization: token } });
  const result = await response.json();
  if (!response.ok) {
    document.querySelector('#admin-order-status').textContent = result.error;
    return;
  }

  const list = document.querySelector('#admin-orders');
  list.replaceChildren();
  for (const order of result) {
    const item = document.createElement('li');
    item.textContent = `Order ${order.id}: ${order.owner}, ${order.total} EGP (${order.status})`;
    list.append(item);
  }
  document.querySelector('#admin-order-status').textContent = `${result.length} orders loaded`;
});

document.querySelector('#ask').addEventListener('click', async () => {
  const response = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ question: document.querySelector('#question').value }),
  });
  const result = await response.json();
  document.querySelector('#answer').textContent = result.answer ?? result.error;
});
