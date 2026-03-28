import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/');
  await page.getByRole('link', { name: 'Try it out' }).first().click();
  
  // Try to find & close the ad (non-blocking)
  const adCloseLocator = page
    .locator('iframe[name="aswift_10"]').contentFrame()
    .locator('iframe[name="ad_iframe"]').contentFrame()
    .getByRole('button', { name: 'Close ad' })

  // count() is safe even if zero matches
  if (await adCloseLocator.count() > 0) {
    console.log('Ad detected → closing it');
    await adCloseLocator.click({ timeout: 6000 }).catch(() => {});
    await expect(adCloseLocator).toBeHidden({ timeout: 5000 }).catch(() => {});
  } else {
    console.log('No ad appeared this time');
  }

  await page.getByRole('spinbutton', { name: 'Input: Number' }).click();
  await page.getByRole('spinbutton', { name: 'Input: Number' }).fill('123');
  await page.getByRole('textbox', { name: 'Input: Text' }).click();
  await page.getByRole('textbox', { name: 'Input: Text' }).fill('Akshay');
  await page.getByRole('textbox', { name: 'Input: Password' }).click();
  await page.getByRole('textbox', { name: 'Input: Password' }).fill('Password123');
  await page.getByRole('textbox', { name: 'Input: Date' }).fill('2026-03-07');
  await page.getByRole('button', { name: 'Display Inputs' }).click();
  await expect(page.locator('#output-number')).toContainText('123');
  await expect(page.locator('#output-text')).toContainText('akshay');
  await expect(page.locator('#output-password')).toContainText('password123');
  await expect(page.locator('#output-date')).toContainText('2026-03-07');
});