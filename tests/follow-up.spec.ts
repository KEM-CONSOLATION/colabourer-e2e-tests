import { test, expect } from "@playwright/test";
import { PageManager } from "../page-objects/PageManager";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
}
const VALID_EMAIL = () => requireEnv("TEST_USER_EMAIL");
const VALID_PASSWORD = () => requireEnv("TEST_USER_PASSWORD");

test.describe("Follow-up", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("Soul Tracker heading appears without a hard wait", async ({ page }) => {
    const pm = new PageManager(page);
    await pm.loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    const skipTour = page.getByRole("button", { name: "Skip" });
    await skipTour.click();

    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Soul Tracker" })
      .click();

    await expect(page).toHaveURL(/\/admin\/follow-up/);
    await expect(
      page.getByRole("heading", { name: "Soul Tracker" }),
    ).toBeVisible();
  });
});
