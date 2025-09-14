import dotenv from 'dotenv';
dotenv.config();

export const ENV = process.env.ENV || 'dev';
export const BASE_URL = process.env.BASE_URL || 'https://example.com';
export const ADMIN_USER = process.env.ADMIN_USER || 'admin';
export const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';
