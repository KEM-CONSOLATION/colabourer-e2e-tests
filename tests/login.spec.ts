import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-objects/LoginPage";
import { PageManager } from "../page-objects/PageManager";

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
const INVALID_PASSWORD = () => requireEnv("TEST_USER_PASSWORD_INVALID");

// Login tests must start logged out, even though the chromium project loads .auth/user.json.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("Login page matches screenshot", async ({ page }) => {
    test.skip(!!process.env.CI, "Baseline is Mac-only; Linux CI diffs flake");
    await expect(page).toHaveScreenshot("login.png");
  });

  test("Wrong password shows error", async ({ page }) => {
    const pm = new PageManager(page);
    await pm.loginPage.login(VALID_EMAIL(), INVALID_PASSWORD());
    await expect(
      page.getByText("Email or Password is Incorrect"),
    ).toBeVisible();
  });

  test("login with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
    await expect(page.getByText("Sign Out")).toBeVisible();
  });

  test("Unregistered email shows error", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login("test@test.com", "password123");
    await expect(
      page.getByText("Email or Password is Incorrect"),
    ).toBeVisible();
  });

  test("Logout redirects to login", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });

    await expect(page.getByText("Sign Out")).toBeVisible();
    await page.getByRole("button", { name: "Sign out" }).click();
    const dialog = page.getByRole("dialog", { name: "Sign out?" });
    const signOut = dialog.getByRole("button", { name: "Sign out" });
    await signOut.click();

    await expect(
      page.getByRole("button", { name: "Sign in", exact: true }),
    ).toBeVisible();

    await page.goBack();
    await expect(
      page.getByRole("button", { name: "Sign in", exact: true }),
    ).toBeVisible();

    await page.goto("/admin");
    await expect(
      page.getByRole("button", { name: "Sign in", exact: true }),
    ).toBeVisible();
  });

  test("Empty fields disable button", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await expect(loginPage.signInButton).toBeDisabled();

    await loginPage.passwordInput.fill(VALID_PASSWORD());
    await expect(loginPage.signInButton).toBeDisabled();

    await loginPage.emailInput.fill(VALID_EMAIL());
    await expect(loginPage.signInButton).toBeEnabled();
  });

  test("dashboard while logged out redirects to login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  });

  test("Forgot password link opens the reset form", async ({ page }) => {
    await page.getByRole("link", { name: "Forgot password" }).click();
    await expect(
      page.getByRole("heading", { name: "Forgot password" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/forgot-password/);
    await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  });

  test("Stay on sign out keeps the dashboard", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());
    await expect(page).toHaveURL(/\/admin/);

    await loginPage.dismissTourIfShown();

    await expect(page.getByText("Sign Out")).toBeVisible();
    await page.getByRole("button", { name: "Sign out" }).click();

    const dialog = page.getByRole("dialog", { name: "Sign out?" });
    const stayOnDashboard = dialog.getByRole("button", { name: "Stay" });
    await stayOnDashboard.click();

    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
  });
});
