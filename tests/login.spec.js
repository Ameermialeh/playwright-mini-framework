import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Login', () => {
    let loginPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate('/login');
    });

    test('Login form is accessible', async () => {
        await expect(loginPage.loginButton).toBeVisible();
        await expect(loginPage.email).toBeVisible();
    });

    test('Invalid credentials display an error', async () => {
        await loginPage.login('invalid.email@hotmail.com', 'wrong_password');
        await expect(loginPage.getError()).toBeVisible();
    });

    test('Valid credentials allow login', async ({ page }) => {
        const { TEST_EMAIL, TEST_PASSWORD } = process.env;
        test.skip(!TEST_EMAIL || !TEST_PASSWORD, 'Set registered test account credentials');
        await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
        await expect(page.getByRole('link', { name: /Logout/ })).toBeVisible();
    });
});
