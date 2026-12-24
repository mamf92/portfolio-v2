import { Lock } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { normalizeAnswer } from '../match';
import type { Cell, MissionContent } from '../types';
import { useUi, type Ui } from '../ui';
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
  const t = useUi();
  const l = content.luggage;
  const size = l.rows.length;
  const [start, setStart] = useState<Cell | null>(null);
  const [focus, setFocus] = useState<Cell>([0, 0]);
  const [hintCell, setHintCell] = useState<Cell | null>(null);
  // Kept as a function so it follows the language button.
  const [message, setMessage] = useState<(ui: Ui) => string>(() => () => '');
  const say = (text: (ui: Ui) => string) => setMessage(() => text);
  const [typed, setTyped] = useState('');
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());
  const namesFound = l.words.every((w) => found.includes(w.word));
  const allFound =
    namesFound && l.codeWords.every((w) => found.includes(w.word));
  // The codes only count once the names have opened the lock.
  const active = namesFound ? l.codeWords : l.words;

  const codeCells = useMemo(
    () =>
      new Set(
        l.codeWords
          .filter((w) => found.includes(w.word))
          .flatMap((w) => cellsBetween(w.start, w.end) ?? [])
          .map(cellKey)
      ),
    [l.codeWords, found]
  );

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

  const find = (word: string) => {
    onFind(word);
    setHintCell(null);
    const left = active.filter((w) => !found.includes(w.word)).length - 1;
    if (left > 0) say((ui) => ui.found(word, left));
    else if (namesFound) say((ui) => ui.allFound);
    else {
      const codes = l.codeWords.map((w) => w.word).join(', ');
      say((ui) => ui.unlocked(codes));
    }
  };

  const pick = (cell: Cell) => {
    if (allFound) return;
    if (!start) {
      setStart(cell);
      const letter = l.rows[cell[0]][cell[1]];
      say((ui) => ui.selectionStart(letter));
      return;
    }
    if (start[0] === cell[0] && start[1] === cell[1]) {
      setStart(null);
      say((ui) => ui.selectionCancelled);
      return;
    }
    const hit = matchSelection(start, cell, [
      ...l.words,
      ...(namesFound ? l.codeWords : []),
    ]);
    setStart(null);
    if (hit && !found.includes(hit.word)) {
      find(hit.word);
    } else if (hit) {
      say((ui) => ui.alreadyFound(hit.word));
    } else {
      say((ui) => ui.notAWord);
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
    const hit = [...l.words, ...(namesFound ? l.codeWords : [])].find(
      (w) => w.word === guess
    );
    if (hit && !found.includes(hit.word)) {
      find(hit.word);
      setTyped('');
    } else if (hit) {
      say((ui) => ui.alreadyFound(hit.word));
    } else {
      say((ui) => ui.notInList);
    }
  };

  const hint = () => {
    const next = active.find((w) => !found.includes(w.word));
    if (!next) return;
    onHint();
    setHintCell(next.start);
    say((ui) => ui.wordHint(next.word, next.start[0] + 1, next.start[1] + 1));
  };

  return (
    <section aria-labelledby="m30-luggage" className="space-y-5">
      <header>
        <p className="m30-kicker text-(--m-coral-dark)">{t.stepOf(2)}</p>
        <h1 id="m30-luggage" className="mt-1 text-3xl font-black sm:text-4xl">
          {l.title}
        </h1>
        <p className="mt-2 max-w-prose text-(--m-navy)/80">{l.intro}</p>
      </header>

      <ul className="grid grid-cols-3 gap-2" aria-label={t.codesLabel}>
        {l.codeWords.map((w, i) => {
          const done = found.includes(w.word);
          return (
            <li
              key={w.word}
              className={`rounded-xl px-2 py-2.5 text-center transition ${
                done
                  ? 'bg-(--m-navy) text-(--m-cream)'
                  : namesFound
                    ? 'm30-fade-in bg-(--m-gold) text-(--m-navy)'
                    : 'text-(--m-navy)/70 ring-1 ring-(--m-navy)/25'
              }`}
            >
              {namesFound ? (
                <>
                  <span className="block text-xs">
                    {done ? '✓ ' : ''}
                    {t.codeSlot(i + 1)}
                  </span>
                  <span className="m30-mono text-xl font-black">{w.word}</span>
                </>
              ) : (
                <>
                  <span className="sr-only">{t.lockedCode(i + 1)}</span>
                  <span aria-hidden="true" className="block text-xs">
                    {t.codeSlot(i + 1)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="m30-mono flex items-center justify-center gap-1.5 text-xl font-black"
                  >
                    <Lock className="size-4" />
                    XXX
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ul>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="m30-card p-2.5 sm:p-4">
          <p className="mb-2 px-1 text-xs text-(--m-navy)/70">{t.gridHelp}</p>
          <div
            role="grid"
            aria-label={t.gridLabel}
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
                        data-code={codeCells.has(key) || undefined}
                        style={
                          {
                            '--found': color,
                          } as React.CSSProperties
                        }
                        aria-label={`${t.cell(letter, r + 1, c + 1)}${color || codeCells.has(key) ? t.cellFound : ''}${isStart ? t.cellStart : ''}`}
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
            {message(t)}
          </p>
        </div>

        <aside className="space-y-4">
          <div className="m30-card p-4">
            <h2 className="m30-kicker text-(--m-navy)/70">
              {t.toFind} ({l.words.filter((w) => found.includes(w.word)).length}
              /{l.words.length})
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
                      {done && <span className="sr-only">{t.cellFound}</span>}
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
                {t.typeInstead}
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
                {hintsUsed ? t.nextHint : t.firstHint}
              </button>
            </form>
          )}
        </aside>
      </div>

      {allFound && (
        <div className="m30-card m30-fade-in space-y-5 p-5 text-center">
          <p className="font-semibold">{l.doneText}</p>
          <ul
            className="flex flex-wrap justify-center gap-2"
            aria-label={t.codesLabel}
          >
            {l.codeWords.map(({ word: code }, i) => (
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
