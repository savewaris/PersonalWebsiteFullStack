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

test('live demo frame fills the dialog in every device mode', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('#projects').getByRole('button', { name: 'Live Demo' }).first();
  test.skip((await demo.count()) === 0, 'no project with a live demo in this database');
  await demo.click();
  const frame = page.locator('[role="dialog"] iframe');
  const gap = () =>
    frame.evaluate((f) => f.parentElement!.parentElement!.clientHeight - f.getBoundingClientRect().height);
  // viewport area padding (12px) + notch-free frame border (8px max)
  await expect.poll(gap).toBeLessThanOrEqual(24);
  for (const mode of ['Tablet', 'Mobile']) {
    const button = page.getByRole('button', { name: mode, exact: true });
    if (!(await button.isVisible())) continue; // switcher is hidden on phones
    await button.click();
    await expect.poll(gap).toBeLessThanOrEqual(24);
  }
});

test('gallery image uses the screen without covering the controls', async ({ page }) => {
  await page.goto('/');
  const opener = page.locator('[aria-label$=" gallery"]').first();
  test.skip((await opener.count()) === 0, 'no project image in this database');
  await opener.click();
  const image = page.locator('[role="dialog"] img').first();
  const close = page.getByRole('button', { name: 'Close Lightbox' });
  const viewport = page.viewportSize()!;
  await expect(image).toBeVisible();
  const box = (await image.boundingBox())!;
  const closeBox = (await close.boundingBox())!;
  expect(box.width).toBeGreaterThanOrEqual(viewport.width - 42);
  expect(box.height).toBeGreaterThanOrEqual(viewport.height - 182);
  expect(box.y).toBeGreaterThanOrEqual(closeBox.y + closeBox.height);
});
