# Playwright Mini Framework
Page Object Model for https://automationexercise.com (SauceDemo has no product search).

## Setup
Requires Node.js 20 or later.

```bash
npm install
npx playwright install chromium firefox
npm test
npm run report
```

For the valid-login test, register a test account on the website and set credentials in PowerShell before running tests:

```powershell
$env:TEST_EMAIL = "your-test-email@example.com"
$env:TEST_PASSWORD = "your-test-password"
npm test
```

Without credentials the valid-login test is skipped. No real credentials are committed. Live browser execution has not been verified. Locators assume the standard Automation Exercise UI.

## Smoke tests
`npm run smoke`
