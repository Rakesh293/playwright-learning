# Playwright Learning

![Playwright Tests](https://github.com/Rakesh293/playwright-learning/actions/workflows/playwright.yml/badge.svg)

Practising end-to-end UI test automation with **Playwright** and **JavaScript**.

## What's covered
- Login tests (valid and invalid credentials) on [SauceDemo](https://www.saucedemo.com)
- Dropdowns, custom dropdowns, checkboxes and alerts
- User-facing locators (`getByRole`, `getByPlaceholder`) and assertions (`expect`)
- Tests run automatically on every push with GitHub Actions

## Tech stack
JavaScript · Playwright · Node.js · Git · GitHub Actions

## Project structure
```
tests/                     test files (*.spec.js)
playwright.config.js       Playwright settings
.github/workflows/         GitHub Actions CI
```

## How to run
```bash
npm install
npx playwright install
npx playwright test
```

View the HTML report after a run:
```bash
npx playwright show-report
```
