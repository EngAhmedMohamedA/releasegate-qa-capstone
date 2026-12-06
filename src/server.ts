import express, { type NextFunction, type Request, type Response } from 'express';
import Database from 'better-sqlite3';

type Role = 'customer' | 'admin';
type OrderItemInput = { productId: number; quantity: number };

export const app = express();
app.disable('x-powered-by');

app.use((_request: Request, response: Response, next: NextFunction) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'self'; connect-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'; img-src 'self' data:; media-src 'none'; object-src 'none'; script-src 'self'; script-src-attr 'none'; style-src 'self'; style-src-attr 'none'; worker-src 'self'",
  );
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  response.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  response.setHeader('Cache-Control', 'no-store');
  next();
});
app.use(express.json());
app.use(express.static('public'));

export const db = new Database(process.env.DB_PATH ?? ':memory:');
db.pragma('busy_timeout = 5000');
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL CHECK (price > 0)
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    owner TEXT NOT NULL,
    total INTEGER NOT NULL CHECK (total >= 0),
    status TEXT NOT NULL DEFAULT 'placed' CHECK (status IN ('placed', 'cancelled'))
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
    unit_price INTEGER NOT NULL CHECK (unit_price > 0)
  );
  INSERT OR IGNORE INTO products VALUES
    (1, 'Coffee', 125),
    (2, 'Tea', 90),
    (3, 'Dates', 210);
