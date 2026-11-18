# Framework architecture: presentation outline

The client-ready slide deck is available as [architecture-presentation.pptx](./architecture-presentation.pptx).

## Slide 1 — Client objective
- Validate core retail journeys with repeatable browser automation.
- Reduce manual regression effort while preserving clear, reviewable evidence.

## Slide 2 — Framework structure
- `pages/`: page objects encapsulate locators and user actions.
- `fixtures/`: typed, per-test page-object setup on top of Playwright fixtures.
- `tests/`: business-focused scenarios rather than implementation details.
- `testdata/`, `config/`, and `utils/`: isolated test data and shared concerns.

## Slide 3 — Reliability and maintainability
- Prefer accessible roles and stable test attributes; use CSS only where the demo app has no useful semantic locator.
- Use Playwright auto-waiting and web-first assertions; avoid fixed sleeps.
- Generate unique registration data so parallel tests do not share accounts.
- Capture traces on retries, screenshots on failure, and videos for failed tests.

## Slide 4 — Coverage and execution
- Registration; login/logout; search and cart removal; checkout/order placement; data-driven contact form validation.
- Network interception, axe-core accessibility scan, and screenshot comparison.
- Run Chromium, Firefox, and WebKit locally or in CI.

## Slide 5 — Design decisions and trade-offs
- The public Automation Exercise site is a demo dependency, not a controlled production environment; availability and content can change.
- A mocked endpoint verifies route interception deterministically without depending on a backend response.
- Visual snapshots are browser-specific; review intentional changes and update baselines only after approval.
- Accessibility checks attach all WCAG A/AA findings for review; a client-owned environment should define severity gates. They are not a substitute for manual assistive-technology testing.
- AI-generated test drafts are reviewed against the live application, strengthened with stable locators and business-level assertions, and validated by execution before use.

## Slide 6 — Next steps for a client rollout
- Replace demo URLs with a controlled staging environment and configure CI secrets/test accounts.
- Add API setup/cleanup, environment-specific data seeding, and retention for reports/traces.
- Review selectors with the product team and add domain-specific assertions and risk-based coverage.
