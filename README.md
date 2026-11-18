# Retail Playwright Test Framework

TypeScript end-to-end test framework for an online retail demo site, built with Playwright Test, Page Objects, custom fixtures, generated test data, cross-browser projects, network mocking, axe-core, and visual snapshots.

## Prerequisites

- Node.js 20 or later
- npm

## Install and run

```powershell
npm ci
npx playwright install
npx playwright test
```

By default, the tests target [Automation Exercise](https://www.automationexercise.com). Set `BASE_URL` in a local `.env` file to point at another compatible environment. Start with `.env.example`; do not commit secrets or real customer data.

```powershell
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:ui
npm run test:accessibility
npm run report
npm run allure:generate
npm run allure:open
```

The test suite creates unique accounts for registration and checkout. The registration/login tests delete their accounts; the checkout test leaves its uniquely named account on the shared demo site because the public site's post-order deletion flow is not reliable. Add controlled test-data cleanup when moving to a client-owned environment. The target is a shared public demo site, so external outages, bot protection, rate limits, or site changes can affect results.

## Framework structure

```text
config/       Environment settings
docs/         Slide-ready architecture presentation outline
fixtures/     Typed Playwright fixtures and page-object setup
pages/        Page Objects for customer-facing workflows
reports/      HTML report and test artifacts (generated)
testdata/     Generated user data
tests/        Business-focused functional and quality tests
utils/        Shared test helpers (add as needed)
```

## Test coverage

Eight test cases cover account registration, login/logout, product search and cart removal, checkout/order placement, contact form input validation, network interception, accessibility scanning, and visual comparison. The contact form scenario checks three invalid email values from `testdata/contact-us.ts` using browser-side validation without submitting data to the shared public site. Test files use fixtures and Page Objects so UI changes can be handled in one place.

## Engineering decisions

- **Locators:** use role/name and label-based locators where the demo app exposes accessible semantics; use stable IDs or app-specific selectors where it does not. Avoid positional locators except where selecting the first product is the scenario.
- **Synchronization:** rely on Playwright auto-waiting and web-first assertions, with explicit timeouts configured centrally. No fixed sleeps.
- **Fixtures and isolation:** every test gets a fresh browser context and typed page-object fixtures. Generated unique accounts support parallel execution.
- **Configuration:** `BASE_URL` is environment-configurable; browser projects and CI retries live in `playwright.config.ts`.
- **Diagnostics:** screenshots are captured on failure, traces on first retry, videos retained for failures, and both Playwright HTML and Allure reports are generated.
- **Network mocking:** the route-mocking test fulfills a deterministic request without relying on backend state.
- **Accessibility:** axe-core runs WCAG A/AA checks on the homepage and attaches the full findings JSON to the report. The shared demo has known violations, so this sample scan reports findings for triage rather than failing on third-party/demo-site defects. Establish a severity gate against a controlled client environment. Automated scans do not replace manual accessibility testing.
- **Visual testing:** the header screenshot is compared against a checked-in, browser-specific baseline. Generate initial baselines with `npm run test:visual:update`, review image changes, and commit approved snapshots.
- **AI-assisted authoring:** Copilot can draft test ideas and boilerplate, but engineers validate selectors against the application, replace brittle implementation-detail assertions with business outcomes, and run the focused tests before accepting generated code. AI output is a reviewed starting point, not test evidence.

## Debugging failures

The HTML report is generated at `reports/html` and includes test results and attached artifacts. Open it with `npm run report`. Allure result files are written to `reports/allure-results` during test runs; generate the browsable report with `npm run allure:generate`, then open it with `npm run allure:open`. On a retry, Playwright saves a trace; inspect it with:

```powershell
npx playwright show-trace reports/test-results/<test-result-folder>/trace.zip
```

Use the trace timeline and DOM snapshots to locate the failed action, then compare the captured screenshot and video with the error context. For an interactive local run, use `npx playwright test --debug tests/<spec-file>.spec.ts`. Traces and screenshots can contain application data, so keep them within approved project storage and retention policies.

## Updating visual baselines

After confirming a UI change is intentional, run:

```powershell
npm run test:visual:update -- --project=chromium
```

Review the changed PNGs before committing them. Do not update baselines simply to make a failing test pass.

## Candidate walkthrough

See the [PowerPoint architecture presentation](docs/architecture-presentation.pptx) for the client/interview deck and [docs/architecture-presentation.md](docs/architecture-presentation.md) for its editable outline.
