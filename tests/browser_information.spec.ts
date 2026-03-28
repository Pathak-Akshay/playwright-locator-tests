import { test, expect } from "@playwright/test";

test('Show browser information', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/my-browser');

    const showBrowser = page.locator('button', { hasText : 'Show Browser Information'});

    expect(showBrowser).toBeEnabled();

    await showBrowser.click();

    await expect(page.locator('table')).toBeVisible();

    const rows =  await page.locator('table tbody tr').all();
   
    for (const row of rows){

       const columnName = await row.locator('td').nth(0).innerText();
       const columnValue = await row.locator('td').nth(1).innerText();

       console.log(`${columnName} : ${columnValue}`);
    } 
}) 