import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "fs";
import path from "path";

/**
 * Read environment variables from a local .env file (not committed).
 * In CI, the same variables are injected from GitHub secrets instead.
 */
const envPath = path.resolve(__dirname, ".env");
if (existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

/**
 * Saved session from tests/auth.setup.ts.
 * Desk projects load this so they start already logged in.
 */
const authFile = path.join(__dirname, ".auth/user.json");

const mobileChromeProject = {
  name: "Mobile Chrome",
  use: {
    ...devices["Pixel 5"],
    // Public church page does not need the owner session.
    storageState: { cookies: [], origins: [] },
  },
  testMatch: /public\.spec\.ts/,
  grep: /Church page loads/,
};

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: "https://colabourer.com",
    screenshot: "only-on-failure",
    video: "retain-on-failure",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* setup logs in once. chromium/webkit reuse .auth/user.json. */
  projects: process.env.CI
    ? [
        { name: "setup", testMatch: /auth\.setup\.ts/ },
        {
          name: "chromium",
          use: {
            ...devices["Desktop Chrome"],
            storageState: authFile,
          },
          dependencies: ["setup"],
          testIgnore: /auth\.setup\.ts/,
        },
        {
          ...mobileChromeProject,
          // No setup dependency — public page, empty storage.
        },
      ]
    : [
        { name: "setup", testMatch: /auth\.setup\.ts/ },
        {
          name: "chromium",
          use: {
            ...devices["Desktop Chrome"],
            storageState: authFile,
          },
          dependencies: ["setup"],
          testIgnore: /auth\.setup\.ts/,
        },
        {
          name: "webkit",
          use: {
            ...devices["Desktop Safari"],
            storageState: authFile,
          },
          dependencies: ["setup"],
          testIgnore: /auth\.setup\.ts/,
        },
        mobileChromeProject,
      ],
});
