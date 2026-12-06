import { test as setup, expect } from "@playwright/test";
import { mkdirSync } from "fs";
import path from "path";
import { LoginPage } from "../page-objects/LoginPage";

/**
 * Runs once before desk projects. Logs in as the test pastor and saves
 * cookies + localStorage to .auth/user.json so later tests skip the form.
 */
const authFile = path.join(__dirname, "../.auth/user.json");

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Add it to .env (local) or GitHub secrets (CI).`,
    );
  }
  return value;
}

setup("authenticate", async ({ page }) => {
  mkdirSync(path.dirname(authFile), { recursive: true });

  await page.goto("/login");
  const loginPage = new LoginPage(page);
  await loginPage.login(requireEnv("TEST_USER_EMAIL"), requireEnv("TEST_USER_PASSWORD"));
  await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
  await loginPage.dismissTourIfShown();

  await page.context().storageState({ path: authFile });
});
