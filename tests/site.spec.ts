import AxeBuilder from '@axe-core/playwright';
import { devices, expect, test, type Page } from '@playwright/test';
import { albumEvents, events, reelEvents } from '../content/events';

const pages = ['/', '/work', '/albums', '/videos', '/services', '/about', '/inquire', '/albums/beach-to-beach', '/albums/san-fernando-city-week', '/videos/pavement-lime'];

/** Opens the homepage without the lens opening. */
async function home(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('toco-lens', 'seen'));
  await page.goto('/');
  await expect(page.locator('.hero.is-ready')).toBeVisible();
}

async function toStory(page: Page, progress: number) {
  await page.evaluate((amount) => {
    const story = document.querySelector<HTMLElement>('.journey')!;
    window.scrollTo({ top: story.getBoundingClientRect().top + scrollY + (story.offsetHeight - innerHeight) * amount, behavior: 'instant' });
  }, progress);
}

test('every route, crawl rule and shared image responds', async ({ request }) => {
  const paths = [...pages, '/robots.txt', '/sitemap.xml', '/media/branding/social.webp', '/media/branding/badge.webp',
    ...albumEvents.map(({ slug }) => '/albums/' + slug), ...reelEvents.map(({ slug }) => '/videos/' + slug)];
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['x-robots-tag']).toContain('noindex');
  }
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect((await request.get('/albums/missing')).status()).toBe(404);
  expect((await request.get('/videos/missing')).status()).toBe(404);
});

