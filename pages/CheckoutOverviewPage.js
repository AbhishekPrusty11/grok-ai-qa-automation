const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { CartLine } = require('./components/CartLine');
const { toCents } = require('../utils/currency');

class CheckoutOverviewPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.paymentInformation = page.getByTestId('payment-info-value');
    this.shippingInformation = page.getByTestId('shipping-info-value');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await this.assertTitle('Checkout: Overview');
  }

  /**
   * @param {{ name: string, description: string, quantity: number, price: string }} product
   * @param {{ information: string, shipping: string }} payment
   */
  async assertOrderSummary(product, payment) {
    const line = new CartLine(this.page, product.name);
    await line.assertDetails(product);

    await expect(this.paymentInformation).toBeVisible();
    await expect(this.paymentInformation).toHaveText(payment.information);
    await expect(this.shippingInformation).toBeVisible();
    await expect(this.shippingInformation).toHaveText(payment.shipping);
    await expect(this.itemTotal).toContainText('Item total:');
    await expect(this.tax).toContainText('Tax:');
    await expect(this.total).toContainText('Total:');

    const itemTotalCents = toCents(await this.itemTotal.innerText());
    const taxCents = toCents(await this.tax.innerText());
    const totalCents = toCents(await this.total.innerText());
    const expectedItemCents = toCents(product.price) * product.quantity;

    expect(itemTotalCents, 'Item total must match the sum of the selected product prices.').toBe(expectedItemCents);
    expect(taxCents, 'Tax must be displayed on the order summary.').toBeGreaterThan(0);
    expect(totalCents, 'Final order total must equal the item total plus tax.').toBe(itemTotalCents + taxCents);

    if (product.tax) {
      expect(taxCents, 'Tax must match the expected SauceDemo tax.').toBe(toCents(product.tax));
    }
    if (product.total) {
      expect(totalCents, 'Final order total must match the expected total.').toBe(toCents(product.total));
    }

    await expect(this.finishButton).toBeEnabled();
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutOverviewPage };
