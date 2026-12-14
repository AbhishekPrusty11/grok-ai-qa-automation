const { test, expect } = require('../fixtures/pageFixtures');
const envConfig = require('../config/envConfig');
const testData = require('../data/testData');

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(envConfig.username, envConfig.password);
    await inventoryPage.assertLoaded();
  });

  test('verifies the inventory page', async ({ inventoryPage }) => {
    await inventoryPage.assertCatalogDisplayed();
  });

  test('verifies product listings', async ({ inventoryPage }) => {
    await inventoryPage.assertCatalogDisplayed();
    await expect(inventoryPage.inventoryItems).toHaveCount(testData.inventory.names.length);
  });

  test('verifies product names and prices', async ({ inventoryPage }) => {
    await expect(inventoryPage.page.getByTestId('inventory-item-name')).toHaveText(testData.inventory.names);
    await expect(inventoryPage.page.getByTestId('inventory-item-price')).toHaveText(testData.inventory.prices);
  });

  test('adds a product to the cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(testData.product.name);
    await inventoryPage.assertProductAddedToCart(testData.product);
  });

  test('removes a product from the inventory', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(testData.product.name);
    await inventoryPage.removeProductFromCart(testData.product.name);
    await expect(inventoryPage.removeButton(testData.product.name)).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('sorts products by name and price', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    await inventoryPage.assertSortedNames(testData.inventory.sorting.az);

    await inventoryPage.sortBy('za');
    await inventoryPage.assertSortedNames(testData.inventory.sorting.za);

    await inventoryPage.sortBy('lohi');
    await inventoryPage.assertSortedPrices(testData.inventory.sorting.lohi);

    await inventoryPage.sortBy('hilo');
    await inventoryPage.assertSortedPrices(testData.inventory.sorting.hilo);
  });
});
