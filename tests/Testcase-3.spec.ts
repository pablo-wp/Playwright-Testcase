import { test, expect } from "@playwright/test";

test("TC03 — Payment form submits successfully and shows confirmation", async ({
  page,
}) => {
  await page.goto("https://quality-engineering-labs.vercel.app/payment.html");

  await page
    .getByLabel("Main navigation")
    .getByRole("link", { name: "Payment" })
    .click();
  await page.getByTestId("input-recipient").fill("John");
  await page.getByTestId("input-email").fill("j@gmail.com");
  await page.getByTestId("input-pin").fill("1234");
  await page.getByTestId("select-txn-type").selectOption("payment");
  await page.getByText("Standard").click();
  await page.getByText("Savings").click();
  await page.getByTestId("check-terms").check();
  await page.getByTestId("submit-btn").click();
  await expect(page.getByTestId("payment-success")).toBeVisible();
});
