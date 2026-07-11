// spec: AC-001-a
import { test, expect } from "@playwright/test";

test("AC-001-a: Navigating to the application's root URL loads a page without error", async ({
  page,
}) => {
  const response = await page.goto("/");
  // The page must respond with a success status
  expect(response?.status()).toBeLessThan(400);

  // Wait for full page load
  await page.waitForLoadState("load");

  // The page title must be non-empty (a real page, not a blank error)
  const title = await page.title();
  expect(title.trim().length).toBeGreaterThan(0);

  // No error headings should be present
  const errorHeading = page.locator("h1").filter({
    hasText: /Error|Not Found|404|500/i,
  });
  await expect(errorHeading).toHaveCount(0);
});
