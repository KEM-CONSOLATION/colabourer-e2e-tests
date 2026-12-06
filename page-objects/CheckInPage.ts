import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class CheckInPage extends HelperBase {
  readonly phoneInput: Locator;
  readonly submitButton: Locator;
  constructor(page: Page) {
    super(page);
    this.phoneInput = page.getByRole('textbox', { name: 'Your phone number' })
    this.submitButton = page.getByRole('button', { name: 'Continue' })

  }

  async open() {
    await this.page.goto("/check-in/zz-test-church-qa-do-not-use");
  }
}
