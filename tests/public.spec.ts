import { expect, test } from "../fixtures/test-options";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Public pages", () => {
  test("Church page loads", async ({ pm }) => {
    await pm.homePage.open();
    await expect(pm.homePage.churchHeading).toBeVisible();
  });

  test("Check-in with empty or invalid phone does not check in", async ({ pm }) => {
    await pm.checkInPage.open();
    await expect(pm.checkInPage.submitButton).toBeDisabled();
    await pm.checkInPage.phoneInput.fill('1234567890');
    await expect(pm.checkInPage.submitButton).toBeEnabled();
  });

  test("Prayer page loads", async ({ pm }) => {
    await pm.prayerPage.open();
    await expect(pm.prayerPage.header).toBeVisible();
    await pm.prayerPage.submitButton.click();

    await expect(pm.prayerPage.phoneErrorMessage).toBeVisible();
    await expect(pm.prayerPage.nameErrorMessage).toBeVisible();
    await expect(pm.prayerPage.descriptionErrorMessage).toBeVisible();

    await pm.prayerPage.nameInput.fill('John Doe');
    await pm.prayerPage.phoneInput.fill('1234567890');
    await pm.prayerPage.descriptionInput.fill('I need prayer for my family');
    await expect(pm.prayerPage.submitButton).toBeEnabled();
  });
});
