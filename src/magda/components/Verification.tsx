import { useEffect, useId, useRef, useState } from 'react';
import { isMatch } from '../match';
import type { MissionContent, VerificationQuestion } from '../types';
import { useUi } from '../ui';
import Hint from './Hint';

interface Props {
  content: MissionContent;
  solved: string[];
  hints: Record<string, number>;
  onSolve: (id: string) => void;
  onHint: (id: string) => void;
  onNext: () => void;
}

/** One question per page. A right answer opens the next one. */
export default function Verification({
  content,
  solved,
  hints,
  onSolve,
  onHint,
  onNext,
}: Props) {
  const t = useUi();
  const v = content.verification;
  const total = v.questions.length;
  const openIndex = v.questions.findIndex((q) => !solved.includes(q.id));
  const page = openIndex === -1 ? total : openIndex;
  const question = v.questions[page];
  const previous = page > 0 ? v.questions[page - 1] : undefined;

  // Move to the top of the new page after a right answer, not on first view.
  const pageRef = useRef<HTMLDivElement>(null);
  const shownPage = useRef(page);
  useEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    window.scrollTo({ top: 0 });
    pageRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <section aria-labelledby="m30-verification" className="space-y-5">
      <header>
        <p className="m30-step-count">{t.stepOf(1)}</p>
        <h1
          id="m30-verification"
          className="mt-1 text-[2.4rem] leading-none font-black sm:text-6xl"
        >
          {v.title}
        </h1>
        {page === 0 && (
          <p className="mt-3 max-w-prose text-lg leading-snug">{v.intro}</p>
        )}
      </header>

      <div
        key={page}
        ref={pageRef}
        tabIndex={-1}
        className="m30-fade-in max-w-2xl space-y-6 outline-none"
      >
        {previous && (
          <div className="flex items-center gap-5 px-1">
            {page === 1 && content.photo && (
              <figure className="w-32 shrink-0 rotate-[-3deg] bg-white p-2 pb-3 text-(--m-navy) shadow-lg">
                <img
                  src={content.photo}
                  alt={v.photoAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="m30-mono mt-2 text-center text-[0.6rem]">
                  {v.photoCaption}
                </figcaption>
              </figure>
            )}
            <div>
              <p className="m30-mono text-2xl font-black text-(--m-blue)">
                ✓ {previous.solution}
              </p>
              <p className="mt-1 text-lg leading-snug">{previous.success}</p>
            </div>
          </div>
        )}

        {question ? (
          <QuestionCard
            label={t.questionOf(page + 1, total)}
            question={question}
            hintsUsed={hints[`q:${question.id}`] ?? 0}
            onSolve={() => onSolve(question.id)}
            onHint={() => onHint(`q:${question.id}`)}
          />
        ) : (
          <div className="m30-card flex flex-col items-center gap-4 overflow-hidden p-6 text-center">
            <div className="m30-stamp text-lg" role="status">
              {v.stamp}
              <span className="mt-1 block text-[0.65rem] tracking-[0.2em]">
                {v.stampSub}
              </span>
            </div>
            <button type="button" className="m30-btn mt-2" onClick={onNext}>
              {v.next}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

interface CardProps {
  label: string;
  question: VerificationQuestion;
  hintsUsed: number;
  onSolve: () => void;
  onHint: () => void;
}

function QuestionCard({
  label,
  question,
  hintsUsed,
  onSolve,
  onHint,
}: CardProps) {
  const t = useUi();
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const inputId = useId();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMatch(value, question.answers)) onSolve();
    else setError(true);
  };

  return (
    <div className="m30-card overflow-hidden">
      <p className="m30-kicker border-b border-(--m-line) px-5 py-4 font-bold text-(--m-coral-dark) sm:px-6">
        {label}
      </p>
      <div className="p-5 sm:p-6">
        <label
          htmlFor={inputId}
          className="m30-question block text-[1.65rem] leading-[1.12] font-black tracking-tight text-balance sm:text-3xl"
        >
          {question.prompt}
        </label>
        <form onSubmit={submit} className="mt-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id={inputId}
              className="m30-input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(false);
              }}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              aria-invalid={error || undefined}
              aria-describedby={error ? `${inputId}-err` : undefined}
              placeholder={t.answerPlaceholder}
            />
            <button type="submit" className="m30-btn shrink-0 px-5">
              {t.check}
            </button>
          </div>
          <p
            id={`${inputId}-err`}
            role="status"
            className="mt-2 min-h-5 text-sm font-semibold text-(--m-coral-dark)"
          >
            {error ? t.wrongAnswer : ''}
          </p>
          <Hint
            hints={question.hints}
            used={hintsUsed}
            onHint={onHint}
            onReveal={onSolve}
          />
        </form>
      </div>
    </div>
  );
}
