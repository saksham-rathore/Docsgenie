import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3107";
export default defineConfig({
  testDir: "e2e",
  workers: 1,
  timeout: 60000,
  use: { baseURL, channel: process.platform === "win32" ? "msedge" : undefined },
  webServer: { command: "pnpm start", url: baseURL, timeout: 90000, stdout: "pipe" },
});
