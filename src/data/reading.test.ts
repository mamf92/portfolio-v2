// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readingList, readingSection } from './reading.ts';
import { DASH_PATTERN, collectStrings, isHttpsUrl } from '../test/helpers.ts';

describe('reading list', () => {
  it('has at least one entry', () => {
    expect(readingList.length).toBeGreaterThan(0);
  });

  it('links every entry over https', () => {
    for (const item of readingList) expect(isHttpsUrl(item.url)).toBe(true);
  });

  it('uses ISO dates, newest first', () => {
    const dates = readingList.map((item) => item.added);
    for (const date of dates) expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it('fills in every field', () => {
    for (const item of readingList) {
      expect(item.title && item.author && item.note).toBeTruthy();
    }
  });

  it('has no em dashes in the copy', () => {
    for (const text of collectStrings([readingSection, readingList])) {
      expect(text).not.toMatch(DASH_PATTERN);
    }
  });
});
