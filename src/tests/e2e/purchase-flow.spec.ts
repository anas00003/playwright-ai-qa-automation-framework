import { test, expect } from '../../fixtures/testFixtures';
import testData from '../../../test-data/users.json';
import { env } from '../../utils/env';

test.describe('Purchase Flow E2E Tests', () => {
  test('complete purchase flow from login to order confirmation', async ({ page, loginPage, productsPage, cartPage, checkoutPage }) => {
    await page.goto(env.BASE_URL);
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await productsPage.assertProductsPageVisible();

    await productsPage.addProductToCart(testData.products.backpack);
    await productsPage.addProductToCart(testData.products.bikeLight);
    expect(await productsPage.getCartBadgeCount()).toBe('2');

    await productsPage.goToCart();
    await cartPage.assertCartPageVisible();
    await cartPage.assertProductInCart(testData.products.backpack);
    await cartPage.assertProductInCart(testData.products.bikeLight);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInformation(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.finishOrder();
    await checkoutPage.assertCheckoutComplete();
    await checkoutPage.assertOrderSuccessMessageVisible();
  });

  test('login, add multiple products, checkout, logout', async ({ page, loginPage, productsPage, cartPage, checkoutPage }) => {
    await page.goto(env.BASE_URL);
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await productsPage.assertProductsPageVisible();

    await productsPage.addProductToCart(testData.products.backpack);
    await productsPage.addProductToCart(testData.products.bikeLight);

    await productsPage.goToCart();
    await cartPage.assertCartPageVisible();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInformation(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.finishOrder();
    await checkoutPage.assertCheckoutComplete();

    await productsPage.logout();
    await loginPage.assertLoginPageVisible();
  });
});