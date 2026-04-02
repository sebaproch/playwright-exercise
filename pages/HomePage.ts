import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  async goToProducts() {
    await this.page.click('a[href="/products"]');
  }

  async goToContact() {
    await this.page.click('a[href="/contact_us"]');
  }

  async goToCart() {
    await this.page.click('a[href="/view_cart"]');
  }
}