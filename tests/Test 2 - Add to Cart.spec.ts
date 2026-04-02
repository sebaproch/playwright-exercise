import { test, expect } from    '../fixtures/fixtures';

test('Add two products to cart', async ({ home, products, cart }) => {
  await home.navigateTo('/');
  await home.goToProducts();

  await products.addFirstTwoProductsToCart();

  await home.goToCart();

  const count = await cart.getNumberOfItemsInCart();

  expect(count).toBe(2);
});