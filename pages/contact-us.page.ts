import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export class ContactUsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async enterEmail(email: string): Promise<void> {
    await this.page.locator('[data-qa="email"]').fill(email);
  }

  async submit(): Promise<void> {
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }
}
