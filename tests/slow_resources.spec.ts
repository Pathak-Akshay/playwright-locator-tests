import { test, expect } from "@playwright/test";

test('Test to wait for slow resources', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/slow', 
        {waitUntil : 'networkidle'}
    );

    expect(page.locator('#result')).
    toHaveText('The slow task has finished. Thanks for waiting!');
})