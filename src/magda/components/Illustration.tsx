import type { IllustrationId } from '../types';

interface Props {
  id: IllustrationId;
  className?: string;
}

/** Three hand-drawn SVG postcards, one style per destination. */
export default function Illustration({ id, className }: Props) {
  const common = {
    viewBox: '0 0 320 200',
    className,
    role: 'img' as const,
    'aria-hidden': true,
    preserveAspectRatio: 'xMidYMid slice',
  };
  if (id === 'gaudi') return <Gaudi {...common} />;
  if (id === 'adriatic') return <Adriatic {...common} />;
  return <Rivers {...common} />;
}

type SvgProps = React.SVGProps<SVGSVGElement>;

function Gaudi(props: SvgProps) {
  const spires = [
    { x: 150, h: 120, w: 16 },
    { x: 170, h: 138, w: 18 },
    { x: 192, h: 126, w: 16 },
    { x: 212, h: 104, w: 14 },
    { x: 132, h: 98, w: 14 },
  ];
  return (
    <svg {...props}>
      <defs>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset="0.6" stopColor="#ffb38a" />
          <stop offset="1" stopColor="#f58f72" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#g-sky)" />
      <circle cx="78" cy="62" r="30" fill="#fff1c9" />
      <circle cx="78" cy="62" r="42" fill="#fff1c9" opacity="0.35" />
      {/* Mediterranean */}
      <rect y="160" width="320" height="40" fill="#2f86a6" />
      <path
        d="M0 168 q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"
        stroke="#bfe6f0"
        strokeWidth="2"
        fill="none"
        opacity="0.7"
      />
      {/* Basilica spires */}
      {spires.map((s) => (
        <g key={s.x}>
          <path
            d={`M${s.x - s.w / 2} 165 L${s.x - s.w / 2} ${165 - s.h + s.w} Q${s.x} ${165 - s.h - s.w} ${s.x + s.w / 2} ${165 - s.h + s.w} L${s.x + s.w / 2} 165 Z`}
            fill="#c96b4b"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              cx={s.x}
              cy={165 - s.h + s.w + 10 + i * 16}
              r="2.2"
              fill="#7a3324"
            />
          ))}
          <circle cx={s.x} cy={165 - s.h - 4} r="4" fill="#f2c94c" />
        </g>
      ))}
      <rect x="120" y="130" width="110" height="35" rx="4" fill="#b55a3d" />
      {/* Trencadís-style mosaic dots */}
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={126 + i * 9}
          cy={140 + (i % 2) * 8}
          r="2.6"
          fill={['#2f86a6', '#f2c94c', '#f7f0e3', '#3aa17e'][i % 4]}
        />
      ))}
      {/* Palms */}
      {[40, 268, 296].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 0 ? 0 : 10})`}>
          <path
            d="M0 165 C 2 130, 6 110, 4 92"
            stroke="#6b4a2f"
            strokeWidth="5"
            fill="none"
          />
          {[-60, -20, 20, 60, 100, 140].map((a) => (
            <path
              key={a}
              d="M4 92 q 18 -10 32 6"
              stroke="#2f7a4f"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              transform={`rotate(${a} 4 92)`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Adriatic(props: SvgProps) {
  const stars = [
    [30, 22],
    [62, 40],
    [110, 18],
    [150, 34],
    [200, 14],
    [240, 30],
    [282, 20],
    [300, 48],
  ];
  return (
    <svg {...props}>
      <defs>
        <linearGradient id="a-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10203f" />
          <stop offset="0.45" stopColor="#5b3f7a" />
          <stop offset="0.75" stopColor="#ee6b52" />
          <stop offset="1" stopColor="#ffc07a" />
        </linearGradient>
        <linearGradient id="a-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24507a" />
          <stop offset="1" stopColor="#0f1d36" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#a-sky)" />
      {stars.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 1.8 : 1.1}
          fill="#fff6dc"
          className="m30-twinkle"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      <circle cx="262" cy="52" r="13" fill="#fff6dc" />
      <circle cx="268" cy="48" r="12" fill="#3b3466" />
      {/* Sun setting on the horizon */}
      <circle cx="70" cy="140" r="22" fill="#ffd28a" />
      {/* Mountains behind */}
      <path
        d="M0 140 L40 118 L80 132 L130 110 L180 136 L320 128 L320 142 L0 142 Z"
        fill="#3c2f5c"
        opacity="0.8"
      />
      {/* Sea */}
      <rect y="140" width="320" height="60" fill="url(#a-sea)" />
      {[150, 162, 176, 190].map((y, i) => (
        <rect
          key={y}
          x={50 + i * 4}
          y={y}
          width={40 - i * 6}
          height="2"
          rx="1"
          fill="#ffd28a"
          opacity={0.7 - i * 0.15}
        />
      ))}
      {/* Palace colonnade and bell tower */}
      <g fill="#e9dcc3">
        <rect x="150" y="96" width="150" height="46" />
        <rect x="236" y="52" width="26" height="46" />
        <path d="M236 52 L249 34 L262 52 Z" />
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${158 + i * 23} 142 L${158 + i * 23} 118 a8 8 0 0 1 16 0 L${174 + i * 23} 142 Z`}
          fill="#7a5a4a"
        />
      ))}
      <rect x="244" y="62" width="10" height="16" rx="5" fill="#7a5a4a" />
      {/* Night runners: a string of lights along the riva */}
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={140 + i * 13} cy="146" r="1.8" fill="#ffe7a6" />
      ))}
    </svg>
  );
}

