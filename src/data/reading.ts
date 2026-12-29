export type ReadingItem = {
  title: string;
  /** Who wrote it, as the article credits them. */
  author: string;
  url: string;
  /** ISO date I added it to the list, YYYY-MM-DD. */
  added: string;
  /** A line or two from me on why I liked it. */
  note: string;
};

export const readingSection = {
  id: 'reading',
  title: "What I'm reading",
  intro:
    'Articles from around the web that I liked, with a short note on why. Some of them will turn into a post of my own later.',
};

/** Newest first. Add new links at the top. */
export const readingList: ReadingItem[] = [
  {
    title: 'The Nearly Headless Web',
    author: 'Kasper Kulikowski and Liad Yosef',
    url: 'https://www.kulikowski.me/blog/the-nearly-headless-web',
    added: '2026-12-22',
    note: 'I liked this one as a look at what the UI of the future might look like.',
  },
];
