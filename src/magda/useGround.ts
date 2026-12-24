import { useEffect } from 'react';

/** Paints the browser's own bars and overscroll area in the page colour. Null leaves them alone. */
export function useGround(color: string | null) {
  useEffect(() => {
    if (!color) return;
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
  }, [color]);
}
