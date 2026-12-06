import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { MembersPage } from "./MembersPage";
import { HomePage } from "./HomePage";

export class PageManager {
  private readonly page: Page;
  private _loginPage?: LoginPage;
  private _membersPage?: MembersPage;
  private _homePage?: HomePage;

  constructor(page: Page) {
    this.page = page;
  }

  get loginPage() {
    return (this._loginPage ??= new LoginPage(this.page));
  }

  get membersPage() {
    return (this._membersPage ??= new MembersPage(this.page));
  }
  get homePage() {
    return (this._homePage ??= new HomePage(this.page));
  }
}