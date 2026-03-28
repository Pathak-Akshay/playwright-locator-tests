import { expect, test } from "@playwright/test";

test('Multiple windows test', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/windows')

    expect(page.getByRole('heading', 
        { name: 'Opening a new window page for Automation Testing Practice'})).toBeVisible()

    const [newPage] = await Promise.all([
       page.waitForEvent('popup'),
       page.getByRole('link', {name: 'Click Here'}).click(),
    ])

    await newPage.waitForLoadState('domcontentloaded')

    await expect(newPage.getByRole('heading', {name: /New Window/i})).toBeVisible();
    await expect(newPage).toHaveURL('https://practice.expandtesting.com/windows/new')

    await newPage.close()
});