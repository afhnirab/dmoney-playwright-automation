import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../page/login';
import { User } from '../page/user';
let page: Page;
test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
});
test.afterAll(async () => {
    await page.close();
});

test("Admin can login successfully", async () => {
    await page.goto("https://dmoneyportal.roadtocareer.net/login");
    const login = new LoginPage(page);
    await login.Login("admin@dmoney.com", "1234");
    // await expect(page.getByRole('banner')).toContainText('Admin Dashboard');
    // const headerText = await page.getByText("Admin Dashboard").textContent();
    // expect(headerText).toContain("Admin Dashboard");
    await expect(page.getByText("Admin Dashboard")).toContainText("Admin Dashboard");

    // await page.getByRole("combobox").click();
    // await page.pause();
});

test("Search by user id", async () => {
    const user = new User(page);
    await user.userSearch("107320");
    await expect(page.locator('tbody')).toContainText('View');
    await page.getByRole('button', { name: 'View' }).click();
    await expect(page).toHaveURL(/.*\/users\/107320\/?/);
    // await page.pause();
});

test('Create new user', async () => {
    const user = new User(page);
    await user.createUser("Test12", "test123wsad@gmail.com", "1234", "01512123212", "123486789")
    // await page.pause();
});