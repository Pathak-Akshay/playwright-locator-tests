import { test, expect } from "@playwright/test";

test('No 4xx/5xx responses for images', async ({ page }) => {

    const failedImages: string[] = [];

    page.on('response', response => {

        const url = response.url();

        if(response.request().resourceType() === 'image'){

            if (response.status() >= 400){

                failedImages.push(`${url} -> ${response.status()}`);
            }
        }
    });

    await page.goto('https://practice.expandtesting.com/broken-images',
         { waitUntil : 'networkidle'});

         console.log(failedImages);

         expect(failedImages, 'Images with error status codes').toEqual([]);
        
})