import { test, expect } from "../fixtures/test-options";
import { PageManager } from "../page-objects/PageManager";

test.describe("Members", () => {
  let pm: PageManager;

  test.beforeEach(async ({ loggedInPm }) => {
    pm = loggedInPm;
    await pm.membersPage.open();
  });

  test("Members table shows a header or row", async ({ page }) => {
    await expect(page).toHaveURL(/\/admin\/members/);
    await expect(
      page.getByRole("heading", { name: "Congregation Everyone on the" }),
    ).toBeVisible();

    await expect(
      pm.membersPage.membersTable.getByRole("columnheader", {
        name: "Name",
        exact: true,
      }),
    ).toBeVisible();
  });

  test("Empty add member fields keep save disabled", async ({ page }) => {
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

  test("Members row can be found with a parent and filter", async () => {
    const row = pm.membersPage.membersTable
      .getByRole("row")
      .filter({ hasText: "QA MB Present" });
    const phoneCell = row.getByRole("cell", {
      name: "2348000001202",
      exact: true,
    });

    await expect(row).toBeVisible();
    await expect(phoneCell).toBeVisible();
  });
});
