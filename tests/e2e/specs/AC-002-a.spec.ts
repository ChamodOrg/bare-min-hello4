// spec: AC-002-a
import { test, expect } from "@playwright/test";

test("AC-002-a: The root URL is accessible without any sign-in or credential prompt", async ({
  page,
}) => {
  // Navigate with no cookies or auth headers (fresh context)
  await page.goto("/");
  await page.waitForLoadState("load");

  // Must not have been redirected to a login/signin page
  const currentUrl = page.url();
  expect(currentUrl).not.toMatch(/login|signin|auth/i);

  // Must not show a password input (login form)
  const passwordInput = page.locator("input[type='password']");
  await expect(passwordInput).toHaveCount(0);

  // The main content must still be visible — confirming no auth gate
  const helloText = page.getByText("Hello, World!", { exact: true });
  await expect(helloText).toBeVisible();
});
