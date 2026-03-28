import { test, expect } from "@playwright/test";

test('Test Key Presses', async ({page}) => {

    const key = 'A';

    await page.goto('https://practice.expandtesting.com/key-presses');

    await page.keyboard.press(key);

    expect(page.locator('#result')).toHaveText(`You entered: ${key}`);
})