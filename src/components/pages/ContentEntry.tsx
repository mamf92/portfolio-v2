import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight } from '../icons.tsx';
import PageShell from '../layout/PageShell.tsx';
import { formatDate, getEntry, type ContentKind } from '../../data/content.ts';
import { contentSections } from '../../data/sections.ts';

export default function ContentEntry({ kind }: { kind: ContentKind }) {
  const { slug } = useParams<{ slug: string }>();
  const entry = getEntry(kind, slug);
  const section = contentSections[kind];

  if (!entry) {
    return (
      <PageShell title="Not found - Martin Fischer">
        <main
          id="main-content"
          className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col justify-center gap-6 px-4 py-16"
        >
          <h1 className="text-3xl font-bold text-black">Not found</h1>
          <p className="text-darkgrey text-base leading-7">
            I could not find that page. It may have moved.
          </p>
          <Link
            to={section.path}
            className="bg-funpink hover:bg-pinkdark inline-flex w-fit items-center gap-2 rounded-md px-5 py-3 font-semibold text-white transition-colors duration-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {section.allLabel}
          </Link>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell title={`${entry.title} - Martin Fischer`}>
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10"
      >
        <Link
          to={section.path}
          className="text-darkgrey hover:text-funpink inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {section.allLabel}
        </Link>

        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-4 border-b border-black pb-8">
            <p className="text-grey text-xs font-semibold tracking-widest uppercase">
              <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              {kind === 'writing' && ` · ${entry.readingMinutes} min read`}
            </p>
            <h1 className="text-4xl leading-tight font-bold text-black sm:text-5xl">
              {entry.title}
            </h1>
            <p className="text-darkgrey text-lg leading-8">{entry.summary}</p>
            {entry.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {entry.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-black px-3 py-1 text-xs font-semibold tracking-widest text-black uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            {(entry.demoUrl || entry.repoUrl) && (
              <div className="flex flex-wrap gap-3">
                {entry.demoUrl && (
                  <a
                    href={entry.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-funpink hover:bg-pinkdark inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-white transition-colors duration-300"
                  >
                    See the demo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {entry.repoUrl && (
                  <a
                    href={entry.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-black px-4 py-3 text-sm font-semibold text-black transition-colors duration-300 hover:bg-black hover:text-white"
                  >
                    Read the code
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          <div
            className="post-body prose prose-lg prose-a:text-funpink prose-headings:font-bold prose-code:before:content-none prose-code:after:content-none max-w-none"
            // The HTML comes from Markdown files in this repo, written by me.
            dangerouslySetInnerHTML={{ __html: entry.html }}
          />
        </article>
      </main>
    </PageShell>
  );
}
