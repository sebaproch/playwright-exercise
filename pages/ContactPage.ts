import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  async fillForm(name: string, email: string, subject: string, message: string) {
    await this.page.fill('[data-qa="name"]', name);
    await this.page.fill('[data-qa="email"]', email);
    await this.page.fill('[data-qa="subject"]', subject);
    await this.page.fill('[data-qa="message"]', message);
  }

  async submitForm() {
    await this.page.click('[data-qa="submit-button"]');
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.page.locator('.status').isVisible();
  }
}