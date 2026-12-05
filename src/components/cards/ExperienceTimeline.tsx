import type { TimelineStop } from '../../data/featured.ts';

type Props = {
  stops: TimelineStop[];
};

// Line colour for the stretch that starts at each stop.
const lineClass: Record<TimelineStop['status'], string> = {
  past: 'border-[#d9d9d9]',
  done: 'border-funpink',
  current: 'border-funpink',
  next: 'border-funpink border-dashed',
};

const dotClass: Record<TimelineStop['status'], string> = {
  past: 'bg-xlightgrey',
  done: 'bg-funpink',
  current: 'bg-funpink',
  next: 'border-funpink border-2 bg-white',
};

/**
 * Career timeline: runs top to bottom on small screens and left to right
 * from md and up.
 */
export default function ExperienceTimeline({ stops }: Props) {
  return (
    <ol aria-label="My path so far" className="flex flex-col md:flex-row">
      {stops.map((stop) => {
        const current = stop.status === 'current';
        return (
          <li
            key={`${stop.period}-${stop.title}`}
            className={`relative ml-2.5 border-l-[3px] pb-7 pl-6 last:border-l-transparent last:pb-0 md:ml-0 md:min-w-0 md:flex-1 md:border-t-[3px] md:border-l-0 md:pt-5 md:pr-4 md:pb-0 md:pl-0 ${lineClass[stop.status]}`}
          >
            <span
              aria-hidden="true"
              className={
                current
                  ? 'bg-funpink ring-funpink/15 absolute top-0.5 -left-3 h-[21px] w-[21px] rounded-full ring-[5px] md:-top-3 md:-left-[3px]'
                  : `absolute top-1 -left-[9px] box-border h-[15px] w-[15px] rounded-full md:-top-[9px] md:left-0 ${dotClass[stop.status]}`
              }
            />
            <p
              className={`text-sm ${current ? 'text-pinkdark font-semibold' : 'text-grey'}`}
            >
              {stop.period}
            </p>
            <h3
              className={`leading-snug font-semibold text-black ${current || stop.status === 'next' ? 'text-lg' : 'text-base'}`}
            >
              {stop.title}
            </h3>
            {stop.place && <p className="text-grey text-sm">{stop.place}</p>}
            <p
              className={`text-darkgrey mt-1.5 text-sm leading-6 ${stop.status === 'past' ? 'hidden md:block' : ''}`}
            >
              {stop.note}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
