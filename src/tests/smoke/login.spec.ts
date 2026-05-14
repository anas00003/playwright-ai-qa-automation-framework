import { test, expect } from '../../fixtures/testFixtures';
import testData from '../../../test-data/users.json';
import { env } from '../../utils/env';

test.describe('Login Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(env.BASE_URL);
  });

  test('valid user can login successfully', async ({ loginPage, productsPage }) => {
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await productsPage.assertProductsPageVisible();
  });

  test('invalid user sees error message', async ({ loginPage }) => {
    await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Epic sadface');
  });
});