import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async search(product: string): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.recoverFromSiteOverload('/products');
      const input = this.page.locator('#search_product');
      await input.waitFor({ state: 'visible', timeout: 20_000 });
      await input.fill(product);
      await this.page.locator('#submit_search').click();

      const heading = this.page.getByRole('heading', { name: 'Searched Products', exact: true });
      try {
        await heading.waitFor({ state: 'visible', timeout: 15_000 });
        return;
      } catch {
        await this.page.waitForTimeout(attempt * 1_000);
        await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload('/products');
      }
    }

    throw new Error(`Product search for "${product}" did not show results`);
  }

  async addFirstProductToCart(): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.recoverFromSiteOverload('/products');
      const firstProduct = this.page.locator('.productinfo').first();
      await firstProduct.waitFor({ state: 'visible', timeout: 20_000 });
      await firstProduct.getByText('Add to cart', { exact: true }).click();

      const modal = this.page.locator('#cartModal');
      try {
        await modal.waitFor({ state: 'visible', timeout: 15_000 });
        return;
      } catch {
        await this.page.waitForTimeout(attempt * 1_000);
        await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload('/products');
      }
    }

    throw new Error('The add-to-cart confirmation modal did not appear');
  }

  async openCartFromConfirmation(): Promise<void> {
    const modal = this.page.locator('#cartModal');
    await modal.waitFor({ state: 'visible', timeout: 20_000 });
    await modal.getByRole('link', { name: 'View Cart', exact: true })
      .waitFor({ state: 'visible', timeout: 20_000 });
    await modal.getByRole('link', { name: 'View Cart', exact: true }).click();
  }
}
