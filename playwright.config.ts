import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 2,
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3168' },
  webServer: {
    command: 'bun run start --port 3168',
    url: 'http://localhost:3168',
    reuseExistingServer: false,
  },
});
