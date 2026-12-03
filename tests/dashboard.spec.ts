import { expect, test } from "@playwright/test";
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

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("Dashboard URL and heading are visible", async ({ page }) => {
    const pm = new PageManager(page);
    await pm.loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });

    const skipTour = page.getByRole("button", { name: "Skip" });
    await expect(skipTour).toBeVisible();
    await skipTour.click();

    const churchDesk = page.getByText("Church desk", { exact: true });
    await expect(churchDesk).toBeVisible();

    await expect.soft(page.getByText("Sign Out")).toBeVisible();

    await expect(page.getByRole('heading', { name: 'ZZ TEST Church (QA - do not' })).toBeVisible();

  });
});
