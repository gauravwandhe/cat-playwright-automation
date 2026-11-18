import { test, expect } from '../fixtures/test-fixtures.js';

test('a customer can search for a product and add then remove it from the cart', async ({
  homePage,
  productsPage,
  cartPage,
  page,
}) => {
  await homePage.openHome();
  await homePage.openProducts();
  await productsPage.search('top');
  await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();

  await productsPage.addFirstProductToCart();
  await productsPage.openCartFromConfirmation();
  await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(1);

  await cartPage.removeFirstProduct();
  await expect(page.getByText('Cart is empty!', { exact: false })).toBeVisible();
});
