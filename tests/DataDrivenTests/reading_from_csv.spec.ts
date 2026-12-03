import { test, expect } from '@playwright/test';
import { readCsvData } from './utils/csvReader';

const data = readCsvData('./data/loginDetails.csv');

data.forEach(({ username, password }) => 
{
    test(`Login test (CSV) - ${username}`, async ({ page }) => 
    {
        await page.goto('https://practicetestautomation.com/practice-test-login');
        await page.fill('#username', username);
        await page.fill('#password', password);
        await page.click('#submit');        
        await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible();
    });

});
