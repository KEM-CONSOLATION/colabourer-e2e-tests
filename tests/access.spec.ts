import { test, expect } from "../fixtures/test-options";


test.use({ storageState: { cookies: [], origins: [] } });

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Add it to .env (local) or GitHub secrets (CI).`,
    );
  }
  return value;
}

const FOLLOWUP_EMAIL = () => requireEnv("TEST_FOLLOWUP_EMAIL");
const FOLLOWUP_PASSWORD = () => requireEnv("TEST_FOLLOWUP_PASSWORD");

const ADMIN_EMAIL = () => requireEnv("TEST_ADMIN_EMAIL");
const ADMIN_PASSWORD = () => requireEnv("TEST_ADMIN_PASSWORD");

test.describe("Access", () => {
  test("Follow Up is denied finance", async ({ pm, page }) => {
    await pm.loginPage.goto();
    await pm.loginPage.login(FOLLOWUP_EMAIL(), FOLLOWUP_PASSWORD());
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
    await pm.loginPage.dismissTourIfShown();

    await page.goto("/admin/finance");
    await expect(
      page.getByRole("heading", { name: "You do not have access to" }),
    ).toBeVisible();
  });

  test("Admin is denied billing", async ({ pm, page }) => {
    await pm.loginPage.goto();
    await pm.loginPage.login(ADMIN_EMAIL(), ADMIN_PASSWORD());
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
    await pm.loginPage.dismissTourIfShown();

    await page.goto("/admin/billing");
    await expect(
      page.getByRole('heading', { name: 'You do not have access to' })
    ).toBeVisible();
  });
});
