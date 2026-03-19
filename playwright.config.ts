import { defineConfig, devices } from "@playwright/test";

const WEB_BASE_URL = process.env.E2E_WEB_BASE_URL ?? "http://localhost:3100";
const API_BASE_URL = process.env.E2E_API_BASE_URL ?? "http://localhost:3101";

export default defineConfig({
  testDir: "./e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: WEB_BASE_URL,
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // Run the real services unless the user already has them running.
  webServer: [
    {
      command: "npm run dev:e2e --workspace=apps/api",
      url: `${API_BASE_URL}/api/system/health`,
      reuseExistingServer: true,
      timeout: 120_000,
    },
    {
      command: "npm run dev:e2e --workspace=apps/web",
      url: `${WEB_BASE_URL}/`,
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
});

