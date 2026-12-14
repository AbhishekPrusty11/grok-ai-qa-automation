const { expect } = require('@playwright/test');
const { exactText } = require('../../utils/product');

class CartLine {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} productName
   */
  constructor(page, productName) {
    this.root = page.locator('.cart_item').filter({
      has: page.getByTestId('inventory-item-name').filter({ hasText: exactText(productName) }),
    });
    this.name = this.root.getByTestId('inventory-item-name');
    this.description = this.root.getByTestId('inventory-item-desc');
    this.price = this.root.getByTestId('inventory-item-price');
    this.quantity = this.root.locator('.cart_quantity');
  }

  async assertDetails(product) {
    await expect(this.root).toBeVisible();
    await expect(this.name).toHaveText(product.name);
    await expect(this.description).toHaveText(product.description);
    await expect(this.quantity).toHaveText(String(product.quantity));
    await expect(this.price).toHaveText(product.price);
  }
}

module.exports = { CartLine };
