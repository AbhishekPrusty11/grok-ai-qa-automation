const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutCompletePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByTestId('complete-header');
    this.message = page.getByTestId('complete-text');
  }

  /**
   * @param {{ heading: string, message: string }} confirmation
   */
  async assertOrderConfirmed(confirmation) {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await this.assertTitle('Checkout: Complete!');
    await expect(this.heading).toBeVisible();
    await expect(this.heading).toHaveText(confirmation.heading);
    await expect(this.message).toBeVisible();
    await expect(this.message).toHaveText(confirmation.message);
  }
}

module.exports = { CheckoutCompletePage };
