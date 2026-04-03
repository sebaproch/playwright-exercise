import { expect } from "../fixtures/fixtures";
import { BasePage } from "./BasePage";

export class ContactPage extends BasePage {
  async fillForm(
    name: string,
    email: string,
    subject: string,
    message: string,
  ) {
    await this.page.fill('[data-qa="name"]', name);
    await this.page.fill('[data-qa="email"]', email);
    await this.page.fill('[data-qa="subject"]', subject);
    await this.page.fill('[data-qa="message"]', message);
  }

  async submitForm() {
    const button = this.page.locator('[data-qa="submit-button"]');
    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeVisible();
    await button.click({ force: true });
  }

  async expectSuccessMessage() {
    const message = this.page.locator(".status");
    await message.waitFor({ state: "visible", timeout: 10000 });
    await expect(message).toContainText("Success");
  }
}
