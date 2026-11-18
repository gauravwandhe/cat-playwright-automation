import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openCart(): Promise<void> {
    await this.open('/view_cart');
  }

  async removeFirstProduct(): Promise<void> {
    await this.page.locator('.cart_quantity_delete').first().click();
  }

  async proceedToCheckout(): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const proceed = this.page.getByText('Proceed To Checkout', { exact: true });
      await proceed.waitFor({ state: 'visible', timeout: 20_000 });
      await proceed.click({ timeout: 20_000 });

      const addressDetails = this.page.getByText('Address Details', { exact: true });
      try {
        await addressDetails.waitFor({ state: 'visible', timeout: 15_000 });
        return;
      } catch {
        await this.recoverFromSiteOverload('/view_cart');
        await this.page.waitForTimeout(attempt * 1_000);
        await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
        await this.recoverFromSiteOverload('/view_cart');
      }
    }

    throw new Error('Checkout page was not available after 3 attempts');
  }

  async placeOrder(): Promise<void> {
    await this.page.locator('textarea[name="message"]').fill('Automated test order');
    await this.page.getByRole('link', { name: 'Place Order' }).click();
    await this.page.locator('input[name="name_on_card"]').fill('Playwright Tester');
    await this.page.locator('input[name="card_number"]').fill('4111111111111111');
    await this.page.locator('input[name="cvc"]').fill('123');
    await this.page.locator('input[name="expiry_month"]').fill('12');
    await this.page.locator('input[name="expiry_year"]').fill('2030');
    await this.page.getByRole('button', { name: 'Pay and Confirm Order' }).click();

    const orderPlaced = this.page.getByText('Order Placed!', { exact: true });
    try {
      await orderPlaced.waitFor({ state: 'visible', timeout: 20_000 });
    } catch {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
      await this.recoverFromSiteOverload(this.page.url());
      await orderPlaced.waitFor({ state: 'visible', timeout: 20_000 });
    }
  }
}
