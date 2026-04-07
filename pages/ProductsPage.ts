import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productItems: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByPlaceholder("Search Product");
    this.searchButton = page.locator("#submit_search"); 
    this.productItems = page.locator(".product-image-wrapper");
    this.continueButton = page.getByRole("button", { name: /continue/i });
  }

  async searchProduct(name: string) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async getProductTitles(): Promise<string[]> {
    const titles = this.page.locator(".productinfo p");
    return titles.allTextContents();
  }

  async addProductToCart(index: number) {
    const product = this.productItems.nth(index);

    await product.hover();
    await product.getByText("Add to cart").first().click();
  }

  async continueShopping() {
    await this.continueButton.click();
  }
}
