import { test, expect } from "@playwright/test";

test('All three iframes are loaded and visible', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/iframe');

  // Wait for main content
  await expect(page.getByRole('heading', { name: /IFrame page for Automation Testing Practice/i })).toBeVisible();

  // Locate iframes by context / nearby heading (most reliable)
  const youtubeSection = page.getByRole('heading', { name: 'External IFrame: YouTube Video Player' });
  const tinymceSection  = page.getByRole('heading', { name: 'External IFrame: TinyMCE Editor' });
  const emailSection    = page.getByRole('heading', { name: 'Internal IFrame: Email Subscription' });

  await expect(youtubeSection).toBeVisible();
  await expect(tinymceSection).toBeVisible();
  await expect(emailSection).toBeVisible();

  // Check iframes exist near each section
  await expect(youtubeSection.locator('xpath=following-sibling::iframe')).toBeVisible();
  await expect(tinymceSection.locator('xpath=following-sibling::div//iframe')).toBeVisible();
  await expect(emailSection.locator('xpath=following-sibling::div//iframe')).toBeVisible();
});

test('Interact with internal iframe – fill email subscription form', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/iframe');

  const emailHeading = page.getByRole('heading', {
    name: 'Internal IFrame: Email Subscription',
  });
  await expect(emailHeading).toBeVisible();

  // 1. Locate the iframe element itself
  const iframeElementLocator = emailHeading.locator('xpath=following-sibling::div//iframe');

  // Make sure we found an iframe
  await expect(iframeElementLocator).toBeVisible();

  // 2. Use the locator directly with frameLocator() — this is allowed & recommended
  //const emailFrame = page.frameLocator(iframeElementLocator);

  // Alternative (string selector) — also fine
   const emailFrame = page.frameLocator('xpath=//h2[contains(text(),"Email Subscription")]/following-sibling::div//iframe');

  // Now interact inside
  const emailInput = emailFrame.locator('#email');
  await expect(emailInput).toBeVisible({ timeout: 10000 });
  await emailInput.fill('test@example.com');

  const submitBtn = emailFrame.getByRole('button', { name: /subscribe/i });
  await submitBtn.click();

  await expect(
    emailFrame.getByText(/thank you|subscribed|success/i)
  ).toBeVisible({ timeout: 15000 });
});