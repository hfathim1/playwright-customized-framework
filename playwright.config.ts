import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30 * 1000,

  retries: 1,

  reporter: [
    ['html', { open: 'always' }],
    ['list']
  ],

  use: {
    headless: false, // change to true in CI
    screenshot: 'on', // YOU handle via wrapper
    video: 'off',
    trace: 'off',

    viewport: { width: 1280, height: 720 },
    actionTimeout: 10 * 1000,
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    }
  ],
});