import type { Cell, HiddenWord } from './types';

export const cellKey = ([r, c]: Cell) => `${r}:${c}`;

/**
 * The cells on a straight line from start to end (horizontal, vertical or
 * 45 degree diagonal), or null when the two cells are not in line.
 */
export function cellsBetween(start: Cell, end: Cell): Cell[] | null {
  const dr = end[0] - start[0];
  const dc = end[1] - start[1];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const sr = Math.sign(dr);
  const sc = Math.sign(dc);
  return Array.from(
    { length: steps + 1 },
    (_, i) => [start[0] + sr * i, start[1] + sc * i] as Cell
  );
}

const sameCell = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];

/** The hidden word that a selection covers, in either direction. */
export function matchSelection(
  start: Cell,
  end: Cell,
  words: HiddenWord[]
): HiddenWord | undefined {
  return words.find(
    (w) =>
      (sameCell(w.start, start) && sameCell(w.end, end)) ||
      (sameCell(w.start, end) && sameCell(w.end, start))
  );
}

/** Letters of the extraction row that no hidden word uses. */
export function extractLetters(
  rows: string[],
  words: HiddenWord[],
  row: number
): string {
  const used = new Set<string>();
  for (const w of words) {
    for (const cell of cellsBetween(w.start, w.end) ?? []) {
      used.add(cellKey(cell));
    }
  }
  return [...rows[row]].filter((_, c) => !used.has(cellKey([row, c]))).join('');
}

/** Counts how often a word can be read in the grid, in all 8 directions. */
export function countOccurrences(rows: string[], word: string): number {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1],
    [0, -1],
    [-1, 0],
    [-1, -1],
    [1, -1],
  ];
  let count = 0;
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      for (const [dr, dc] of dirs) {
        let ok = true;
        for (let i = 0; i < word.length && ok; i++) {
          ok = rows[r + dr * i]?.[c + dc * i] === word[i];
        }
        if (ok) count++;
      }
    }
  }
  return count;
}

/** Problems with a grid, empty when it is valid. */
export function validateGrid(
  rows: string[],
  words: HiddenWord[],
  row: number,
  expected: string
): string[] {
  const problems: string[] = [];
  if (rows.some((r) => r.length !== rows.length)) {
    problems.push('grid is not square');
  }
  for (const w of words) {
    const cells = cellsBetween(w.start, w.end);
    const read = cells?.map(([r, c]) => rows[r]?.[c] ?? '').join('');
    if (read !== w.word) problems.push(`${w.word} reads as ${read}`);
    const count = countOccurrences(rows, w.word);
    if (count !== 1) problems.push(`${w.word} appears ${count} times`);
  }
  const letters = extractLetters(rows, words, row);
  if (letters !== expected) {
    problems.push(`extraction row gives ${letters}, not ${expected}`);
  }
  return problems;
}
