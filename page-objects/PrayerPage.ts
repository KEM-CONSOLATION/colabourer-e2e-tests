import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class PrayerPage extends HelperBase {
  readonly header: Locator;
  readonly nameInput: Locator;
  readonly phoneInput: Locator;
  readonly descriptionInput: Locator;
  readonly submitButton: Locator;
  readonly nameErrorMessage: Locator;
  readonly phoneErrorMessage: Locator;
  readonly descriptionErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.getByText("Prayer request", { exact: true });
    this.nameInput = page.getByRole("textbox", { name: "Your name" });
    this.phoneInput = page.getByRole("textbox", { name: "Phone" });
    this.descriptionInput = page.getByRole("textbox", {
      name: "Prayer request",
    });
    this.submitButton = page.getByRole("button", {
      name: "Send prayer request",
    });

    this.nameErrorMessage = page.getByText("Enter your name (at least 2");
    this.phoneErrorMessage = page.getByText("Enter a valid phone number so");
    this.descriptionErrorMessage = page.getByText(
      "Write your prayer request (at",
    );
  }

  async open() {
    await this.page.goto("/prayer/zz-test-church-qa-do-not-use");
  }
}
