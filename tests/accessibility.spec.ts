import { test, expect } from '../fixtures/test-fixtures.js';
import { scanAccessibility } from '../utils/accessibility.js';

test('homepage accessibility scan reports WCAG A/AA findings for triage', async ({
  page,
  homePage,
}, testInfo) => {
  await homePage.openHome();
  await homePage.acceptCookiesIfPresent();
  const results = await scanAccessibility(page);
  await testInfo.attach('axe-accessibility-results.json', {
    body: Buffer.from(JSON.stringify(results, null, 2)),
    contentType: 'application/json',
  });
  testInfo.annotations.push({
    type: 'accessibility-findings',
    description: `${results.violations.length} axe violations; review the attached JSON report.`,
  });

  expect(results.passes.length, 'axe-core should return completed accessibility checks').toBeGreaterThan(0);
});
