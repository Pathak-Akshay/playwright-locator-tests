import { test, expect } from "@playwright/test";

test('Check CPU Load for Chrome', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/dynamic-table');

    await page.locator('table').waitFor({state : 'visible', timeout : 10000});

    const headersLocator = page.locator('table thead tr th');
    const headers = await headersLocator.allInnerTexts();

    const cleanHeaders = headers.map(h => h.trim());

    console.log('Current Headers : ', cleanHeaders);

    const nameColumnIndex = cleanHeaders.indexOf('Name');
    const cpuColumnIndex = cleanHeaders.indexOf('CPU');

    if (nameColumnIndex === -1 || cpuColumnIndex === -1){

        throw new Error ('Required columns "Name" or "CPU" not found');
    } 

    console.log(`Name column is at ${nameColumnIndex+1} position`);
    console.log(`CPU column is at ${cpuColumnIndex+1} position`);

    const chromeRow = page.locator('table tbody tr').filter({hasText : 'Chrome'});

    await expect(chromeRow).toHaveCount(1);

    const cpuCell = chromeRow.locator('td').nth(cpuColumnIndex);
    const cpuValue = (await cpuCell.innerText()).trim();

    console.log(`Chrome CPU Load : ${cpuValue}`);

    const labelLocator = page.locator('#chrome-cpu');
    await expect(labelLocator).toBeVisible();

    const labelText = await labelLocator.innerText();
    const labelCPU = labelText.replace("Chrome CPU:", '').trim();

    console.log(labelCPU);

    expect(cpuValue).toBe(labelCPU);

})