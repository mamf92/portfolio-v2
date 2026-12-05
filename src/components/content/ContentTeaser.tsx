import { Link } from 'react-router';
import { ArrowRight } from '../icons.tsx';
import EntryCard from './EntryCard.tsx';
import type { Entry } from '../../data/content.ts';
import { contentSections } from '../../data/sections.ts';
import type { ContentKind } from '../../data/content.ts';

type ContentTeaserProps = {
  kind: ContentKind;
  entries: Entry[];
  className: string;
  headingClass: string;
};

/** The Writing and UI lab sections on the home page. */
export default function ContentTeaser({
  kind,
  entries,
  className,
  headingClass,
}: ContentTeaserProps) {
  const section = contentSections[kind];
  const headingId = `${section.id}-heading`;

  return (
    <section id={section.id} className={className} aria-labelledby={headingId}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id={headingId} className={`${headingClass} mb-0`}>
            {section.title}
          </h2>
          <p className="text-darkgrey text-base leading-7">{section.intro}</p>
        </div>
        {entries.length > 0 && (
          <Link
            to={section.path}
            className="hover:text-funpink inline-flex items-center gap-2 font-semibold text-black transition-colors duration-300"
          >
            {section.allLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      {entries.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {entries.slice(0, 3).map((entry) => (
            <EntryCard key={entry.slug} entry={entry} />
          ))}
        </div>
      ) : (
        <p className="text-grey rounded-lg border border-dashed border-black/30 px-5 py-8 text-center">
          {section.empty}
        </p>
      )}
    </section>
  );
}
