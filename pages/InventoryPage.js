const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { exactText, productButtonSlug } = require('../utils/product');

class InventoryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product_sort_container');
  }

  productCard(productName) {
    return this.inventoryItems.filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: exactText(productName) }),
    });
  }

  addToCartButton(productName) {
    return this.page.getByTestId(`add-to-cart-${productButtonSlug(productName)}`);
  }

  removeButton(productName) {
    return this.page.getByTestId(`remove-${productButtonSlug(productName)}`);
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await this.assertTitle('Products');
  }

  async assertCatalogDisplayed() {
    await expect(this.inventoryList).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
    expect(await this.inventoryItems.count(), 'The inventory page should list products.').toBeGreaterThan(0);
  }

  async assertProductDetails(product) {
    const card = this.productCard(product.name);
    await expect(card, `Product "${product.name}" should be listed.`).toBeVisible();
    await expect(card.getByTestId('inventory-item-name')).toHaveText(product.name);
    await expect(card.getByTestId('inventory-item-desc')).toHaveText(product.description);
    await expect(card.getByTestId('inventory-item-price')).toHaveText(product.price);
    await expect(this.addToCartButton(product.name)).toBeVisible();
    await expect(this.addToCartButton(product.name)).toBeEnabled();
  }

  async addProductToCart(productName) {
    await this.addToCartButton(productName).click();
  }

  async removeProductFromCart(productName) {
    await this.removeButton(productName).click();
  }

  async assertProductAddedToCart(product) {
    await expect(this.removeButton(product.name)).toBeVisible();
    await expect(this.addToCartButton(product.name)).toHaveCount(0);
    await expect(this.cartBadge).toBeVisible();
    await expect(this.cartBadge).toHaveText(String(product.quantity));
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async assertSortedNames(expectedNames) {
    await expect(this.page.getByTestId('inventory-item-name')).toHaveText(expectedNames);
  }

  async assertSortedPrices(expectedPrices) {
    await expect(this.page.getByTestId('inventory-item-price')).toHaveText(expectedPrices);
  }
}

module.exports = { InventoryPage };
