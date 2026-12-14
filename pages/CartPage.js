const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { CartLine } = require('./components/CartLine');
const { exactText, productButtonSlug } = require('../utils/product');

class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.cartItems = page.locator('.cart_item');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await this.assertTitle('Your Cart');
    await expect(this.checkoutButton).toBeVisible();
    await expect(this.checkoutButton).toBeEnabled();
  }

  async assertProductDetails(product) {
    const line = new CartLine(this.page, product.name);
    await line.assertDetails(product);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async removeProduct(productName) {
    await this.page.getByTestId(`remove-${productButtonSlug(productName)}`).click();
  }

  async assertProductRemoved(productName) {
    await expect(
      this.cartItems.filter({
        has: this.page.getByTestId('inventory-item-name').filter({ hasText: exactText(productName) }),
      })
    ).toHaveCount(0);
  }

  async assertEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
