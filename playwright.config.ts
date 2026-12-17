import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Test Configuration for PersonalWebsite
 * Automates UX/UI standards, WCAG 2.2 AA accessibility, touch target dimensions,
 * and responsive layout verification across mobile, tablet, and desktop viewports.
 */
export default defineConfig({
  testDir: './tests/ui-ux',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: process.env.PLAYWRIGHT_TEST_BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Desktop (1440x900)',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'Tablet (768x1024)',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 768, height: 1024 },
      },
    },
    {
      name: 'Mobile (375x667)',
      use: {
        ...devices['Pixel 5'],
        viewport: { width: 375, height: 667 },
      },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
    // test-only password so the admin tests can log in; the app has no built-in default
    env: { ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'admin123' },
  },
});
