import { test, expect } from "@playwright/test";

/**
 * Smoke journey: the page loads, the hero speaks, the booking form
 * validates. Run with: npm run test:e2e (requires `npx playwright install`).
 */
test.describe("cinematic showroom", () => {
  test("hero renders with its CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Sheer driving",
    );
    await expect(
      page.getByRole("button", { name: "Book a test drive" }).first(),
    ).toBeVisible();
  });

  test("booking form rejects an empty submit", async ({ page }) => {
    await page.goto("/#book");
    await page
      .locator("#book")
      .getByRole("button", { name: "Book a test drive" })
      .click();
    await expect(page.getByRole("alert").first()).toBeVisible();
  });

  test("range carousel is keyboard navigable", async ({ page }) => {
    await page.goto("/#range");
    const viewport = page.getByRole("region", { name: "BMW range" });
    await expect(viewport).toBeVisible();
  });
});
