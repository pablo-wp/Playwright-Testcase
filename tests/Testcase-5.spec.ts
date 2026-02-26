import { test, expect } from "@playwright/test";

test("TC05 — Fetches Market Rates", async ({ page }) => {
  await page.goto("https://quality-engineering-labs.vercel.app/");

  await page
    .getByLabel("Main navigation")
    .getByRole("link", { name: "Market" })
    .click();
  await page.getByTestId("base-currency").selectOption("EUR");
  await page.getByTestId("rate-count").fill("10");
  await page.getByTestId("fetch-rates-btn").click();
});
