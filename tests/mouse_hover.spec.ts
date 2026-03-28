import { test, expect } from "@playwright/test";

test('Top level items are visible', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/jqueryui/menu');

    expect(page.getByRole('menu')).toBeVisible();

    expect(page.locator('#ui-id-1')).toBeDisabled();
});

test('Test hover', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/jqueryui/menu');

    await page.locator('#ui-id-2').hover();

    expect(page.locator('#ui-id-4')).toBeVisible();

    await page.waitForTimeout(5000);

    await page.getByText('Downloads').hover();

    expect(page.getByText('PDF')).toBeVisible();
});