test('the opening plays once, can be skipped, and stays away with reduced motion', async ({ page, browser, baseURL }) => {
  await page.goto('/');
  const opening = page.getByRole('dialog', { name: 'Toco Strong Media 868 opening' });
  await expect(opening).toBeVisible();
  await opening.getByRole('button', { name: 'Skip opening' }).click();
  await expect(opening).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL('/about');
  await page.getByRole('link', { name: 'Toco Strong Media 868, home' }).click();
  await expect(page.locator('.hero.is-ready')).toBeVisible();
  await expect(opening).not.toBeVisible();
  await page.reload();
  await expect(opening).not.toBeVisible();

  const untouched = await browser.newContext({ baseURL });
  const first = await untouched.newPage();
  await first.goto('/');
  await expect(first.getByRole('dialog', { name: /opening/ })).toBeVisible();
  await expect(first.getByRole('dialog', { name: /opening/ })).toHaveCount(0, { timeout: 25_000 });
  await untouched.close();

  const calm = await browser.newContext({ baseURL, reducedMotion: 'reduce' });
  const quiet = await calm.newPage();
  await quiet.goto('/');
  await expect(quiet.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(quiet.getByRole('dialog', { name: /opening/ })).not.toBeVisible();
  await calm.close();
});

test('the hero shutter changes the photograph and can be paused', async ({ page }) => {
  await home(page);
  await page.getByRole('button', { name: 'Pause the changing photographs' }).click();
  await expect(page.locator('.hero-now a')).toHaveAttribute('href', '/albums/carnival-sunday');
  await page.getByRole('button', { name: 'Next photograph' }).click();
  await expect(page.locator('.hero-now a')).toHaveAttribute('href', '/videos/pavement-lime');
  await expect(page.getByRole('button', { name: 'Play the changing photographs' })).toBeVisible();
});

test('the scroll story follows scrolling, direct jumps, resizing and a return visit', async ({ page }) => {
  await home(page);
  const story = page.locator('.journey');
  const now = story.locator('.journey-nav button[aria-current]');
  const active = story.locator('.scene:not([inert])');
  await toStory(page, 0);
  await expect(now).toHaveText('J’ouvert');
  await toStory(page, 1);
  await expect(now).toHaveText('The boat');
  await expect(active.getByRole('link', { name: 'See the cruise reels' })).toBeInViewport();
  await page.setViewportSize({ width: 1024, height: 700 });
  await page.waitForTimeout(500);
  await toStory(page, 1 / 3);
  await expect(now).toHaveText('The road');
  await story.getByRole('button', { name: 'The lime' }).click();
  await expect(now).toHaveText('The lime');
  await expect.poll(() => active.evaluate((scene) => Math.round(scene.getBoundingClientRect().width))).toBe(1024);
  await active.getByRole('link', { name: 'See Pavement Lime' }).click();
  await expect(page).toHaveURL('/videos/pavement-lime');
  await page.getByRole('link', { name: 'Toco Strong Media 868, home' }).click();
  await expect(page).toHaveURL('/');
  await toStory(page, 1);
  await expect(now).toHaveText('The boat');
});

test('a pulled frame becomes its event gallery and goes back', async ({ page }) => {
  await home(page);
  const sheet = page.getByRole('region', { name: 'Pull a frame' });
  await expect(sheet.getByRole('button', { name: /^Pull frame/ })).toHaveCount(13);
  await sheet.getByRole('button', { name: /^Pull frame 9, Wicked Jab/ }).click();
  await expect(sheet.getByRole('heading', { name: 'Wicked Jab' })).toBeFocused();
  await expect(sheet.getByRole('link', { name: 'Open the gallery' })).toHaveAttribute('href', '/albums/wicked-jab');
  await sheet.getByRole('button', { name: 'Contact sheet' }).click();
  await expect(sheet.getByRole('button', { name: /^Pull frame 9,/ })).toBeFocused();
});

test('coverage can be searched and filtered with accurate counts', async ({ page }) => {
  await page.goto('/work');
  const count = page.getByRole('status');
  const cards = page.locator('.exhibition li');
  await expect(count).toHaveText(events.length + ' events');
  await page.getByRole('button', { name: 'Photography', exact: true }).click();
  await expect(count).toHaveText(albumEvents.length + ' events');
  await expect(cards).toHaveCount(albumEvents.length);
  await page.getByRole('button', { name: 'Reels', exact: true }).click();
  await expect(count).toHaveText(reelEvents.length + ' events');
  await page.getByLabel('Year').selectOption('2027');
  await expect(count).toHaveText('2 events');
  await page.getByLabel('Location').selectOption('Tobago');
  await expect(count).toHaveText('0 events');
  await page.getByRole('button', { name: 'Show all coverage' }).click();
  await expect(count).toHaveText(events.length + ' events');
  await page.getByLabel('Kind of event').selectOption('J’ouvert');
  await expect(count).toHaveText('2 events');
  await page.getByRole('searchbox', { name: 'Search events' }).fill('wicked');
  await expect(count).toHaveText('1 event');
  await cards.getByRole('link').click();
  await expect(page).toHaveURL('/albums/wicked-jab');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Wicked\s+Jab/);
  await page.goto('/albums');
  await expect(page.getByRole('button', { name: 'Photography', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('the photo viewer works by keyboard and goes fullscreen', async ({ page }) => {
  await page.goto('/albums/beach-to-beach');
  const opener = page.getByRole('button', { name: /^Enlarge photo 1:/ });
  await opener.click();
  const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer).toBeVisible();
  await page.waitForTimeout(900);
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByText('2 / 5')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.getByText('5 / 5')).toBeVisible();
  await expect(viewer.getByRole('link', { name: /@trinitube868/ })).toHaveAttribute('href', /instagram\.com\/trinitube868/);
  const fullscreen = viewer.getByRole('button', { name: 'Fullscreen photo viewer' });
  if (await fullscreen.isVisible()) {
    await fullscreen.click();
    await expect(fullscreen).toHaveAttribute('aria-pressed', 'true');
    await fullscreen.click();
    await expect(fullscreen).toHaveAttribute('aria-pressed', 'false');
  }
  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await expect(page.getByRole('button', { name: /^Enlarge photo 5:/ })).toBeFocused();
});

test('the reel wall opens reels, keeps the address in step and labels the montage as stills', async ({ page }) => {
  await page.goto('/videos');
  const wall = page.getByRole('list', { name: 'Reels' });
  await wall.getByRole('button', { name: 'Glow Edition' }).click();
  await expect(page).toHaveURL('/videos/glow-edition');
  await expect(wall.getByRole('heading', { name: 'Glow Edition' })).toBeVisible();
  await expect(wall.locator('.is-open').getByRole('link', { name: /Watch on Instagram/ })).toHaveAttribute('href', /tocostrongmedia868\/reel/);
  await page.getByRole('button', { name: 'Next reel' }).click();
  await expect(page).toHaveURL('/videos/' + reelEvents[0].slug);
  const montage = page.getByRole('region', { name: 'Photo montage' });
  await montage.scrollIntoViewIfNeeded();
  await expect(montage.getByText(/stills cut together, without sound/)).toBeVisible();
  await expect(montage.locator('video, audio')).toHaveCount(0);
  await montage.locator('.montage-screen').scrollIntoViewIfNeeded();
  await montage.getByRole('button', { name: 'Pause montage' }).click();
  await expect(montage.getByRole('button', { name: 'Play montage' })).toBeVisible();
});

test('a chosen service carries into the booking, which validates, reviews, edits and prepares a draft', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const sent: string[] = [];
  page.on('request', (request) => { if (request.method() !== 'GET') sent.push(request.url()); });
  await page.goto('/services');
  await page.getByRole('button', { name: 'Videography', exact: true }).click();
  await page.getByRole('link', { name: 'Request a quote' }).click();
  await expect(page).toHaveURL('/inquire?service=videography');
  await expect(page.getByRole('radio', { name: 'Videography' })).toBeChecked();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Choose the kind of event.')).toBeVisible();
  await page.getByRole('radio', { name: 'Fete, cruise or live event' }).check({ force: true });
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Tell us about the event' })).toBeFocused();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Event name')).toBeFocused();
  await expect(page.getByLabel('Event name')).toHaveAttribute('aria-invalid', 'true');
  await page.getByLabel('Event name').fill('Pigeon Point launch');
  await page.getByLabel('Date').fill('2027-02-06');
  await page.getByLabel('Location').fill('Tobago');
  await page.getByLabel('What should the camera catch?').fill('Arrivals and the headline performance.');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('6 February 2027')).toBeVisible();
  await page.getByRole('button', { name: 'Edit event' }).click();
  await expect(page.getByLabel('Event name')).toHaveValue('Pigeon Point launch');
  await page.getByLabel('Location').fill('Pigeon Point, Tobago');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sample Contact');
  await page.getByLabel('Email').fill('not-an-email');
  await page.getByRole('button', { name: 'Prepare the draft' }).click();
  await expect(page.getByText(/Add an email address/)).toBeVisible();
  await page.getByLabel('Email').fill('contact@example.com');
  await page.getByRole('button', { name: 'Prepare the draft' }).click();
  await expect(page.getByRole('heading', { name: 'Your draft is prepared' })).toBeFocused();
  await expect(page.getByText(/Nothing has been sent/)).toBeVisible();
  await page.getByRole('button', { name: 'Copy the draft' }).click();
  await expect(page.getByRole('status')).toContainText('Draft copied');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  for (const text of ['Service: Videography', 'Pigeon Point launch', 'Pigeon Point, Tobago', 'contact@example.com']) expect(copied).toContain(text);
  expect(sent).toEqual([]);
  await page.goto('/inquire?project=collaboration');
  await expect(page.getByRole('radio', { name: 'Brand or promoter collaboration' })).toBeChecked();
});

