import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class DeskPage extends HelperBase {
  readonly header: Locator;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Live services Open services",
    });
  }

  async open() {
    await this.page.goto("/admin/attendance");
  }
}
