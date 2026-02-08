// frontend/tests/auth-flow.test.ts
// Test the authentication flow to ensure proper navigation after login/signup

import { test, expect, Page } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear cookies before each test
    await page.context().clearCookies();
  });

  test('should navigate to dashboard after successful login', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:3000/login');
    
    // Fill in login form
    await page.locator('input[name="email"]').fill('test@example.com');
    await page.locator('input[name="password"]').fill('password123');
    
    // Submit form
    await page.locator('button[type="submit"]').click();
    
    // Verify navigation to dashboard
    await expect(page).toHaveURL('http://localhost:3000/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should navigate to dashboard after successful signup', async ({ page }) => {
    // Navigate to signup page
    await page.goto('http://localhost:3000/signup');
    
    // Fill in signup form
    await page.locator('input[name="email"]').fill('newuser@example.com');
    await page.locator('input[name="name"]').fill('New User');
    await page.locator('input[name="password"]').fill('password123');
    
    // Submit form
    await page.locator('button[type="submit"]').click();
    
    // Verify navigation to dashboard
    await expect(page).toHaveURL('http://localhost:3000/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should redirect to login when accessing protected routes without auth', async ({ page }) => {
    // Try to access dashboard without authentication
    await page.goto('http://localhost:3000/dashboard');
    
    // Verify redirect to login
    await expect(page).toHaveURL('http://localhost:3000/login');
  });
});