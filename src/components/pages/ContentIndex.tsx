import { Link } from 'react-router';
import { ArrowLeft } from '../icons.tsx';
import EntryCard from '../content/EntryCard.tsx';
import PageShell from '../layout/PageShell.tsx';
import { experiments, posts, type ContentKind } from '../../data/content.ts';
import { contentSections } from '../../data/sections.ts';

export default function ContentIndex({ kind }: { kind: ContentKind }) {
  const section = contentSections[kind];
  const entries = kind === 'writing' ? posts : experiments;

  return (
    <PageShell title={`${section.title} - Martin Fischer`}>
      <main
        id="main-content"
        className="mx-auto flex min-h-[70vh] w-full max-w-5xl flex-col gap-8 px-4 py-10 2xl:max-w-6xl"
      >
        <Link
          to={`/#${section.id}`}
          className="text-darkgrey hover:text-funpink inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
        <header className="flex max-w-2xl flex-col gap-4">
          <h1 className="text-4xl font-bold text-black sm:text-5xl">
            {section.title}
          </h1>
          <p className="text-darkgrey text-lg leading-8">{section.intro}</p>
        </header>
        {entries.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {entries.map((entry) => (
              <EntryCard key={entry.slug} entry={entry} />
            ))}
          </div>
        ) : (
          <p className="text-grey rounded-lg border border-dashed border-black/30 px-5 py-8 text-center">
            {section.empty}
          </p>
        )}
      </main>
    </PageShell>
  );
}
