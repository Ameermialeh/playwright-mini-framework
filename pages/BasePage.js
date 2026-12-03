export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(path = '/') {
        await this.page.goto(path);
        await this.waitForLoad();
    }

    async waitForLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }
}
