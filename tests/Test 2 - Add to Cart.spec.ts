import { test, expect } from "../fixtures/fixtures";

test("User can add two products to cart", async ({ home, products, cart, cookies }) => {
  await home.navigateTo("/");
  await cookies.acceptIfVisible();  
  await home.goToProducts();

  await products.addProductToCart(0);
  await products.continueShopping();

  await products.addProductToCart(1);
  await products.continueShopping();

  await home.goToCart();

  const count = await cart.getItemsCount();

  expect(count).toBe(2);
});
