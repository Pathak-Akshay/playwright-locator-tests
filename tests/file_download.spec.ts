// Example in JavaScript/TypeScript
import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

test('should download a file', async ({ page }) => {
  // Navigate to a page with a download link
  await page.goto('https://practice.expandtesting.com/download'); 

  // Start waiting for the download event *before* the click action
  const downloadPromise = page.waitForEvent('download');

  // Click the element that initiates the download
  await page.getByRole('link', {name : 'some-file.txt'}).click();

  // Wait for the download process to start and get the download object
  const download = await downloadPromise;

  // Wait for the download to complete and save the file to a specified path
  // The 'suggestedFilename' property can be used for the file name
  const savePath = path.join(__dirname, 'fixtures',download.suggestedFilename());
  await download.saveAs(savePath);

  // Verification (optional)
  expect(fs.existsSync(savePath)).toBe(true);
});
