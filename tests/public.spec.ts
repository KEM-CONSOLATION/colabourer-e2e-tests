import { expect, test } from "../fixtures/test-options";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Public pages", () => {
  test("Church page loads", async ({ pm }) => {
    await pm.homePage.open();
    await expect(pm.homePage.churchHeading).toBeVisible();
  });
});
