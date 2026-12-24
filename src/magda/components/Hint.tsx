import { useUi } from '../ui';

interface Props {
  hints: string[];
  used: number;
  onHint: () => void;
  onReveal?: () => void;
}

/**
 * Hints one at a time, then a way to see the answer, so the game never
 * dead-ends.
 */
export default function Hint({ hints, used, onHint, onReveal }: Props) {
  const t = useUi();
  return (
    <div className="mt-3 space-y-2">
      {hints.slice(0, used).map((hint, i) => (
        <p
          key={i}
          className="m30-fade-in rounded-lg bg-(--m-tint) px-3 py-2.5 text-[0.95rem]"
        >
          <span className="mr-1.5 font-bold text-(--m-blue)">
            {t.hint} {i + 1}
          </span>
          {hint}
        </p>
      ))}
      {used < hints.length ? (
        <button
          type="button"
          onClick={onHint}
          className="min-h-11 font-bold text-(--m-blue) underline underline-offset-4"
        >
          {used === 0 ? t.firstHint : t.nextHint}
        </button>
      ) : (
        onReveal && (
          <button
            type="button"
            onClick={onReveal}
            className="min-h-11 font-bold text-(--m-blue) underline underline-offset-4"
          >
            {t.showAnswer}
          </button>
        )
      )}
    </div>
  );
}
