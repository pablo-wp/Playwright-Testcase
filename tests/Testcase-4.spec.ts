import { test, expect } from "@playwright/test";

test("TC04 — Logs in a new user", async ({ page }) => {
  await page.goto("https://quality-engineering-labs.vercel.app/");

  await page
    .getByLabel("Main navigation")
    .getByRole("link", { name: "Login" })
    .click();
  await page.getByTestId("login-username").fill("admin");
  await page.getByTestId("login-password").fill("password123");
  await page.getByTestId("login-submit").click();
});
