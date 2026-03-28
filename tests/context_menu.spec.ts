import { test, expect } from "@playwright/test";

test('Test context menu', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/context-menu');

    page.on('dialog', dialog => {

        expect(dialog.message()).toBe('You selected a context menu');

        dialog.accept();
    })

    await page.locator('#hot-spot').click({button : 'right'});
})