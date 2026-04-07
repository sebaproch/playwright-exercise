import { test, expect } from "../fixtures/fixtures";

test('Product search for "Dress"', async ({ home, products, cookies }) => {
  await home.navigateTo("/");
  await cookies.acceptIfVisible();
  await home.goToProducts();

  await products.searchProduct("Dress");

  const titles = await products.getProductTitles();

  expect(titles.length).toBeGreaterThan(0);

  for (const title of titles) {
    expect(title).toMatch(/dress/i);
  }
});
