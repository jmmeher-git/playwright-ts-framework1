import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameField: Locator;
    readonly password: Locator;
    readonly login_button: Locator;
    readonly pageTitle: Locator;
    // readonly errorMessage: Locator;

constructor(page: Page){
    this.page = page;
    this.usernameField = page.locator("#user-name");
    this.password = page.locator("#password");
    this.login_button = page.locator("#login-button");
    this.pageTitle = page.locator(".title");
    // this.errorMessage = page.locator("#message");
}

async navigate() {
    await this.page.goto(process.env.BASE_URL!);
}

async loginPage(username: string, password: string) {
    await this.usernameField.fill(username);
    await this.password.fill(password);
    await this.login_button.click();    
}
}