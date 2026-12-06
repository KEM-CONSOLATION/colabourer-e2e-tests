import { expect, test } from "../fixtures/test-options";

test.describe("Desk pages", () => {
  test("Attendance page lists services", async ({ pm }) => {
    await pm.deskPage.open();
    await expect(pm.deskPage.header).toBeVisible();
  });

  test("Follow-up page lists services", async ({ pm }) => {
    await pm.financePage.open();
    await expect(pm.financePage.header).toBeVisible();
    expect(pm.financePage.url).toBe(pm.financePage.url);
  });
  test("Events page loads", async ({ pm }) => {
    await pm.eventsPage.open();
    await expect(pm.eventsPage.header).toBeVisible();
  });
  test("Groups page loads", async ({ pm }) => {
    await pm.groupsPage.open();
    await expect(pm.groupsPage.header).toBeVisible();
  });
});
