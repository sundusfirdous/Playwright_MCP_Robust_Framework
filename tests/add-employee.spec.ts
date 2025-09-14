import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TestLogger } from '../utils/test-logger';
import { generateEmployeeData } from '../utils/data-generator';

const employeeData = generateEmployeeData();

// Test suite for Add Employee scenario

test.describe('Add Employee in OrangeHRM', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL || 'https://example.com');
    TestLogger.logStep('Navigated to app URL');
  });

  test('should add new employee with unique data', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.ADMIN_USER || 'admin', process.env.ADMIN_PASS || 'admin123');
    TestLogger.logStep('Logged in');

    // Go to Employee List (example selector)
    await page.click('text=Employee List');
    TestLogger.logStep('Navigated to Employee List');

    // Add new employee
    await page.click('text=Add Employee');
    TestLogger.logStep('Clicked Add Employee');
    await page.fill('input[name="firstName"]', employeeData.firstName);
    await page.fill('input[name="lastName"]', employeeData.lastName);
    await page.fill('input[name="email"]', employeeData.email);
    await page.click('button[type="submit"]');
    TestLogger.logStep('Submitted new employee');

    // Verify entry is added
    await expect(page.locator(`text=${employeeData.firstName}`)).toBeVisible({ timeout: 10000 });
    TestLogger.logStep('Verified employee entry');

  // Logout
  await page.click('text=Logout');
  TestLogger.logStep('Logged out');
  await page.screenshot({ path: 'test-results/add-employee-success.png', fullPage: true });
  });
});
