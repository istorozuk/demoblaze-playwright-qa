import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class CartPage extends BasePage {
    readonly productCell: Locator;
    readonly placeOrderButton: Locator;
    readonly nameTextBox: Locator;
    readonly countryTextBox: Locator;
    readonly cityTextBox: Locator;
    readonly creditCardTextBox: Locator;
    readonly monthTextBox: Locator;
    readonly yearTextBox: Locator;
    readonly purchaseButton: Locator;
    readonly successfulHeading: Locator;
    readonly okButton: Locator;

    readonly _URLDeleteCartService: string;

    constructor(public readonly page: Page) {
        
        super(page);
        this.productCell=this.page.getByRole('cell');
        this.placeOrderButton=this.page.getByRole('button', { name: 'Place Order' });
        this.nameTextBox=this.page.getByRole('textbox', { name: 'Name:' });
        this.countryTextBox=this.page.getByRole('textbox', { name: 'Country:' });
        this.cityTextBox=this.page.getByRole('textbox', { name: 'City:' });
        this.creditCardTextBox=this.page.getByRole('textbox', { name: 'Credit Card:' });
        this.monthTextBox=this.page.getByRole('textbox', { name: 'Month:' });
        this.yearTextBox=this.page.getByRole('textbox', { name: 'Year:' });
        this.purchaseButton=this.page.getByRole('button', { name: 'Purchase' });
        this.successfulHeading=this.page.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.okButton=this.page.getByRole('button', { name: 'OK' });
        this._URLDeleteCartService='/deletecart';
    }

    async verifyProductInCart(product: string) {
        await expect(this.productCell.getByText(product)).toBeVisible();
    }

    async clickPlaceOrderButton() {
        await this.placeOrderButton.click();
    }

    async fillName(name: string) {
        await this.nameTextBox.fill(name);
    }

    async fillCountry(country: string) {
        await this.countryTextBox.fill(country);
    }

    async fillCity(city: string) {
        await this.cityTextBox.fill(city);
    }

    async fillCreditCard(creditCard: string) {
        await this.creditCardTextBox.fill(creditCard);
    }

    async fillMonthAndYear(month: string, year: string) {
        await this.monthTextBox.fill(month);
        await this.yearTextBox.fill(year);
    }

    async confirmPurchase() {
        await super.waitForService(this._URLDeleteCartService, 'POST', async () => {
            await this.purchaseButton.click();
        });
    }

    async verifyPurchaseSuccess() {
        await expect(this.successfulHeading).toBeVisible();
        await this.okButton.click();
        await expect(this.successfulHeading).not.toBeVisible();
    }
}