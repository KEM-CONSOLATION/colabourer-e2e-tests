import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class GroupsPage extends HelperBase {
  readonly header: Locator;
  readonly url: string;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Departments and small groups",
    });
    this.url = "/admin/groups";
  }

  async open() {
    await this.page.goto(this.url);
  }
}
