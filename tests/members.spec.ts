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

  test("Empty add member fields keep save disabled", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    const skipTour = page.getByRole("button", { name: "Skip" });
    await skipTour.click();

    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Members", exact: true })
      .click();

    const addMemberButton = page.getByRole("button", {
      name: "Add member",
      exact: true,
    });
    await expect(addMemberButton).toBeVisible();
    await addMemberButton.click();

    const addMemberDialog = page.getByRole("dialog", { name: "Add member" });
    await expect(addMemberDialog).toBeVisible();

    await addMemberDialog.getByRole("textbox", { name: "Email" }).click();

    await expect(page.getByText("First name is required")).toBeVisible();
    await expect(page.getByText("Last name is required")).toBeVisible();
    await expect(page.getByText("Phone number is required")).toBeVisible();

    const saveMemberButton = page.getByRole("button", {
      name: "Save member",
      exact: true,
    });
    await expect(saveMemberButton).toBeDisabled();
  });

  test("Invalid phone shows Nigerian mobile error", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    const skipTour = page.getByRole("button", { name: "Skip" });
    await skipTour.click();

    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Members", exact: true })
      .click();

    const addMemberButton = page.getByRole("button", {
      name: "Add member",
      exact: true,
    });
    await expect(addMemberButton).toBeVisible();
    await addMemberButton.click();

    const addMemberDialog = page.getByRole("dialog", { name: "Add member" });
    await expect(addMemberDialog).toBeVisible();

    await addMemberDialog
      .getByRole("textbox", { name: "Phone" })
      .fill("222474772828");
    await expect(
      page.getByText(
        "Enter a valid Nigerian mobile (e.g. 0803 123 4567 or +234 803 123 4567)",
        { exact: true },
      ),
    ).toBeVisible();
  });

  test("Can message is checked by default", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

    const skipTour = page.getByRole("button", { name: "Skip" });
    await skipTour.click();

    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Members", exact: true })
      .click();

    const addMemberButton = page.getByRole("button", {
      name: "Add member",
      exact: true,
    });
    await expect(addMemberButton).toBeVisible();
    await addMemberButton.click();

    const addMemberDialog = page.getByRole("dialog", { name: "Add member" });
    await expect(addMemberDialog).toBeVisible();

    await expect(
      addMemberDialog.getByRole("checkbox", {
        name: "They agreed to messages",
      }),
    ).toBeChecked();
  });

  test("Members row can be found with a parent and filter", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(VALID_EMAIL(), VALID_PASSWORD());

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

    const row = page.getByRole("row").filter({ hasText: "QA MB Present" });
    const phoneCell = row.getByRole("cell", {
      name: "2348000001202",
      exact: true,
    });

    await expect(row).toBeVisible();
    await expect(phoneCell).toBeVisible();
  });
});
