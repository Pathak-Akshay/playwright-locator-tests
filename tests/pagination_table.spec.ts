import { test, expect } from "@playwright/test";

test('Table is visible with initial pagination state', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  await expect(page.locator('.dataTables_wrapper')).toBeVisible();
  await expect(page.locator('table')).toBeVisible();

  // Initial rows per page (usually 3)
  await expect(page.locator('table tbody tr')).toHaveCount(3);

  // Pagination info text exists and makes sense
  await expect(page.locator('.dataTables_info')).toContainText(/Showing 1 to 3 of \d+ entries/);

  // Previous button disabled on first page
  await expect(page.locator('.paginate_button.previous')).toHaveClass(/disabled/);

  // Next button enabled (assuming >3 records)
  await expect(page.locator('.paginate_button.next')).not.toHaveClass(/disabled/);
});

test('Can navigate to next and previous pages', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  const info = page.locator('.dataTables_info');

  // Remember first row on page 1
  const firstNamePage1 = await page.locator('table tbody tr').first().locator('td').first().innerText();

  await page.locator('.paginate_button.next').click();
  await expect(info).toContainText(/Showing 11 to 20 of/);

  // Go back
  await page.locator('.paginate_button.previous').click();
  await expect(info).toContainText(/Showing 1 to 10 of/);

  // First row should be the same again
  await expect(page.locator('table tbody tr').first().locator('td').first()).toHaveText(firstNamePage1);
});

test('Can jump to page 3 via page number link', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  await page.locator('.paginate_button', { hasText: '3' }).click();

  await expect(page.locator('.dataTables_info')).toContainText(/Showing 21 to 30 of/);

  // Current page button should be active
  await expect(page.locator('.paginate_button.current')).toHaveText('3');
});

test('Can change rows per page and verify count updates', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  // Change to 25 rows
  await page.locator('select[name="example_length"]').selectOption('25');
  await expect(page.locator('table tbody tr')).toHaveCount(25);

  await expect(page.locator('.dataTables_info')).toContainText(/Showing 1 to 25 of/);

  // Back to 10
  await page.locator('select[name="example_length"]').selectOption('10');
  await expect(page.locator('table tbody tr')).toHaveCount(10);
});

test('Global search filters table correctly', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  const searchInput = page.locator('input[type="search"]');
  await searchInput.fill('London');   // assuming some students are from London/Office=London

  await page.waitForTimeout(800); // DataTables debounce

  // Rows should decrease
  await expect(page.locator('table tbody tr').count()).toBeLessThan(10);

  // At least one row should contain the search term
  await expect(page.locator('table tbody tr')).toContainText('London');

  // Clear search → back to full count
  await searchInput.clear();
  await expect(page.locator('table tbody tr')).toHaveCount(10);
});

test('Clicking column header sorts table', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

  const nameHeader = page.locator('thead th').filter({ hasText: 'Name' });

  // First click → ascending
  await nameHeader.click();
  const firstNameAsc = await page.locator('tbody tr').first().locator('td').first().innerText();

  // Second click → descending
  await nameHeader.click();
  const firstNameDesc = await page.locator('tbody tr').first().locator('td').first().innerText();

  // They should be different (unless all names identical — unlikely)
  expect(firstNameAsc).not.toEqual(firstNameDesc);
});

test.describe('Edge cases', () => {
  test('Search returns no results → shows empty message', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');
    await page.locator('input[type="search"]').fill('zxqnonexistent987');

    await expect(page.locator('table tbody')).toContainText(/No matching records found|No data available/i);
    await expect(page.locator('table tbody tr')).toHaveCount(0);
  });

  test('Last page shows correct info and Next is disabled', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');

    // Go to last page (click the last page number)
    const lastPageBtn = page.locator('.paginate_button:not(.previous):not(.next)').last();
    await lastPageBtn.click();

    await expect(page.locator('.dataTables_info')).toContainText(/Showing \d+ to \d+ of \d+ entries$/);
    await expect(page.locator('.paginate_button.next')).toHaveClass(/disabled/);
  });

  test('Very small rows per page (if available e.g. 3)', async ({ page }) => {
    // If the dropdown has 3 or 5
    await page.locator('select[name="example_length"]').selectOption('3');
    await expect(page.locator('tbody tr')).toHaveCount(3);
  });
});