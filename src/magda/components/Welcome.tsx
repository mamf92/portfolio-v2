import { Plane } from 'lucide-react';
import type { MissionContent } from '../types';
import { useUi } from '../ui';
import { BoardArt, LuggageArt, PassportArt } from './Art';
import Flaps from './Flaps';

interface Props {
  content: MissionContent;
  started: boolean;
  onStart: () => void;
}

// Each task wears the colour of the page it leads to.
const TASKS = [
  { Art: PassportArt, className: 'bg-(--m-blue) text-white' },
  { Art: LuggageArt, className: 'bg-(--m-orange) text-(--m-navy)' },
  { Art: BoardArt, className: 'bg-(--m-sky) text-(--m-navy)' },
];

export default function Welcome({ content, started, onStart }: Props) {
  const t = useUi();
  const w = content.welcome;
  const rows = content.destinations.map((_, i) => ({
    time: ['08:30', '13:45', '19:10'][i] ?? '--:--',
    gate: `${29 + i}`,
  }));
  return (
    <section aria-labelledby="m30-welcome" className="space-y-8">
      <header>
        <p className="font-bold text-(--m-gold)">{w.kicker}</p>
        <h1
          id="m30-welcome"
          className="mt-1 text-[2.6rem] leading-[0.95] font-black sm:text-7xl"
        >
          {w.title}
        </h1>
      </header>

      <div className="m30-board overflow-hidden p-3 sm:p-5">
        <div className="flex items-center justify-between px-1 pb-3 text-(--m-gold)">
          <span className="m30-kicker">{t.departuresBoard}</span>
          <span className="m30-kicker opacity-80">{content.origin.code}</span>
        </div>
        <div className="m30-mono grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2.5 text-[0.62rem] sm:text-sm">
          <span className="text-white/60">{t.time}</span>
          <span className="text-white/60">{t.destination}</span>
          <span className="text-white/60">{t.gate}</span>
          {rows.map((row, i) => (
            <div key={i} className="contents">
              <span className="text-white/85">{row.time}</span>
              <Flaps
                text="???"
                scramble
                label={t.hiddenDestination}
                className="text-sm sm:text-lg"
              />
              <span className="text-right text-white/85">{row.gate}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-2 border-t border-white/10 px-1 pt-4 sm:grid-cols-2">
          <div>
            <p className="m30-kicker text-[0.6rem] text-white/60">
              {t.passenger}
            </p>
            <Flaps text={content.passenger} className="text-base sm:text-xl" />
          </div>
          <div>
            <p className="m30-kicker text-[0.6rem] text-white/60">{t.status}</p>
            <p className="m30-mono m30-blink font-bold text-(--m-orange) uppercase">
              {started ? t.inProgress : w.status}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 sm:pt-8">
        <h2 className="max-w-3xl text-[2.1rem] leading-[1.02] font-black text-balance sm:text-6xl">
          {w.lead}{' '}
          <span className="m30-sparkle whitespace-nowrap">{w.age}</span>
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-snug font-medium sm:text-xl">
          {w.brief}
        </p>
      </div>

      {/* Edge to edge on phones, a row of three on wider screens */}
      <ol className="-mx-4 grid sm:mx-0 sm:grid-cols-3 sm:overflow-hidden sm:rounded-xl">
        {w.tasks.map((task, i) => {
          const { Art, className } = TASKS[i % TASKS.length];
          return (
            <li
              key={task}
              className={`flex min-h-32 items-center justify-between gap-2 overflow-hidden pl-4 sm:min-h-64 sm:flex-col sm:items-stretch sm:p-0 ${className}`}
            >
              <span className="max-w-[11.5rem] py-4 text-[1.45rem] leading-[1.08] font-black tracking-tight sm:max-w-none sm:p-5 sm:pb-0 sm:text-2xl">
                {task}
              </span>
              <Art className="h-32 w-36 shrink-0 self-end sm:h-40 sm:w-48" />
            </li>
          );
        })}
      </ol>

      <button type="button" className="m30-ticket-btn" onClick={onStart}>
        <span className="flex-1 px-5 text-left">
          {started ? t.resume : w.cta}
        </span>
        <span className="m30-ticket-stub">
          <Plane aria-hidden="true" className="size-7 rotate-45" />
        </span>
      </button>
    </section>
  );
}
