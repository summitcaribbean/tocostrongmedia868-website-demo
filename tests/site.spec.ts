import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { devices, expect, test } from '@playwright/test';
import { albums, reels } from '../content/media';
import type { Locator } from '@playwright/test';

async function waitForPictures(pictures: Locator) {
  await pictures.evaluateAll(async (elements) => {
    await Promise.all(elements.map(async (element) => {
      const image = element as HTMLImageElement;
      image.loading = 'eager';
      await image.decode();
    }));
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  });
}

test('every public route, demo crawl directives and sharing image respond', async ({ request }) => {
  const routes = ['/', '/albums', '/videos', '/work', '/services', '/about', '/inquire',
    '/robots.txt', '/sitemap.xml', '/media/branding/social.webp',
    ...albums.map(({ slug }) => '/albums/' + slug), ...reels.map(({ slug }) => '/videos/' + slug)];
  for (const path of routes) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['x-robots-tag'], path).toContain('noindex');
  }
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect((await request.get('/albums/missing')).status()).toBe(404);
  expect((await request.get('/videos/missing')).status()).toBe(404);
});

test('desktop tabs, archive filters and Instagram reel destinations', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'Albums' }).click();
  await expect(page).toHaveURL('/albums');
  await expect(nav.getByRole('link', { name: 'Albums' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'J’ouvert' }).click();
  await expect(page.getByRole('status')).toHaveText('2 entries');
  await expect(page.getByRole('heading', { name: 'Wicked Jab' })).toBeVisible();
  await nav.getByRole('link', { name: 'Videos' }).click();
  await page.getByLabel('Event year').selectOption('2027');
  await expect(page.getByRole('status')).toHaveText('2 entries');
  await page.getByRole('button', { name: 'Cruise promotions' }).click();
  await page.getByRole('link', { name: /Glow Edition/ }).click();
  await expect(page).toHaveURL('/videos/glow-edition');
  await expect(page.getByRole('link', { name: /Watch on Instagram/ })).toHaveAttribute('href', reels[4].poster.source);
  await expect(page.locator('.video-detail-image img')).toBeVisible();
  await page.goto('/work');
  await page.getByRole('button', { name: 'Albums', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('4 entries');
  await page.getByLabel('Event year').selectOption('2027');
  await expect(page.getByRole('status')).toHaveText('0 entries');
  await expect(page.getByText('No entries match these filters.')).toBeVisible();
});

test('gallery keyboard, focus restoration and viewfinder controls', async ({ page }) => {
  await page.goto('/albums/beach-to-beach');
  const opener = page.getByRole('button', { name: /^Enlarge photo 1:/ });
  await opener.click();
  const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText(/2 \/ 5/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await page.goto('/');
  await page.getByRole('button', { name: 'Next viewfinder image' }).click();
  await expect(page.getByText('02 / 03')).toBeVisible();
  await page.getByRole('button', { name: 'Frame', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Frame', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: 'Zoom' }).click();
  const frame = page.getByRole('group', { name: /Zoomed image/ });
  await frame.focus();
  await page.keyboard.press('ArrowRight');
  await expect(frame.locator('.finder-image')).toHaveCSS('transform-origin', /px/);
});

test('editing timeline supports direct selection and keyboard scrubbing', async ({ page }) => {
  await page.goto('/');
  const timeline = page.getByRole('region', { name: 'The cutting room.' });
  const scrubber = timeline.getByRole('slider', { name: 'Scrub through the edit' });
  await timeline.getByRole('button', { name: /03 Pavement Lime/ }).click();
  await expect(scrubber).toHaveValue('2');
  await expect(timeline.getByRole('link', { name: /Original Instagram post/ })).toHaveAttribute('href', reels[0].poster.source);
  await scrubber.focus();
  await page.keyboard.press('ArrowRight');
  await expect(timeline.getByRole('heading', { name: 'City Week J’ouvert' })).toBeVisible();
  await timeline.getByRole('button', { name: 'Next timeline moment' }).click();
  await expect(scrubber).toHaveValue('0');
});

test('enquiry prefill, validation, editable review and copy', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/services');
  await page.getByRole('link', { name: 'Request a quote' }).first().click();
  await expect(page.getByLabel('Media service')).toHaveValue('photography');
  await page.getByRole('button', { name: 'Review enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Tell us about the shoot' })).toBeVisible();
  await page.getByLabel('Project type').selectOption('Live event or fete');
  await page.getByLabel('Event or project name').fill('Pigeon Point launch');
  await page.getByLabel('Location', { exact: true }).fill('Tobago');
  await page.getByLabel('Your name').fill('Sample Contact');
  await page.getByLabel('Email', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Which people and moments should we photograph?').fill('Arrival and the headline performance.');
  await page.getByRole('button', { name: 'Review enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Review your enquiry' })).toBeFocused();
  await expect(page.getByText('Pigeon Point launch')).toBeVisible();
  await page.getByRole('button', { name: 'Copy enquiry draft' }).click();
  await expect(page.getByRole('status')).toHaveText('Enquiry draft copied.');
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('Pigeon Point launch');
  await page.getByRole('button', { name: 'Edit details' }).click();
  await expect(page.getByLabel('Event or project name')).toHaveValue('Pigeon Point launch');
  await page.goto('/inquire?project=collaboration');
  await expect(page.getByLabel('Project type')).toHaveValue('Brand or promoter collaboration');
});

test('mobile menu, reduced motion, responsive layouts and touch gallery', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['iPhone 13'], baseURL, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('[data-title-line]').first()).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu.getByRole('link', { name: 'Book a shoot' })).toBeVisible();
  const portfolio = page.getByRole('navigation', { name: 'Mobile portfolio' });
  await expect(portfolio.getByRole('link', { name: 'Videos' })).toBeVisible();
  await portfolio.getByRole('link', { name: 'Albums' }).click();
  await expect(menu).not.toBeVisible();
  await expect(portfolio.getByRole('link', { name: 'Albums' })).toHaveAttribute('aria-current', 'page');
  for (const path of ['/', '/albums', '/videos', '/work', '/about', '/services', '/inquire', '/albums/beach-to-beach', '/videos/pavement-lime']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true);
  }
  await page.goto('/albums/beach-to-beach');
  await page.getByRole('button', { name: /^Enlarge photo 1:/ }).click();
  const image = page.locator('.lightbox-photo');
  const bounds = await image.boundingBox();
  if (!bounds) throw new Error('Lightbox image did not render');
  const cdp = await context.newCDPSession(page);
  const y = Math.round(bounds.y + bounds.height / 2);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(bounds.x + bounds.width * .8), y }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(bounds.x + bounds.width * .2), y }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.getByRole('dialog').getByText(/2 \/ 5/)).toBeVisible();
  await context.close();
});

