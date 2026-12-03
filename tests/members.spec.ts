import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-objects/LoginPage";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Add it to .env (local) or GitHub secrets (CI).`,
    );
  }
  return value;
}

const VALID_EMAIL = () => requireEnv("TEST_USER_EMAIL");
const VALID_PASSWORD = () => requireEnv("TEST_USER_PASSWORD");

test.beforeEach(async ({ page }) => {
  await page.goto("/login");
});

test.describe("Members", () => {
  test("Members table shows a header or row", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    // const dialog = page.getByText("Tour · 1 of 11Welcome to your");
    const skipTour = page.getByRole("button", { name: "Skip" });
    await skipTour.click();

    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Members", exact: true })
      .click();

    await expect(page).toHaveURL(/\/admin\/members/);
    await expect(
      page.getByRole("heading", { name: "Congregation Everyone on the" }),
    ).toBeVisible();

    const table = page.getByRole("table");
    await expect(
      table.getByRole("columnheader", { name: "Name", exact: true }),
    ).toBeVisible();
  });
});
