import { BasePage } from './BasePage.js';

export class SearchPage extends BasePage {
    constructor(page) {
        super(page);
        this.searchInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.results = page.locator('.features_items .product-image-wrapper');
        this.resultsHeading = page.getByRole('heading', { name: 'Searched Products', exact: true });
    }

    async search(product) {
        await this.searchInput.fill(product);
        await this.searchButton.click();
        await this.resultsHeading.waitFor({ state: 'visible' });
    }

    async getResultCount() {
        return await this.results.count();
    }
}
