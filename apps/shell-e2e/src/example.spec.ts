import { test, expect } from '@playwright/test';

test('has remote title', async ({ page }) => {
  await page.goto('/myremote/list');

  // simulate longer test run
  await page.waitForTimeout(100);

  // Expect h1 to contain a substring.
  expect(await page.locator('h1').innerText()).toContain('Custom list package');
});
