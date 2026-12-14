const { expect } = require('@playwright/test');

class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
  }

  async assertTitle(text) {
    await expect(this.title).toHaveText(text);
  }
}

module.exports = { BasePage };
