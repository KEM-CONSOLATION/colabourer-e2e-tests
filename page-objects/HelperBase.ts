import { Locator, Page } from '@playwright/test';

export class HelperBase {
  protected readonly page: Page;
   readonly accessDeniedHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accessDeniedHeading = page.getByRole('heading', { name: /you do not have access/i });
  }

  /**
   * Dismisses the product tour if it appears. Waits briefly for the Skip button
   * and carries on when it never shows, so tests do not hang on a missing tour.
   */
  async dismissTourIfShown() {
    const skipTour = this.page.getByRole("button", { name: "Skip" });
    const shown = await skipTour
      .waitFor({ state: "visible", timeout: 5000 })
      .then(
        () => true,
        () => false,
      );
    if (shown) {
      await skipTour.click();
    }
  }

  
}