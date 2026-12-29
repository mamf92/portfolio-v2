import { ArrowRight } from '../icons.tsx';
import { formatDate } from '../../data/content.ts';
import { readingList, readingSection } from '../../data/reading.ts';

type ReadingListProps = {
  className: string;
  headingClass: string;
};

/** "What I'm reading": links to other people's articles, with my notes. */
export default function ReadingList({
  className,
  headingClass,
}: ReadingListProps) {
  if (readingList.length === 0) return null;
  const headingId = `${readingSection.id}-heading`;

  return (
    <section
      id={readingSection.id}
      className={className}
      aria-labelledby={headingId}
    >
      <div className="mb-8 flex max-w-2xl flex-col gap-3">
        <h2 id={headingId} className={`${headingClass} mb-0`}>
          {readingSection.title}
        </h2>
        <p className="text-darkgrey text-base leading-7">
          {readingSection.intro}
        </p>
      </div>

      <ul className="flex flex-col border-t border-black">
        {readingList.map((item) => (
          <li key={item.url} className="border-b border-black">
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-2 py-5 transition-colors duration-300 hover:bg-black hover:text-white sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-3"
            >
              <p className="text-grey text-xs font-semibold tracking-widest uppercase group-hover:text-white/70">
                <time dateTime={item.added}>{formatDate(item.added)}</time>
              </p>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl leading-tight font-semibold">
                  {item.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </h3>
                <p className="text-grey text-sm group-hover:text-white/70">
                  By {item.author}
                </p>
                <p className="text-darkgrey mt-1 text-sm leading-6 group-hover:text-white/80">
                  {item.note}
                </p>
              </div>
              <ArrowRight
                className="hidden h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 sm:block"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
