import type { Page } from '@playwright/test';
import type { TestUser } from '../testdata/users.js';
import { BasePage } from './base.page.js';

export class AccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async register(user: TestUser): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.recoverFromSiteOverload('/login');
      if (this.page.url().endsWith('/login') || await this.page.locator('.signup-form').isVisible()) {
        await this.page.locator('.signup-form input[name="name"]').fill(user.name);
        await this.page.locator('.signup-form input[name="email"]').fill(user.email);
        await this.page.locator('.signup-form button').click();
      } else {
        await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
        await this.page.locator('.signup-form input[name="name"]').fill(user.name);
        await this.page.locator('.signup-form input[name="email"]').fill(user.email);
        await this.page.locator('.signup-form button').click();
      }

      try {
        await this.page.locator('#password').waitFor({ state: 'visible', timeout: 20_000 });
        break;
      } catch {
        await this.page.waitForTimeout(attempt * 1_000);
        await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload('/login');
      }
    }

    await this.page.locator('#password').fill(user.password);
    await this.page.locator('#first_name').fill('Playwright');
    await this.page.locator('#last_name').fill('Tester');
    await this.page.locator('#address1').fill('123 Test Street');
    await this.page.locator('#country').selectOption({ label: 'United States' });
    await this.page.locator('#state').fill('Missouri');
    await this.page.locator('#city').fill('St Louis');
    await this.page.locator('#zipcode').fill('63141');
    await this.page.locator('#mobile_number').fill('5551234567');
    await this.page.getByRole('button', { name: 'Create Account' }).click();
  }

  async login(email: string, password: string): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.recoverFromSiteOverload('/login');
      const emailInput = this.page.locator('.login-form input[name="email"]');
      try {
        await emailInput.waitFor({ state: 'visible', timeout: 20_000 });
      } catch {
        await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload('/login');
        await emailInput.waitFor({ state: 'visible', timeout: 20_000 });
      }

      await emailInput.fill(email);
      await this.page.locator('.login-form input[name="password"]').fill(password);
      await this.page.locator('.login-form button').click();
      await this.page.waitForLoadState('domcontentloaded');
      if (await this.page.getByText(/Logged in as/i).isVisible().catch(() => false)) {
        return;
      }
      await this.page.waitForTimeout(attempt * 1_000);
      await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    }

    throw new Error('Login did not complete after 3 attempts');
  }

  async logout(): Promise<void> {
    await this.recoverFromSiteOverload(this.page.url());
    const logoutLink = this.page.getByRole('link', { name: /Logout/i });
    await logoutLink.waitFor({ state: 'visible', timeout: 20_000 });
    await Promise.all([
      this.page.waitForURL(/\/login$/, { timeout: 20_000 }).catch(() => undefined),
      logoutLink.click(),
    ]);
    if (!/\/login$/.test(new URL(this.page.url()).pathname)) {
      await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
      await this.recoverFromSiteOverload('/login');
    }
  }

  async deleteAccount(): Promise<void> {
    const deleteLink = this.page.getByRole('link', { name: /Delete Account/i });
    await deleteLink.waitFor({ state: 'visible', timeout: 20_000 });
    await Promise.all([
      this.page.waitForURL(/\/delete_account$/, { timeout: 20_000 }).catch(() => undefined),
      deleteLink.click(),
    ]);

    const deleted = this.page.getByText('Account Deleted!', { exact: true });
    try {
      await deleted.waitFor({ state: 'visible', timeout: 20_000 });
    } catch {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
      await this.recoverFromSiteOverload(this.page.url());
      await deleted.waitFor({ state: 'visible', timeout: 20_000 });
    }
  }

  async continueAfterAccountAction(): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const continueLink = this.page.getByRole('link', { name: 'Continue', exact: true });
      try {
        await continueLink.waitFor({ state: 'visible', timeout: 15_000 });
        await continueLink.click();
        return;
      } catch {
        await this.page.waitForTimeout(attempt * 1_000);
        await this.page.reload({ waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload(this.page.url());
      }
    }

    throw new Error('Account action Continue link was not available');
  }
}
