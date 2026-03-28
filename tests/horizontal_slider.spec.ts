import { test, expect } from "@playwright/test";

test('Horizontal slider is present with correct attributes', async ({page}) =>
{
    await page.goto('https://practice.expandtesting.com/horizontal-slider');

    const slider = page.locator('input[type="range"]');

    await expect(slider).toBeVisible();
    await expect(slider).toHaveAttribute('type','range');

    await expect(slider).toHaveAttribute('min','0.0');
    await expect(slider).toHaveAttribute('max','5.0');
    await expect(slider).toHaveAttribute('step','0.5');
    await expect(slider).toHaveAttribute('value','0');
});

test('Slider shows correct initial value', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/horizontal-slider');

    const valueDisplay = page.locator('#range');

    await expect(valueDisplay).toBeVisible();
    await expect(valueDisplay).toHaveText('0');
});

test('Keyboard arrows change slider values correctly', async ({page}) => {

    await page.goto('https://practice.expandtesting.com/horizontal-slider');

    const slider = page.locator('input[type="range"]');
    const valueDisplay = page.locator('#range');

    await slider.focus();

    for(let i=0; i<5; i++){

        await page.keyboard.press('ArrowRight');
    }

    await expect(valueDisplay).toHaveText('2.5');

    for(let i=0; i<2; i++){

        await page.keyboard.press('ArrowLeft');
    }

    await expect(valueDisplay).toHaveText('1.5');
});