import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { MembersPage } from "./MembersPage";
import { HomePage } from "./HomePage";
import { CheckInPage } from "./CheckInPage";
import { PrayerPage } from "./PrayerPage";
import { SchedulePage } from "./SchedulePage";
import { DeskPage } from "./DeskPage";
import { FinancePage } from "./FinancePage";
import { EventsPage } from "./EventsPage";
import { GroupsPage } from "./GroupsPage";
export class PageManager {
  private readonly page: Page;
  private _loginPage?: LoginPage;
  private _membersPage?: MembersPage;
  private _homePage?: HomePage;
  private _checkInPage?: CheckInPage;
  private _prayerPage?: PrayerPage;
  private _schedulePage?: SchedulePage;
  private _deskPage?: DeskPage;
  private _financePage?: FinancePage;
  private _eventsPage?: EventsPage;
  private _groupsPage?: GroupsPage;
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
  get checkInPage() {
    return (this._checkInPage ??= new CheckInPage(this.page));
  }
  get prayerPage() {
    return (this._prayerPage ??= new PrayerPage(this.page));
  }
  get schedulePage() {
    return (this._schedulePage ??= new SchedulePage(this.page));
  }
  get deskPage() {
    return (this._deskPage ??= new DeskPage(this.page));
  } 
  get financePage() {
    return (this._financePage ??= new FinancePage(this.page));
  }
  get eventsPage() {
    return (this._eventsPage ??= new EventsPage(this.page));
  }
  get groupsPage() {
    return (this._groupsPage ??= new GroupsPage(this.page));
  }
}