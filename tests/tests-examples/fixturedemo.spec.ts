import { test } from '@playwright/test'

test('test1', async ({ page }) => {
    console.log("this is test1");
    await page.goto('https://playwright.dev');
});
test('test2', async ({ page }) => {
    console.log("this is test2");
    await page.goto('https://www.saucedemo.com');
});