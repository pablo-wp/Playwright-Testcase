import { test, expect } from '@playwright/test';


test('TC02 — Exchange rate widget fetches and displays a rate', async ({ page }) => {
  await page.goto('https://quality-engineering-labs.vercel.app/');

  const getRateBtn = page.locator('button:has-text("Get Rate"), [data-testid="get-rate-btn"]').first();
  await expect(getRateBtn).toBeVisible();
  await getRateBtn.click();

 await page.getByTestId('fetch-rate-btn').click();
  await expect(page.getByTestId('rate-text')).toBeVisible();
});