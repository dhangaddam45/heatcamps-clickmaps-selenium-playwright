import { test, expect } from '@playwright/test';

const BASE_URL = 'https://app.vwo.com/login';

test.describe('VWO sign-in', () => {
  test('should fill sign-in form and click sign in', async ({ page }) => {
    await page.goto(BASE_URL);

    const email = page.locator('input[placeholder="Enter email ID"]');
    const password = page.locator('input[placeholder="Enter password"]');
    const signIn = page.locator('text=Sign in');

    await expect(email).toBeVisible();
    await email.fill('user@example.com');

    await expect(password).toBeVisible();
    await password.fill('Password123');

    await signIn.click();

    // Basic post-click wait - replace with a real assertion for your app
    await page.waitForTimeout(2000);
  });
});
