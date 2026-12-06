import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class SchedulePage extends HelperBase {
  readonly header: Locator;
  readonly absenceCareGroupHint: Locator;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Weekly service schedule Per",
    });
    this.absenceCareGroupHint = page.getByRole("button", {
      name: "For “we missed you” only.",
    });
  }

  async open() {
    await this.page.goto("/admin/schedules");
  }
}
