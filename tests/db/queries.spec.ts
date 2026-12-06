import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { db } from '../../src/server';

test('SQL persists an order owner, total, and default status', () => {
  const product = db.prepare('SELECT id, price FROM products WHERE id = 1').get() as {
    id: number;
    price: number;
  };
  const owner = `db-check:${randomUUID()}`;
  const inserted = db
    .prepare('INSERT INTO orders(owner, total) VALUES (?, ?)')
    .run(owner, product.price * 2);
  const stored = db
    .prepare('SELECT owner, total, status FROM orders WHERE id = ?')
    .get(inserted.lastInsertRowid);

  expect(stored).toEqual({ owner, total: 250, status: 'placed' });
});

test('SQL join returns the product line and matching order total', () => {
  const owner = `db-join:${randomUUID()}`;
  const order = db.prepare('INSERT INTO orders(owner, total) VALUES (?, ?)').run(owner, 90);
  db.prepare(
    'INSERT INTO order_items(order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
  ).run(order.lastInsertRowid, 2, 1, 90);

  const rows = db
    .prepare(
      `SELECT p.name, p.price, o.total, oi.quantity
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       JOIN orders o ON o.id = oi.order_id
       WHERE o.owner = ?`,
    )
    .all(owner);

  expect(rows).toEqual([{ name: 'Tea', price: 90, total: 90, quantity: 1 }]);
});

test('SQL aggregate groups only the inserted fixture orders by status', () => {
  const group = randomUUID();
  const insert = db.prepare('INSERT INTO orders(owner, total, status) VALUES (?, ?, ?)');
  insert.run(`db-group:${group}:a`, 100, 'placed');
  insert.run(`db-group:${group}:b`, 200, 'placed');
  insert.run(`db-group:${group}:c`, 25, 'cancelled');

  const rows = db
    .prepare(
      `SELECT status, COUNT(*) AS count, SUM(total) AS amount
       FROM orders
       WHERE owner LIKE ?
       GROUP BY status
       ORDER BY status`,
    )
    .all(`db-group:${group}:%`);

  expect(rows).toEqual([
    { status: 'cancelled', count: 1, amount: 25 },
    { status: 'placed', count: 2, amount: 300 },
  ]);
});

test('API-created order total matches its persisted order-item lines', async ({ request }) => {
  const response = await request.post('/api/orders', {
    headers: { authorization: 'Bearer customer-token' },
    data: { items: [{ productId: 1, quantity: 2 }] },
  });

  expect(response.status()).toBe(201);
  const created = await response.json();
  expect(created).toMatchObject({ total: 250, status: 'placed' });

  const mismatches = db
    .prepare(
      `SELECT o.id, o.total AS stored_total,
              COALESCE(SUM(oi.quantity * oi.unit_price), 0) AS calculated_total
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.id = ?
       GROUP BY o.id, o.total
       HAVING o.total <> COALESCE(SUM(oi.quantity * oi.unit_price), 0)`,
    )
    .all(created.id);
  expect(mismatches).toEqual([]);

  const stored = db
    .prepare('SELECT id, owner, total, status FROM orders WHERE id = ?')
    .get(created.id);
  expect(stored).toEqual({ id: created.id, owner: 'customer-1', total: 250, status: 'placed' });
});
