# Playwright 3-Week Plan

Build a basic-to-intermediate Playwright suite on Co-Labourer in `colabourer-e2e-tests`, covering Course 1 skills, 1 to 2 focused hours a day.

## Status

Checked against the repo on **8 Dec 2026, 2:38 PM WAT**, local `README.md` added (push when ready). Week 3 course items are complete aside from skipped plan lines. Date picker remains skipped. Last verified green CI was run [#53](https://github.com/KEM-CONSOLATION/colabourer-e2e-tests/actions) on `2b2cdf7`.

| Result | Count |
|---|---|
| Done | 42 |
| Partly done | 0 |
| Skipped | 3 |
| Not started | 0 |

**Known issue: the suite was flaky when run in parallel before `storageState`.** Earlier checks failed login/navigation races when tests shared one account and signed out mid-run. `storageState` is now in place; parallel still needs a fresh check if you turn workers back up. Check-in also depends on whether a live service is open; the test skips when closed.

Week 1–3 course plan items are complete (aside from skipped items). After Week 3: repo review, CV, Course 2.

> Drop this file in the root of `KEM-CONSOLATION/colabourer-e2e-tests`. When you push, ask Cursor to check the repo against this file, tick what is done, and review your latest test. Use the exact file and test names shown; they are how progress is matched.

Legend: `[x]` done · `[~]` partly done · `[ ]` not done or not verified

---

## Safety Rules

These tests run against the live site at `https://www.colabourer.com`. There is no known staging URL.

- Use only the test church **ZZ TEST Church (QA - do not use)**, slug `zz-test-church-qa-do-not-use`.
- Do not use the platform super admin.
- Do not test on a real church, for example Dominion City Parliamentary.
- Keep tests read-only unless you mock the write with `page.route()` or use a staging Supabase project.
- Do not send SMS, spend wallet units, take payments, change billing, or send bulk email.
- Do not remove desk users or touch the owner row.
- Prefer read-only checks: open a page, see a heading, or check a disabled button or a validation message.
- Anything that would create, edit, or delete real data needs `page.route()` (a network mock so nothing is saved) or a staging Supabase project.

---

## Co-Labourer App Map

The staff desk is a Next.js + Supabase app at `https://www.colabourer.com`. There is no members app: members use public pages. The suite runs against this live site. An older internal note recommended a separate Supabase project and not pointing automated tests at production.

**Confirmed routes and facts** (from the Co-Labourer review and upgrade chat, QA through 30 Nov 2026, and the rundown on 1 Dec 2026):

- **Auth:** `/login`, `/signup`, `/forgot-password`. A valid pastor login lands on `/admin`. Sign out asks *Stay* or *Sign out*, then goes to `/login`.
- **Public church pages** (test church slug): `/c/<slug>`, `/check-in/<slug>` (add `?kiosk=1` for kiosk mode), `/prayer/<slug>`, `/feedback/church/<slug>`.
- **People:** `/admin/members` and `/admin/members/<id>`, `/admin/first-timers`, `/admin/new-converts`, `/admin/households`, `/admin/discipleship`, `/admin/life-events`, `/admin/follow-up` (Soul Tracker), `/admin/kids`.
- **Gatherings:** `/admin/schedules`, `/admin/attendance`, `/admin/events`, `/admin/groups`, `/admin/sermons`, `/admin/branches`.
- **Also confirmed:** `/admin/finance`, `/admin/wallet`, `/admin/billing` (owner only), `/admin/tasks`, `/admin/settings`.
- **Desk pages to open from the sidebar** rather than guessing the path: Team, Roles, Organisation, SMS, Reports, Pledges, Export, Account.
- **Desk roles:** Owner / Lead Pastor, Senior Pastor, Admin, Treasurer, Follow Up, Viewer, Children's Teacher, Cell Leader / HOD, Branch Pastor, State / Country Lead.
- A blocked page shows *"You do not have access to this page…"*. Church members are not desk logins.
- **Add member** needs first name, last name and a valid Nigerian mobile. A duplicate phone is rejected and nothing is created.
- **Public check-in** looks up by phone. New guests enter first name, last name, optional email and address, and a service.

---

## Course 1 Skills in This Plan

Basic to intermediate. Every core skill from Artem Bondar's Playwright Course 1 is a small test on a real Co-Labourer page.

| Skill | Where |
|---|---|
| `test.describe`, `beforeEach`, and first checks | Week 1 (done) |
| Locators: `getByRole`, `getByLabel`, `getByTestId`, parent/child, filter | Week 2 |
| Assertions, including soft assertions | Week 2 |
| Auto-waiting and timeouts | Week 2 |
| Inputs, checkbox, dropdown, tooltip, dialog, web table, date picker | Weeks 2 and 3 |
| Page objects, `PageManager`, helper base class | Week 2 |
| `faker` and parameterized tests | Week 3 |
| Fixtures and shared auth (`storageState`) | Week 3 |
| API mocking with `page.route()`, and the `request` fixture | Week 3 |
| Env, config, tags, screenshots and trace, visual testing, mobile, CI | Week 3 |

One small test per item. Two short ones on some days is fine. Do not start Course 2 work until Week 3 is done.

---

## Week 1: Plain Specs on Login and Sign-Up

**Goal:** 8 green tests, and you can debug a failure yourself.

- [x] **Valid login lands on `/admin`.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("login with valid credentials")` · Day 1
- [x] **Wrong password with a real email shows an error.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Wrong password shows error")` · Day 1
- [x] **Unregistered email shows an error.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Unregistered email shows error")` · Day 1
- [x] **Empty fields keep Sign in disabled.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Empty fields disable button")` · Day 1
- [x] **Dashboard while logged out redirects to login.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("dashboard while logged out redirects to login")` · Day 1
- [x] **Logout works and back does not reopen the dashboard.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Logout redirects to login")` · Day 1
- [x] **Group login tests with a shared `beforeEach`.**
  `tests/login.spec.ts` · `test.describe("Login")` · Day 1
- [x] **Empty or invalid sign-up fields keep the form from submitting (no DB writes).**
  `tests/signup.spec.ts` · `test.describe("Signup")` · `test("empty or invalid fields keep the form from submitting")` · Day 1
- [x] **Links between Sign in and Open an account work (no DB writes).**
  `tests/signup.spec.ts` · `test.describe("Signup")` · `test("links between Sign in and Open an account work")` · Day 1
- [ ] ~~Break tests on purpose, read the error and trace, fix them~~ *(skipped)*

---

## Week 2: Page Objects, Locators and UI Components

**Goal:** Page objects, locators, assertions, waiting, and UI components on login and Members. One small test per item.

- [x] **Move login steps into `page-objects/LoginPage.ts`.** Export `class LoginPage`, and use it in `tests/login.spec.ts`. (Days 8 to 9)
- [x] **Add `page-objects/MembersPage.ts`.** Export `class MembersPage` with an `open()` that goes to `/admin/members`. (Days 10 to 11)
- [x] **Web table: a logged-in pastor opens `/admin/members`, and a header or a row is visible (read-only).**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Members table shows a header or row")` · Days 10 to 11
- [x] **Add member with an empty first name, last name or phone stays disabled or shows an error. Do not click save.**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Empty add member fields keep save disabled")` · Days 10 to 11
  *The test asserts the three "required" messages and that Save member is disabled. It never clicks save.*
- [x] **An invalid phone shows the Nigerian mobile error. Do not submit.**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Invalid phone shows Nigerian mobile error")` · Day 12
  *The test fills an invalid phone and asserts the Nigerian mobile error text. It never submits.*
- [ ] ~~**A phone already in the test church shows the duplicate message and creates nothing.** If you are not sure it will reject, use `page.route()` or a staging Supabase project.~~ *(skipped)*
  ~~`tests/members.spec.ts` · `test.describe("Members")` · `test("Duplicate phone shows already-used message")` · Day 12~~
- [x] **On Add member, *Can message* is checked by default. Do not save.** If you find a radio, assert it the same way and do not save.
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Can message is checked by default")` · Day 12
  *The test asserts the "They agreed to messages" checkbox is checked. It never saves.*
- [x] **The login link opens `/forgot-password` and the form is visible. Do not submit.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Forgot password link opens the reset form")` · Day 13
  *The test asserts the heading, the `/forgot-password` URL and the Email field. It never submits.*
- [x] **Open the Stay / Sign out confirm, click Stay, and you are still on `/admin`.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Stay on sign out keeps the dashboard")` · Day 13
- [x] **On `/signup`, open Denomination and assert an option is there. Do not submit.**
  `tests/signup.spec.ts` · `test.describe("Signup")` · `test("Denomination dropdown shows an option")` · Day 13
  *The test clicks Denomination and asserts the Catholic option. It never submits.*
- [x] **Add `page-objects/PageManager.ts` (`export class PageManager`) and `page-objects/HelperBase.ts` (`export class HelperBase`), move credentials into `.env`, and add `.env.example`.**
  *`HelperBase` is done, and `LoginPage` and `MembersPage` extend it. `PageManager` is done and used in `test("Wrong password shows error")`. `.env` and `.env.example` are done.*
- [x] **Clean up locators with `getByRole`, `getByLabel` and `getByTestId`, and use a parent/child chain and a filter on Members.**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Members row can be found with a parent and filter")` · Day 14
  *The test finds the `QA MB Present` row with `filter`, then checks its phone cell with a child locator. It passes with 1 worker and is pushed in `0f2ec4f`.*
- [x] **On `/admin`, use one generic check (such as the URL) and one locator check (`toBeVisible`). Add one `expect.soft`.**
  `tests/dashboard.spec.ts` · `test.describe("Dashboard")` · `test("Dashboard URL and heading are visible")` · Day 14
  *The test asserts the URL, the church desk text and the church heading, and has one `expect.soft` on Sign Out. It passes with 1 worker.*
- [x] **On `/admin/follow-up`, do not use `page.waitForTimeout`. Let `expect` wait for the heading. If you need a longer wait, set a timeout on that `expect` only.**
  `tests/follow-up.spec.ts` · `test.describe("Follow-up")` · `test("Soul Tracker heading appears without a hard wait")` · Day 14
  *The test clicks Soul Tracker, asserts the `/admin/follow-up` URL and the Soul Tracker heading. It has no hard wait.*

---

## Week 3: Data, Fixtures, API, Config and CI

**Goal:** Data, fixtures, API mocks, shared login, config and reporting, plus read-only public and desk pages. CI is already passing. Two short tests on some days is fine.

- [x] **Add a login fixture in `fixtures/test-options.ts`.** Export `const test`. (Days 15 to 16)
  *Exports `pm` and `loggedInPm`. Desk specs import `test` from this file.*
- [x] **Save a logged-in session with `storageState` in `tests/auth.setup.ts`, and reuse `.auth/user.json` in `playwright.config.ts`** so most desk tests skip the login form. (Days 15 to 16)
  *`setup` project writes `.auth/user.json`. Chromium/webkit load it. Login and signup clear storage with `test.use({ storageState: { cookies: [], origins: [] } })`.*
- [x] **Public church page loads (read-only).**
  `tests/public.spec.ts` · `test.describe("Public pages")` · `test("Church page loads")` · Day 17
- [x] **Public check-in loads, and an empty or invalid phone does not check anyone in. Do not finish a check-in.**
  `tests/public.spec.ts` · `test.describe("Public pages")` · `test("Check-in with empty or invalid phone does not check in")` · Day 17
  *Empty keeps Continue disabled; invalid phone shows the Nigerian mobile error and does not finish check-in.*
- [x] **Public prayer loads, and empty fields do not send a request.**
  `tests/public.spec.ts` · `test.describe("Public pages")` · `test("Prayer with empty fields does not send")` · Day 17
  *Empty submit shows name, phone and prayer validation errors. Nothing is sent.*
- [x] **Read-only desk pages load. Do not add, edit, close or mark anyone present.**
  `tests/desk-pages.spec.ts` · `test.describe("Desk pages")` · `test("Attendance page lists services")` · `test("Finance page loads")` · `test("Events page loads")` · `test("Groups page loads")`. Soul Tracker is in `tests/follow-up.spec.ts` · `test("Soul Tracker heading appears without a hard wait")`. (Day 18)
  *All four desk pages assert a heading. Soul Tracker uses `loggedInPm` again and passes.*
- [ ] ~~**Date picker opens on `/admin/schedules` or `/admin/events`. Do not save.**~~ *(skipped — no date picker on either page; Skip dates is a checkbox list, not a picker)*
  ~~`tests/schedules.spec.ts` · `test.describe("Schedules")` · `test("Date picker opens on schedules")` · Day 18~~
- [x] **Tooltip or hint on `/admin/schedules`** (QA saw a tip on absence-care groups). If none, skip and tell me.
  `tests/schedules.spec.ts` · `test.describe("Schedules")` · `test("Absence care group shows a hint")` · Day 18
  *Asserts the absence-care tip control is visible. Hovering it reveals a `role="tooltip"` with the full hint text.*
- [x] **A Follow Up or Admin login is denied a blocked page (read-only).** Needs a second login in `.env`.
  `tests/access.spec.ts` · `test.describe("Access")` · `test("Follow Up is denied finance")` · `test("Admin is denied billing")` · Day 19
  *Clears `storageState`, logs in as Follow Up / Admin, opens finance / billing, asserts the access-denied heading. Add the new env vars to `.env.example`, GitHub secrets, and `playwright.yml` for CI.*
- [x] **Mock an API with `page.route()` on `/admin/members`: return fake data, then change a real response, and check the page. Nothing real is saved.**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Members list shows mocked data")` · `test("Members list shows a modified name")` · Day 19
  *Full fulfill shows `Mocked Zebra`. `route.fetch()` + rewrite shows `Modified Nameqa` after searching `QA`. Search triggers the client API.*
- [x] **`request` fixture: as a non-owner, GET `/api/dashboard/billing` and expect 403. Do not POST.**
  `tests/api/billing.spec.ts` · `test.describe("Billing API")` · `test("Non-owner billing request returns 403")` · Day 19
  *Logs in as Admin, `page.request.get("/api/dashboard/billing")`, expects 403. No POST.*
- [x] **Fill Add member with a generated name and phone, and assert the fields. Do not save.**
  `tests/members.spec.ts` · `test.describe("Members")` · `test("Add member form accepts generated name and phone")` · Day 20
  *Uses `@faker-js/faker` for first/last/phone; asserts `toHaveValue`; does not save.*
- [x] **Parameterized invalid phones in one describe. Do not submit anything that writes data.**
  `tests/members.spec.ts` · `test.describe("Invalid member phones")` · `test("Letters only shows Nigerian mobile error")` · `test("Too short number shows Nigerian mobile error")` · `test("Missing leading zero shows Nigerian mobile error")` · Day 20
  *Data table + `for` loop; each case asserts the Nigerian mobile error; no save.*
- [x] **Tag `test.describe("Members")` with `@members` in `tests/members.spec.ts`, and `test.describe("Public pages")` with `@public` in `tests/public.spec.ts`.** Run one tag with `--grep`. On `tests/public.spec.ts`, add `test.describe.configure({ mode: "parallel" })`. (Day 20)
  *Describes are `Members @members` and `Public pages @public`. Public pages use `test.describe.configure({ mode: "parallel" })`.*
- [x] **Turn on screenshots, video and trace in `playwright.config.ts`, or run once with `--trace on`, then open the HTML report and a trace.** (Day 21)
- [x] **Optional: visual check on `/login`. Skip if too flaky on CI.**
  `tests/login.spec.ts` · `test.describe("Login")` · `test("Login page matches screenshot")` · Day 21, optional
  *Uses `toHaveScreenshot("login.png")`. Skipped on CI (`Baseline is Mac-only`).*
- [x] **Add a phone viewport project named `Mobile Chrome` in `playwright.config.ts`.** Run `test("Church page loads")` or `test("login with valid credentials")` in it. (Day 21)
  *Project `Mobile Chrome` uses Pixel 5, `testMatch` public.spec + `grep` Church page loads only.*
- [x] **In `playwright.config.ts`, set retries, reporters and projects. Credentials stay in `.env`. Add `.env.example` if that is still missing.** (Day 21)
- [x] **Push to GitHub with GitHub Actions passing and env secrets set.** `.github/workflows/playwright.yml`
  *`origin/main` at `2b2cdf7`. Follow Up and Admin secrets wired. Actions run #53 succeeded.*
- [x] **Upload the HTML report as a CI artifact.** `.github/workflows/playwright.yml` · Day 1
- [x] **Write `README.md`: what is tested, how to run, structure.** (Day 21)
  *Covers coverage table, setup, run commands, tags/Mobile Chrome, structure, CI, and safety.*

---

## After Week 3

- [x] Repo review with me
  *Repo review done with Grok bot.*
- [x] QA CV made and QA roles added to the daily job search
  *QA CV made.*
- [ ] Start Course 2: API testing
- [ ] Tests that create or change data (add a member, finish a check-in, close a service, add a finance entry) need `page.route()` mocking or a staging Supabase project
- [ ] Do not run the suite as the platform super admin, and do not point it at a real church such as Dominion City Parliamentary

---

## Working Rules

- One small win a day. No new tutorials until something actually blocks you. Send code at the end of each week.
- This is Course 1 applied to Co-Labourer, basic to intermediate.
- Use the exact file and test names shown in this plan.
- Ticks come from reading the repo, not from assuming a push is complete.

---

## How to Review My Progress (for Cursor)

When I ask you to check my progress, read this file and the repo. Then be blunt.

- Tick an item only when the repo shows the exact file and test name implemented and passing. Do not tick from a promise, a draft, or a partial match on a different name.
- Keep the existing 8 Week 1 test names unchanged:
  - `test("login with valid credentials")`
  - `test("Wrong password shows error")`
  - `test("Unregistered email shows error")`
  - `test("Empty fields disable button")`
  - `test("dashboard while logged out redirects to login")`
  - `test("Logout redirects to login")`
  - `test("empty or invalid fields keep the form from submitting")`
  - `test("links between Sign in and Open an account work")`
- Every test must assert something.
- Every expect with a matcher must be awaited.
- No bare `expect(locator)` without a matcher.
- Locators are always truthy, so do not write `if (!locator)`.
- Assertions stay in tests, not in page objects. Page objects find things and do things; the test checks the result.
- Prefer `getByRole`, `getByLabel`, and `getByTestId` over brittle CSS or `nth()`.
- Do not use `page.waitForTimeout`. Let `expect` wait, or set a timeout on that `expect` only.
- No hardcoded credentials. Use `.env`.
- Keep tests read-only on the live site unless the write is mocked with `page.route()` or run against a staging project.
- I write tests by hand. Review and explain what is wrong or missing. Do not write the tests for me.
