import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  async searchProduct(product: string) {
    await this.page.fill("#search_product", product);
    await this.page.click("#submit_search");
  }

  async getProductTitles(): Promise<string[]> {
    return this.page.locator(".productinfo p").allTextContents();
  }

  async addFirstTwoProductsToCart() {
    const products = this.page.locator(".product-image-wrapper");

    for (let i = 0; i < 2; i++) {
      await products.nth(i).hover();
      await products
        .nth(i)
        .locator('a:has-text("Add to cart")')
        .first()
        .click();
      await this.page.click('button:has-text("Continue Shopping")');
    }
  }
}
