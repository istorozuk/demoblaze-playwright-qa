import { Page, Locator, expect, Response } from "@playwright/test";

export class BasePage {
    readonly _URL: string;
    readonly genericLink: Locator;
    readonly genericHeading: Locator;

    constructor(public readonly page: Page) {
        this._URL = '/';
        this.genericLink=this.page.getByRole('link');
        this.genericHeading=this.page.getByRole('heading');
    }

    async goto() {
        await this.page.goto(this._URL);
    }

    //Método para esperar servicios genérico - WAIT FOR RESPONSE
    async waitForService(serviceUrl: string, method: 'GET' | 'POST', action: () => Promise<void>,timeout: number = 60000) {
        const [response] = await Promise.all([
            // Inicia la espera del servicio antes de la acción
            this.page.waitForResponse(res =>
                res.url().includes(serviceUrl) &&
                res.request().method() === method &&
                res.ok(),
                 { timeout }
            ),
            // Ejecuta la acción que dispara el servicio
            action()
        ]);
        return response;
    }
}