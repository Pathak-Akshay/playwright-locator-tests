import { test, expect } from "@playwright/test";

test.describe('Javascript Dialogs handling', () => {

    test.beforeEach(async ({page}) => {

        await page.goto('https://practice.expandtesting.com/js-dialogs');

        await expect(page.getByRole('button', {name : 'Js Alert'})).toBeVisible();
    });

    test('Test to handle alert', async ({page}) => {

     page.on('dialog', async dialog => {

        expect(dialog.type()).toBe('alert');

        console.log('Alert message : ', dialog.message());

        expect(dialog.message()).toBe('I am a Js Alert');

        await dialog.accept();
     });

     await page.getByRole('button', {name : 'Js Alert'}).click();

     await expect(page.locator('#dialog-response')).toHaveText('OK');
});

test('Test to handle Js Confirm -> accept(OK) and verify', async ({page}) => {

     page.on('dialog', async dialog => {

        expect(dialog.type()).toBe('confirm');

        console.log('Alert message : ', dialog.message());

        expect(dialog.message()).toBe('I am a Js Confirm');

        await dialog.accept();
     });

     await page.getByRole('button', {name : 'Js Confirm'}).click();

     await expect(page.locator('#dialog-response')).toHaveText('Ok');
});

test('Test to handle Js Confirm -> dismiss(Cancel) and verify', async ({page}) => {

     page.on('dialog', async dialog => {

        expect(dialog.type()).toBe('confirm');

        console.log('Alert message : ', dialog.message());

        expect(dialog.message()).toBe('I am a Js Confirm');

        await dialog.dismiss();
     });

     await page.getByRole('button', {name : 'Js Confirm'}).click();

     await expect(page.locator('#dialog-response')).toHaveText('Cancel');
});

test('Test to handle Js Prompt -> enter text and accept', async ({page}) => {

    const expectedText = 'Playwright is awesome';

     page.on('dialog', async dialog => {

        expect(dialog.type()).toBe('prompt');

        console.log('Prompt message : ', dialog.message());

        expect(dialog.message()).toBe('I am a Js prompt');

        expect(dialog.defaultValue()).toBe('');

        await dialog.accept(expectedText);
     });

     await page.getByRole('button', {name : 'Js Prompt'}).click();

     await expect(page.locator('#dialog-response')).toHaveText(expectedText);
});

test('Test to handle Js Prompt -> cancel(no input) and verify', async ({page}) => {

     page.on('dialog', async dialog => {

        expect(dialog.type()).toBe('prompt');

        console.log('Prompt message : ', dialog.message());

        expect(dialog.message()).toBe('I am a Js prompt');

        expect(dialog.defaultValue()).toBe('');

        await dialog.dismiss();
     });

     await page.getByRole('button', {name : 'Js Prompt'}).click();

     await expect(page.locator('#dialog-response')).toHaveText('');
});
})