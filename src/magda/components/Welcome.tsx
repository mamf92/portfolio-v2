import { Plane, BookUser, Luggage, PlaneTakeoff } from 'lucide-react';
import type { MissionContent } from '../types';
import { useUi } from '../ui';
import Flaps from './Flaps';

interface Props {
  content: MissionContent;
  started: boolean;
  onStart: () => void;
}

const taskIcons = [BookUser, Luggage, PlaneTakeoff];

export default function Welcome({ content, started, onStart }: Props) {
  const t = useUi();
  const w = content.welcome;
  const rows = content.destinations.map((_, i) => ({
    time: ['08:30', '13:45', '19:10'][i] ?? '--:--',
    gate: `${29 + i}`,
  }));
  return (
    <section aria-labelledby="m30-welcome" className="m30-intro">
      <header className="m30-cover">
        <p className="m30-kicker font-bold text-(--m-gold)">{w.kicker}</p>
        <h1
          id="m30-welcome"
          className="mt-1 text-[2.6rem] leading-[0.95] font-black sm:text-7xl"
        >
          {w.title}
        </h1>
      </header>

      <div className="m30-letter">
        <h2 className="max-w-3xl text-[1.65rem] leading-[1.02] font-black text-balance sm:text-4xl">
          {w.lead}{' '}
          <span className="whitespace-nowrap text-(--m-gold)">{w.age}</span>
        </h2>
        <p className="mt-2 max-w-xl text-base leading-snug font-medium sm:text-xl">
          {w.brief}
        </p>
      </div>

      <div className="m30-board overflow-hidden p-3 sm:p-5">
        <div className="flex items-center justify-between px-1 pb-3 text-(--m-gold)">
          <span className="m30-kicker">{t.departuresBoard}</span>
          <span className="m30-kicker opacity-80">{content.origin.code}</span>
        </div>
        <div className="m30-mono grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2.5 text-xs sm:text-sm">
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
            <p className="m30-kicker text-xs text-white/60">{t.passenger}</p>
            <Flaps text={content.passenger} className="text-base sm:text-xl" />
          </div>
          <div>
            <p className="m30-kicker text-xs text-white/60">{t.status}</p>
            <p className="m30-mono font-bold text-(--m-gold) uppercase">
              {started ? t.inProgress : w.status}
            </p>
          </div>
        </div>
      </div>

      <ol className="m30-itinerary">
        {w.tasks.map((task, i) => {
          const Icon = taskIcons[i % taskIcons.length];
          return (
            <li key={task}>
              <Icon aria-hidden="true" size={20} />
              {task}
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
