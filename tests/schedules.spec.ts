import { expect, test } from "../fixtures/test-options";

test.describe("Schedules", () => {
  test("Schedules page loads", async ({ pm }) => {
    await pm.schedulePage.open();
    // await expect(pm.schedulePage.header).toBeVisible();
  });
});