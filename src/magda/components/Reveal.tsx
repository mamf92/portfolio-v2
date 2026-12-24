import type { Destination, MissionContent } from '../types';
import { useUi } from '../ui';
import Confetti from './Confetti';
import Illustration from './Illustration';

interface Props {
  content: MissionContent;
  dest: Destination;
  onChangeMind: () => void;
}

export default function Reveal({ content, dest, onChangeMind }: Props) {
  const t = useUi();
  const r = content.reveal;
  const headline = r.headline.replace('{to}', dest.to);
  return (
    <section
      aria-labelledby="m30-reveal"
      className="space-y-8 text-(--m-cream)"
    >
      <Confetti />
      <header className="m30-fade-in text-center">
        <p className="m30-kicker text-(--m-gold)">{r.kicker}</p>
        <h1
          id="m30-reveal"
          className="m30-sparkle mt-3 text-[2.4rem] leading-[0.95] font-black text-balance sm:text-7xl"
        >
          {headline}
        </h1>
      </header>

      <BoardingPass content={content} dest={dest} />

      <div className="m30-fade-in mx-auto max-w-prose space-y-3 text-center text-lg leading-relaxed">
        {r.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {r.crossfit && (
          <p className="text-base text-(--m-cream)/70">{r.crossfit}</p>
        )}
        <p className="pt-2 text-2xl font-black">{r.signature}</p>
      </div>

      <div className="m30-no-print flex flex-wrap justify-center gap-3">
        <button
          type="button"
          className="m30-btn"
          onClick={() => window.print()}
        >
          {t.print}
        </button>
        <a
          className="m30-btn m30-btn-ghost"
          href={dest.race.url}
          target="_blank"
          rel="noreferrer"
        >
          {t.racePage} ↗
        </a>
        <button
          type="button"
          className="m30-btn m30-btn-ghost"
          onClick={onChangeMind}
        >
          {t.otherDestinations}
        </button>
      </div>
    </section>
  );
}

function BoardingPass({
  content,
  dest,
}: {
  content: MissionContent;
  dest: Destination;
}) {
  const t = useUi();
  const v = content.voucher;
  const field = (label: string, value: string) => (
    <div>
      <p className="m30-kicker text-[0.58rem] text-(--m-navy)/55">{label}</p>
      <p className="m30-mono text-sm font-bold sm:text-base">{value}</p>
    </div>
  );
  return (
    <article
      className="m30-voucher m30-pass mx-auto max-w-xl overflow-hidden rounded-3xl text-(--m-navy) shadow-2xl"
      aria-label={t.boardingPass}
    >
      <div className="m30-cut-bottom bg-(--m-paper)">
        <div className="flex items-center justify-between bg-(--m-coral) px-5 py-3 text-white">
          <span className="m30-kicker text-[0.65rem]">{v.title}</span>
          <span className="m30-mono text-sm font-bold">{content.flightNo}</span>
        </div>
        <Illustration id={dest.illustration} className="aspect-[16/6] w-full" />
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="m30-mono text-4xl font-black sm:text-5xl">
                {content.origin.code}
              </p>
              <p className="text-xs">{content.origin.city}</p>
            </div>
            <svg
              viewBox="0 0 120 30"
              className="mb-4 h-6 flex-1"
              aria-hidden="true"
            >
              <path
                d="M4 24 Q60 -6 116 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="2 5"
                strokeLinecap="round"
              />
              <path d="M58 6 l8 3 -8 3 2 -3z" fill="currentColor" />
            </svg>
            <div className="text-right">
              <p className="m30-mono text-4xl font-black text-(--m-coral-dark) sm:text-5xl">
                {dest.code}
              </p>
              <p className="text-xs">{dest.city}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {field(t.passenger, content.passenger)}
            {field(t.raceDate, dest.dateLabel)}
            {field(t.race, dest.race.distance)}
            {field(t.seat, '29+1')}
          </div>
          <div>
            <p className="m30-kicker text-[0.58rem] text-(--m-navy)/55">
              {t.gift}
            </p>
            <ul className="mt-1 space-y-1 text-sm">
              {v.inclusions.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
              <li className="text-(--m-navy)/70">{dest.race.name}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="m30-cut-top bg-(--m-paper)">
        <div
          className="mx-4 border-t-2 border-dashed border-(--m-navy)/25"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between gap-4 p-5 sm:px-6">
          <div className="space-y-1 text-xs text-(--m-navy)/75">
            <p>{v.note}</p>
            <p className="font-semibold">
              {v.from} · {v.issued}
            </p>
          </div>
          <Barcode text={`${content.flightNo}${dest.code}${dest.date}`} />
        </div>
      </div>
    </article>
  );
}

/** Decorative barcode, generated from the text so it looks stable. */
function Barcode({ text }: { text: string }) {
  const bars: number[] = [];
  for (const ch of text) {
    const n = ch.charCodeAt(0);
    bars.push((n % 3) + 1, ((n >> 2) % 2) + 1);
  }
  let x = 0;
  return (
    <svg
      viewBox={`0 0 ${bars.reduce((a, b) => a + b + 1, 0)} 40`}
      className="h-12 w-24 shrink-0"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {bars.map((w, i) => {
        const rect = i % 2 === 0 && (
          <rect key={i} x={x} y="0" width={w} height="40" fill="currentColor" />
        );
        x += w + 1;
        return rect;
      })}
    </svg>
  );
}
