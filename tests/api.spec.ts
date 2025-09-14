import { test, expect } from '@playwright/test';
import { ApiHelper } from '../src/api-helper';

test.describe('API Testing', () => {
  test('should fetch employee list', async () => {
    const response = await ApiHelper.get('https://dummy.restapiexample.com/api/v1/employees');
    expect(response.ok(), 'API response should be OK').toBeTruthy();
    const data = await response.json();
    expect(Array.isArray(data.data), 'Employee data should be an array').toBeTruthy();
  });
});
