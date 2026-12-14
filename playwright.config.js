const { defineConfig, devices } = require('@playwright/test');
const appConfig = require('./config/app.config');
const envConfig = require('./config/envConfig');

module.exports = defineConfig({
  testDir: './tests',
  timeout: appConfig.timeout,
  expect: {
    timeout: appConfig.expectTimeout,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  outputDir: 'test-results',
  use: {
    baseURL: envConfig.baseURL,
    // SauceDemo exposes stable hooks as data-test, not data-testid.
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: appConfig.actionTimeout,
    navigationTimeout: appConfig.navigationTimeout,
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
