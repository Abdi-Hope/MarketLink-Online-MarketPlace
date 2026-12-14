# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e.spec.js >> MarketLink E2E Testing >> 1. Guest Exploration
- Location: tests\e2e.spec.js:9:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('MarketLink E2E Testing', () => {
  4  |     
  5  |     test.beforeEach(async ({ page }) => {
> 6  |         await page.goto('/');
     |                    ^ Error: page.goto: Target page, context or browser has been closed
  7  |     });
  8  | 
  9  |     test('1. Guest Exploration', async ({ page }) => {
  10 |         await expect(page).toHaveTitle(/market-place/i);
  11 |         
  12 |         // Navigation links
  13 |         const nav = page.locator('nav');
  14 |         await nav.getByText('Products').first().click();
  15 |         await expect(page).toHaveURL(/\/products/);
  16 |         
  17 |         await nav.getByText('Categories').first().click();
  18 |         await expect(page).toHaveURL(/\/categories/);
  19 |     });
  20 | 
  21 |     test('2. Buyer Flow (Login -> Dashboard -> Cart)', async ({ page }) => {
  22 |         await page.goto('/login');
  23 |         
  24 |         // Find the login form specifically by searching for its email input
  25 |         const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
  26 |         await loginForm.getByPlaceholder(/name@example.com/i).fill('mitoomitihans@gmail.com');
  27 |         await loginForm.getByPlaceholder(/Enter your password/i).fill('password123');
  28 |         await loginForm.locator('button[type="submit"]').first().click();
  29 |         
  30 |         // Wait for redirect and dashboard content
  31 |         await page.waitForURL(/.*dashboard.*/, { timeout: 15000 });
  32 |         await expect(page.getByText(/Welcome back/i).first()).toBeVisible({ timeout: 10000 });
  33 |         
  34 |         await page.goto('/dashboard/profile');
  35 |         await expect(page.getByText(/Profile/i).first()).toBeVisible();
  36 |         
  37 |         await page.goto('/cart');
  38 |         await expect(page.getByText(/Cart/i).first()).toBeVisible();
  39 |     });
  40 | 
  41 |     test('3. Seller Flow (Login -> Dashboard -> Inventory)', async ({ page }) => {
  42 |         await page.goto('/login');
  43 |         
  44 |         const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
  45 |         await loginForm.getByPlaceholder(/name@example.com/i).fill('seller@marketlink.local');
  46 |         await loginForm.getByPlaceholder(/Enter your password/i).fill('password123');
  47 |         await loginForm.locator('button[type="submit"]').first().click();
  48 |         
  49 |         await page.waitForURL(/.*seller.*/, { timeout: 15000 });
  50 |         
  51 |         await page.goto('/seller/products');
  52 |         await expect(page.getByText(/Products/i).first()).toBeVisible();
  53 |         
  54 |         await page.goto('/seller/orders');
  55 |         await expect(page.getByText(/Orders/i).first()).toBeVisible();
  56 |     });
  57 | 
  58 |     test('4. Admin Flow (Login -> Admin Panel)', async ({ page }) => {
  59 |         await page.goto('/login');
  60 |         
  61 |         const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
  62 |         await loginForm.getByPlaceholder(/name@example.com/i).fill('admin@marketlink.local');
  63 |         await loginForm.getByPlaceholder(/Enter your password/i).fill('admin123');
  64 |         await loginForm.locator('button[type="submit"]').first().click();
  65 |         
  66 |         await page.waitForURL(/.*admin.*/, { timeout: 15000 });
  67 |         
  68 |         await page.goto('/admin/users');
  69 |         await expect(page.getByText(/Users|Management|Platform/i).first()).toBeVisible();
  70 |     });
  71 | });
  72 | 
```