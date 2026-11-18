import { test, expect } from '../fixtures/test-fixtures.js';
import { invalidContactEmails } from '../testdata/contact-us.js';

test('contact form rejects invalid emails before submission', async ({ homePage, contactUsPage, page }) => {
  await homePage.openHome();
  await homePage.openContactUs();
  await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();

  const emailInput = page.locator('[data-qa="email"]');
  await expect(emailInput).toHaveAttribute('type', 'email');
  await expect(emailInput).toHaveAttribute('required', 'required');

  for (const invalidEmail of invalidContactEmails) {
    await contactUsPage.enterEmail(invalidEmail);
    await contactUsPage.submit();

    await expect(emailInput).toBeFocused();
    await expect
      .poll(() => emailInput.evaluate((element: HTMLInputElement) => element.validity.typeMismatch))
      .toBe(true);
  }
});
