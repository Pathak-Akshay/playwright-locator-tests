import { test, expect } from "@playwright/test";

test('Infinite Scroll', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/infinite-scroll');

    while(!(await page.locator('text="End of results"').isVisible())){

        await page.mouse.wheel(0,600); // scroll down

        await page.waitForTimeout(1000); // Add a wait to allow new content to load
    }
})