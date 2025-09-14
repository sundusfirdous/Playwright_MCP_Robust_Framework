import { Page, Locator } from '@playwright/test';

export class ResilientLocator {
  private page: Page;
  private selectors: string[];
  private options: { timeout?: number };

  constructor(page: Page, selectors: string[], options: { timeout?: number } = {}) {
    this.page = page;
    this.selectors = selectors;
    this.options = options;
  }

  async get(): Promise<Locator> {
    for (const selector of this.selectors) {
      try {
        const locator = this.page.locator(selector);
        await locator.waitFor({ state: 'visible', timeout: this.options.timeout || 5000 });
        return locator;
      } catch (e) {
        // Try next selector
      }
    }
    throw new Error(`Element not found with selectors: ${this.selectors.join(', ')}`);
  }
}
