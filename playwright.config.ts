import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  reporter: "list",
  use: { baseURL: "http://localhost:3210" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // CI builds in its own step and sets SKIP_BUILD to avoid building twice.
    command: process.env.SKIP_BUILD ? "npm run start -- -p 3210" : "npm run build && npm run start -- -p 3210",
    url: "http://localhost:3210",
    reuseExistingServer: false,
    timeout: 300_000,
  },
});
