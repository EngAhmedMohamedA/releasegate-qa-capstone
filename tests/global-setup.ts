import fs from 'node:fs';
import type { Server } from 'node:http';

export default async function globalSetup() {
  const dbPath = process.env.DB_PATH;
  if (dbPath) {
    for (const file of [dbPath, `${dbPath}-shm`, `${dbPath}-wal`]) {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    }
  }

  const { app, db } = await import('../src/server.js');
  const server: Server = await new Promise((resolve, reject) => {
    const instance = app.listen(4317, '127.0.0.1', () => resolve(instance));
    instance.once('error', reject);
  });

  return async () => {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
    db.close();
    if (dbPath) {
      for (const file of [dbPath, `${dbPath}-shm`, `${dbPath}-wal`]) {
        if (fs.existsSync(file)) fs.unlinkSync(file);
      }
    }
  };
}
