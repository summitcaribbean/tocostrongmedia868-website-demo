import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { devices, expect, test, type Locator, type Page } from '@playwright/test';
import { albums, reels } from '../content/media';

async function pictures(locator: Locator) {
  await locator.evaluateAll(async (elements) => {
    await Promise.all(elements.map(async (element) => {
      const image = element as HTMLImageElement;
      image.loading = 'eager';
      await image.decode();
    }));
    await document.fonts.ready;
    await new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
  });
}

async function home(page: Page) {
  await page.goto('/#main');
  await page.evaluate(() => window.scrollTo(0, 0));
}

test('all demo routes, crawl directives and sharing assets respond', async ({ request }) => {
  const paths = ['/', '/albums', '/videos', '/work', '/services', '/about', '/inquire', '/robots.txt',
    '/sitemap.xml', '/media/branding/social.webp', ...albums.map(({ slug }) => '/albums/' + slug),
    ...reels.map(({ slug }) => '/videos/' + slug)];
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['x-robots-tag']).toContain('noindex');
  }
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect((await request.get('/albums/missing')).status()).toBe(404);
  expect((await request.get('/videos/missing')).status()).toBe(404);
});

test('aperture can be skipped or entered and appears only once per session', async ({ page, browser, baseURL }) => {
  await page.goto('/');
  const entrance = page.getByRole('dialog', { name: 'Toco Strong Media 868' });
  await expect(entrance).toBeVisible();
  await entrance.getByRole('button', { name: 'Enter the experience' }).click();
  await expect(entrance).not.toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await page.reload();
  await expect(entrance).not.toBeVisible();
  const fresh = await browser.newContext({ baseURL, reducedMotion: 'reduce' });
  const other = await fresh.newPage();
  await other.goto('/');
  await other.getByRole('button', { name: 'Skip intro' }).click();
  await expect(other.getByRole('dialog')).not.toBeVisible();
  await fresh.close();
});

test('albums, name and category filters, shared navigation and reel destinations', async ({ page }) => {
  await home(page);
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'Albums' }).click();
  await expect(nav.getByRole('link', { name: 'Albums' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'J’ouvert', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('2 entries');
  await page.getByRole('searchbox', { name: 'Search events' }).fill('Wicked Jab');
  await expect(page.getByRole('status')).toHaveText('1 entry');
  await page.getByRole('link', { name: /Wicked Jab/ }).click();
  await expect(page).toHaveURL('/albums/wicked-jab');
  await expect(page.locator('[data-album-open="wicked-jab"]')).toBeVisible();
  await nav.getByRole('link', { name: 'Videos' }).click();
  await page.getByLabel('Event year').selectOption('2027');
  await expect(page.getByRole('status')).toHaveText('2 entries');
  await page.locator('.reel-index').getByRole('link', { name: /Glow Edition/ }).click();
  await expect(page).toHaveURL('/videos/glow-edition');
  await expect(page.getByRole('link', { name: /Watch on Instagram/ })).toHaveAttribute('href', reels[4].poster.source);
  await page.goto('/work');
  await page.getByRole('button', { name: 'Albums', exact: true }).click();
  await page.getByLabel('Event year').selectOption('2027');
  await expect(page.getByRole('status')).toHaveText('0 entries');
});

test('fullscreen gallery and behind-the-frame controls support keyboard use', async ({ page }) => {
  await page.goto('/albums/beach-to-beach');
  const opener = page.getByRole('button', { name: /^Enlarge photo 1:/ });
  await opener.click();
  const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText(/2 \/ 5/)).toBeVisible();
  const fullscreen = dialog.getByRole('button', { name: 'Fullscreen photo viewer' });
  if (await fullscreen.isVisible()) {
    await fullscreen.click();
    await expect(fullscreen).toHaveAttribute('aria-pressed', 'true');
    await fullscreen.click();
    await expect(fullscreen).toHaveAttribute('aria-pressed', 'false');
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await home(page);
  const lab = page.getByRole('region', { name: 'Behind the frame.' });
  await lab.getByRole('button', { name: 'City Week' }).click();
  await expect(lab.getByRole('heading', { name: 'City Week' })).toBeVisible();
  await lab.getByRole('button', { name: 'Frame guide' }).click();
  await expect(lab.getByRole('button', { name: 'Frame guide' })).toHaveAttribute('aria-pressed', 'false');
  await lab.getByRole('button', { name: 'Zoom' }).click();
  const frame = lab.getByRole('group', { name: /Zoomed photograph/ });
  await frame.focus();
  const origin = await frame.locator('.frame-scale').evaluate((element) => getComputedStyle(element).transformOrigin);
  await page.keyboard.press('ArrowRight');
  await expect(frame.locator('.frame-scale')).not.toHaveCSS('transform-origin', origin);
});

test('the exhibition follows scrolling and direct selection, and lets visitors keep scrolling', async ({ page }) => {
  await home(page);
  const stage = page.locator('.exhibit-stage');
  const chapters = page.getByRole('navigation', { name: 'Culture in Motion chapters' });
  await chapters.getByRole('button', { name: 'J’ouvert' }).click();
  await expect(stage.getByRole('heading', { name: 'Into the jab' })).toBeVisible();
  const track = page.locator('.exhibit-track');
  await track.evaluate((element) => {
    const start = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (element.clientHeight - window.innerHeight) * .92, behavior: 'instant' });
  });
  await expect(stage.getByRole('heading', { name: 'Where the crowd gathers' })).toBeVisible();
  await page.locator('.home-contact-sheet').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'Were you there?' })).toBeInViewport();
});

