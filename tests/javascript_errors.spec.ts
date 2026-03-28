import { test, expect } from "@playwright/test";

test('page should have no Js errors', async ({page}) => {

    const errors: any[] = [];

    page.on('pageerror', error => {

        console.error(`Uncaught exception : ${error.message}` );
        errors.push(error);
    });

    await page.goto('https://practice.expandtesting.com/javascript-error');

    expect(errors).toHaveLength(0);
})