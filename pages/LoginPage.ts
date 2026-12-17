import { Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;
    readonly pageTitle: Locator;

constructor(page: Page) {
    this.page = page;
    // this.usernameField = page.locator("#user-name");
    this.usernameField = page.getByRole("textbox", { name: 'Username'});
    // this.passwordField = page.locator("#password");
    this.passwordField = page.getByPlaceholder("Password");
    // this.loginButton = page.locator("#login-button");
    this.loginButton = page.getByText("Login");
    this.pageTitle = page.locator(".title");
}

async open_page() {
    this.page.goto(process.env.BASE_URL!);
}

async loginPage(username: string, password: string){
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click(); 
    }

}