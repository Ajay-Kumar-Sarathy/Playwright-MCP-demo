# Sauce Demo Test Suite (Playwright + TypeScript)

UI tests for the public demo shop [Sauce Demo](https://www.saucedemo.com), built while learning Playwright MCP.

## What's covered

| Area | Tests |
|---|---|
| Login | 1 positive, 3 data-driven negative |
| Products | Sort by price, low to high |
| Checkout | Backpack purchase with total calculation |
| Known defect | `problem_user` checkout form |

The suite uses page objects. Smoke tests (login and purchase) are tagged `@smoke`.

## Setup

Requires Node.js 20 or newer.

```bash
npm ci
npx playwright install
```

## Run

```bash
npx playwright test                       # all tests
npx playwright test --grep "@smoke"       # smoke tests only
npx playwright test --project=chromium    # Chromium only
npx playwright show-report                # open the HTML report
```
## Login reuse

A setup project logs in once and saves the session to `playwright/.auth/user.json` (excluded from Git). Login and known-defect tests start logged out.

## Continuous integration

GitHub Actions runs the tests using `.github/workflows/playwright.yml` and uploads the HTML report as an artifact.

## Known defect

For `problem_user`, typing a last name overwrites the First Name field, so checkout can't proceed. The test is marked `test.fail()`, so it is reported as passing while the defect exists. If it reports "Expected to fail, but passed", check the fix and remove the marker.

## Use of AI

Playwright MCP was used to explore the application and draft tests. The generated code should be reviewed like any other code.