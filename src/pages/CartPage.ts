import { Page } from '@playwright/test';

export class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async assertCartPageVisible() {
    await this.page.waitForSelector('[data-test="cart-list"]');
  }

  async assertProductInCart(productName: string) {
    await this.page.waitForSelector(`[data-test="inventory-item-name"]:has-text("${productName}")`);
  }

  async continueShopping() {
    await this.page.click('[data-test="continue-shopping"]');
  }

  async proceedToCheckout() {
    await this.page.click('[data-test="checkout"]');
  }
}