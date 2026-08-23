import { test as base, expect, BrowserContext } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ContactPage } from '../pages/ContactPage';
import { Cookies } from '../pages/Cookies';

type UserFixture = {
  home: HomePage;
  products: ProductsPage;
  cart: CartPage;
  contact: ContactPage;
  cookies: Cookies;
};

type MyFixtures = {
  home: HomePage;
  products: ProductsPage;
  cart: CartPage;
  contact: ContactPage;
  cookies: Cookies;
  user1: UserFixture;
  user2: UserFixture;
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
   user1: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext({
      //storageState: 'auth/user1.json',
    });
    const page = await context.newPage();

    await use({
      home: new HomePage(page),
      products: new ProductsPage(page),
      cart: new CartPage(page),
      contact: new ContactPage(page),
      cookies: new Cookies(page),
    });

    await context.close();
  },

  user2: async ({ browser }, use) => {
    const context: BrowserContext = await browser.newContext({
      //storageState: 'auth/user2.json',
    });
    const page = await context.newPage();

    await use({
      home: new HomePage(page),
      products: new ProductsPage(page),
      cart: new CartPage(page),
      contact: new ContactPage(page),
      cookies: new Cookies(page),
    });

    await context.close();
  },
}); 

export { expect } from '@playwright/test';