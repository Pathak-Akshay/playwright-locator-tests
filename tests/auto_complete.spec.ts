import { test, expect } from "@playwright/test";

test('Test Auto Complete', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/autocomplete');

    await page.getByPlaceholder('Country name').fill('In');

    expect(page.locator('#countryautocomplete-list')).toBeVisible();

    await page.getByText('India').click();

    await page.getByRole('button', {name : 'Submit'}).click();

    expect(page.locator('#result')).toHaveText('You selected: India');
})