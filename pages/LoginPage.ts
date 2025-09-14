import { Page } from '@playwright/test';
import { ResilientLocator } from '../utils/resilient-locator';
import { TestLogger } from '../utils/test-logger';

export class LoginPage {
  private page: Page;
  private usernameSelectors = ['input[name="username"]', '[data-test="username"]'];
  private passwordSelectors = ['input[name="password"]', '[data-test="password"]'];
  private loginBtnSelectors = ['button[type="submit"]', '[data-test="login-button"]'];

  constructor(page: Page) {
    this.page = page;
  }

  async login(username: string, password: string) {
    TestLogger.logStep('Filling username');
    const usernameLocator = await new ResilientLocator(this.page, this.usernameSelectors).get();
    await usernameLocator.fill(username);
    TestLogger.logStep('Filling password');
    const passwordLocator = await new ResilientLocator(this.page, this.passwordSelectors).get();
    await passwordLocator.fill(password);
    TestLogger.logStep('Clicking login button');
    const loginBtnLocator = await new ResilientLocator(this.page, this.loginBtnSelectors).get();
    await loginBtnLocator.click();
  }
}
