import { useEffect } from 'react';
import type { Step } from './state';

/** Paints the browser's own bars and overscroll area in the page colour. Null leaves them alone. */
export function useGround(view: Step | 'lock' | null) {
  useEffect(() => {
    if (!view) return;
    const surface = document.querySelector<HTMLElement>('.m30-' + view);
    if (!surface) return;
    const color = getComputedStyle(surface)
      .getPropertyValue('--m-ground')
      .trim();
    const root = document.documentElement;
    const previous = root.style.backgroundColor;
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = color;
    document.head.append(meta);
    root.style.backgroundColor = color;
    return () => {
      meta.remove();
      root.style.backgroundColor = previous;
    };
  }, [view]);
}
