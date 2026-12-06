import { Page, Locator } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class HomePage extends HelperBase {
  readonly churchHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.churchHeading = page.getByRole("heading", {
      name: "ZZ TEST Church (QA - do not use)",
    });
  }

  async open() {
    await this.page.goto("/c/zz-test-church-qa-do-not-use");
  }
}
