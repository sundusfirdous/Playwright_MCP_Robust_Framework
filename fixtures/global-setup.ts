import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  // Example: setup test data, DB, etc.
  console.log('Global setup: preparing environment...');
}

export default globalSetup;
