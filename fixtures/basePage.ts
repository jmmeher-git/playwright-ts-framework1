import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type myFixture = {
    loginpage: LoginPage;
};

export const test = base.extend<myFixture> ({
    loginpage: async ({ page }, use) => {
        await use(new LoginPage(page));
    }
});

export { expect } from '@playwright/test';