import { useMemo, useRef, useState } from 'react';
import { normalizeAnswer } from '../match';
import type { Cell, MissionContent } from '../types';
import { cellKey, cellsBetween, matchSelection } from '../wordsearch';

const FOUND_COLORS = [
  '#e2bd72',
  '#f4a58f',
  '#9cc9d9',
  '#b9d79a',
  '#e7b3cf',
  '#f2d58a',
  '#a9b8e8',
  '#f0b98a',
  '#a6dccb',
];

interface Props {
  content: MissionContent;
  found: string[];
  hintsUsed: number;
  onFind: (word: string) => void;
  onHint: () => void;
  onNext: () => void;
}

export default function Luggage({
  content,
  found,
  hintsUsed,
  onFind,
  onHint,
  onNext,
}: Props) {
  const l = content.luggage;
  const size = l.rows.length;
  const [start, setStart] = useState<Cell | null>(null);
  const [focus, setFocus] = useState<Cell>([0, 0]);
  const [hintCell, setHintCell] = useState<Cell | null>(null);
  const [message, setMessage] = useState('');
  const [typed, setTyped] = useState('');
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());
  const allFound = l.words.every((w) => found.includes(w.word));

  const foundColor = useMemo(() => {
    const map = new Map<string, string>();
    l.words.forEach((w, i) => {
      if (!found.includes(w.word)) return;
      for (const cell of cellsBetween(w.start, w.end) ?? []) {
        map.set(cellKey(cell), FOUND_COLORS[i % FOUND_COLORS.length]);
      }
    });
    return map;
  }, [l.words, found]);

  const extractIndex = useMemo(() => {
    const map = new Map<string, number>();
    let i = 0;
    for (let c = 0; c < size; c++) {
      const key = cellKey([l.extractionRow, c]);
      if (!foundColor.has(key)) map.set(key, i++);
    }
    return map;
  }, [foundColor, l.extractionRow, size]);

  const find = (word: string) => {
    onFind(word);
    setHintCell(null);
    const left = l.words.filter((w) => !found.includes(w.word)).length - 1;
    setMessage(
      left > 0
        ? `Znalezione: ${word}. Zostało ${left}.`
        : `Znalezione: ${word}. Wszystkie słowa odnalezione!`
    );
  };

  const pick = (cell: Cell) => {
    if (allFound) return;
    if (!start) {
      setStart(cell);
      setMessage(
        `Początek: ${l.rows[cell[0]][cell[1]]}. Teraz wskaż ostatnią literę.`
      );
      return;
    }
    if (start[0] === cell[0] && start[1] === cell[1]) {
      setStart(null);
      setMessage('Zaznaczenie anulowane.');
      return;
    }
    const hit = matchSelection(start, cell, l.words);
    setStart(null);
    if (hit && !found.includes(hit.word)) {
      find(hit.word);
    } else if (hit) {
      setMessage(`${hit.word} masz już znalezione.`);
    } else {
      setMessage('To nie jest żadne z ukrytych słów. Spróbuj inaczej.');
    }
  };

  const moveFocus = (cell: Cell) => {
    const r = Math.max(0, Math.min(size - 1, cell[0]));
    const c = Math.max(0, Math.min(size - 1, cell[1]));
    setFocus([r, c]);
    cellRefs.current.get(cellKey([r, c]))?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, cell: Cell) => {
    const [r, c] = cell;
    const moves: Record<string, Cell> = {
      ArrowUp: [r - 1, c],
      ArrowDown: [r + 1, c],
      ArrowLeft: [r, c - 1],
      ArrowRight: [r, c + 1],
      Home: [r, 0],
      End: [r, size - 1],
    };
    if (moves[e.key]) {
      e.preventDefault();
      moveFocus(moves[e.key]);
    }
  };

  const submitTyped = (e: React.FormEvent) => {
    e.preventDefault();
    const guess = normalizeAnswer(typed).replace(/ /g, '').toUpperCase();
    const hit = l.words.find((w) => w.word === guess);
    if (hit && !found.includes(hit.word)) {
      find(hit.word);
      setTyped('');
    } else if (hit) {
      setMessage(`${hit.word} masz już znalezione.`);
    } else {
      setMessage('Tego słowa nie ma na liście.');
    }
  };

  const hint = () => {
    const next = l.words.find((w) => !found.includes(w.word));
    if (!next) return;
    onHint();
    setHintCell(next.start);
    setMessage(
      `Podpowiedź: ${next.word} zaczyna się w rzędzie ${next.start[0] + 1}, kolumnie ${next.start[1] + 1}.`
    );
  };

  return (
    <section aria-labelledby="m30-luggage" className="space-y-5">
      <header>
        <p className="m30-kicker text-(--m-coral-dark)">Krok 2 z 4</p>
        <h1 id="m30-luggage" className="mt-1 text-3xl font-black sm:text-4xl">
          {l.title}
        </h1>
        <p className="mt-2 max-w-prose text-(--m-navy)/80">{l.intro}</p>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="m30-card p-2.5 sm:p-4">
          <p className="mb-2 px-1 text-xs text-(--m-navy)/70">
            Dotknij pierwszej, a potem ostatniej litery słowa. Słowa biegną
            poziomo, pionowo albo po skosie.
          </p>
          <div
            role="grid"
            aria-label="Wykreślanka"
            aria-rowcount={size}
            aria-colcount={size}
            className="m30-grid mx-auto max-w-[34rem]"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {l.rows.map((row, r) => (
              <div role="row" key={r} className="contents">
                {[...row].map((letter, c) => {
                  const key = cellKey([r, c]);
                  const color = foundColor.get(key);
                  const isStart = start?.[0] === r && start?.[1] === c;
                  const isFocus = focus[0] === r && focus[1] === c;
                  const ex = allFound ? extractIndex.get(key) : undefined;
                  const onRow = allFound && r === l.extractionRow;
                  return (
                    <div role="gridcell" key={key} className="contents">
                      <button
                        type="button"
                        ref={(el) => {
                          if (el) cellRefs.current.set(key, el);
                          else cellRefs.current.delete(key);
                        }}
                        tabIndex={isFocus ? 0 : -1}
                        className="m30-cell"
                        data-start={isStart || undefined}
                        data-found={color ? true : undefined}
                        data-hint={
                          hintCell?.[0] === r && hintCell?.[1] === c
                            ? true
                            : undefined
                        }
                        data-row-lit={onRow || undefined}
                        data-extract={
                          ex !== undefined && onRow ? true : undefined
                        }
                        style={
                          {
                            '--found': color,
                            '--i': ex,
                          } as React.CSSProperties
                        }
                        aria-label={`${letter}, rząd ${r + 1}, kolumna ${c + 1}${color ? ', znalezione' : ''}${isStart ? ', początek zaznaczenia' : ''}`}
                        aria-pressed={isStart}
                        onClick={() => {
                          setFocus([r, c]);
                          pick([r, c]);
                        }}
                        onKeyDown={(e) => onKeyDown(e, [r, c])}
                      >
                        {letter}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 min-h-5 px-1 text-sm font-semibold"
          >
            {message}
          </p>
        </div>

        <aside className="space-y-4">
          <div className="m30-card p-4">
            <h2 className="m30-kicker text-(--m-navy)/70">
              Do znalezienia ({found.length}/{l.words.length})
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-1">
              {l.words.map((w, i) => {
                const done = found.includes(w.word);
                return (
                  <li
                    key={w.word}
                    className="flex items-baseline gap-2 text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block size-2.5 shrink-0 rounded-full"
                      style={{
                        background: done
                          ? FOUND_COLORS[i % FOUND_COLORS.length]
                          : 'transparent',
                        boxShadow: done
                          ? 'none'
                          : 'inset 0 0 0 1.5px var(--m-line)',
                      }}
                    />
                    <span
                      className={`m30-mono font-bold ${done ? 'text-(--m-navy)/45 line-through' : ''}`}
                    >
                      {w.word}
                    </span>
                    <span className="truncate text-xs text-(--m-navy)/60">
                      {w.label}
                      {done && <span className="sr-only">, znalezione</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {!allFound && (
            <form onSubmit={submitTyped} className="m30-card space-y-2 p-4">
              <label
                htmlFor="m30-typed"
                className="block text-sm font-semibold"
              >
                Wolisz wpisać? Wpisz znalezione słowo
              </label>
              <div className="flex gap-2">
                <input
                  id="m30-typed"
                  className="m30-input"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                />
                <button type="submit" className="m30-btn shrink-0 px-4">
                  OK
                </button>
              </div>
              <button
                type="button"
                onClick={hint}
                className="pt-1 text-sm font-semibold text-(--m-coral-dark) underline underline-offset-4"
              >
                {hintsUsed
                  ? 'Jeszcze jedna podpowiedź'
                  : 'Potrzebujesz podpowiedzi?'}
              </button>
            </form>
          )}
        </aside>
      </div>

      {allFound && (
        <div className="m30-card m30-fade-in space-y-5 p-5 text-center">
          <p className="font-semibold">{l.extractionText}</p>
          <ul
            className="flex flex-wrap justify-center gap-2"
            aria-label="Przywieszki bagażowe"
          >
            {l.codes.map((code, i) => (
              <li
                key={code}
                className="m30-tag"
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className="m30-kicker block text-[0.55rem] opacity-70">
                  {content.passenger}
                </span>
                <span className="m30-mono text-2xl font-black">{code}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="m30-btn" onClick={onNext}>
            {l.next} →
          </button>
        </div>
      )}
    </section>
  );
}
