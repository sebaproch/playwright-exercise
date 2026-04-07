import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class HomePage extends BasePage {
  readonly productsLink: Locator;
  readonly contactLink: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.productsLink = page.getByRole("link", { name: /products/i });
    this.contactLink = page.getByRole("link", { name: /contact/i });
    this.cartLink = page.getByRole("link", { name: /cart/i });
  }

  async goToProducts() {
    await this.productsLink.click();
  }

  async goToContact() {
    await this.contactLink.click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}