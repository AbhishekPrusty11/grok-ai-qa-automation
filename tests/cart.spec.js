const { test } = require('../fixtures/pageFixtures');
const envConfig = require('../config/envConfig');
const testData = require('../data/testData');

async function loginAndOpenCart(loginPage, inventoryPage) {
  await loginPage.open();
  await loginPage.login(envConfig.username, envConfig.password);
  await inventoryPage.assertLoaded();
  await inventoryPage.openCart();
}

test.describe('Shopping Cart', () => {
  test('navigates to the shopping cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginAndOpenCart(loginPage, inventoryPage);
    await cartPage.assertLoaded();
  });

  test('shows an empty cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginAndOpenCart(loginPage, inventoryPage);
    await cartPage.assertEmpty();
  });

  test('shows the selected product, price and quantity', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await loginPage.open();
    await loginPage.login(envConfig.username, envConfig.password);
    await inventoryPage.addProductToCart(testData.product.name);
    await inventoryPage.openCart();
    await cartPage.assertLoaded();
    await cartPage.assertProductDetails(testData.product);
  });

  test('removes a product from the cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(envConfig.username, envConfig.password);
    await inventoryPage.addProductToCart(testData.product.name);
    await inventoryPage.openCart();
    await cartPage.removeProduct(testData.product.name);
    await cartPage.assertEmpty();
  });

  test('continues shopping from the cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginAndOpenCart(loginPage, inventoryPage);
    await cartPage.continueShopping();
    await inventoryPage.assertLoaded();
  });
});
