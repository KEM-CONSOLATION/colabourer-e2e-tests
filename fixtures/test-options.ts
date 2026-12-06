import { test as base, expect, Locator } from "@playwright/test";
import { PageManager } from "../page-objects/PageManager";

type MyFixtures = {
  pm: PageManager;
 
  loggedInPm: PageManager;
  errorMessage: Locator;
};

export const test = base.extend<MyFixtures>({
  pm: async ({ page }, use) => {
    await use(new PageManager(page));
  },
  errorMessage: async ({ page }, use) => {
    await use(page.getByRole('heading', { name: /you do not have access/i }));
  },

  loggedInPm: async ({ page, pm }, use) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin/, { timeout: 20_000 });
    await pm.loginPage.dismissTourIfShown();
    await use(pm);
  },
});

export { expect } from "@playwright/test";
