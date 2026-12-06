import { expect, test } from "../fixtures/test-options";

test.describe("Schedules", () => {
  test("Date picker opens on schedules", async ({ pm }) => {
    await pm.schedulePage.open();
  });
  test("Absence care group shows a hint", async ({ pm }) => {
    await pm.schedulePage.open();
    await expect(pm.schedulePage.absenceCareGroupHint).toBeVisible();
  });
});