test('the screening wall changes selected reels and the silent montage has no audio or video element', async ({ page }) => {
  await page.goto('/videos');
  const room = page.getByRole('region', { name: 'The screening room.' });
  await room.getByRole('button', { name: 'Select Wicked Jab' }).click();
  await expect(room.getByRole('heading', { name: 'Wicked Jab' })).toBeVisible();
  await expect(room.getByRole('link', { name: /Watch on Instagram/ })).toHaveAttribute('href', reels[2].poster.source);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Open silent photo montage' }).click();
  const montage = page.getByRole('dialog', { name: 'Silent photo montage' });
  await expect(montage).toBeVisible();
  await expect(montage.locator('video,audio')).toHaveCount(0);
  await montage.getByRole('button', { name: 'Next montage frame' }).click();
  await expect(montage.getByText('2 / 4')).toBeVisible();
  await montage.getByRole('button', { name: 'Close montage' }).click();
  await expect(page.getByRole('button', { name: 'Open silent photo montage' })).toBeFocused();
});

test('service choices prefill a validated enquiry and review copies locally', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/services');
  await page.getByRole('button', { name: 'Videography', exact: true }).click();
  await page.getByRole('link', { name: 'Request a quote' }).click();
  await expect(page.getByRole('combobox', { name: 'Media service' })).toHaveValue('videography');
  await page.getByRole('button', { name: 'Review enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Tell us about the shoot' })).toBeVisible();
  await page.getByLabel('Project type').selectOption('Live event or fete');
  await page.getByLabel('Event or project name').fill('Pigeon Point launch');
  await page.getByLabel('Location', { exact: true }).fill('Tobago');
  await page.getByLabel('Your name').fill('Sample Contact');
  await page.getByLabel('Email', { exact: true }).fill('contact@example.com');
  await page.getByLabel('What should the film capture?').fill('Arrival and the headline performance.');
  await page.getByRole('button', { name: 'Review enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Review your enquiry' })).toBeFocused();
  await page.getByRole('button', { name: 'Copy enquiry draft' }).click();
  await expect(page.getByRole('status')).toHaveText('Enquiry draft copied.');
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('Pigeon Point launch');
  await page.getByRole('button', { name: 'Edit details' }).click();
  await expect(page.getByLabel('Event or project name')).toHaveValue('Pigeon Point launch');
});

