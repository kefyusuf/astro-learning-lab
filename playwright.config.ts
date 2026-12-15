import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:4321",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "pnpm build && pnpm preview",
    // The preview is served over plain http on localhost, so build it
    // with an http canonical origin: astro.config then omits the
    // Secure flag on the session cookie, which WebKit would reject
    // over http (sessions would never persist in that engine).
    env: {
      SITE_URL: "http://localhost:4321",
      // The suite POSTs as many simulated clients from one localhost
      // IP across 3 projects (+ retries); the production default of
      // 10/min would (correctly) rate-limit the tests themselves.
      RATE_LIMIT_MAX: "1000",
    },
    url: "http://localhost:4321",
    // Never reuse a server we did not start: a stale preview from an
    // unrelated checkout would silently qualify the wrong revision.
    // Stop whatever holds port 4321 before running the suite.
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
