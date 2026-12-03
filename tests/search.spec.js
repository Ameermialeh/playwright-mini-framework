import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage.js';

test.describe('Product search', () => {
    let searchPage;
    test.beforeEach(async ({ page }) => {
        searchPage = new SearchPage(page);
        await searchPage.navigate('/products');
    });

    test('Search for an existing product returns results @smoke', async () => {
        await searchPage.search('Top');
        await expect.poll(() => searchPage.getResultCount()).toBeGreaterThan(0);
        await expect(searchPage.results.first()).toContainText(/top/i);
    });

    test('Search for an unknown product returns no results', async () => {
        await searchPage.search('zzzxxyy-no-product-12345');
        await expect(searchPage.results).toHaveCount(0);
        expect(await searchPage.getResultCount()).toBe(0);
    });
});
