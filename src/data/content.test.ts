// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  hasPublished,
  loadEntries,
  parseEntry,
  parseFrontmatter,
} from './content.ts';
import { contentSections } from './sections.ts';
import { DASH_PATTERN, collectStrings } from '../test/helpers.ts';

const post = (fields: string, body = 'Hello there.') =>
  `---\n${fields}\n---\n${body}`;

describe('parseFrontmatter', () => {
  it('reads strings, quoted strings and lists', () => {
    const { data, body } = parseFrontmatter(
      post('title: "A: quoted title"\ntags: [UX, A/B testing]', 'Body')
    );
    expect(data.title).toBe('A: quoted title');
    expect(data.tags).toEqual(['UX', 'A/B testing']);
    expect(body).toBe('Body');
  });

  it('treats a file without front matter as body only', () => {
    expect(parseFrontmatter('Just text')).toEqual({
      data: {},
      body: 'Just text',
    });
  });
});

describe('parseEntry', () => {
  it('uses the file name as the slug and renders Markdown', () => {
    const entry = parseEntry(
      'writing',
      '../content/writing/first-post.md',
      post('title: First\ndate: 2026-12-07\nsummary: Hi', '## Heading')
    );
    expect(entry.slug).toBe('first-post');
    expect(entry.html).toContain('<h2');
    expect(entry.readingMinutes).toBe(1);
    expect(entry.draft).toBe(false);
  });

  it('estimates reading time at 200 words a minute', () => {
    const body = Array.from({ length: 1000 }, () => 'word').join(' ');
    expect(
      parseEntry('writing', 'a.md', post('title: Long', body)).readingMinutes
    ).toBe(5);
  });
});

describe('loadEntries', () => {
  const files = {
    'old.md': post('title: Old\ndate: 2026-01-01'),
    'new.md': post('title: New\ndate: 2026-12-01'),
    'draft.md': post('title: Draft\ndate: 2026-12-24\ndraft: true'),
  };

  it('sorts newest first and leaves out drafts', () => {
    expect(loadEntries('writing', files).map((e) => e.slug)).toEqual([
      'new',
      'old',
    ]);
  });

  it('keeps drafts when asked to', () => {
    expect(loadEntries('writing', files, { includeDrafts: true })[0].slug).toBe(
      'draft'
    );
  });
});

describe('content files', () => {
  const sources = import.meta.glob<string>('../content/*/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  it.each(Object.entries(sources))(
    '%s has a title, date and summary',
    (path, source) => {
      const entry = parseEntry('writing', path, source);
      expect(entry.title).not.toBe('');
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.summary).not.toBe('');
    }
  );

  it('keeps em dashes out of the copy', () => {
    const texts = [
      ...Object.values(sources),
      ...collectStrings(contentSections),
    ];
    expect(texts.filter((text) => DASH_PATTERN.test(text))).toEqual([]);
  });
});

describe('hasPublished', () => {
  it('is false while a section only has drafts', () => {
    const files = {
      'draft.md': post('title: Draft\ndate: 2026-12-24\ndraft: true'),
    };
    expect(
      hasPublished(loadEntries('writing', files, { includeDrafts: true }))
    ).toBe(false);
    expect(hasPublished([])).toBe(false);
  });

  it('is true once one entry is published', () => {
    const files = {
      'draft.md': post('title: Draft\ndate: 2026-12-24\ndraft: true'),
      'live.md': post('title: Live\ndate: 2026-12-20'),
    };
    expect(
      hasPublished(loadEntries('writing', files, { includeDrafts: true }))
    ).toBe(true);
  });
});