test('core pages pass axe and capture pitch screenshots', async ({ page, browser, baseURL }) => {
  for (const path of ['/', '/albums', '/videos', '/inquire']) {
    await page.goto(path);
    await page.locator('h1').waitFor();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations, path).toEqual([]);
  }
  if (!process.env.CAPTURE_DEMO) return;
  const output = resolve(process.cwd(), '..');
  await mkdir(output, { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 940 });
  await page.goto('/');
  await page.evaluate(async () => { await document.fonts.ready; });
  await waitForPictures(page.locator('.hero-media img'));
  await page.screenshot({ path: resolve(output, 'Toco Strong - desktop.png'), animations: 'disabled' });
  const timeline = page.getByRole('region', { name: 'The cutting room.' });
  await timeline.getByRole('button', { name: /02 Beach to Beach/ }).click();
  await expect(timeline.getByRole('heading', { name: 'Beach to Beach' })).toBeVisible();
  await waitForPictures(timeline.locator('img'));
  await timeline.screenshot({ path: resolve(output, 'Toco Strong - editing timeline.png'), animations: 'disabled' });
  const phone = await browser.newContext({ ...devices['iPhone 13'], baseURL, reducedMotion: 'reduce' });
  const mobile = await phone.newPage();
  await mobile.goto('/');
  await mobile.evaluate(async () => { await document.fonts.ready; });
  await waitForPictures(mobile.locator('.hero-media img'));
  await mobile.screenshot({ path: resolve(output, 'Toco Strong - mobile.png'), animations: 'disabled' });
  await phone.close();
});
