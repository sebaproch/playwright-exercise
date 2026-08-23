import { test, expect } from "../fixtures/fixtures";

test('Product search for "Dress"', async ({ home, products, cookies }) => {
  await home.navigateTo("/");
  await cookies.acceptIfVisible();
  await home.goToProducts();

  await products.searchProduct("Dress");

  const titles = await products.getProductTitles();

  expect(titles.length).toBeGreaterThan(0);

  // for (const title of titles) {
  //   expect(title).toMatch(/dress/i);
  // }
  expect(titles.some(title => /dress/i.test(title))).toBeTruthy();
});
test('Users interact simultaneously', async ({ user1, user2 }) => {
  await Promise.all([
    user1.home.navigateTo("/"),
    user2.home.navigateTo("/"),
  ]);

  await Promise.all([
    user1.cookies.acceptIfVisible(),
    user2.cookies.acceptIfVisible(),
  ]);

  await Promise.all([
    user1.home.goToProducts(),
    user2.home.goToProducts(),
  ]);

  await Promise.all([
    user1.products.searchProduct("Dress"),
    user2.products.searchProduct("Dress"),
  ]);

  const [titles1, titles2] = await Promise.all([
    user1.products.getProductTitles(),
    user2.products.getProductTitles(),
  ]);

  expect(titles1.length).toBeGreaterThan(0);
  expect(titles1.some(title => /dress/i.test(title))).toBeTruthy();

  expect(titles2.length).toBeGreaterThan(0);
  expect(titles2.some(title => /dress/i.test(title))).toBeTruthy();
});