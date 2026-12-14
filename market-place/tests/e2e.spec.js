import { test, expect } from '@playwright/test';

test.describe('MarketLink E2E Testing', () => {
    
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('1. Guest Exploration', async ({ page }) => {
        await expect(page).toHaveTitle(/market-place/i);
        
        // Navigation links
        const nav = page.locator('nav');
        await nav.getByText('Products').first().click();
        await expect(page).toHaveURL(/\/products/);
        
        await nav.getByText('Categories').first().click();
        await expect(page).toHaveURL(/\/categories/);
    });

    test('2. Buyer Flow (Login -> Dashboard -> Cart)', async ({ page }) => {
        await page.goto('/login');
        
        // Find the login form specifically by searching for its email input
        const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
        await loginForm.getByPlaceholder(/name@example.com/i).fill('mitoomitihans@gmail.com');
        await loginForm.getByPlaceholder(/Enter your password/i).fill('password123');
        await loginForm.locator('button[type="submit"]').first().click();
        
        // Wait for redirect and dashboard content
        await page.waitForURL(/.*dashboard.*/, { timeout: 15000 });
        await expect(page.getByText(/Welcome back/i).first()).toBeVisible({ timeout: 10000 });
        
        await page.goto('/dashboard/profile');
        await expect(page.getByText(/Profile/i).first()).toBeVisible();
        
        await page.goto('/cart');
        await expect(page.getByText(/Cart/i).first()).toBeVisible();
    });

    test('3. Seller Flow (Login -> Dashboard -> Inventory)', async ({ page }) => {
        await page.goto('/login');
        
        const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
        await loginForm.getByPlaceholder(/name@example.com/i).fill('seller@marketlink.local');
        await loginForm.getByPlaceholder(/Enter your password/i).fill('password123');
        await loginForm.locator('button[type="submit"]').first().click();
        
        await page.waitForURL(/.*seller.*/, { timeout: 15000 });
        
        await page.goto('/seller/products');
        await expect(page.getByText(/Products/i).first()).toBeVisible();
        
        await page.goto('/seller/orders');
        await expect(page.getByText(/Orders/i).first()).toBeVisible();
    });

    test('4. Admin Flow (Login -> Admin Panel)', async ({ page }) => {
        await page.goto('/login');
        
        const loginForm = page.locator('form').filter({ has: page.getByPlaceholder(/name@example.com/i) });
        await loginForm.getByPlaceholder(/name@example.com/i).fill('admin@marketlink.local');
        await loginForm.getByPlaceholder(/Enter your password/i).fill('admin123');
        await loginForm.locator('button[type="submit"]').first().click();
        
        await page.waitForURL(/.*admin.*/, { timeout: 15000 });
        
        await page.goto('/admin/users');
        await expect(page.getByText(/Users|Management|Platform/i).first()).toBeVisible();
    });
});
