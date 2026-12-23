import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 60000,

  workers: 1,

  retries: 0,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        browserName: 'chromium',
        baseURL: 'http://localhost:5173'
      }
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'http://localhost:3001'
      }
    }
  ]
});