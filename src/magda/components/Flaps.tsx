import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks';

const CHARS = 'ABCDEFGHIJKLMNOPRSTUWYZ';

interface Props {
  /** Final text. Spaces become blank flaps. */
  text: string;
  /** Keep the letters spinning instead of settling, for hidden values. */
  scramble?: boolean;
  label?: string;
  className?: string;
}

/** Split-flap letters like an old airport departure board. */
export default function Flaps({ text, scramble, label, className }: Props) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(() =>
    reduced ? (scramble ? text.replace(/\S/g, '•') : text) : randomize(text)
  );

  useEffect(() => {
    if (reduced) return;
    let tick = 0;
    const id = window.setInterval(
      () => {
        tick++;
        if (scramble) {
          setShown(randomize(text));
          return;
        }
        const settled = Math.min(text.length, Math.floor(tick / 2));
        setShown(text.slice(0, settled) + randomize(text.slice(settled)));
        if (settled >= text.length) window.clearInterval(id);
      },
      scramble ? 160 : 55
    );
    return () => window.clearInterval(id);
  }, [text, scramble, reduced]);

  return (
    <span className={className}>
      <span className="sr-only">{label ?? text}</span>
      {[...(reduced && scramble ? text.replace(/\S/g, '•') : shown)].map(
        (ch, i) => (
          <span key={i} className="m30-flap" aria-hidden="true">
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        )
      )}
    </span>
  );
}

function randomize(text: string) {
  return [...text]
    .map((ch) =>
      ch === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]
    )
    .join('');
}