test('no page overflows from 360 to 1920 pixels', async ({ page }) => {
  test.setTimeout(150_000);
  await page.addInitScript(() => sessionStorage.setItem('toco-lens', 'seen'));
  for (const width of [360, 390, 430, 768, 1024, 1366, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of pages) {
      await page.goto(path);
      const wide = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        const split = [...document.querySelectorAll<HTMLElement>('h1, h2, h3')].filter((title) => title.scrollWidth > title.clientWidth + 2 && title.clientWidth > 1 && !title.closest('.reel'));
        return { over: document.documentElement.scrollWidth - limit, split: split.map((title) => title.textContent) };
      });
      expect(wide, width + ' ' + path).toEqual({ over: 0, split: [] });
    }
  }
});

test('phones get the menu, the booking button and swipes in the viewer', async ({ browser, baseURL }) => {
  const phone = await browser.newContext({ ...devices['iPhone 13'], baseURL, reducedMotion: 'reduce' });
  const page = await phone.newPage();
  await page.goto('/');
  await expect(page.locator('.header-book')).toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.getByRole('navigation', { name: 'Menu' });
  await expect(menu.getByRole('link', { name: 'Coverage' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  await menu.getByRole('link', { name: 'Coverage' }).click();
  await expect(page).toHaveURL('/work');
  await expect(menu).not.toBeVisible();
  await page.goto('/albums/beach-to-beach');
  await page.getByRole('button', { name: /^Enlarge photo 1:/ }).click();
  const bounds = (await page.locator('.viewer-stage').boundingBox())!;
  const cdp = await phone.newCDPSession(page);
  const y = Math.round(bounds.y + bounds.height / 2);
  for (const [type, at] of [['touchStart', .8], ['touchMove', .2], ['touchEnd', 0]] as const) {
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: at ? [{ x: Math.round(bounds.x + bounds.width * at), y }] : [] });
  }
  await expect(page.getByRole('dialog').getByText('2 / 5')).toBeVisible();
  await phone.close();
});

test('with reduced motion the story is a plain stack and every scene is reachable', async ({ browser, baseURL }) => {
  const calm = await browser.newContext({ baseURL, reducedMotion: 'reduce' });
  const page = await calm.newPage();
  await page.goto('/');
  for (const name of ['Open Wicked Jab', 'Open Beach to Beach', 'See Pavement Lime', 'See the cruise reels']) {
    const link = page.getByRole('link', { name });
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
    await link.focus();
    await expect(link).toBeFocused();
  }
  await calm.close();
});

test('core pages pass the axe WCAG A and AA scan', async ({ page }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of pages) {
    await page.goto(path);
    await page.locator('h1').waitFor();
    await page.waitForTimeout(300);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => [id, nodes.map(({ target, failureSummary }) => [target, failureSummary])]), path).toEqual([]);
  }
});
