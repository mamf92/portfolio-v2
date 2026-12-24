import type { SVGProps } from 'react';

type SvgProps = SVGProps<SVGSVGElement>;

const base = { 'aria-hidden': true, focusable: false } as const;

export function PassportArt(props: SvgProps) {
  return (
    <svg viewBox="0 0 160 140" {...base} {...props}>
      <g transform="rotate(12 84 80)">
        <path d="M54 22h64a8 8 0 0 1 8 8v110H54z" fill="#fff" />
        <path d="M46 16h64a8 8 0 0 1 8 8v124H46z" fill="#0b1a3a" />
        <path d="M46 16h9v132h-9z" fill="#071228" />
        <g fill="none" stroke="#ffc24b" strokeWidth="3">
          <circle cx="86" cy="66" r="21" />
          <ellipse cx="86" cy="66" rx="9" ry="21" />
          <path d="M65 66h42M69 54h34M69 78h34" />
        </g>
        <path d="M68 104h36v5H68zM74 115h24v4H74z" fill="#ffc24b" />
      </g>
    </svg>
  );
}

export function LuggageArt(props: SvgProps) {
  return (
    <svg viewBox="0 0 160 140" {...base} {...props}>
      <path
        d="M66 42V20a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v22"
        fill="none"
        stroke="#0b1a3a"
        strokeWidth="8"
      />
      <rect x="32" y="38" width="112" height="110" rx="14" fill="#1a49c4" />
      <path d="M118 38h12a14 14 0 0 1 14 14v96h-26z" fill="#1238a0" />
      <path d="M52 38h9v110h-9zM102 38h9v110h-9z" fill="#0b1a3a" />
      <path
        d="M70 40c-2 14-20 14-26 30"
        fill="none"
        stroke="#0b1a3a"
        strokeWidth="3"
      />
      <g transform="rotate(14 42 92)">
        <path d="M30 66h20l8 12v46H22V78z" fill="#fff" />
        <circle cx="40" cy="78" r="4" fill="#ff7a45" />
        <path
          d="M29 92h22v5H29zM29 102h22v5H29zM29 112h14v5H29z"
          fill="#0b1a3a"
        />
      </g>
    </svg>
  );
}

export function BoardArt(props: SvgProps) {
  const lit = ['#ffc24b', '#fff', '#ff7a45'];
  return (
    <svg viewBox="0 0 160 140" {...base} {...props}>
      <path d="M56 0h8v34h-8zM120 0h8v34h-8z" fill="#0b1a3a" />
      <rect x="22" y="28" width="150" height="100" rx="10" fill="#0b1a3a" />
      {lit.map((fill, row) => (
        <g key={fill} transform={`translate(34 ${42 + row * 26})`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${i * 21} 0)`}>
              <rect width="18" height="20" rx="2.5" fill="#24365f" />
              <rect
                x="5"
                y="5"
                width="8"
                height="10"
                rx="1.5"
                fill={fill}
                opacity={(i + row) % 4 === 3 ? 0.25 : 1}
              />
              <path d="M0 10h18" stroke="#0b1a3a" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** A race bib held on by four safety pins. */
export function RaceBib({
  top,
  number,
  bottom,
}: {
  top: string;
  number: string;
  bottom: string;
}) {
  return (
    <div className="m30-bib">
      <p className="m30-bib-band">{top}</p>
      <p className="m30-bib-number">{number}</p>
      <p className="pb-4 text-base font-bold">{bottom}</p>
    </div>
  );
}
