# Robust Playwright Framework

A resilient, production-ready test automation framework using Playwright + TypeScript.

## High-Level Design
- Modular folder structure for scalability and maintainability
- Strict separation of concerns: test specs, page objects, utilities, configs, reports
- CI/CD ready: supports parallel, cross-browser, and environment-based execution
- Reporting and analytics: HTML/Allure reports, screenshots, videos, logs
- Extensible for API testing, data-driven, and environment management

## Low-Level Design
- **Page Object Model (POM):**
   - Each page/component is represented by a class in `pages/`
   - Locators are resilient (role, testID, text, fallback)
   - Page actions are encapsulated as methods
- **Test Specs:**
   - Located in `tests/`, grouped by feature/scenario
   - Use Playwright's `test.describe`, `test.beforeEach`, `test.afterEach`
   - Data/config fetched from fixtures or environment
   - Each test logs steps and takes screenshots after execution
- **Utilities:**
   - `utils/` contains helpers for API, DB, waits, logging, file ops
   - `resilient-locator.ts` auto-retries selectors and supports dynamic elements
   - `test-logger.ts` logs steps/errors with timestamps
   - `data-generator.ts` creates randomized test data
- **Fixtures & Configs:**
   - `fixtures/` holds global setup/teardown, test data, and environment configs
   - `.env` for secrets and environment variables
- **Reporting:**
   - Screenshots and videos saved in `test-results/`
   - HTML and Allure reports in `reports/`
- **Error Handling:**
   - Smart waits, retries, fallback selectors
   - Screenshots, video, and logs on failure
   - Clear error messages and reporting

## Features
- Scalable, maintainable, and robust against flaky tests
- Resilient locators, error handling, smart waits, retries
- Rich HTML and Allure reporting
- Data-driven and config-driven tests
- API testing support
- Strict Page Object Model (POM) design
- Modular utilities and reusable fixtures
- CI/CD ready

## Folder Structure
- `tests/` – Feature test specs
- `pages/` – Page Object Models
- `fixtures/` – Test data & configs
- `utils/` – Helpers (API, DB, wait utils)
- `reports/` – HTML reports, screenshots, videos
- `test-results/` – Raw test output
- `src/` – Core framework modules

## Getting Started
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Run tests:
   ```powershell
   npx playwright test
   ```
3. View reports:
   ```powershell
   npx playwright show-report
   ```

## Customization
- Update environment variables in `.env`
- Add new POMs in `pages/`
- Extend utilities in `utils/`
- Add more specs in `tests/`

## License
MIT
