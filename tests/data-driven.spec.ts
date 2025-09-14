import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TestLogger } from '../utils/test-logger';
import { BASE_URL } from '../src/env-config';

const users = [
  { username: 'admin', password: 'admin123' },
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' },
];

test.describe('Data-Driven Login', () => {
  for (const user of users) {
    test(`login as ${user.username}`, async ({ page }) => {
      await page.goto(BASE_URL);
      TestLogger.logStep(`Navigated to login page for ${user.username}`);
      const loginPage = new LoginPage(page);
      await loginPage.login(user.username, user.password);
      TestLogger.logStep(`Logged in as ${user.username}`);
      await expect(page.locator('text=Dashboard')).toBeVisible({ timeout: 10000 });
      TestLogger.logStep('Dashboard is visible');
      await page.screenshot({ path: `test-results/login-${user.username}.png`, fullPage: true });
    });
  }
});
