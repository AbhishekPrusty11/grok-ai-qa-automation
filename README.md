# SauceDemo Purchase Automation

Playwright framework that automates the SauceDemo purchase journey from login through order confirmation.

The suite covers one end-to-end scenario, **TC_E2E_001**: buy one Sauce Labs Backpack as `standard_user` and confirm the order.

## What the test checks

- Login with valid credentials and arrival on the inventory page
- Product name, description, price, and Add to cart for Sauce Labs Backpack
- Cart badge quantity and the change from Add to cart to Remove
- Cart contents: name, description, quantity, and price
- Checkout information: first name, last name, and postal code
- Overview: product line, payment, shipping, item total, tax, and final total
- Item total matches the product price, tax is shown, and the final total equals item total plus tax
- Confirmation heading and message after Finish

## Prerequisites

- Windows
- Node.js 18 or newer
- Internet access to [https://www.saucedemo.com/](https://www.saucedemo.com/)

## Setup

From this folder:

```powershell
npm install
npx playwright install chromium
copy .env.example .env
```

Set `BASE_URL`, `SAUCE_USERNAME`, and `SAUCE_PASSWORD` in `.env`. The sample file lists the keys. `.env` stays out of source control.

## Run

```powershell
npm test
```

Headed Chromium:

```powershell
npm run test:headed
```

The purchase spec only:

```powershell
npm run test:e2e
```

To target another environment, change `BASE_URL` in `.env` and run `npm test` again.

## Reports and failure screenshots

Each run writes an HTML report to `playwright-report/`. The report includes pass and fail status, step names, duration, and error messages.

```powershell
npm run report
```

Screenshots are captured only when a test fails. Playwright saves them under `test-results/` and attaches them to the HTML report. A trace for the failed attempt is saved in the same folder.

## Project structure

```text
.env                          Local URL and login credentials (not committed)
.env.example                  Placeholder environment keys
config/envConfig.js           Loads and validates environment variables
config/app.config.js          Timeouts
data/testData.js              Customer, product, and expected validation values
fixtures/pageFixtures.js      Page object fixtures
pages/                        Page Object Model classes
pages/components/CartLine.js  Shared cart line assertions
tests/e2e/purchase.spec.js    TC_E2E_001
utils/                        Currency and product locator helpers
playwright.config.js          Chromium, HTML reporter, screenshots on failure
```

## Test data

Login credentials and the application URL come from `.env` through `config/envConfig.js`. Checkout details and expected product values live in `data/testData.js`. The purchase script reads that file and does not hard-code the URL or credentials.

| Field | Source |
|---|---|
| Base URL, username, password | `.env` |
| Customer | Abhishek Prusty, 751001 |
| Product | Sauce Labs Backpack, quantity 1, $29.99 |

## Architecture

Each application screen has its own page class with locators and reusable actions. Tests call those methods and keep expected business data in `data/testData.js`. Fixtures construct the page objects for the Playwright `page` of the current test.

Locators prefer SauceDemo `data-test` attributes. Playwright is configured with `testIdAttribute: 'data-test'` so `getByTestId()` uses those hooks. Assertions rely on Playwright auto-waiting.

## Out of scope

Registration, password recovery, multi-product checkout, sorting, filtering, API tests, and cross-browser runs are not part of this version. The page objects and test data layout are ready for those cases to be added as new specs.
