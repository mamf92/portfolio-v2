import { useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import type { IllustrationId } from '../types';
import { useUi } from '../ui';
import gaudi from '../postcards/gaudi.webp';
import gaudiBack from '../postcards/gaudi-back.webp';
import adriatic from '../postcards/adriatic.webp';
import adriaticBack from '../postcards/adriatic-back.webp';
import rivers from '../postcards/rivers.webp';
import riversBack from '../postcards/rivers-back.webp';

const cards = {
  gaudi: { front: gaudi, back: gaudiBack, credit: null },
  adriatic: {
    front: adriatic,
    back: adriaticBack,
    credit: {
      author: 'Tatyana Peshkova',
      version: '4.0',
      file: 'Split_080620-133710-IMG_0968x.jpg',
    },
  },
  rivers: {
    front: rivers,
    back: riversBack,
    credit: {
      author: 'Armand69',
      version: '3.0',
      file: 'P1010365Vue_sur_la_basilique_de_Fourvière(Lyon).JPG',
    },
  },
};

interface Props {
  id: IllustrationId;
  className: string;
  city?: string;
}

export default function Illustration({ id, className, city }: Props) {
  const { front, back, credit } = cards[id];
  const t = useUi();
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (
      !ready ||
      touched ||
      id !== 'gaudi' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const show = window.setTimeout(() => setFlipped(true), 850);
    const hide = window.setTimeout(() => setFlipped(false), 2600);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [ready, touched, id]);

  if (!city)
    return (
      <img
        alt=""
        src={front}
        className={`m30-no-print object-cover ${className}`}
      />
    );

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        className="m30-flip"
        aria-label={t.ticketPhoto(city)}
        aria-pressed={flipped}
        onClick={() => {
          setTouched(true);
          setFlipped((value) => !value);
        }}
      >
        <span className="m30-faces">
          <img src={front} alt="" />
          <img src={back} alt="" onLoad={() => setReady(true)} />
        </span>
        <RotateCw
          aria-hidden="true"
          className="absolute right-3 bottom-3 size-8 rounded-full bg-(--m-navy)/85 p-1.5 text-white"
        />
      </button>
      {flipped && credit && (
        <span className="absolute bottom-3 left-3 rounded bg-(--m-navy)/90 px-2 py-1 text-[11px] text-white">
          <a
            href={`https://commons.wikimedia.org/wiki/File:${credit.file}`}
            target="_blank"
            rel="noreferrer"
          >
            {credit.author}
          </a>{' '}
          ·{' '}
          <a
            href={`https://creativecommons.org/licenses/by-sa/${credit.version}/`}
            target="_blank"
            rel="noreferrer"
          >
            CC BY-SA {credit.version}
          </a>{' '}
          · {t.cropped}
        </span>
      )}
    </div>
  );
}
