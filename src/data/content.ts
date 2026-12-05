import { marked } from 'marked';

export type ContentKind = 'writing' | 'lab';

export type Entry = {
  kind: ContentKind;
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  /** Lab only: a live demo and the source code. */
  demoUrl?: string;
  repoUrl?: string;
  /** Rendered HTML of the Markdown body. */
  html: string;
  readingMinutes: number;
};

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/**
 * Reads the small `key: value` front matter the content files use.
 * Lists are written as `tags: [a, b]`.
 */
export function parseFrontmatter(source: string) {
  const match = FRONTMATTER.exec(source);
  if (!match)
    return { data: {} as Record<string, string | string[]>, body: source };

  const data: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':');
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const raw = line.slice(separator + 1).trim();
    if (raw.startsWith('[') && raw.endsWith(']')) {
      data[key] = raw
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      data[key] = raw.replace(/^["']|["']$/g, '');
    }
  }
  return { data, body: match[2] };
}

function slugFromPath(path: string) {
  return path.split('/').pop()!.replace(/\.md$/, '');
}

export function parseEntry(kind: ContentKind, path: string, source: string) {
  const { data, body } = parseFrontmatter(source);
  const text = (key: string) =>
    typeof data[key] === 'string' ? (data[key] as string) : '';
  const words = body.split(/\s+/).filter(Boolean).length;

  const entry: Entry = {
    kind,
    slug: slugFromPath(path),
    title: text('title'),
    date: text('date'),
    summary: text('summary'),
    tags: Array.isArray(data.tags) ? data.tags : [],
    draft: text('draft') === 'true',
    demoUrl: text('demoUrl') || undefined,
    repoUrl: text('repoUrl') || undefined,
    html: marked.parse(body, { async: false }),
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
  return entry;
}

/** Newest first, drafts left out unless asked for. */
export function loadEntries(
  kind: ContentKind,
  files: Record<string, string>,
  { includeDrafts = false } = {}
) {
  return Object.entries(files)
    .map(([path, source]) => parseEntry(kind, path, source))
    .filter((entry) => includeDrafts || !entry.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Drafts show up while running `npm run dev`, never on the live site.
const includeDrafts = import.meta.env.DEV;

export const posts = loadEntries(
  'writing',
  import.meta.glob<string>('../content/writing/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
  { includeDrafts }
);

export const experiments = loadEntries(
  'lab',
  import.meta.glob<string>('../content/lab/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
  { includeDrafts }
);

/** True once at least one entry is published, not just drafts. */
export function hasPublished(entries: Entry[]) {
  return entries.some((entry) => !entry.draft);
}

// Set VITE_SHOW_ALL_SECTIONS=true to preview the sections before the first
// entry is published.
const showAllSections = import.meta.env.VITE_SHOW_ALL_SECTIONS === 'true';

/**
 * Writing and UI lab stay hidden (home section, nav, footer and routes) until
 * their first entry without `draft: true` lands.
 */
export const liveSections: Record<ContentKind, boolean> = {
  writing: showAllSections || hasPublished(posts),
  lab: showAllSections || hasPublished(experiments),
};

export function getEntry(kind: ContentKind, slug: string | undefined) {
  return (kind === 'writing' ? posts : experiments).find(
    (entry) => entry.slug === slug
  );
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
