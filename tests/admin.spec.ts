import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../page/login';
import { User } from '../page/user';
import { UserModel } from '../models/user.model';
import { faker } from '@faker-js/faker';
import { generateRandomNumber, saveJsonData } from '../utils/utils';

let page: Page;
test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
});
test.afterAll(async () => {
    await page.close();
});

test.describe.serial(async () => {
    test("Admin can login successfully", { tag: "@smoke" }, async () => {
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

    test('Create new user', { tag: "@smoke" }, async () => {
        const user = new User(page);
        const userData: UserModel = {
            fullName: faker.person.fullName(),
            email: `testUser${generateRandomNumber(1000, 9999)}@gmail.com`,
            password: "1234",
            phoneNumber: `0177${generateRandomNumber(1000000, 9999999)}`,
            nid: "2356458795314"
        }
        await user.createUser(userData);
        // await page.pause();
        saveJsonData(userData, "resources/users.json")
    });
})

