import {test,expect} from '@playwright/test';
import {db} from '../../src/server';

test('SQL stores calculated order result and owner',()=>{
  const product=db.prepare('SELECT id,price FROM products WHERE id=1').get() as {id:number,price:number};
  const info=db.prepare('INSERT INTO orders(owner,total) VALUES (?,?)').run('db-check-customer',product.price*2);
  const stored=db.prepare('SELECT owner,total,status FROM orders WHERE id=?').get(info.lastInsertRowid) as any;
  expect(stored).toEqual({owner:'db-check-customer',total:250,status:'placed'});
});

test('SQL join reports product line and order total',()=>{
  const order=db.prepare('INSERT INTO orders(owner,total) VALUES (?,?)').run('db-check-join',90);
  db.prepare('INSERT INTO order_items(order_id,product_id,quantity,unit_price) VALUES (?,?,?,?)').run(order.lastInsertRowid,2,1,90);
  const rows=db.prepare('SELECT p.name, p.price, o.total, oi.quantity FROM order_items oi JOIN products p ON p.id=oi.product_id JOIN orders o ON o.id=oi.order_id WHERE o.owner=?').all('db-check-join');
  expect(rows.some((row:any)=>row.name==='Tea'&&row.price===90&&row.total===90&&row.quantity===1)).toBeTruthy();
});

test('SQL aggregate groups orders by status',()=>{
  db.prepare("INSERT INTO orders(owner,total,status) VALUES ('db-check-a',100,'placed'),('db-check-b',200,'placed'),('db-check-c',25,'cancelled')").run();
  const placed=db.prepare("SELECT status,COUNT(*) AS count,SUM(total) AS amount FROM orders GROUP BY status HAVING status='placed'").get() as any;
  expect(placed.count).toBeGreaterThanOrEqual(2); expect(placed.amount).toBeGreaterThanOrEqual(300);
});
