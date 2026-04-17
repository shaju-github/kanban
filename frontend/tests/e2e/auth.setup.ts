import { test as setup, expect } from '@playwright/test';
import { AUTH_FILE } from '../../playwright.config';

setup('authenticate as admin', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();

  await page.getByLabel('Email address').fill('admin@kanban.com');
  await page.getByLabel('Password').fill('Admin@123!');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.waitForURL('/');
  await expect(page.getByText('Admin User')).toBeVisible();

  await page.context().storageState({ path: AUTH_FILE });
});
