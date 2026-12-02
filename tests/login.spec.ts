import { test, expect } from "@playwright/test";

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
const INVALID_PASSWORD = () => requireEnv("TEST_USER_PASSWORD_INVALID");
const VALID_PASSWORD = () => requireEnv("TEST_USER_PASSWORD");

test.beforeEach(async ({ page }) => {
  await page.goto("/login");
});

test.describe("Login", () => {
  test("login with InValid credentials", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).fill("test@test.com");
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(INVALID_PASSWORD());
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(
      page.getByText("Email or Password is Incorrect"),
    ).toBeVisible();
  });

  test("login with valid credentials", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(VALID_EMAIL());
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(VALID_PASSWORD());
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByText("Sign Out")).toBeVisible();
    await expect(page).toHaveURL(/\/admin/);
  });

  test("Logout redirects to login", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(VALID_EMAIL());
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(VALID_PASSWORD());
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByText("Sign Out")).toBeVisible();

    await page.getByRole("button", { name: "Sign out" }).click();
    const dialog = await page.getByRole("dialog", { name: "Sign out?" });
    const signOut = await dialog.getByRole("button", { name: "Sign out" });
    await signOut.click();

    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();

    await page.goto("/admin");
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  });

  test("Empty fields disable button", async ({ page }) => {
    const email = page.getByRole("textbox", { name: "Email" });
    const password = page.getByRole("textbox", { name: "Password" });
    const signIn = page.getByRole("button", { name: "Sign in" });

    await expect(signIn).toBeDisabled();

    await email.click();
    await password.click(); // email blurs, so its error shows
    await page.getByRole("heading", { name: "Sign in" }).click(); // password blurs, so its error shows

    await expect(signIn).toBeDisabled();

    await email.fill(VALID_EMAIL());
    await expect(signIn).toBeDisabled();

    await password.fill(VALID_PASSWORD());
    await expect(signIn).toBeEnabled();
  });

  test("dashboard while logged out redirects to login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  });
});
