import { test, expect } from '../../fixtures/testFixtures';
import testData from '../../../test-data/users.json';
import { env } from '../../utils/env';

test.describe('Checkout Regression Tests', () => {
  test.beforeEach(async ({ page, loginPage, productsPage }) => {
    await page.goto(env.BASE_URL);
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await productsPage.assertProductsPageVisible();
  });

  test('user can complete checkout with product', async ({ productsPage, cartPage, checkoutPage }) => {
    await productsPage.addProductToCart(testData.products.backpack);
    await productsPage.goToCart();
    await cartPage.assertCartPageVisible();
    await cartPage.assertProductInCart(testData.products.backpack);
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
});