test('desktop, laptop and mobile layouts fit while mobile gallery supports swipes', async ({ page, browser, baseURL }) => {
  const paths = ['/#main','/albums','/videos','/work','/about','/services','/inquire','/albums/beach-to-beach','/videos/pavement-lime'];
  for (const width of [1440, 1024, 768, 360]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of paths) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), width + ' ' + path).toBe(true);
    }
  }
  const phone = await browser.newContext({ ...devices['iPhone 13'], baseURL, reducedMotion: 'reduce' });
  const mobile = await phone.newPage();
  await home(mobile);
  const portfolio = mobile.getByRole('navigation', { name: 'Mobile portfolio' });
  await expect(portfolio.getByRole('link', { name: 'Videos' })).toBeVisible();
  await mobile.getByRole('button', { name: 'Open menu' }).click();
  await expect(mobile.getByRole('link', { name: 'Book media coverage' }).first()).toBeVisible();
  await portfolio.getByRole('link', { name: 'Albums' }).click();
  await expect(mobile.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
  await mobile.goto('/albums/beach-to-beach');
  await mobile.getByRole('button', { name: /^Enlarge photo 1:/ }).click();
  const bounds = await mobile.locator('.lightbox-photo').boundingBox();
  if (!bounds) throw new Error('Lightbox image did not render');
  const cdp = await phone.newCDPSession(mobile);
  const y = Math.round(bounds.y + bounds.height / 2);
  for (const [type, fraction] of [['touchStart', .8], ['touchMove', .2], ['touchEnd', 0]] as const) {
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: fraction ? [{ x: Math.round(bounds.x + bounds.width * fraction), y }] : [] });
  }
  await expect(mobile.getByRole('dialog').getByText(/2 \/ 5/)).toBeVisible();
  await phone.close();
});

test('core pages pass the axe WCAG A and AA scan', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/#main', '/albums', '/videos', '/work', '/inquire', '/services', '/about']) {
    await page.goto(path);
    await page.locator('h1').waitFor();
    if (path === '/') await expect(page.getByRole('dialog')).toBeVisible();
    if (path === '/#main' && await page.getByRole('dialog').isVisible()) await page.getByRole('button', { name: 'Skip intro' }).click();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), path).toEqual([]);
  }
});

test('capture the redesigned pitch surfaces', async ({ page, browser, baseURL }) => {
  test.skip(!process.env.CAPTURE_DEMO, 'Set CAPTURE_DEMO=1 to export pitch screenshots');
  test.setTimeout(75_000);
  const dir = resolve(process.cwd(), '..', 'Toco Strong redesign');
  await mkdir(dir, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 925 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const entrance = page.getByRole('dialog', { name: 'Toco Strong Media 868' });
  await expect(entrance).toBeVisible();
  await pictures(entrance.locator('img'));
  await page.screenshot({ path: resolve(dir, '01 Entrance.png'), animations: 'disabled' });
  await entrance.getByRole('button', { name: 'Skip intro' }).click();
  await pictures(page.locator('.cover-prints img'));
  await page.screenshot({ path: resolve(dir, '02 Desktop homepage.png'), animations: 'disabled' });
  const phone = await browser.newContext({ ...devices['iPhone 13'], baseURL, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const mobile = await phone.newPage();
  await home(mobile);
  await pictures(mobile.locator('.cover-prints img'));
  await mobile.screenshot({ path: resolve(dir, '03 Mobile homepage.png'), animations: 'disabled' });
  await phone.close();
  await page.getByRole('button', { name: 'J’ouvert', exact: true }).click();
  const surfaces = [
    ['04 Culture in motion.png', page.locator('.exhibit-surface')],
    ['05 Featured event.png', page.locator('.event-feature')],
    ['06 Behind the frame.png', page.locator('.frame-lab')],
  ] as const;
  for (const [name, surface] of surfaces) {
    await surface.scrollIntoViewIfNeeded();
    await pictures(surface.locator('img'));
    await surface.screenshot({ path: resolve(dir, name), animations: 'disabled' });
  }
  for (const [path, name, imageSelector] of [
    ['/albums', '07 Photography archive.png', '.contact-sheet img'],
    ['/videos', '08 Video experience.png', '.screen-wall img'],
    ['/inquire', '09 Booking interface.png', '.booking-image img'],
  ]) {
    await page.goto(path);
    await pictures(page.locator(imageSelector));
    if (path === '/videos') await page.locator('.screening').screenshot({ path: resolve(dir, name), animations: 'disabled' });
    else await page.screenshot({ path: resolve(dir, name), animations: 'disabled' });
  }
});
