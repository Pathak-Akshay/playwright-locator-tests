import { test, expect } from "@playwright/test";

test('Test dropdowns', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/dropdown');

    await page.locator('#dropdown').selectOption({label : 'Option 1'});

    expect(page.locator('#dropdown')).toHaveValue('1');

    await page.locator('#elementsPerPageSelect').selectOption({value : '20'});

    expect(page.locator('#elementsPerPageSelect')).toHaveValue('20');

    await page.locator('#country').selectOption({label : 'India'});

    expect(page.locator('#country')).toHaveValue('IN');
});