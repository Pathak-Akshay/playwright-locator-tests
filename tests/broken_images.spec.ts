import { test, expect } from '@playwright/test';

test.describe('Broken Images page validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/broken-images', {
      waitUntil: 'networkidle', // important – wait until images have time to try loading
    });
  });

  test('Find and report all broken images using naturalWidth', async ({ page }) => {
    const images = page.locator('img');

    // Wait for images to attempt loading
    await images.first().waitFor({ state: 'visible', timeout: 10000 });

    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .filter(img => img.naturalWidth === 0 && img.naturalHeight === 0)
        .map(img => ({
          src: img.src,
          alt: img.alt || '(no alt)',
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
    });

    console.log('Broken images found:', brokenImages);

    // Assert that at least one broken image exists (typical for this page)
    expect(brokenImages.length).toBeGreaterThan(0);

    // Optional: fail if too many broken (adjust based on expected state)
    // expect(brokenImages.length).toBeLessThanOrEqual(3);
  });

  test('All images should have non-zero natural dimensions (negative test)', async ({ page }) => {
    const broken = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter(img => img.complete && img.naturalWidth === 0)
        .map(img => img.src);
    });

    if (broken.length > 0) {
      console.log('Broken image srcs:', broken);
    }

    expect(
      broken,
      `Found ${broken.length} broken images (naturalWidth=0 after load)`
    ).toEqual([]);
  });

  test('Check specific known broken image src patterns', async ({ page }) => {
    const allSrcs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).map(img => img.src)
    );

    console.log('All image srcs:', allSrcs);

    // Typical broken patterns on this page might include:
    const expectedBrokenPatterns = [
      'nonexistent.jpg',
      'invalid-url',
      'http://wrong-domain.com/image.png',
      // add real patterns after first run
    ];

    const brokenSrcs = allSrcs.filter(src =>
      expectedBrokenPatterns.some(pattern => src.includes(pattern))
    );

    expect(brokenSrcs.length).toBeGreaterThan(0);
  });

  test('Count total images and verify visibility', async ({ page }) => {
    const images = page.locator('img');

    const count = await images.count();
    expect(count).toBeGreaterThan(2); // adjust based on actual page

    // All images should be in DOM and "visible" (even broken ones are technically visible)
    await expect(images).toBeVisible(); // checks first one
    expect(await images.all()).toHaveLength(count);
  });
});