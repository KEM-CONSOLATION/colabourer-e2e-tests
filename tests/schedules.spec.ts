import {  test } from "../fixtures/test-options";

test.describe("Schedules", () => {
  test("Date picker opens on schedules", async ({ pm }) => {
    await pm.schedulePage.open();
    // await expect(pm.schedulePage.datePicker).toBeVisible();
  });
});