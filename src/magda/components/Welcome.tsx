import type { MissionContent } from '../types';
import Flaps from './Flaps';

interface Props {
  content: MissionContent;
  started: boolean;
  onStart: () => void;
}

export default function Welcome({ content, started, onStart }: Props) {
  const w = content.welcome;
  const rows = content.destinations.map((_, i) => ({
    time: ['08:30', '13:45', '19:10'][i] ?? '--:--',
    gate: `${29 + i}`,
  }));
  return (
    <section aria-labelledby="m30-welcome" className="space-y-8">
      <header className="text-(--m-cream)">
        <p className="m30-kicker text-(--m-gold)">{w.kicker}</p>
        <h1
          id="m30-welcome"
          className="mt-2 text-[2.6rem] leading-[0.95] font-black sm:text-7xl"
        >
          {w.title}
        </h1>
      </header>

      <div className="m30-board overflow-hidden p-3 sm:p-5">
        <div className="flex items-center justify-between px-1 pb-3 text-(--m-gold)">
          <span className="m30-kicker">✈ Odloty · Departures</span>
          <span className="m30-kicker opacity-70">{content.origin.code}</span>
        </div>
        <div className="m30-mono grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2.5 text-[0.62rem] sm:text-sm">
          <span className="text-(--m-cream)/50">GODZ.</span>
          <span className="text-(--m-cream)/50">KIERUNEK</span>
          <span className="text-(--m-cream)/50">BRAMKA</span>
          {rows.map((row, i) => (
            <div key={i} className="contents">
              <span className="text-(--m-cream)/80">{row.time}</span>
              <Flaps
                text="???"
                scramble
                label="Kierunek ukryty"
                className="text-sm sm:text-lg"
              />
              <span className="text-right text-(--m-cream)/80">{row.gate}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-2 border-t border-white/10 px-1 pt-4 sm:grid-cols-2">
          <div>
            <p className="m30-kicker text-[0.6rem] text-(--m-cream)/50">
              Pasażer
            </p>
            <Flaps text={content.passenger} className="text-base sm:text-xl" />
          </div>
          <div>
            <p className="m30-kicker text-[0.6rem] text-(--m-cream)/50">
              Status
            </p>
            <p className="m30-mono m30-blink font-bold text-(--m-coral) uppercase">
              {started ? 'Odprawa w toku' : w.status}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-prose space-y-3 text-lg leading-relaxed text-(--m-cream)/90">
        {w.story.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <button type="button" className="m30-btn text-lg" onClick={onStart}>
        {started ? 'Wróć do odprawy' : w.cta} →
      </button>
    </section>
  );
}
