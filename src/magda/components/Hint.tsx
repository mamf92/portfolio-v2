interface Props {
  hints: string[];
  used: number;
  onHint: () => void;
  onReveal?: () => void;
  revealLabel?: string;
}

/**
 * Hints one at a time, then a way to see the answer, so the game never
 * dead-ends.
 */
export default function Hint({
  hints,
  used,
  onHint,
  onReveal,
  revealLabel = 'Pokaż odpowiedź',
}: Props) {
  return (
    <div className="mt-3 space-y-2">
      {hints.slice(0, used).map((hint, i) => (
        <p
          key={i}
          className="m30-fade-in rounded-xl bg-(--m-gold)/25 px-3 py-2 text-sm"
        >
          <span className="m30-kicker mr-2 text-(--m-coral-dark)">
            Wskazówka {i + 1}
          </span>
          {hint}
        </p>
      ))}
      {used < hints.length ? (
        <button
          type="button"
          onClick={onHint}
          className="text-sm font-semibold text-(--m-coral-dark) underline underline-offset-4"
        >
          {used === 0 ? 'Potrzebujesz podpowiedzi?' : 'Kolejna podpowiedź'}
        </button>
      ) : (
        onReveal && (
          <button
            type="button"
            onClick={onReveal}
            className="text-sm font-semibold text-(--m-coral-dark) underline underline-offset-4"
          >
            {revealLabel}
          </button>
        )
      )}
    </div>
  );
}
