import { test, expect } from '../fixtures/test-fixtures.js';

test('retail homepage header matches its visual baseline', async ({ page, homePage }) => {
  await homePage.openHome();
  await homePage.acceptCookiesIfPresent();
  await expect(page.locator('.header-middle')).toHaveScreenshot('retail-home-header.png');
});
