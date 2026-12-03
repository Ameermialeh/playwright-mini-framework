# Playwright Mini Framework
Page Object Model for https://automationexercise.com

## Setup
Requires Node.js 20 or later.

For the valid-login test, register a test account on the website and set credentials in PowerShell before running tests:

```powershell
$env:TEST_EMAIL = "qa.playwright2026@example.com"
$env:TEST_PASSWORD = "TestPass123!"
```

Without credentials the valid-login test is skipped.

