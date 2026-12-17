import { test, expect } from '../fixtures/basePage';


test('login to saucedemo app', async ({ loginpage }) => {
    await loginpage.open_page();
    await loginpage.loginPage("standard_user", "secret_sauce");

    await expect(loginpage.pageTitle).toHaveText("Products");
});