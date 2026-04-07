import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class CartPage extends BasePage {
  readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator(".cart_info tbody tr");
  }

  async getItemsCount(): Promise<number> {
    return this.cartItems.count();
  }
}