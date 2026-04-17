import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('CONFIRM BUG: email/name cleared after password error on signup', async ({ page }) => {
  await page.goto('/signup');
  await page.getByLabel('Full name').fill('Jane Doe');
  await page.getByLabel('Email address').fill('jane@example.com');
  await page.getByLabel('Password').fill('weak');   // intentionally weak
  await page.getByRole('button', { name: 'Create account' }).click();

  // Wait for validation error to appear
  await expect(page.getByText(/at least 8 characters/i)).toBeVisible();

  // Check if name and email are still populated — they should be, but the bug clears them
  const nameValue = await page.getByLabel('Full name').inputValue();
  const emailValue = await page.getByLabel('Email address').inputValue();

  console.log('Name field after error:', JSON.stringify(nameValue));
  console.log('Email field after error:', JSON.stringify(emailValue));

  // This assertion SHOULD pass but will FAIL due to the bug
  expect(nameValue).toBe('Jane Doe');
  expect(emailValue).toBe('jane@example.com');
});

test('CONFIRM BUG: email cleared after wrong password on login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email address').fill('admin@kanban.com');
  await page.getByLabel('Password').fill('wrongpassword');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByText('Invalid email or password.')).toBeVisible();

  const emailValue = await page.getByLabel('Email address').inputValue();
  console.log('Email field after login error:', JSON.stringify(emailValue));

  // This should pass but may fail due to the bug
  expect(emailValue).toBe('admin@kanban.com');
});
