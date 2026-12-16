import { test, expect } from '@playwright/test';

/** Runtime sentry: no console/page errors, no broken local assets, no broken images, fallbacks for broken media. */
test.describe('Runtime media & interactions on "/"', () => {
  test('has no console errors, page errors or failed local requests', async ({ page, baseURL }) => {
    const problems: string[] = [];
    page.on('console', (m) => {
      // Next dev replays server-side logs (e.g. DB-unreachable DATA_ERROR in CI) into the browser console; those are not client errors.
      if (m.type() === 'error' && !/DATA_ERROR/.test(m.text())) problems.push(`console: ${m.text()}`);
    });
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('response', (r) => {
      if (r.url().startsWith(baseURL ?? 'http://localhost:3000') && r.status() >= 400) {
        problems.push(`http ${r.status()}: ${r.url()}`);
      }
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    expect(problems).toEqual([]);
  });

  test('every rendered image loaded', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(800);
    const broken = await page.$$eval('img', (imgs) =>
      imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).map((i) => i.src)
    );
    expect(broken).toEqual([]);
  });

  test('broken project preview images fall back without broken <img>', async ({ page }) => {
    await page.route(/\/_next\/image\?.*uploads|\/uploads\/projects\//, (route) => route.abort());
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    const broken = await page.$$eval('#projects img', (els) =>
      (els as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).length
    );
    expect(broken).toBe(0);
  });

  test('project category tabs are exposed as tabs and switch selection', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');
    const tab = page.getByRole('tab', { name: /Full-Stack/ });
    // The projects section only renders when the DB has projects (absent in CI).
    test.skip((await tab.count()) === 0, 'no projects section rendered');
    await tab.scrollIntoViewIfNeeded();
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  });
});
