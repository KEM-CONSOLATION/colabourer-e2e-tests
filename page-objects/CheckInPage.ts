import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class CheckInPage extends HelperBase {
  readonly phoneInput: Locator;
  readonly submitButton: Locator;
  readonly phoneErrorMessage: Locator; 
  readonly closedMessage: Locator;
  constructor(page: Page) {
    super(page);
    this.phoneInput = page.getByRole('textbox', { name: 'Your phone number' })
    this.submitButton = page.getByRole('button', { name: 'Continue' })
    this.phoneErrorMessage = page.getByText('Enter a valid Nigerian mobile')
    this.closedMessage = page.getByText("No service is open for check-in")

  }

  async open() {
    await this.page.goto("/check-in/zz-test-church-qa-do-not-use");
  }
}
