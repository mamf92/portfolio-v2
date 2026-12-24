import { useId, useState } from 'react';
import { isMatch } from '../match';
import type { MissionContent, VerificationQuestion } from '../types';
import Hint from './Hint';

interface Props {
  content: MissionContent;
  solved: string[];
  hints: Record<string, number>;
  onSolve: (id: string) => void;
  onHint: (id: string) => void;
  onNext: () => void;
}

export default function Verification({
  content,
  solved,
  hints,
  onSolve,
  onHint,
  onNext,
}: Props) {
  const v = content.verification;
  const allDone = v.questions.every((q) => solved.includes(q.id));
  // Questions open one at a time.
  const openIndex = v.questions.findIndex((q) => !solved.includes(q.id));

  return (
    <section aria-labelledby="m30-verification" className="space-y-5">
      <header>
        <p className="m30-kicker text-(--m-coral-dark)">Krok 1 z 4</p>
        <h1
          id="m30-verification"
          className="mt-1 text-3xl font-black sm:text-4xl"
        >
          {v.title}
        </h1>
        <p className="mt-2 max-w-prose text-(--m-navy)/80">{v.intro}</p>
      </header>

      <ol className="space-y-4">
        {v.questions.map((q, i) => (
          <li key={q.id}>
            <QuestionCard
              index={i}
              question={q}
              solved={solved.includes(q.id)}
              locked={openIndex !== -1 && i > openIndex}
              hintsUsed={hints[`q:${q.id}`] ?? 0}
              onSolve={() => onSolve(q.id)}
              onHint={() => onHint(`q:${q.id}`)}
              photo={i === 0 ? content.photo : undefined}
              photoAlt={v.photoAlt}
              photoCaption={v.photoCaption}
            />
          </li>
        ))}
      </ol>

      {allDone && (
        <div className="m30-card m30-fade-in flex flex-col items-center gap-4 overflow-hidden p-6 text-center">
          <div className="m30-stamp text-lg" role="status">
            {v.stamp}
            <span className="mt-1 block text-[0.65rem] tracking-[0.2em]">
              {v.stampSub}
            </span>
          </div>
          <button type="button" className="m30-btn mt-2" onClick={onNext}>
            {v.next} →
          </button>
        </div>
      )}
    </section>
  );
}

interface CardProps {
  index: number;
  question: VerificationQuestion;
  solved: boolean;
  locked: boolean;
  hintsUsed: number;
  onSolve: () => void;
  onHint: () => void;
  photo?: string;
  photoAlt: string;
  photoCaption: string;
}

function QuestionCard({
  index,
  question,
  solved,
  locked,
  hintsUsed,
  onSolve,
  onHint,
  photo,
  photoAlt,
  photoCaption,
}: CardProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const inputId = useId();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMatch(value, question.answers)) {
      setError(false);
      onSolve();
    } else {
      setError(true);
    }
  };

  return (
    <div
      className={`m30-card p-5 transition ${locked ? 'opacity-45' : ''}`}
      aria-disabled={locked || undefined}
    >
      <p className="m30-kicker text-(--m-navy)/60">
        Pytanie {index + 1}
        {solved && (
          <span className="ml-2 text-(--m-coral-dark)">✓ zaliczone</span>
        )}
      </p>
      <label
        htmlFor={inputId}
        className="mt-2 block text-lg leading-snug font-bold"
      >
        {question.prompt}
      </label>

      {solved ? (
        <div className="m30-fade-in mt-3 space-y-3">
          <p className="m30-mono inline-block rounded-lg bg-(--m-navy) px-3 py-1.5 text-lg font-bold text-(--m-cream)">
            {question.solution}
          </p>
          <p className="text-(--m-navy)/80">{question.success}</p>
          {photo && (
            <figure className="m30-fade-in w-44 rotate-[-3deg] bg-white p-2 pb-3 shadow-lg">
              <img
                src={photo}
                alt={photoAlt}
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="m30-mono mt-2 text-center text-[0.7rem]">
                {photoCaption}
              </figcaption>
            </figure>
          )}
        </div>
      ) : locked ? (
        <p className="mt-2 text-sm text-(--m-navy)/60">
          Odblokuje się po poprzednim pytaniu.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-3">
          <div className="flex gap-2">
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
              placeholder="Twoja odpowiedź"
            />
            <button type="submit" className="m30-btn shrink-0 px-5">
              Sprawdź
            </button>
          </div>
          <p
            id={`${inputId}-err`}
            role="status"
            className="mt-2 min-h-5 text-sm font-semibold text-(--m-coral-dark)"
          >
            {error
              ? 'Hmm, system tego nie rozpoznaje. Spróbuj jeszcze raz.'
              : ''}
          </p>
          <Hint
            hints={question.hints}
            used={hintsUsed}
            onHint={onHint}
            onReveal={onSolve}
          />
        </form>
      )}
    </div>
  );
}
