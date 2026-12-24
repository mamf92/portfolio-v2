import { ArrowUpRight } from 'lucide-react';
import type { Destination, MissionContent } from '../types';
import { useUi } from '../ui';
import Confetti from './Confetti';
import { RaceBib } from './Art';
import Illustration from './Illustration';

interface Props {
  content: MissionContent;
  dest: Destination;
  onChangeMind: () => void;
}

export default function Reveal({ content, dest, onChangeMind }: Props) {
  const t = useUi();
  const r = content.reveal;
  const [lead, ending] = r.headline.split('{to}');
  return (
    <section aria-labelledby="m30-reveal" className="space-y-8">
      <Confetti />
      <header className="m30-fade-in m30-no-print text-center">
        <p className="text-lg font-bold text-(--m-gold)">{r.kicker}</p>
        <h1
          id="m30-reveal"
          className="m30-headline mt-3 text-[2.4rem] leading-[0.95] font-black text-balance sm:text-7xl"
        >
          {lead}
          {ending !== undefined && (
            <em>
              {dest.to}
              {ending}
            </em>
          )}
        </h1>
      </header>

      <BoardingPass content={content} dest={dest} />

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
          {t.racePage}{' '}
          <ArrowUpRight size={16} className="inline" aria-hidden="true" />
        </a>
        <button
          type="button"
          className="m30-btn m30-btn-ghost"
          onClick={onChangeMind}
        >
          {t.otherDestinations}
        </button>
      </div>

      <div className="m30-no-print space-y-16 pt-10 sm:space-y-24 sm:pt-16">
        <h2 className="m30-poster">
          {r.poster.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <ul className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          {r.gifts.map((gift) => (
            <li key={gift.from} className="m30-gift">
              <p className="text-lg font-bold">{gift.from}</p>
              <p className="mt-1 text-3xl leading-[1.05] font-black tracking-tight sm:text-4xl">
                {gift.what}
              </p>
            </li>
          ))}
        </ul>

        <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
          <RaceBib
            top={`${dest.city} ${dest.race.distance}`}
            number="29+1"
            bottom={content.passenger}
          />
          <div className="text-center sm:text-left">
            <h2 className="text-5xl leading-[0.95] font-black sm:text-6xl">
              {r.together}
            </h2>
            <p className="mt-4 text-xl leading-snug font-medium">{r.plan}</p>
            {r.crossfit && (
              <p className="mt-3 text-lg leading-snug text-white/85">
                {r.crossfit}
              </p>
            )}
          </div>
        </div>

        <div className="m30-sunrise">
          <div className="m30-sun">
            <p
              className={`m30-wish max-w-[94vw] leading-[0.85] font-black tracking-tighter ${
                r.wish.length > 10
                  ? 'text-[clamp(3rem,16vw,8rem)]'
                  : 'text-[clamp(4rem,21vw,11rem)]'
              }`}
            >
              {r.wish}
            </p>
            <p className="mt-4 text-2xl font-black sm:text-4xl">
              {r.signature}
            </p>
          </div>
        </div>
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
      <p className="m30-kicker text-[0.7rem] text-(--m-navy)/75">{label}</p>
      <p className="m30-mono text-sm font-bold sm:text-base">{value}</p>
    </div>
  );
  return (
    <article
      className="m30-voucher m30-pass mx-auto max-w-xl overflow-hidden rounded-xl text-(--m-navy) shadow-2xl"
      aria-label={t.boardingPass}
    >
      <div className="m30-cut-bottom bg-(--m-white)">
        <div className="flex items-center justify-between bg-(--m-paper) px-5 py-3">
          <span className="m30-kicker text-[0.7rem] font-bold">{v.title}</span>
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
              className="mb-4 h-9 min-w-0 flex-1"
              aria-hidden="true"
            >
              <path
                d="M4 26 Q25 15 46 13 M74 13 Q95 15 116 26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="2 5"
                strokeLinecap="round"
              />
              <path
                d="M71 12c0-1-1.6-2-4-2h-4L56 1h-2.5l4 9-5 .6-2.5-3H48l1.5 4.4-1.5 4.4h2l2.5-3 5 .6-4 9H56l7-9h4c2.4 0 4-1 4-2Z"
                fill="currentColor"
              />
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
            <p className="m30-kicker text-[0.7rem] text-(--m-navy)/75">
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
      <div className="m30-cut-top bg-(--m-white)">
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