function Rivers(props: SvgProps) {
  const houses = [
    { x: 0, w: 36, h: 70, c: '#e9a36b' },
    { x: 36, w: 30, h: 82, c: '#d9725e' },
    { x: 66, w: 34, h: 66, c: '#f2cf7a' },
    { x: 100, w: 28, h: 90, c: '#e58fa0' },
    { x: 128, w: 36, h: 74, c: '#c96b4b' },
    { x: 164, w: 30, h: 86, c: '#f0b676' },
  ];
  return (
    <svg {...props}>
      <defs>
        <linearGradient id="r-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c8e0" />
          <stop offset="1" stopColor="#f5e3c8" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#r-sky)" />
      {/* Hill with basilica */}
      <path d="M150 120 Q 230 50 320 70 L320 140 L150 140 Z" fill="#8fa96f" />
      <g fill="#f7f0e3" stroke="#b8a888" strokeWidth="1">
        <rect x="236" y="52" width="40" height="22" />
        <rect x="232" y="40" width="8" height="34" />
        <rect x="272" y="40" width="8" height="34" />
        <path d="M244 52 Q256 36 268 52 Z" />
      </g>
      <rect x="254" y="30" width="4" height="10" fill="#e2bd72" />
      {/* Autumn trees */}
      {[200, 216, 300].map((x) => (
        <circle key={x} cx={x} cy={104} r="10" fill="#d9822b" />
      ))}
      {/* Old-town houses */}
      {houses.map((h) => (
        <g key={h.x}>
          <rect x={h.x} y={150 - h.h} width={h.w} height={h.h} fill={h.c} />
          {[0, 1, 2].map((row) =>
            [0, 1].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={h.x + 6 + col * (h.w / 2 - 2)}
                y={150 - h.h + 10 + row * 20}
                width="7"
                height="11"
                rx="1"
                fill="#3b4a6b"
                opacity="0.8"
              />
            ))
          )}
        </g>
      ))}
      {/* Café awning and table */}
      <g transform="translate(60 128)">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={i * 10}
            y="0"
            width="10"
            height="8"
            fill={i % 2 ? '#f7f0e3' : '#c94c35'}
          />
        ))}
        <circle cx="25" cy="18" r="5" fill="#0f1d36" />
        <rect x="24" y="18" width="2" height="6" fill="#0f1d36" />
      </g>
      {/* Two rivers meeting */}
      <path d="M0 150 L320 140 L320 200 L0 200 Z" fill="#3e7fa6" />
      <path
        d="M0 176 C 90 160, 180 190, 320 166 L320 200 L0 200 Z"
        fill="#5a9c7f"
        opacity="0.85"
      />
      <path
        d="M20 160 h40 M120 168 h30 M220 156 h50"
        stroke="#e8f3f7"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
