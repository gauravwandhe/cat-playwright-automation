import { test, expect } from '../fixtures/test-fixtures.js';
import { createTestUser } from '../testdata/users.js';

test('a registered customer can place an order', async ({
  homePage,
  accountPage,
  productsPage,
  cartPage,
  page,
}) => {
  const user = createTestUser();
  await homePage.openHome();
  await homePage.openSignupLogin();
  await accountPage.register(user);
  await accountPage.continueAfterAccountAction();

  await homePage.openProducts();
  await productsPage.addFirstProductToCart();
  await productsPage.openCartFromConfirmation();
  await cartPage.proceedToCheckout();
  await expect(page.getByText('Address Details')).toBeVisible();
  await cartPage.placeOrder();
  await expect(page.getByText('Order Placed!', { exact: true })).toBeVisible();
});
