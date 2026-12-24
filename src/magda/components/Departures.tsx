import { useId, useState } from 'react';
import { isMatch } from '../match';
import type { Destination, MissionContent } from '../types';
import { useUi } from '../ui';
import Hint from './Hint';
import Illustration from './Illustration';

interface Props {
  content: MissionContent;
  progress: Record<string, { city: boolean; month: boolean }>;
  hints: Record<string, number>;
  onCity: (code: string) => void;
  onMonth: (code: string) => void;
  onHint: (id: string) => void;
  onNext: () => void;
}

export default function Departures({
  content,
  progress,
  hints,
  onCity,
  onMonth,
  onHint,
  onNext,
}: Props) {
  const t = useUi();
  const d = content.departures;
  const allDone = content.destinations.every(
    (dest) => progress[dest.code]?.city && progress[dest.code]?.month
  );
  return (
    <section aria-labelledby="m30-departures" className="space-y-5">
      <header>
        <p className="m30-kicker text-(--m-coral-dark)">{t.stepOf(3)}</p>
        <h1
          id="m30-departures"
          className="mt-1 text-3xl font-black sm:text-4xl"
        >
          {d.title}
        </h1>
        <p className="mt-2 max-w-prose text-(--m-navy)/80">{d.intro}</p>
      </header>
      <ul className="grid gap-5 lg:grid-cols-3">
        {content.destinations.map((dest) => (
          <li key={dest.code}>
            <DepartureCard
              dest={dest}
              city={progress[dest.code]?.city ?? false}
              month={progress[dest.code]?.month ?? false}
              hintsUsed={hints[`d:${dest.code}`] ?? 0}
              onCity={() => onCity(dest.code)}
              onMonth={() => onMonth(dest.code)}
              onHint={() => onHint(`d:${dest.code}`)}
            />
          </li>
        ))}
      </ul>
      {allDone && (
        <div className="m30-fade-in flex justify-center">
          <button type="button" className="m30-btn" onClick={onNext}>
            {d.next} →
          </button>
        </div>
      )}
    </section>
  );
}

type Feedback = 'onlyCity' | 'onlyMonth' | 'neither' | null;

interface CardProps {
  dest: Destination;
  city: boolean;
  month: boolean;
  hintsUsed: number;
  onCity: () => void;
  onMonth: () => void;
  onHint: () => void;
}

function DepartureCard({
  dest,
  city,
  month,
  hintsUsed,
  onCity,
  onMonth,
  onHint,
}: CardProps) {
  const t = useUi();
  const [cityGuess, setCityGuess] = useState('');
  const [monthGuess, setMonthGuess] = useState('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const id = useId();
  const solved = city && month;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cityOk = city || isMatch(cityGuess, dest.cityAnswers);
    const monthOk = month || Number(monthGuess) === dest.month;
    if (cityOk && !city) onCity();
    if (monthOk && !month) onMonth();
    if (cityOk && monthOk) setFeedback(null);
    else if (cityOk) setFeedback('onlyCity');
    else if (monthOk) setFeedback('onlyMonth');
    else setFeedback('neither');
  };

  const reveal = () => {
    onCity();
    onMonth();
  };

  return (
    <article className="m30-card flex h-full flex-col overflow-hidden">
      <div className="relative bg-(--m-navy) px-5 pt-5 pb-6 text-(--m-cream)">
        <p className="m30-kicker opacity-70">{t.tag}</p>
        <p className="m30-mono text-5xl font-black tracking-[0.12em]">
          {dest.code}
        </p>
        <p className="mt-3 text-[0.95rem] leading-snug italic opacity-90">
          „{dest.clue}”
        </p>
      </div>
      <div className="m30-perf" aria-hidden="true" />

      {solved ? (
        <div className="m30-fade-in flex flex-1 flex-col">
          <Illustration
            id={dest.illustration}
            className="aspect-[16/10] w-full"
          />
          <div className="space-y-1 p-5">
            <p className="text-2xl font-black">
              {dest.flag} {dest.city}
            </p>
            <p className="m30-mono text-sm font-bold text-(--m-coral-dark)">
              {dest.race.name} · {dest.race.distance}
            </p>
            <p className="text-sm">{dest.dateLong}</p>
            <a
              href={dest.race.url}
              target="_blank"
              rel="noreferrer"
              className="inline-block pt-2 text-sm font-semibold underline underline-offset-4"
            >
              {t.officialPage} ↗
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="flex-1 space-y-3 p-5">
          <div>
            <label htmlFor={`${id}-city`} className="text-sm font-semibold">
              {t.city}{' '}
              {city && (
                <span className="text-(--m-coral-dark)">✓ {dest.city}</span>
              )}
            </label>
            {!city && (
              <input
                id={`${id}-city`}
                className="m30-input mt-1"
                value={cityGuess}
                onChange={(e) => setCityGuess(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder={t.cityPlaceholder}
              />
            )}
          </div>
          <div>
            <label htmlFor={`${id}-month`} className="text-sm font-semibold">
              {t.month}{' '}
              {month && (
                <span className="text-(--m-coral-dark)">
                  ✓ {t.months[dest.month - 1]}
                </span>
              )}
            </label>
            {!month && (
              <>
                <p
                  id={`${id}-clue`}
                  className="mt-1 text-sm text-(--m-navy)/80"
                >
                  {dest.monthClue}
                </p>
                <select
                  id={`${id}-month`}
                  aria-describedby={`${id}-clue`}
                  className="m30-input mt-1"
                  value={monthGuess}
                  onChange={(e) => setMonthGuess(e.target.value)}
                >
                  <option value="">{t.pickMonth}</option>
                  {t.months.map((m, i) => (
                    <option key={m} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>
          <button type="submit" className="m30-btn w-full">
            {t.check}
          </button>
          <p
            role="status"
            className="min-h-5 text-sm font-semibold text-(--m-coral-dark)"
          >
            {feedback && t[feedback]}
          </p>
          <Hint
            hints={dest.hints}
            used={hintsUsed}
            onHint={onHint}
            onReveal={reveal}
          />
        </form>
      )}
    </article>
  );
}
