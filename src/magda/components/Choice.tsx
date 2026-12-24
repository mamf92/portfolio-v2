import { useState } from 'react';
import type { MissionContent } from '../types';
import { useUi } from '../ui';
import Illustration from './Illustration';

interface Props {
  content: MissionContent;
  chosen: string | null;
  onChoose: (code: string) => void;
}

export default function Choice({ content, chosen, onChoose }: Props) {
  const t = useUi();
  const c = content.choice;
  const [pending, setPending] = useState<string | null>(null);
  const pendingDest = content.destinations.find((d) => d.code === pending);

  return (
    <section aria-labelledby="m30-choice" className="space-y-5">
      <header>
        <p className="font-bold">{t.stepOf(4)}</p>
        <h1
          id="m30-choice"
          className="mt-1 text-[2.4rem] leading-none font-black text-balance sm:text-6xl"
        >
          {c.question}
        </h1>
      </header>

      <ul className="grid gap-4 lg:grid-cols-3">
        {content.destinations.map((d) => {
          const selected = (pending ?? chosen) === d.code;
          return (
            <li key={d.code}>
              <div
                className={`m30-card group flex h-full w-full flex-col overflow-hidden text-left transition ${
                  selected
                    ? 'ring-4 ring-(--m-orange)'
                    : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="relative w-full">
                  <Illustration
                    id={d.illustration}
                    city={d.city}
                    className="aspect-[4/3] w-full"
                  />
                  <span className="m30-mono pointer-events-none absolute top-3 left-3 rounded-md bg-(--m-navy)/85 px-2 py-1 text-sm font-bold text-(--m-white)">
                    {content.origin.code} → {d.code}
                  </span>
                </div>
                <div className="m30-perf w-full" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setPending(d.code)}
                  aria-pressed={selected}
                  className="flex flex-1 items-end justify-between gap-3 p-5 text-left"
                >
                  <div>
                    <p className="text-4xl leading-none font-black tracking-tight">
                      {d.city}
                    </p>
                    <p className="mt-2 font-medium">
                      {d.season}. {d.tagline}
                    </p>
                    {d.extra && (
                      <p className="mt-2 text-sm text-(--m-navy)/80">
                        {d.extra}
                      </p>
                    )}
                  </div>
                  <p className="m30-mono shrink-0 text-right text-sm font-bold">
                    {d.dateLabel}
                  </p>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {pendingDest && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="m30-confirm"
          className="m30-fade-in sticky bottom-3 z-10 mx-auto max-w-md rounded-2xl bg-(--m-navy) p-5 text-center text-(--m-white) shadow-2xl"
        >
          <p id="m30-confirm" className="text-2xl font-black">
            {c.confirm}
          </p>
          <p className="mt-1 text-(--m-white)/90">
            {pendingDest.flag} {pendingDest.city} · {pendingDest.dateLabel}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="m30-btn"
              onClick={() => onChoose(pendingDest.code)}
            >
              {c.yes}
            </button>
            <button
              type="button"
              className="m30-btn m30-btn-ghost"
              onClick={() => setPending(null)}
            >
              {c.no}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
