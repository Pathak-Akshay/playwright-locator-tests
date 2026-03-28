import { expect, test } from "@playwright/test";

test('Dynamic Controls', async ({page}) => {

    page.goto('https://practice.expandtesting.com/dynamic-controls');

    await expect(page.locator('#checkbox')).toBeVisible();

    await expect(page.getByRole('button', {name: 'Remove'})).toBeEnabled();

    await page.locator('#checkbox').click();

    await page.getByRole('button', {name: 'Remove'}).click();

    await expect(page.locator('#checkbox')).not.toBeVisible();
});