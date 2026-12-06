import { tmpdir } from 'node:os';
import path from 'node:path';
import { defineConfig } from '@playwright/test';

// The app process and test workers inherit this path and connect to one run-scoped DB.
process.env.DB_PATH = path.join(tmpdir(), 'releasegate-playwright.sqlite');

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 0,
  globalSetup: './tests/global-setup.ts',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4317',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
