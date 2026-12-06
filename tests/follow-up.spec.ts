import { test, expect } from "../fixtures/test-options";

test.describe("Follow-up", () => {
  test("Soul Tracker heading appears without a hard wait", async ({
    loggedInPm,
    page,
  }) => {
    await page.getByRole("button", { name: "People", exact: true }).click();
    await page
      .getByRole("region", { name: "People" })
      .getByRole("link", { name: "Soul Tracker" })
      .click();

    await expect(page).toHaveURL(/\/admin\/follow-up/);
    await expect(
      page.getByRole("heading", { name: "Soul Tracker" }),
    ).toBeVisible();
  });
});
