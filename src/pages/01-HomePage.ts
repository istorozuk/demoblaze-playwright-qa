import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage {
    readonly cartButton: Locator;

    constructor(public readonly page: Page) {
        super(page);
        this.cartButton=this.page.getByRole('link', { name: 'Cart', exact: true });
    }

    async clickCategory(category: string) {
        await this.genericLink.getByText(category).click();
    }

    async selectProduct(product: string) {
        await this.genericLink.getByText(product).click();
        await this.page.waitForTimeout(2000);
    }

    async clickCartButton() {
        await this.cartButton.click();
                await this.page.waitForTimeout(2000);

    }}