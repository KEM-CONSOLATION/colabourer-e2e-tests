import { Page, Locator } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class MembersPage extends HelperBase {
  readonly membersTable: Locator;
  readonly searchInput: Locator;
  readonly addMemberButton: Locator;
  readonly phoneErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.membersTable = page.getByRole("table");
    this.searchInput = page.getByRole("textbox", {
      name: "Search name or phone",
    });
    this.addMemberButton = page.getByRole("button", {
      name: "Add member",
      exact: true,
    });
    // Short match — full sentence with exact: true breaks when copy tweaks.
    this.phoneErrorMessage = page.getByText("Enter a valid Nigerian mobile");
  }

  async open() {
    await this.page.goto("/admin/members");
  }

  async openAddMember(): Promise<Locator> {
    await this.addMemberButton.click();
    const dialog = this.page.getByRole("dialog", { name: "Add member" });
    await dialog.waitFor({ state: "visible" });
    return dialog;
  }
}