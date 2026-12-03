import { test, expect } from '@playwright/test';

const loginData = [
    // {
    //     username: 'guest',
    //     password: 'Guest@123',
    //     expected: 'Your username is invalid!'
    // },

    {
        username: 'student',
        password: 'Password123',
        expected: 'Congratulations student. You successfully logged in!'
    }

];

for (const data of loginData) {

    test(`Login test for ${data.username}`, async ({ page }) => {

        await page.goto('https://practicetestautomation.com/practice-test-login');

        await page.getByLabel('Username').fill(data.username);
        await page.getByLabel('Password').fill(data.password);
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page.getByText(data.expected)).toBeVisible();

    });

}