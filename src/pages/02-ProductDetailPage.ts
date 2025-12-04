import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class ProductDetailPage extends BasePage {
    readonly addToCartButton: Locator;
    readonly priceHeading: Locator;
    readonly _URLAddToCartService: string;

    constructor(public readonly page: Page) {
        super(page);
        this.addToCartButton=this.page.getByRole('link', { name: 'Add to cart' });
        this.priceHeading=this.page.getByRole('heading', { name: /^\$/ });
        this._URLAddToCartService='/addtocart';
    }

    async validateProductDetailPage(product:string){
        await expect(this.page.getByRole('heading', { name: product })).toBeVisible();
    }

    async addToCart() {
        await super.waitForService(this._URLAddToCartService, 'POST', async () => {
            await this.addToCartButton.click();
        });
    }

    async getProductPrice(){
        const price = await this.priceHeading.textContent();
        console.log(`Product price is: ${price}`);
    }
}
