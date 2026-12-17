import { Page, Locator } from '@playwright/test';
import userdata from '../test-data/login_data.json';

export class CheckoutPage {
    readonly page: Page;
    readonly checkoutPage_btn: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly itemName: Locator;
    readonly finishButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutPage_btn = page.locator("#checkout");
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueButton = page.locator("#continue");
        this.itemName = page.locator(".inventory_item_name");
        this.finishButton = page.locator("#finish");
    }

    async checkoutpage() {
        await this.checkoutPage_btn.click();
        await this.firstName.fill(userdata["firstname"]);
        await this.lastName.fill(userdata["lastname"]);
        await this.postalCode.fill(userdata["postalcode"]);
        await this.continueButton.click();
    }
}