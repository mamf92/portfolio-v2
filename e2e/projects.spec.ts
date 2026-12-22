import { test, expect } from './fixtures.ts';
import { projects } from '../src/data/projects.ts';

for (const project of projects) {
  test.describe(project.title, () => {
    test('opens the details page from its card and goes back', async ({
      page,
    }) => {
      await page.goto('/');
      const card = page.getByRole('article').filter({
        has: page.getByRole('heading', { level: 3, name: project.title }),
      });

      await card.getByRole('link', { name: 'Project details' }).click();

      await expect(page).toHaveURL(`/projects/${project.id}`);
      await expect(
        page.getByRole('heading', { level: 1, name: project.title })
      ).toBeVisible();

      await page.getByRole('link', { name: 'Back to projects' }).click();
      await expect(page).toHaveURL('/#projects');
      await expect(page.locator('section#projects')).toBeInViewport();
    });

    test('loads the details page from a direct link', async ({ page }) => {
      await page.goto(`/projects/${project.id}`);

      await expect(
        page.getByRole('heading', { level: 1, name: project.title })
      ).toBeVisible();
      await expect(page).toHaveTitle(`${project.title} - Martin Fischer`);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      await expect(
        page.getByRole('link', { name: 'Read README' })
      ).toHaveAttribute('href', project.repoUrl);

      const live = page.getByRole('link', { name: 'Visit website' });
      if (project.liveUrl) {
        await expect(live).toHaveAttribute('href', project.liveUrl);
      } else {
        await expect(live).toHaveCount(0);
      }

      if (project.imageUrl) {
        const image = page.getByRole('img', {
          name: project.imageAlt ?? project.title,
        });
        await expect(image).toBeVisible();
        expect(
          await image.evaluate((el: HTMLImageElement) => el.naturalWidth)
        ).toBeGreaterThan(0);
      }
    });
  });
}

test('shows a not found page for an unknown project', async ({ page }) => {
  await page.goto('/projects/does-not-exist');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Project not found' })
  ).toBeVisible();

  await page.getByRole('link', { name: 'Back home' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('the side navigation on a project page goes back to that section', async ({
  page,
}) => {
  await page.goto(`/projects/${projects[0].id}`);
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Contact me' })
    .click();

  await expect(page).toHaveURL('/#contact');
  await expect(page.locator('section#contact')).toBeInViewport();
});

test('the skip link moves focus past the navigation', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

// UI lab stays hidden until its first entry is published (`liveSections` in
// src/data/content.ts). Only the template exists so far.
test('UI lab is hidden until something is published', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#lab')).toHaveCount(0);
  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'UI lab' })
  ).toHaveCount(0);
  await expect(
    page.getByRole('contentinfo').getByRole('link', { name: 'UI lab' })
  ).toHaveCount(0);

  await page.goto('/lab');
  await expect(page).toHaveURL('/');
});

test('the first post is listed and opens from the Writing page', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('section#writing')).toHaveCount(1);

  await page.goto('/writing');
  await page.getByRole('link', { name: /Is WebMCP the new SEO/ }).click();
  await expect(page).toHaveURL('/writing/webmcp-agent-ready-storefront');
  await expect(
    page.getByRole('heading', { level: 1, name: /Is WebMCP the new SEO/ })
  ).toBeVisible();
  await expect(page.locator('.post-flow li')).toHaveCount(5);
});

test('pages opened from far down the home page start at the top', async ({
  page,
}) => {
  await page.goto('/');
  const [project] = projects;
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: project.title })
    .click();
  await expect(page).toHaveURL(`/projects/${project.id}`);
  await expect(
    page.getByRole('heading', { level: 1, name: project.title })
  ).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
