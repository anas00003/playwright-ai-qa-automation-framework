import { test, expect } from '../../fixtures/testFixtures';
import testData from '../../../test-data/users.json';
import { env } from '../../utils/env';

test.describe('Cart Regression Tests', () => {
  test.beforeEach(async ({ page, loginPage, productsPage }) => {
    await page.goto(env.BASE_URL);
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await productsPage.assertProductsPageVisible();
  });

  test('user can add product to cart', async ({ productsPage }) => {
    await productsPage.addProductToCart(testData.products.backpack);
    const badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe('1');
  });

  test('user can remove product from cart', async ({ productsPage }) => {
    await productsPage.addProductToCart(testData.products.backpack);
    let badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe('1');

    await productsPage.removeProductFromCart(testData.products.backpack);
    badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe('0');
  });
});