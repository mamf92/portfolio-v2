import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Vitest runs from the project root.
const publicDir = resolve(process.cwd(), 'public');

/** True when a root-relative path like `/assets/x.webp` exists in `public/`. */
export function existsInPublic(path: string) {
  return path.startsWith('/') && existsSync(`${publicDir}${path}`);
}

/** True for absolute https URLs that the URL parser accepts. */
export function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/** Every string value in an object, however deeply nested. */
export function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

// Copy rule for the site: no em dashes (or en dashes used as dashes).
export const DASH_PATTERN = /[–—]/;
