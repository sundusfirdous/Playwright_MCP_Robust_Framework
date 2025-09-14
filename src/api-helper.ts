import { request } from '@playwright/test';

export class ApiHelper {
  static async get(endpoint: string, headers = {}) {
    const context = await request.newContext({ extraHTTPHeaders: headers });
    const response = await context.get(endpoint);
    return response;
  }

  static async post(endpoint: string, data: any, headers = {}) {
    const context = await request.newContext({ extraHTTPHeaders: headers });
    const response = await context.post(endpoint, { data });
    return response;
  }
}
