const { test } = require('../fixtures/pageFixtures');
const envConfig = require('../config/envConfig');
const testData = require('../data/testData');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('logs in successfully with valid credentials', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(envConfig.username, envConfig.password);
    await inventoryPage.assertLoaded();
  });

  test('rejects an invalid username', async ({ loginPage }) => {
    await loginPage.login(testData.login.invalidUsername, envConfig.password);
    await loginPage.assertError(testData.loginErrors.invalidCredentials);
  });

  test('rejects an invalid password', async ({ loginPage }) => {
    await loginPage.login(envConfig.username, testData.login.invalidPassword);
    await loginPage.assertError(testData.loginErrors.invalidCredentials);
  });

  test('shows an error for an empty username', async ({ loginPage }) => {
    await loginPage.login('', envConfig.password);
    await loginPage.assertError(testData.loginErrors.usernameRequired);
  });

  test('shows an error for an empty password', async ({ loginPage }) => {
    await loginPage.login(envConfig.username, '');
    await loginPage.assertError(testData.loginErrors.passwordRequired);
  });

  test('rejects a locked-out user', async ({ loginPage }) => {
    await loginPage.login(testData.login.lockedOutUsername, envConfig.password);
    await loginPage.assertError(testData.loginErrors.lockedOut);
  });
});
