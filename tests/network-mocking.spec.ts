import { test, expect } from '../fixtures/test-fixtures.js';

test('a browser request can be isolated with a deterministic network mock', async ({ page, homePage }) => {
  await homePage.openHome();
  await page.route('**/api/test-health', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status: 'ok', source: 'playwright-mock' }),
    });
  });

  const response = await page.evaluate(async () => {
    const result = await fetch('/api/test-health');
    return { status: result.status, body: await result.json() };
  });

  expect(response).toEqual({
    status: 200,
    body: { status: 'ok', source: 'playwright-mock' },
  });
});
