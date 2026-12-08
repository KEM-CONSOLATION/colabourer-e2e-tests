import { expect, test } from "../fixtures/test-options";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Public pages @public", () => {
  test.describe.configure({ mode:'parallel' });
  
  test("Church page loads", async ({ pm }) => {
    await pm.homePage.open();
    await expect(pm.homePage.churchHeading).toBeVisible();
  });

  test("Check-in with empty or invalid phone does not check in", async ({
    pm,
  }) => {
    await pm.checkInPage.open();
    const closed = pm.checkInPage.closedMessage;
    const continueButton = pm.checkInPage.submitButton;

    await expect(closed.or(continueButton)).toBeVisible();

    if (await closed.isVisible()) {
      await expect(closed).toBeVisible();
      return; 
    }

    await expect(continueButton).toBeDisabled();
    await pm.checkInPage.phoneInput.fill("1234567890");
    await expect(pm.checkInPage.submitButton).toBeEnabled();
    await pm.checkInPage.submitButton.click();
    await expect(pm.checkInPage.phoneErrorMessage).toBeVisible();
  });

  test("Prayer with empty fields does not send", async ({ pm, page }) => {
    let posted = false;
    await page.route("**/*", async (route) => {
      if (route.request().method() === "POST") {
        posted = true;
        return route.fulfill({ status: 200, body: "{}" });
      }
      return route.continue();
    });

    await pm.prayerPage.open();
    await expect(pm.prayerPage.header).toBeVisible();
    await pm.prayerPage.submitButton.click();

    await expect(pm.prayerPage.phoneErrorMessage).toBeVisible();
    await expect(pm.prayerPage.nameErrorMessage).toBeVisible();
    await expect(pm.prayerPage.descriptionErrorMessage).toBeVisible();

    expect(posted).toBe(false);
  });
});
