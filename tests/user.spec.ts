import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../page/login';
import { getLastUser } from '../utils/utils';

test("User login with valid creds", { tag: "@smoke" }, async ({ page }) => {
    await page.goto("https://dmoneyportal.roadtocareer.net/login");
    const login = new LoginPage(page);
    const userData = getLastUser("./resources/users.json");
    await login.Login(userData.email, userData.password);
})