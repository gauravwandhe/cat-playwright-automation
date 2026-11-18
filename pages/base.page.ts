import type { Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async recoverFromSiteOverload(path: string, attempts = 3): Promise<void> {
    for (let attempt = 1; attempt <= attempts; attempt++) {
      const overload = this.page.getByText(/under heavy load|queue full/i);
      if (!(await overload.isVisible().catch(() => false))) {
        return;
      }

      await this.page.waitForTimeout(attempt * 1_000);
      await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    }

    throw new Error(`Automation Exercise remained unavailable after ${attempts} recovery attempts`);
  }
}
