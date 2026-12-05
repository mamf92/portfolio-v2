// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  about,
  contactProfile,
  experienceSection,
  passionProject,
} from './featured.ts';
import {
  DASH_PATTERN,
  collectStrings,
  existsInPublic,
  isHttpsUrl,
} from '../test/helpers.ts';

describe('about', () => {
  it('has a heading and description', () => {
    expect(about.heading.trim()).not.toBe('');
    expect(about.description.trim()).not.toBe('');
  });
});

describe('passion project', () => {
  it('links to a live site and a GitHub repo over https', () => {
    expect(isHttpsUrl(passionProject.liveUrl)).toBe(true);
    expect(isHttpsUrl(passionProject.repoUrl)).toBe(true);
    expect(new URL(passionProject.repoUrl).hostname).toBe('github.com');
  });

  it('points at an image in public/ with alt text', () => {
    expect(existsInPublic(passionProject.imageUrl)).toBe(true);
    expect(passionProject.imageAlt.trim()).not.toBe('');
  });

  it('lists a tech stack', () => {
    expect(passionProject.techStack.length).toBeGreaterThan(0);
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

  it('points the CV download at a PDF in public/', () => {
    expect(experienceSection.cvUrl).toMatch(/\.pdf$/);
    expect(existsInPublic(experienceSection.cvUrl)).toBe(true);
  });
});

describe('copy', () => {
  it('keeps em dashes out of the featured copy', () => {
    const withDashes = collectStrings({
      about,
      passionProject,
      contactProfile,
      experienceSection,
    }).filter((text) => DASH_PATTERN.test(text));
    expect(withDashes).toEqual([]);
  });
});
