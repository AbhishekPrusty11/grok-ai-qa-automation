const { test } = require('../fixtures/pageFixtures');
const testData = require('../data/testData');

test.describe('SauceDemo purchase workflow', () => {
  test('TC_E2E_001: Verify successful purchase of Sauce Labs Backpack', {
    tag: ['@e2e', '@purchase'],
    annotation: [
      { type: 'test-case', description: 'TC_E2E_001' },
      { type: 'priority', description: 'High' },
    ],
  }, async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    const { customer, product, payment, confirmation } = testData;

    await test.step('Launch SauceDemo and verify the login page', async () => {
      await loginPage.open();
      await loginPage.assertLoaded();
    });

    await test.step('Sign in with valid credentials', async () => {
      await loginPage.login();
      await inventoryPage.assertLoaded();
    });

    await test.step('Validate the inventory and Sauce Labs Backpack', async () => {
      await inventoryPage.assertCatalogDisplayed();
      await inventoryPage.assertProductDetails(product);
    });

    await test.step('Add Sauce Labs Backpack to the cart', async () => {
      await inventoryPage.addProductToCart(product.name);
      await inventoryPage.assertProductAddedToCart(product);
    });

    await test.step('Open the cart and validate the selected product', async () => {
      await inventoryPage.openCart();
      await cartPage.assertLoaded();
      await cartPage.assertProductDetails(product);
    });

    await test.step('Submit checkout information', async () => {
      await cartPage.proceedToCheckout();
      await checkoutPage.assertLoaded();
      await checkoutPage.submitInformation(customer);
      await checkoutOverviewPage.assertLoaded();
    });

    await test.step('Validate the order summary', async () => {
      await checkoutOverviewPage.assertOrderSummary(product, payment);
    });

    await test.step('Finish the purchase and verify the confirmation', async () => {
      await checkoutOverviewPage.finish();
      await checkoutCompletePage.assertOrderConfirmed(confirmation);
    });
  });
});