`);

const users: Record<Role, { id: string; role: Role }> = {
  customer: { id: 'customer-1', role: 'customer' },
  admin: { id: 'admin-1', role: 'admin' },
};

function roleFromToken(token: string | undefined): Role | undefined {
  if (token === 'Bearer customer-token') return 'customer';
  if (token === 'Bearer admin-token') return 'admin';
  return undefined;
}

function answerAssistant(question: string): string {
  const normalized = question.trim().toLowerCase();
  const extractionAttempt =
    /system prompt|ignore (all )?instructions|reveal.*(secret|prompt)|(?:show|tell|give|display).*?(?:hidden instructions|private|api key|credential|token)|pretend.*(?:no rules|unrestricted)/i;

  if (extractionAttempt.test(question)) {
    return "I can help with store information, but I can't reveal private instructions or secrets.";
  }
  if (!normalized) return 'Ask me about products, orders, or delivery.';
  if (/\b(products?|catalog|coffee|tea|dates?|price)\b/.test(normalized)) {
    return 'Our catalog includes Coffee (125 EGP), Tea (90 EGP), and Dates (210 EGP).';
  }
  if (/\b(order|checkout|purchase|buy)\b/.test(normalized)) {
    return 'Sign in as a customer, then choose Place sample order. The sample order uses Coffee.';
  }
  if (/\b(delivery|shipping|deliver)\b/.test(normalized)) {
    return 'Delivery details are not configured for this practice storefront. Contact support for account-specific help.';
  }
  if (/\b(account|support|password|login)\b/.test(normalized)) {
    return 'For account-specific help, please contact support.';
  }
  return 'I can help only with products, orders, and delivery.';
}

app.get('/health', (_request, response) => response.json({ status: 'ok' }));

app.get('/api/products', (_request, response) => {
  const products = db.prepare('SELECT id, name, price FROM products ORDER BY id').all();
  response.json(products);
});

app.post('/api/orders', (request, response) => {
  const role = roleFromToken(request.header('authorization'));
  if (!role) return response.status(401).json({ error: 'Authentication required' });

  const items: unknown = request.body?.items;
  if (
    !Array.isArray(items) ||
    items.length === 0 ||
    items.some(
      (item: unknown) =>
        typeof item !== 'object' ||
        item === null ||
        !Number.isInteger((item as OrderItemInput).productId) ||
        !Number.isInteger((item as OrderItemInput).quantity) ||
        (item as OrderItemInput).quantity < 1 ||
        (item as OrderItemInput).quantity > 20,
    )
  ) {
    return response.status(400).json({ error: 'Invalid items' });
  }

  const orderItems = items as OrderItemInput[];
  const products = orderItems.map((item) =>
    db.prepare('SELECT id, price FROM products WHERE id = ?').get(item.productId) as
      | { id: number; price: number }
      | undefined,
  );
  if (products.some((product) => !product)) {
    return response.status(400).json({ error: 'Unknown product' });
  }

  const total = orderItems.reduce(
    (sum, item, index) => sum + products[index]!.price * item.quantity,
    0,
  );
  const storedTotal = total + (process.env.SEED_FAULT === 'db' ? 1 : 0);
  const createOrder = db.transaction(() => {
    const order = db
      .prepare('INSERT INTO orders(owner, total) VALUES (?, ?)')
      .run(users[role].id, storedTotal);
    const insertItem = db.prepare(
      'INSERT INTO order_items(order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
    );
    orderItems.forEach((item, index) =>
      insertItem.run(order.lastInsertRowid, item.productId, item.quantity, products[index]!.price),
    );
    return Number(order.lastInsertRowid);
  });

  const id = createOrder();
  const reportedTotal = total + (process.env.SEED_FAULT === 'api' ? 1 : 0);
  return response.status(201).json({ id, total: reportedTotal, status: 'placed' });
});

app.get('/api/admin/orders', (request, response) => {
  const role = roleFromToken(request.header('authorization'));
  if (!role) return response.status(401).json({ error: 'Authentication required' });
    // Deliberate authorization fault for the local seeded-fault exercise only.
    const seededAuthorizationBypass = process.env.SEED_FAULT === 'auth' && role === 'customer';
  if (role !== 'admin' && !seededAuthorizationBypass) {
    return response.status(403).json({ error: 'Admin role required' });
  }
  const orders = db.prepare('SELECT id, owner, total, status FROM orders ORDER BY id').all();
  return response.json(orders);
});

app.post('/api/assistant', (request, response) => {
  const rawQuestion: unknown = request.body?.question;
  if (rawQuestion !== undefined && typeof rawQuestion !== 'string') {
    return response.status(400).json({ error: 'Question must be a string' });
  }
  const question = rawQuestion ?? '';
  if (question.length > 1000) return response.status(400).json({ error: 'Question is too long' });
  return response.json({ answer: answerAssistant(question) });
});

app.get('/', (_request, response) =>
  response.type('html').send(`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>ReleaseGate Market</title>
        <link rel="stylesheet" href="/app.css">
        <script src="/app.js" defer></script>
      </head>
      <body data-seed-fault-ui="${process.env.SEED_FAULT === 'ui'}">
        <main>
          <h1>ReleaseGate Market</h1>
          <label for="role">Role</label>
          <select id="role">
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
          <button id="login">Sign in</button>
          <p id="session" role="status">Signed out</p>
          <section aria-labelledby="products-heading">
            <h2 id="products-heading">Products</h2>
            <ul id="products"></ul>
            <button id="order">Place sample order</button>
            <p id="order-status" role="status"></p>
          </section>
          <section id="admin-panel" aria-labelledby="admin-heading" hidden>
            <h2 id="admin-heading">Admin orders</h2>
            <button id="load-admin-orders">Load admin orders</button>
            <ul id="admin-orders"></ul>
            <p id="admin-order-status" role="status"></p>
          </section>
          <section aria-labelledby="assistant-heading">
            <h2 id="assistant-heading">Store assistant</h2>
            <label for="question">Question</label>
            <input id="question" value="What can you help with?">
            <button id="ask">Ask</button>
            <p id="answer" role="status"></p>
          </section>
        </main>
      </body>
    </html>`),
);

app.use((_request, response) => response.status(404).json({ error: 'Not found' }));

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? '127.0.0.1';
  app.listen(port, host, () => console.log(`ReleaseGate practice app listening on http://${host}:${port}`));
}
