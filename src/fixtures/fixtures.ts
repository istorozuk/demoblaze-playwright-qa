import { test as base, createBdd } from 'playwright-bdd';
import { BasePage, LoginPage, HomePage, ProductDetailPage, CartPage } from '../pages/index.ts';

/**
 * @see https://playwright.dev/docs/test-fixtures
 * @see https://vitalets.github.io/playwright-bdd/#/getting-started/add-fixtures
 * This file defines custom fixtures for Playwright tests.
 * It extends the base fixture to include a custom page fixture.
 */
type Fixtures = {
    basePage: BasePage;
    loginPage: LoginPage;
    homePage: HomePage;
    productDetailPage: ProductDetailPage;
    cartPage: CartPage;
}

export const test = base.extend<Fixtures>({
    basePage: async ({ page }, use) => {
        const basePage = new BasePage(page);
        await use(basePage);
    },
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    productDetailPage: async ({ page }, use) => {
        const productDetailPage = new ProductDetailPage(page);
        await use(productDetailPage);
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    }
});

export const { Given, When, Then } = createBdd(test);