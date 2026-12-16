import { test, expect } from '@playwright/test';

const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_ROUTES = ['/admin', '/admin/analytics', '/admin/projects', '/admin/certifications', '/admin/resumes', '/admin/socials', '/admin/messages'];

test.describe('Admin auth & smoke', () => {
  test('unauthenticated /admin and /admin/projects redirect to /login', async ({ page }) => {
    for (const route of ['/admin', '/admin/projects']) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login/);
    }
  });

  test('/login has a labelled password field and shows an alert on bad credentials', async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('Desktop'), 'single project to stay under the 5/min login rate limit');
    await page.goto('/login');
    await expect(page.getByLabel('Admin password')).toBeVisible();
    await page.getByLabel('Admin password').fill('definitely-wrong-password');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('authenticated read-only pages render without errors', async ({ page, request }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('Desktop'), 'run once to avoid repeated logins');
    const login = await request.post('/api/auth', { data: { password: PASSWORD } });
    test.skip(!login.ok(), 'ADMIN_PASSWORD not valid for this environment');
    const cookies = (await request.storageState()).cookies;
    await page.context().addCookies(cookies);

    const problems: string[] = [];
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      // Next dev replays server-side logs (e.g. DB-unreachable DATA_ERROR in CI) into the browser console; those are not client errors.
      if (m.type() === 'error' && !/DATA_ERROR/.test(m.text())) problems.push(`console: ${m.text()}`);
    });
    for (const route of ADMIN_ROUTES) {
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status(), route).toBe(200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `${route} horizontal overflow`).toBe(false);
    }
    expect(problems).toEqual([]);
  });
});
