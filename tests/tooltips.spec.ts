import { expect,test } from "@playwright/test";

test('Check tooltips', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/tooltips');

    await page.getByRole('button', {name: 'Tooltip on top'}).hover();

    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('Tooltip on top');
})