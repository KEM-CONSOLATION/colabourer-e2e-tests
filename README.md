# Co-Labourer E2E Tests

![Playwright Tests](https://github.com/KEM-CONSOLATION/colabourer-e2e-tests/actions/workflows/playwright.yml/badge.svg)

Playwright end-to-end suite for [Co-Labourer](https://www.colabourer.com), aimed at the QA test church **ZZ TEST Church (QA - do not use)**.

Tests are mostly **read-only** against the live site. Writes are either avoided or mocked with `page.route()` so nothing real is saved.

## What is tested

| Area | Spec | Coverage |
|---|---|---|
| Auth | `tests/login.spec.ts`, `tests/signup.spec.ts` | Valid/invalid login, empty fields, logout, Stay, forgot password, signup links/validation, denomination |
| Dashboard | `tests/dashboard.spec.ts` | URL, heading, soft assert |
| Members | `tests/members.spec.ts` | Table, Add member validation, faker fill, `page.route()` mocks, parameterized invalid phones |
| Access | `tests/access.spec.ts` | Follow Up denied finance, Admin denied billing |
| API | `tests/api/billing.spec.ts` | Non-owner `GET /api/dashboard/billing` → 403 |
| Public | `tests/public.spec.ts` | Church page, check-in (or skip if closed), prayer empty fields |
| Desk | `tests/desk-pages.spec.ts`, `tests/follow-up.spec.ts`, `tests/schedules.spec.ts` | Attendance, Finance, Events, Groups, Soul Tracker, absence-care hint |

## Prerequisites

- Node.js LTS
- Access to the QA test church accounts (owner, Follow Up, Admin)

## Setup

```bash
npm ci
npx playwright install chromium webkit
cp .env.example .env
# Fill in the secrets in .env
```

Required env vars (see `.env.example`):

- `TEST_USER_EMAIL` / `TEST_USER_PASSWORD` — owner / lead pastor
- `TEST_USER_PASSWORD_INVALID` — wrong password for negative login
- `TEST_FOLLOWUP_EMAIL` / `TEST_FOLLOWUP_PASSWORD`
- `TEST_ADMIN_EMAIL` / `TEST_ADMIN_PASSWORD`

## How to run

```bash
# Full suite (uses projects from playwright.config.ts)
npx playwright test

# Chromium only, one worker (closest to CI)
npx playwright test --project=chromium --workers=1

# One file or test name
npx playwright test tests/login.spec.ts
npx playwright test -g "login with valid credentials"

# Tags
npx playwright test --grep @members
npx playwright test --grep @public

# Mobile smoke (Church page loads only)
npx playwright test --project="Mobile Chrome"

# HTML report
npx playwright show-report
```

### Auth setup

`tests/auth.setup.ts` logs in once as the owner and saves `.auth/user.json`. Desk projects load that `storageState` so most tests skip the login form. Login, signup, public, and access specs clear storage and log in themselves when needed.

## Project structure

```
colabourer-e2e-tests/
├── fixtures/
│   └── test-options.ts      # Custom test + pm / loggedInPm fixtures
├── page-objects/
│   ├── HelperBase.ts        # Shared helpers (e.g. dismissTourIfShown)
│   ├── PageManager.ts       # Lazy page-object accessors
│   ├── LoginPage.ts
│   ├── MembersPage.ts
│   └── ...                  # Public + desk page objects
├── tests/
│   ├── auth.setup.ts        # Saves owner storageState
│   ├── login.spec.ts
│   ├── members.spec.ts
│   ├── public.spec.ts
│   ├── access.spec.ts
│   ├── api/billing.spec.ts
│   └── ...
├── playwright.config.ts
├── .env.example
└── .github/workflows/playwright.yml
```

**Working rules**

- Assertions stay in tests; page objects find and act
- Prefer `getByRole` / `getByLabel`
- No `page.waitForTimeout` — use `expect` timeouts
- No hardcoded credentials — use `.env`
- Do not hit real churches or the platform super admin

## CI

GitHub Actions runs on push/PR to `main`:

- Installs Chromium
- Runs `npx playwright test` with secrets from the repo
- Uploads the HTML report as an artifact (`playwright-report`, 30 days)

Set the same keys from `.env.example` as repository secrets.

## Safety

- Target only **ZZ TEST Church (QA - do not use)**
- Prefer read-only checks
- Mock network writes with `page.route()` when a flow would create data
- Check-in may `test.skip` when no service is open

## Plan

Progress against the course plan lives in [`PLAN.md`](./PLAN.md).
