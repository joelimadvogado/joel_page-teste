import fs from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const systemChromePath = "/usr/bin/google-chrome";
const hasSystemChrome = fs.existsSync(systemChromePath);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3101",
    trace: "on-first-retry",
    ...(hasSystemChrome
      ? {
          launchOptions: {
            executablePath: systemChromePath,
            args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
          },
        }
      : {}),
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npx next start -p 3101 -H 127.0.0.1",
    url: "http://127.0.0.1:3101",
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
