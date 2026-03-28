import { test, expect } from '@playwright/test';

test('should login successfully', async ({ page }) => {

    await page.goto('https://mock-app.com/login');

    await page.locator('#username').fill('user_name');

    await page.locator('#password').fill('password');

    await page.locator('.login-btn').click();

    await expect(page.locator('.dashboard-widget'))
    .toBeVisible();
});