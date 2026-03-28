import { test,expect } from "@playwright/test";

test('Check Login', async ({ page }) => {
    
    await page.goto('https://practice.expandtesting.com/login');

    await page.getByRole('textbox', {name : 'username'}).fill('practice')
    await page.getByRole('textbox', {name : 'password'}).fill('SuperSecretPassword!')
    await page.getByRole('button', {name : 'Login'}).click();

    await expect (page).toHaveURL('https://practice.expandtesting.com/secure');

    await expect(page.getByText('You logged into a secure area!')).toBeVisible();

    await expect(page.getByRole('link', {name : 'Logout'})).toBeEnabled();
});

test('Invalid Username', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/login');

    await page.getByRole('textbox', {name : 'username'}).fill('wrongUser')
    await page.getByRole('textbox', {name : 'password'}).fill('SuperSecretPassword!')
    await page.getByRole('button', {name : 'Login'}).click();

    await expect(page.getByText('Your username is invalid!')).toBeVisible();

    await expect(page.getByRole('button', {name : 'Login'})).toBeEnabled();
});

test('Invalid Password', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/login');

    await page.getByRole('textbox', {name : 'username'}).fill('practice')
    await page.getByRole('textbox', {name : 'password'}).fill('WrongPassword')
    await page.getByRole('button', {name : 'Login'}).click();

    await expect(page.getByText('Invalid password.')).toBeVisible();

    await expect(page.getByRole('button', {name : 'Login'})).toBeEnabled();
});