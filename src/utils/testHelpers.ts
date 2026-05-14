import { Page } from '@playwright/test';

export class TestHelpers {
  static async waitForPageLoad(page: Page) {
    await page.waitForLoadState('networkidle');
  }

  static async takeScreenshotOnFailure(page: Page, testName: string) {
    // Playwright handles screenshots automatically on failure
    // This is a placeholder for custom screenshot logic if needed
  }

  static generateRandomString(length: number = 8): string {
    return Math.random().toString(36).substring(2, length + 2);
  }

  static generateRandomEmail(): string {
    return `test${this.generateRandomString()}@example.com`;
  }
}