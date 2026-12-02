import { test, expect, type Page } from "@playwright/test";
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

// async function loginAsValidUser(page: Page) {
//   await page.getByRole("textbox", { name: "Email" }).fill(VALID_EMAIL());
//   await page.getByRole("textbox", { name: "Password" }).fill(VALID_PASSWORD());
//   await page.getByRole("button", { name: "Sign In" }).click();
//   // The login request and the redirect to /admin can take longer than the
//   // default 5s assertion timeout, so wait for the redirect explicitly.
//   await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
//   await expect(page.getByText("Sign Out")).toBeVisible();
// }

test.beforeEach(async ({ page }) => {
  await page.goto("/login");
});

test.describe("Login", () => {
  test("Wrong password shows error", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(VALID_EMAIL());
    await page.getByRole("textbox", { name: "Password" }).fill("password123");
    await page.getByRole("button", { name: "Sign In" }).click();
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
    await page.getByRole("textbox", { name: "Email" }).fill("test@test.com");
    await page.getByRole("textbox", { name: "Password" }).fill("password123");
    await page.getByRole("button", { name: "Sign In" }).click();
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
    const email = page.getByRole("textbox", { name: "Email" });
    const password = page.getByRole("textbox", { name: "Password" });
    const signIn = page.getByRole("button", { name: "Sign in" });

    await expect(signIn).toBeDisabled();

    await password.fill(VALID_PASSWORD());
    await expect(signIn).toBeDisabled(); // email is still empty

    await email.fill(VALID_EMAIL());
    await expect(signIn).toBeEnabled();
  });

  test("dashboard while logged out redirects to login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  });
});
