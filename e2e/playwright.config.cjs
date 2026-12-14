const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  testMatch: "**/*.e2e.cjs",
  snapshotPathTemplate: "{testDir}/visual-baselines/{projectName}/{arg}{ext}",
  updateSnapshots: "none",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: 30000,
  use: {
    baseURL: "http://127.0.0.1:4173/web.github.io/",
    headless: true,
    locale: "es-CL",
    timezoneId: "America/Santiago",
    colorScheme: "light",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"], browserName: "chromium" } },
    { name: "chromium-mobile", use: { ...devices["Pixel 7"], browserName: "chromium" } },
  ],
  webServer: {
    command: "node serve.cjs",
    cwd: __dirname,
    url: "http://127.0.0.1:4173/web.github.io/",
    reuseExistingServer: false,
    timeout: 30000,
  },
});
