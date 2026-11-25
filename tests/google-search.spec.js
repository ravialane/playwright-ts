const { test, expect } = require('@playwright/test');

const GOOGLE_HOME_URL = 'https://www.google.com/';
const SEARCH_QUERY = 'Latest India news';

test.describe('Google search', () => {
  test('searches for the latest India news', async ({ page }) => {
    await page.goto(GOOGLE_HOME_URL, { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveTitle(/Google/);

    const searchBox = page.getByRole('combobox', { name: 'Search' });
    await searchBox.fill(SEARCH_QUERY);
    await searchBox.press('Enter');

    await expect(page).toHaveURL(/\/(?:search|sorry\/index)\?/);
    await expect(page).toHaveURL(
      /(?:q=Latest\+India\+news|q%3DLatest%2BIndia%2Bnews)/,
    );
  });
});
