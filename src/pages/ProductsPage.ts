import { Page } from '@playwright/test';

export class ProductsPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async assertProductsPageVisible() {
    await this.page.waitForSelector('.inventory_list');
  }

  async addProductToCart(productName: string) {
    const productSelector = `[data-test="add-to-cart-${productName.toLowerCase().replace(' ', '-')}"]`;
    await this.page.click(productSelector);
  }

  async removeProductFromCart(productName: string) {
    const productSelector = `[data-test="remove-${productName.toLowerCase().replace(' ', '-')}"]`;
    await this.page.click(productSelector);
  }

  async goToCart() {
    await this.page.click('[data-test="shopping-cart-link"]');
  }

  async openMenu() {
    await this.page.click('[data-test="open-menu"]');
  }

  async logout() {
    await this.openMenu();
    await this.page.click('[data-test="logout-sidebar-link"]');
  }

  async getCartBadgeCount() {
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    return (await badge.isVisible()) ? await badge.textContent() : '0';
  }
}