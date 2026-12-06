import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class FinancePage extends HelperBase {
  readonly header: Locator;
  readonly url: string;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Finance",
    });
    this.url = "/admin/finance";
  }

  async open() {
    await this.page.goto(this.url);
  }
}
