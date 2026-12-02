import { Page, Locator } from "@playwright/test";
export class MembersPage {
  readonly page: Page;
  readonly membersTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.membersTable = page.getByRole("table", { name: "Members" });
  }

  async open() {
    await this.page.goto("/admin/members");
  }
}
