import { test, expect } from '@playwright/test';

test('EPAM Services to Client Work flow', async ({ page }) => {
  await page.goto('https://www.epam.com/');
});
