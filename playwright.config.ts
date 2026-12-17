import { defineConfig } from "@playwright/test";
import { config as loadEnv } from "dotenv";
loadEnv();

export default defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html"]],
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  use: {
    baseURL: process.env.BASE_URL || "https://demoqa.com",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
