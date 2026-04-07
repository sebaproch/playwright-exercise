import { Page, Locator } from "@playwright/test";

export class Cookies {
  private acceptButton: Locator;

  constructor(private page: Page) {
    this.acceptButton = page.getByRole("button", { name: /consent/i });
  }

  async acceptIfVisible() {
  try {
    await this.acceptButton.click({ timeout: 3000 });
  } catch (e) {
    // Cookie banner not present – ignore
  }
}
}