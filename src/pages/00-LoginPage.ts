import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class LoginPage extends BasePage {
    readonly _URL: string = '/';
    readonly loginButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButtonPopup: Locator;
    readonly logoutButton: Locator;

    constructor(public readonly page: Page) {
        super(page);
        this.loginButton = this.page.getByRole('link', { name: 'Log in' });
        this.usernameInput = this.page.locator('#loginusername');
        this.passwordInput = this.page.locator('#loginpassword');
        this.loginButtonPopup = this.page.getByRole('button', { name: 'Log in' });
        this.logoutButton = this.page.getByRole('link', { name: 'Log out' });
    }

    async visit() {
        await this.page.goto(this._URL);
    }

    async clickLoginButton() {
        await this.loginButton.click();
        await this.page.waitForTimeout(10000);
    }

    async completeUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async completePassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButtonPopup() {
        await this.loginButtonPopup.click();
    }

    async validateLoginSuccess() {
        await expect(this.logoutButton).toBeVisible();
    }

    async clickLogoutButton() {
        await this.logoutButton.click();
    }

    async validateLogoutSuccess() {
        await expect(this.loginButton).toBeVisible();
    }
}