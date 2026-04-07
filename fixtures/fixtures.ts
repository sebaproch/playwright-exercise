import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ContactPage } from '../pages/ContactPage';
import { Cookies } from '../pages/Cookies';

type MyFixtures = {
  home: HomePage;
  products: ProductsPage;
  cart: CartPage;
  contact: ContactPage;
  cookies: Cookies;
};

export const test = base.extend<MyFixtures>({
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  products: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cart: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  contact: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  cookies: async ({ page }, use) => {
    await use(new Cookies(page)); 
  },
}); 

export { expect } from '@playwright/test';