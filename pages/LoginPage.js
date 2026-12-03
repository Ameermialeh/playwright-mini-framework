import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.form = page.locator('.login-form');
        this.email = this.form.getByPlaceholder('Email Address');
        this.password = this.form.getByRole('textbox', { name: 'Password' });
        this.loginButton = this.form.getByRole('button', { name: 'Login', exact: true });
        this.error = this.form.getByText('Your email or password is incorrect!', { exact: true });
    }

    async login(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    getError() {
        return this.error;
    }
}
