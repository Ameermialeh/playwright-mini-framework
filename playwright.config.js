import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    timeout: 30000,
    retries: 1,
    reporter: 'list',
    use: {
        baseURL: 'https://automationexercise.com',
        screenshot: 'only-on-failure',
        video: 'on-first-retry',
        trace: 'on-first-retry',
    },
    projects: [
        {   
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        { 
            name: 'firefox', 
            use: { ...devices['Desktop Firefox'] } 
        },
    ],
});
