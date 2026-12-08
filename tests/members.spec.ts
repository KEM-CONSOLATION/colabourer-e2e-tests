import { test, expect } from "../fixtures/test-options";
import { PageManager } from "../page-objects/PageManager";
import { faker } from "@faker-js/faker";

test.describe("Members @members", () => {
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

  test("Members list shows mocked data", async ({ page }) => {
    await page.route("**/api/dashboard/members**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          members: [
            {
              id: "fake-1",
              firstName: "Mocked",
              lastName: "Zebra",
              phone: "2348000999999",
              email: null,
              gender: "MALE",
              status: "ACTIVE",
              pipeline: "ACTIVE_MEMBER",
              demographic: "ADULT",
              whatsappValid: true,
              messagingConsent: true,
              bornAgain: false,
              waterBaptized: false,
              foundationGraduate: false,
              workforce: false,
              attendanceCount: 0,
              consecutiveAbsences: 0,
              birthday: null,
              notes: null,
              photoUpdatedAt: null,
              branch: { id: "b1", name: "Main branch" },
            },
          ],
          page: 1,
          pageSize: 25,
          total: 1,
          pageCount: 1,
        }),
      });
    });
    await page
      .getByRole("textbox", { name: "Search name or phone" })
      .fill("Zebra");

    await expect(
      pm.membersPage.membersTable
        .getByRole("row")
        .filter({ hasText: "Mocked Zebra" }),
    ).toBeVisible();
  });

  test("Members list shows a modified name", async ({ page }) => {
    await page.route("**/api/dashboard/members**", async (route) => {
      const response = await route.fetch();
      const json = await response.json();

      if (json.members?.length) {
        json.members[0].firstName = "Modified";
        json.members[0].lastName = "Nameqa";
      }

      await route.fulfill({
        response,
        json,
      });
    });

    await page
      .getByRole("textbox", { name: "Search name or phone" })
      .fill("QA");

    await expect(
      pm.membersPage.membersTable
        .getByRole("row")
        .filter({ hasText: "Modified Nameqa" }),
    ).toBeVisible();
  });

  test("Add member form accepts generated name and phone", async ({ page }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const phone = `0803${faker.string.numeric(7)}`;
    const addMemberButton = page.getByRole("button", {
      name: "Add member",
      exact: true,
    });
    await expect(addMemberButton).toBeVisible();
    await addMemberButton.click();

    const addMemberDialog = page.getByRole("dialog", { name: "Add member" });
    await expect(addMemberDialog).toBeVisible();

    await addMemberDialog
      .getByRole("textbox", { name: "First name" })
      .fill(firstName);
    await addMemberDialog
      .getByRole("textbox", { name: "Last name" })
      .fill(lastName);
    await addMemberDialog.getByRole("textbox", { name: "Phone" }).fill(phone);

    await expect(
      addMemberDialog.getByRole("textbox", { name: "First name" }),
    ).toHaveValue(firstName);
    await expect(
      addMemberDialog.getByRole("textbox", { name: "Last name" }),
    ).toHaveValue(lastName);
    await expect(
      addMemberDialog.getByRole("textbox", { name: "Phone" }),
    ).toHaveValue(phone);
  });
});

test.describe("Invalid member phones", () => {
  let pm: PageManager;

  test.beforeEach(async ({ loggedInPm }) => {
    pm = loggedInPm;
    await pm.membersPage.open();
  });

  const cases = [
    {
      title: "Letters only shows Nigerian mobile error",
      phone: "abcdefghij",
    },
    {
      title: "Too short number shows Nigerian mobile error",
      phone: "0803",
    },
    {
      title: "Missing leading zero shows Nigerian mobile error",
      phone: "80312345670", 
    },
  ] as const;
  for (const { title, phone } of cases) {
    test(title, async ({ page }) => {
      const addMemberButton = page.getByRole("button", {
        name: "Add member",
        exact: true,
      });
      await expect(addMemberButton).toBeVisible();
      await addMemberButton.click();

      const addMemberDialog = page.getByRole("dialog", { name: "Add member" });
      await expect(addMemberDialog).toBeVisible();

      await addMemberDialog.getByRole("textbox", { name: "Phone" }).fill(phone);
      await expect(page.getByText("Enter a valid Nigerian mobile (e.g. 0803 123 4567 or +234 803 123 4567)", { exact: true })).toBeVisible();
    });
  }
});
