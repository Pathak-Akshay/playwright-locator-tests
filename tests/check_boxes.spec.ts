import { test, expect } from "@playwright/test";

test('Test checkboxes', async ({page}) =>{

    await page.goto('https://practice.expandtesting.com/checkboxes');

    await page.getByRole('checkbox', {name : 'Checkbox 1'}).check();

    await page.getByRole('checkbox', {name : 'Checkbox 2'}).check();

    expect(page.getByRole('checkbox', {name : "Checkbox 1"}).isChecked());

    expect(page.getByRole('checkbox', {name : "Checkbox 2"}).isChecked());

})