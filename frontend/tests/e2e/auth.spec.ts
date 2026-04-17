import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test('unauthenticated user is redirected to /login', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/login');
  });

  test('login page renders correctly', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  });

  test('signup page renders correctly', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
    await expect(page.getByLabel('Full name')).toBeVisible();
  });

  test('login with invalid credentials shows error', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email address').fill('wrong@example.com');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Invalid email or password.')).toBeVisible();
  });

  test('login with valid credentials redirects to board', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email address').fill('admin@kanban.com');
    await page.getByLabel('Password').fill('Admin@123!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForURL('/');
    await expect(page.getByText('Admin User')).toBeVisible();
  });

  test('signup with new account and redirect to board', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel('Full name').fill('Test User');
    await page.getByLabel('Email address').fill(`test-${Date.now()}@example.com`);
    await page.getByLabel('Password').fill('Test@1234');
    await page.getByRole('button', { name: 'Create account' }).click();
    await page.waitForURL('/');
    await expect(page.getByText('Test User')).toBeVisible();
  });

  test('signup with duplicate email shows error', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel('Full name').fill('Admin Again');
    await page.getByLabel('Email address').fill('admin@kanban.com');
    await page.getByLabel('Password').fill('Admin@123!');
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText('Email already registered.')).toBeVisible();
  });

  test('signup with weak password shows validation errors', async ({ page }) => {
    await page.goto('/signup');
    await page.getByLabel('Full name').fill('Weak User');
    await page.getByLabel('Email address').fill('weak@example.com');
    await page.getByLabel('Password').fill('abc');
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText(/at least 8 characters/i)).toBeVisible();
  });

  test('authenticated user visiting /login is redirected to board', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email address').fill('jane@kanban.com');
    await page.getByLabel('Password').fill('User@123!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForURL('/');
    await page.goto('/login');
    await expect(page).toHaveURL('/');
  });

  test('sign out clears session and redirects to login', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email address').fill('admin@kanban.com');
    await page.getByLabel('Password').fill('Admin@123!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForURL('/');
    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page).toHaveURL('/login');
  });
});
