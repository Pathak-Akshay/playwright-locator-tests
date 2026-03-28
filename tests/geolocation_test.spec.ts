// https://timdeschryver.dev/blog/using-geolocation-in-playwright-tests

import { test, expect } from "@playwright/test";

test("User's location is shown", async ({ page, context}) => {

    const coords = { latitude: 50.9245541, longitude: 5.2435062 };

    await context.setGeolocation(coords);

    await page.goto('https://practice.expandtesting.com/geolocation');

    await page.locator('#geoBtn').click();

    expect(page.locator('#lat-value')).toBeVisible();

    expect(page.locator('#lat-value')).toHaveText('50.9245541');

    expect(page.locator('#lon-value')).toHaveText('5.2435062');

})