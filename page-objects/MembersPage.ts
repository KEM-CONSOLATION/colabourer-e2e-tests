import { Page, Locator } from "@playwright/test";
import { HelperBase } from './HelperBase';
export class MembersPage extends HelperBase {
  readonly membersTable: Locator;

  constructor(page: Page) {
    super(page);
    this.membersTable = page.getByRole("table", { name: "Members" });
  }

  async open() {
    await this.page.goto("/admin/members");
  }
}
