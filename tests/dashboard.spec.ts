import { test, expect } from "../fixtures/test-options";

test.describe("Dashboard", () => {
  // loggedInPm opens /admin using the saved session from auth.setup.ts.
  test("Dashboard URL and heading are visible", async ({ loggedInPm, page }) => {
    await expect(page).toHaveURL(/\/admin/);

    const churchDesk = page.getByText("Church desk", { exact: true });
    await expect(churchDesk).toBeVisible();

    await expect.soft(page.getByText("Sign Out")).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "ZZ TEST Church (QA - do not" }),
    ).toBeVisible();
  });
});
