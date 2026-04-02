import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  async getNumberOfItemsInCart(): Promise<number> {
    return await this.page.locator('.cart_info tbody tr').count();
  }
}