import { test, expect } from '@playwright/test';
import loginData from './data/loginData.json';

(loginData as Array<{ username: string; password: string }>).forEach(({ username, password }) => 
    {
        test(`Login test (JSON) - ${username}`, async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login');
        await page.fill('#username', username);
        await page.fill('#password', password);
        await page.click('#submit');
        
        await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible();
    });
});