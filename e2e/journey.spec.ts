import { test, expect } from '@playwright/test';

test('user journey: load dashboard and view recommendations', async ({ page }) => {
  // Go to the main dashboard
  await page.goto('/');

  // Expect title to contain Aura
  await expect(page.locator('h1')).toContainText('Aura');

  // Verify loading state appears and then disappears (mock data loads in 500ms)
  // We can just wait for the biometrics to appear
  await expect(page.locator('text=Daily Steps')).toBeVisible();
  
  // Verify the restaurant recommendation card appears
  await expect(page.locator('text=Detected Location: The Green Bowl')).toBeVisible();
  
  // Verify smart swaps are displayed
  await expect(page.locator('text=Swap: Burger for Grilled Chicken Salad')).toBeVisible();
});
