import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 60_000,
  use: {
    ...devices['Desktop Chrome'], baseURL: 'http://localhost:3168',
    // Set CHROME_PATH to use an installed Chrome instead of Playwright's own.
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
  },
  webServer: { command: 'bun run start --port 3168', url: 'http://localhost:3168', reuseExistingServer: false },
});
