import { test, expect } from '@playwright/test';

test('EPAM Services to Client Work flow', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const consentButtons = [
    page.getByRole('button', { name: /accept/i }),
    page.getByRole('button', { name: /agree/i }),
    page.getByRole('button', { name: /allow all/i }),
    page.getByRole('button', { name: /got it/i }),
  ];

  for (const button of consentButtons) {
    if (await button.isVisible().catch(() => false)) {
      await button.click();
      break;
    }
  }

  const servicesMenu = page.getByRole('link', { name: /^services$/i });
  await servicesMenu.hover();

  const exploreClientWork = page.getByRole('link', { name: /explore our client work/i });
  await expect(exploreClientWork).toBeVisible();
  await exploreClientWork.click();

  await expect(page.getByText(/client work/i)).toBeVisible();
});
