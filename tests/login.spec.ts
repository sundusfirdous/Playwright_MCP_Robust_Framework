import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TestLogger } from '../utils/test-logger';
import { BASE_URL, ADMIN_USER, ADMIN_PASS } from '../src/env-config';

test.describe('Login Functionality', () => {
  test('should login with valid credentials', async ({ page }) => {
    await page.goto(BASE_URL);
    TestLogger.logStep('Navigated to login page');
    const loginPage = new LoginPage(page);
    await loginPage.login(ADMIN_USER, ADMIN_PASS);
    TestLogger.logStep('Logged in');
    await expect(page.locator('text=Dashboard')).toBeVisible({ timeout: 10000 });
    TestLogger.logStep('Dashboard is visible');
    await page.screenshot({ path: 'test-results/login-success.png', fullPage: true });
  });
});
