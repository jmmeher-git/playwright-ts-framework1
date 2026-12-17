// import { test, expect } from '@playwright/test';
import { test, expect } from '../fixtures/basePage1';
import userdata from '../test-data/login_data.json';

test('login to saucedemo app', async ({ loginPage }) => {
    // const loginpage = new LoginPage(page);
    await loginPage.navigate();
    // await loginPage.loginPage(userdata["username"], userdata["password"]);
    await loginPage.loginPage(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    await expect(loginPage.pageTitle).toHaveText("Products");
});

test('verify inventory page', async ({ loginPage, inventoryPage }) => {
    await loginPage.navigate();
    await loginPage.loginPage(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    await inventoryPage.addItems();
});

test('e2e submission', async ({ loginPage, inventoryPage, checkoutPage}) => {
    await loginPage.navigate();
    await loginPage.loginPage(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    await inventoryPage.addItems();
    await checkoutPage.checkoutpage();
})
