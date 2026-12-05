import { Link } from 'react-router';
import { ArrowRight } from '../icons.tsx';
import { formatDate, type Entry } from '../../data/content.ts';

export default function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="group relative flex flex-col gap-3 rounded-lg border border-black p-5 transition-colors duration-300 hover:bg-black hover:text-white">
      <p className="text-grey text-xs font-semibold tracking-widest uppercase group-hover:text-white/70">
        <time dateTime={entry.date}>{formatDate(entry.date)}</time>
        {entry.kind === 'writing' && ` · ${entry.readingMinutes} min read`}
        {entry.draft && ' · Draft'}
      </p>
      <h3 className="text-xl leading-tight font-semibold">
        <Link
          to={`/${entry.kind}/${entry.slug}`}
          className="after:absolute after:inset-0"
        >
          {entry.title}
        </Link>
      </h3>
      <p className="text-darkgrey text-sm leading-6 group-hover:text-white/80">
        {entry.summary}
      </p>
      {entry.tags.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Tags">
          {entry.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-current px-3 py-1 text-xs font-semibold tracking-widest uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <ArrowRight
        className="mt-auto h-5 w-5 self-end transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </article>
  );
}
