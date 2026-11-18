import { test as base, expect } from '@playwright/test';
import { AccountPage } from '../pages/account.page.js';
import { CartPage } from '../pages/cart.page.js';
import { ContactUsPage } from '../pages/contact-us.page.js';
import { HomePage } from '../pages/home.page.js';
import { ProductsPage } from '../pages/products.page.js';

interface PageObjects {
  homePage: HomePage;
  accountPage: AccountPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  contactUsPage: ContactUsPage;
}

export const test = base.extend<PageObjects>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  contactUsPage: async ({ page }, use) => use(new ContactUsPage(page)),
});

export { expect };
