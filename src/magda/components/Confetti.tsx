import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks';

const COLORS = ['#ffc24b', '#ff7a45', '#ffffff', '#86c5ff', '#4f7bf0'];

/** A short burst of confetti on a canvas. Skipped with reduced motion. */
export default function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduced) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);
    const w = () => canvas.width / dpr;
    const pieces = Array.from({ length: 170 }, (_, i) => ({
      x: w() / 2 + (Math.random() - 0.5) * 60,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: COLORS[i % COLORS.length],
      star: i % 7 === 0,
    }));
    const startTime = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const t = now - startTime;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = t > 4000 ? Math.max(0, 1 - (t - 4000) / 1200) : 1;
      for (const p of pieces) {
        p.vy += 0.28;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.star) {
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const r = k % 2 ? p.size * 0.35 : p.size;
            const a = (k * Math.PI) / 4;
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
      if (t < 5200) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="m30-no-print pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
