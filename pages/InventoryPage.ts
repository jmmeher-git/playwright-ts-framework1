import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly addToCart: Locator;
    readonly cartItems: Locator;

    constructor(page: Page){
        this.page = page;
        this.addToCart = page.locator("#add-to-cart-sauce-labs-backpack");
        this.cartItems = page.locator(".shopping_cart_link");
    }

    async addItems(){
        await this.addToCart.click();
        await this.cartItems.click();
    }
}