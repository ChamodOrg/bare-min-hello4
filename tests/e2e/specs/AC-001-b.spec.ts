// spec: AC-001-b
import { test, expect } from "@playwright/test";

test('AC-001-b: The loaded page displays the exact text "Hello, World!"', async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("load");

  // The exact text "Hello, World!" must be visible on the page
  const helloText = page.getByText("Hello, World!", { exact: true });
  await expect(helloText).toBeVisible();
});
