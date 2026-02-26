import { test, expect } from '@playwright/test';


test('TC01 — Deposit increases balance and Reset restores it', async ({ page }) => {
  await page.goto('https://quality-engineering-labs.vercel.app/');

  // Confirm initial balance is $1,000
  const balanceEl = page.getByTestId('balance-value');
  await expect(balanceEl).toBeVisible();
  const initialText = await balanceEl.innerText();
  console.log('Initial balance text:', initialText);

  // Click Deposit button
  const depositBtn = page.getByTestId('deposit-btn');
  await expect(depositBtn).toBeVisible();
  await depositBtn.click();

  // Balance should now show $1,100
  await expect(balanceEl).toHaveText('$1,100');

  // Click Reset and confirm it goes back to $1,000
  const resetBtn = page.locator('[data-testid="reset-btn"], button:has-text("Reset"), button:has-text("Reset Balance")').first();
  await resetBtn.click();
  await expect(balanceEl).toHaveText('$1,000');
});

