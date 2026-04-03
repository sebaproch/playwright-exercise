import { Page } from "@playwright/test";

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async acceptCookies() {
    const button = this.page.locator('button:has-text("Consent")');

    if (await button.isVisible()) {
      await button.click();
    }
  }

  async navigateTo(url: string) {
    await this.page.goto(url);
    await this.acceptCookies();
  }
}
