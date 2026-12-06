import { Locator, Page } from "@playwright/test";
import { HelperBase } from "./HelperBase";

export class EventsPage extends HelperBase {
  readonly header: Locator;
  readonly url: string;
  constructor(page: Page) {
    super(page);
    this.header = page.getByRole("heading", {
      name: "Events",
    });
    this.url = "/admin/events";
  }

  async open() {
    await this.page.goto(this.url);
  }
}
