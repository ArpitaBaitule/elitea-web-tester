import { test, expect } from '@playwright/test';

test('EPAM Services to Client Work flow', async ({ page }) => {
  await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

  const consentButtonNames = ['Accept', 'I Agree', 'Agree', 'Allow all', 'Accept all', 'Got it', 'OK'];
  for (const name of consentButtonNames) {
    const button = page.getByRole('button', { name: new RegExp(`^${name}$`, 'i') }).first();
    if (await button.isVisible().catch(() => false)) {
      await button.click({ force: true }).catch(() => {});
      break;
    }
  }

  const servicesToggle = page.getByRole('button', { name: /expand: services/i }).first();
  if (await servicesToggle.isVisible().catch(() => false)) {
    await servicesToggle.click({ force: true }).catch(() => {});
  }

  const servicesLink = page.getByRole('link', { name: /^services$/i }).first();
  if (await servicesLink.isVisible().catch(() => false)) {
    await servicesLink.hover().catch(() => {});
  }

  const exploreClientWork = page.getByRole('link', { name: /explore our client work/i }).first();
  await expect(exploreClientWork).toBeVisible();
  await exploreClientWork.click();

  await expect(page).toHaveURL(/\/services\/client-work/i);
  await expect(page.getByText(/client work/i).first()).toBeVisible();
});
