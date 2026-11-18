import { test, expect } from '../fixtures/test-fixtures.js';
import { createTestUser } from '../testdata/users.js';

test('a new customer can register', async ({ homePage, accountPage, page }) => {
  const user = createTestUser();
  await homePage.openHome();
  await homePage.openSignupLogin();
  await accountPage.register(user);

  await expect(page.getByText('Account Created!', { exact: true })).toBeVisible();
  await accountPage.continueAfterAccountAction();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  await accountPage.deleteAccount();
  await expect(page.getByText('Account Deleted!', { exact: true })).toBeVisible();
});

test('a registered customer can log in and log out', async ({ homePage, accountPage, page }) => {
  const user = createTestUser();
  await homePage.openHome();
  await homePage.openSignupLogin();
  await accountPage.register(user);
  await accountPage.continueAfterAccountAction();
  await accountPage.logout();

  await expect(page).toHaveURL(/\/login$/);
  await accountPage.login(user.email, user.password);
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  await accountPage.logout();
  await homePage.openSignupLogin();
  await accountPage.login(user.email, user.password);
  await accountPage.deleteAccount();
  await expect(page.getByText('Account Deleted!', { exact: true })).toBeVisible();
});
