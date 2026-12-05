// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  about,
  contactProfile,
  experienceSection,
  featuredProjectId,
} from './featured.ts';
import { getProjectById } from './projects.ts';
import {
  DASH_PATTERN,
  collectStrings,
  existsInPublic,
} from '../test/helpers.ts';

describe('about', () => {
  it('has a heading and description', () => {
    expect(about.heading.trim()).not.toBe('');
    expect(about.description.trim()).not.toBe('');
  });
});

describe('featured project', () => {
  it('points at one of the projects', () => {
    expect(getProjectById(featuredProjectId)).toBeDefined();
  });
});

describe('contact profile', () => {
  it('links to LinkedIn and GitHub over https', () => {
    expect(new URL(contactProfile.linkedinUrl).hostname).toBe(
      'www.linkedin.com'
    );
    expect(new URL(contactProfile.githubUrl).hostname).toBe('github.com');
  });

  it('has an email address that looks valid', () => {
    expect(contactProfile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('points at a profile picture in public/ with alt text', () => {
    expect(existsInPublic(contactProfile.imageUrl)).toBe(true);
    expect(contactProfile.imageAlt.trim()).not.toBe('');
  });
});

describe('experience section', () => {
  it('lists roles with every field filled in', () => {
    expect(experienceSection.roles.length).toBeGreaterThan(0);
    for (const role of experienceSection.roles) {
      expect(role.company.trim()).not.toBe('');
      expect(role.title.trim()).not.toBe('');
      expect(role.period.trim()).not.toBe('');
      expect(role.description.trim()).not.toBe('');
    }
  });

  it('gives each role a unique company and title pair', () => {
    // Home.tsx uses `${company}-${title}` as the React key.
    const keys = experienceSection.roles.map(
      (role) => `${role.company}-${role.title}`
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('groups the skills, with none left empty', () => {
    expect(experienceSection.skills.length).toBeGreaterThan(0);
    for (const { group, items } of experienceSection.skills) {
      expect(group.trim()).not.toBe('');
      expect(items.length).toBeGreaterThan(0);
    }
  });

  it('points the CV download at a PDF in public/', () => {
    expect(experienceSection.cvUrl).toMatch(/\.pdf$/);
    expect(existsInPublic(experienceSection.cvUrl)).toBe(true);
  });
});

describe('copy', () => {
  it('keeps em dashes out of the featured copy', () => {
    const withDashes = collectStrings({
      about,
      contactProfile,
      experienceSection,
    }).filter((text) => DASH_PATTERN.test(text));
    expect(withDashes).toEqual([]);
  });
});
