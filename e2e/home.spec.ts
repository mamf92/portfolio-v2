import { test, expect } from './fixtures.ts';
import { projects } from '../src/data/projects.ts';
import { experienceSection } from '../src/data/featured.ts';
import { readingList } from '../src/data/reading.ts';

const sections = [
  { label: 'About me', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Featured project', id: 'featured' },
  { label: 'More projects', id: 'projects' },
  { label: 'Writing', id: 'writing' },
  { label: 'Contact me', id: 'contact' },
];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('has the page title and the intro heading', async ({ page }) => {
  await expect(page).toHaveTitle('Portfolio - Martin Fischer');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('renders every section', async ({ page }) => {
  for (const { id } of sections) {
    await expect(page.locator(`section#${id}`)).toBeAttached();
  }
  for (const name of [
    'Experience',
    'Featured project',
    'More projects',
    'Get in touch',
  ]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeAttached();
  }
});

test('shows a card for every project', async ({ page }) => {
  for (const project of projects) {
    await expect(
      page.getByRole('heading', { level: 3, name: project.title })
    ).toBeAttached();
  }
  await expect(page.getByRole('link', { name: 'Project details' })).toHaveCount(
    projects.length
  );
});

test('shows every stop on the experience timeline', async ({ page }) => {
  await expect(
    page.getByRole('list', { name: 'My path so far' }).getByRole('listitem')
  ).toHaveCount(experienceSection.timeline.length);
});

test.describe('side navigation', () => {
  test('stays in view while scrolling', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav).toBeInViewport();
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(nav).toBeInViewport();
  });

  for (const { label, id } of sections) {
    test(`"${label}" scrolls to its section and marks it current`, async ({
      page,
    }) => {
      const link = page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: label });

      await link.click();

      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`section#${id}`)).toBeInViewport();
      await expect(link).toHaveAttribute('aria-current', 'page');
    });
  }

  test('highlights the section in view when scrolling by hand', async ({
    page,
  }) => {
    await page.locator('#featured').scrollIntoViewIfNeeded();
    await expect(
      page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: 'Featured project' })
    ).toHaveAttribute('aria-current', 'page');
  });
});

test.describe('footer', () => {
  const footerLinks = [
    { name: 'Top of page', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Featured project', id: 'featured' },
    { name: 'Contact info', id: 'contact' },
  ];

  for (const { name, id } of footerLinks) {
    test(`"${name}" jumps to #${id} on the same page`, async ({ page }) => {
      await page
        .getByRole('contentinfo')
        .getByRole('link', { name, exact: true })
        .click();

      await expect(page).toHaveURL(new RegExp(`^[^#]*/#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    });
  }

  test('links each featured project to its details page', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    for (const project of projects.slice(0, 3)) {
      await expect(
        footer.getByRole('link', { name: project.title, exact: true })
      ).toHaveAttribute('href', `/projects/${project.id}`);
    }
  });
});

test('loads every image', async ({ page }) => {
  const images = page.locator('img');
  const count = await images.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const image = images.nth(i);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(
      await image.evaluate((el: HTMLImageElement) => el.naturalWidth),
      `image ${await image.getAttribute('src')} failed to load`
    ).toBeGreaterThan(0);
  }
});

test('serves the CV as a PDF', async ({ page, request }) => {
  const cv = page.getByRole('link', { name: 'Download my CV in PDF format' });
  await expect(cv).toHaveAttribute('download');

  const response = await request.get((await cv.getAttribute('href'))!);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
});

test('opens external links in a new tab without leaking the opener', async ({
  page,
}) => {
  const external = page.locator('main a[href^="http"]');
  const count = await external.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const link = external.nth(i);
    const href = await link.getAttribute('href');
    await expect(link, href!).toHaveAttribute('target', '_blank');
    await expect(link, href!).toHaveAttribute('rel', /noreferrer|noopener/);
  }
});

test('does not scroll sideways', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('the social preview image exists', async ({ page, request }) => {
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content');
  const response = await request.get(new URL(image!).pathname);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('image/png');
});

test('every nav link fits on a landscape phone', async ({ page }) => {
  await page.setViewportSize({ width: 851, height: 393 });
  const links = page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link');
  await expect(links).toHaveCount(sections.length);
  for (const link of await links.all()) {
    await expect(link).toBeInViewport({ ratio: 1 });
  }
});

test('lists what I am reading, opening each link in a new tab', async ({
  page,
}) => {
  const section = page.locator('section#reading');
  await expect(
    section.getByRole('heading', { level: 2, name: "What I'm reading" })
  ).toBeVisible();
  for (const item of readingList) {
    const link = section.getByRole('link', { name: new RegExp(item.title) });
    await expect(link).toHaveAttribute('href', item.url);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});
