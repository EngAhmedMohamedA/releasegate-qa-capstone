import type { Page } from '@playwright/test';

export type StoreRole = 'customer' | 'admin';

export class StorefrontPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async signIn(role: StoreRole) {
    await this.page.getByLabel('Role').selectOption(role);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }

  async placeSampleOrder() {
    await this.page.getByRole('button', { name: 'Place sample order' }).click();
  }

  async ask(question: string) {
    await this.page.getByLabel('Question').fill(question);
    await this.page.getByRole('button', { name: 'Ask' }).click();
  }
}
