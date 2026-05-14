import { Page } from '@playwright/test';

export class CheckoutPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('[data-test="firstName"]', firstName);
    await this.page.fill('[data-test="lastName"]', lastName);
    await this.page.fill('[data-test="postalCode"]', postalCode);
  }

  async continueCheckout() {
    await this.page.click('[data-test="continue"]');
  }

  async finishOrder() {
    await this.page.click('[data-test="finish"]');
  }

  async assertCheckoutComplete() {
    await this.page.waitForSelector('[data-test="checkout-complete-container"]');
  }

  async assertOrderSuccessMessageVisible() {
    await this.page.waitForSelector('[data-test="complete-header"]:has-text("Thank you for your order!")');
  }
}