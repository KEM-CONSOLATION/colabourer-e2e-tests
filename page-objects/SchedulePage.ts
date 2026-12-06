import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class SchedulePage extends HelperBase {
  readonly header: Locator;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Weekly service schedule Per",
    });
  }

  async open() {
    await this.page.goto("/admin/schedules");
  }
}
