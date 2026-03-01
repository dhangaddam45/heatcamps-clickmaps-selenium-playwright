# VWO Login Automation (Playwright + Selenium) - TypeScript

This repository contains example automation tests for the VWO sign-in page using Playwright and Selenium in TypeScript.

Prerequisites
- Node.js 16+ installed
- Chrome installed (for Selenium + chromedriver)

Install dependencies

```bash
npm install
npm run prepare   # installs Playwright browsers
```

Run Playwright tests

```bash
npm run test:playwright
```

Run Selenium test (single file)

```bash
npm run test:selenium
```

Notes
- The tests use selectors based on placeholders visible in the screenshot: `input[placeholder="Enter email ID"]` and `input[placeholder="Enter password"]` and the 'Sign in' button text. Adjust selectors to match the real DOM if necessary.
- Playwright tests use the Playwright test runner; Selenium test is a small standalone TypeScript script executed with `ts-node`.
- For Selenium you may need to ensure the `chromedriver` binary matches your Chrome version. The `chromedriver` npm package attempts to provide a matching binary.

Files
- `package.json` — scripts and dependencies
- `tsconfig.json` — TypeScript config
- `playwright.config.ts` — Playwright config
- `tests/playwright/login.spec.ts` — Playwright test
- `tests/selenium/login.spec.ts` — Selenium TypeScript script

Replace the placeholder credentials used in the examples with secure test accounts before running against real environments.
