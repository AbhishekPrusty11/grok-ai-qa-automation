const { test } = require('../fixtures/pageFixtures');
const envConfig = require('../config/envConfig');
const testData = require('../data/testData');

async function reachCheckout(loginPage, inventoryPage, cartPage) {
  await loginPage.open();
  await loginPage.login(envConfig.username, envConfig.password);
  await inventoryPage.addProductToCart(testData.product.name);
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
}

test.describe('Checkout', () => {
  test('verifies the checkout information page', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.assertLoaded();
  });

  test('submits valid customer information', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.submitInformation(testData.customer);
    await checkoutOverviewPage.assertLoaded();
  });

  test('validates the first name is mandatory', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.lastNameInput.fill(testData.customer.lastName);
    await checkoutPage.postalCodeInput.fill(testData.customer.postalCode);
    await checkoutPage.continueButton.click();
    await checkoutPage.assertError(testData.checkoutErrors.firstNameRequired);
  });

  test('validates the last name is mandatory', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.firstNameInput.fill(testData.customer.firstName);
    await checkoutPage.postalCodeInput.fill(testData.customer.postalCode);
    await checkoutPage.continueButton.click();
    await checkoutPage.assertError(testData.checkoutErrors.lastNameRequired);
  });

  test('validates the postal code is mandatory', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.firstNameInput.fill(testData.customer.firstName);
    await checkoutPage.lastNameInput.fill(testData.customer.lastName);
    await checkoutPage.continueButton.click();
    await checkoutPage.assertError(testData.checkoutErrors.postalCodeRequired);
  });

  test('verifies checkout overview and product price', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.submitInformation(testData.customer);
    await checkoutOverviewPage.assertLoaded();
    await checkoutOverviewPage.assertOrderSummary(testData.product, testData.payment);
  });

  test('validates tax and the final order total', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.submitInformation(testData.customer);
    await checkoutOverviewPage.assertLoaded();
    await checkoutOverviewPage.assertOrderSummary(testData.product, testData.payment);
  });

  test('completes purchase', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await reachCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.submitInformation(testData.customer);
    await checkoutOverviewPage.finish();
    await checkoutCompletePage.assertOrderConfirmed(testData.confirmation);
  });
});
