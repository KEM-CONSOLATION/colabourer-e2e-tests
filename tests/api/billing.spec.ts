import { expect, test } from "../../fixtures/test-options";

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

const ADMIN_EMAIL = () => requireEnv("TEST_ADMIN_EMAIL");
const ADMIN_PASSWORD = () => requireEnv("TEST_ADMIN_PASSWORD");

test.describe("Billing API", () => {
  test("Non-owner billing request returns 403", async ({ pm, page }) => {
    await pm.loginPage.goto();
    await pm.loginPage.login(ADMIN_EMAIL(), ADMIN_PASSWORD());
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
    await pm.loginPage.dismissTourIfShown();


    const response = await page.request.get("/api/dashboard/billing");
    expect(response.status()).toBe(403);
  });
});
