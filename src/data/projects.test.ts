// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { getProjectById, projects } from './projects.ts';
import {
  DASH_PATTERN,
  collectStrings,
  existsInPublic,
  isHttpsUrl,
} from '../test/helpers.ts';

describe('projects data', () => {
  it('has at least one project', () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it('uses unique ids', () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(projects)('$id has a URL-safe id', ({ id }) => {
    expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(projects)('$id fills in the required text', (project) => {
    expect(project.title.trim()).not.toBe('');
    expect(project.summary.trim()).not.toBe('');
    expect(project.description.trim()).not.toBe('');
  });

  it.each(projects)('$id lists a tech stack without duplicates', (project) => {
    expect(project.techStack.length).toBeGreaterThan(0);
    expect(new Set(project.techStack).size).toBe(project.techStack.length);
  });

  it.each(projects)('$id links to a GitHub repo over https', (project) => {
    expect(isHttpsUrl(project.repoUrl)).toBe(true);
    expect(new URL(project.repoUrl).hostname).toBe('github.com');
  });

  it.each(projects)('$id has a valid live URL when it has one', (project) => {
    if (project.liveUrl === undefined) return;
    expect(isHttpsUrl(project.liveUrl)).toBe(true);
  });

  it.each(projects)(
    '$id points at an image in public/ with alt text',
    (project) => {
      if (project.imageUrl === undefined) return;
      expect(existsInPublic(project.imageUrl)).toBe(true);
      expect(project.imageAlt?.trim()).toBeTruthy();
    }
  );

  it.each(projects)('$id has no empty feature bullets', (project) => {
    for (const feature of project.features ?? []) {
      expect(feature.trim()).not.toBe('');
    }
  });

  it('keeps em dashes out of the copy', () => {
    const withDashes = collectStrings(projects).filter((text) =>
      DASH_PATTERN.test(text)
    );
    expect(withDashes).toEqual([]);
  });
});

describe('getProjectById', () => {
  it('finds a project by id', () => {
    const [first] = projects;
    expect(getProjectById(first.id)).toBe(first);
  });

  it.each([undefined, null, '', 'does-not-exist'])(
    'returns undefined for %s',
    (id) => {
      expect(getProjectById(id)).toBeUndefined();
    }
  );
});
