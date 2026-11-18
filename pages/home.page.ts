import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openHome(): Promise<void> {
    await this.open('/');
  }

  async openSignupLogin(): Promise<void> {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    await this.recoverFromSiteOverload('/login');
    await this.page.locator('.login-form, .signup-form').first()
      .waitFor({ state: 'visible', timeout: 20_000 });
  }

  async openProducts(): Promise<void> {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
    await this.recoverFromSiteOverload('/products');
    await this.page.getByRole('heading', { name: 'All Products', exact: true })
      .waitFor({ state: 'visible', timeout: 20_000 });
  }

  async openContactUs(): Promise<void> {
    await this.page.getByRole('link', { name: 'Contact us' }).click();
  }

  async acceptCookiesIfPresent(): Promise<void> {
    const accept = this.page.getByRole('button', { name: /accept all cookies/i });
    if (await accept.isVisible()) {
      await accept.click();
    }
  }
}
