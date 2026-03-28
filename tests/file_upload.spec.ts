import { test, expect } from "@playwright/test";
import path from "path";

test('Check file upload', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/upload');

    const fileChooserPromise = page.waitForEvent('filechooser');

    await page.locator('#fileInput').click();

    const filechooser = await fileChooserPromise;

    const filePath = path.join(__dirname, 'fixtures','test.txt');
    await filechooser.setFiles(filePath, {timeout : 10000});

   // await expect(page.getByText('test.txt')).toBeVisible({timeout : 5000});

    await page.getByRole('button', {name : 'Upload'}).click();

    const successMessage = page.getByRole('heading', { name: 'File Uploaded!' });

    await expect(successMessage).toBeVisible({timeout : 10000});

    await expect(page.getByText(/error|failed|too large/i)).not.toBeVisible();
});