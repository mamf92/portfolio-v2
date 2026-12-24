import { describe, expect, it } from 'vitest';
import { decryptJson, encryptJson } from './crypto';
import { editDistance, isMatch, normalizeAnswer } from './match';
import {
  createReducer,
  initialState,
  loadLang,
  loadPassphrase,
  loadState,
  type GameState,
} from './state';
import payload from './mission.enc.json';
import type { HiddenWord } from './types';
import {
  cellsBetween,
  countOccurrences,
  matchSelection,
  validateGrid,
} from './wordsearch';

describe('answer matching', () => {
  it('ignores case, diacritics and Nordic letters', () => {
    expect(normalizeAnswer('  Bø ')).toBe('bo');
    expect(normalizeAnswer('Łódź!')).toBe('lodz');
    expect(isMatch('BØ', ['bo'])).toBe(true);
    expect(isMatch('Październik', ['pazdziernik'])).toBe(true);
  });

  it('forgives one typo only on longer answers', () => {
    expect(editDistance('kitten', 'sitten')).toBe(1);
    expect(isMatch('Barcelna', ['barcelona'])).toBe(true);
    expect(isMatch('cat', ['car'])).toBe(false);
    expect(isMatch('', ['x'])).toBe(false);
  });
});

describe('word search', () => {
  // A tiny 4x4 grid: CAT across the top, COG down the left.
  const rows = ['CATQ', 'OXYZ', 'GKLM', 'WRST'];
  const words: HiddenWord[] = [
    { word: 'CAT', label: '', start: [0, 0], end: [0, 2] },
    { word: 'COG', label: '', start: [0, 0], end: [2, 0] },
  ];

  it('reads straight lines and rejects crooked ones', () => {
    expect(cellsBetween([0, 0], [2, 2])).toEqual([
      [0, 0],
      [1, 1],
      [2, 2],
    ]);
    expect(cellsBetween([0, 0], [1, 2])).toBeNull();
  });

  it('matches a selection in either direction', () => {
    expect(matchSelection([0, 2], [0, 0], words)?.word).toBe('CAT');
    expect(matchSelection([0, 0], [1, 1], words)).toBeUndefined();
  });

  it('validates that every word is there exactly once', () => {
    expect(countOccurrences(rows, 'CAT')).toBe(1);
    expect(validateGrid(rows, words)).toEqual([]);
    expect(validateGrid(['CATC', ...rows.slice(1)], words)).toEqual([]);
    expect(validateGrid(['CXTQ', ...rows.slice(1)], words)[0]).toMatch(/CAT/);
  });
});

describe('game state', () => {
  const reducer = createReducer({
    questions: ['a', 'b'],
    words: ['CAT'],
    codes: ['AAA', 'BBB'],
  });
  const run = (...actions: Parameters<typeof reducer>[1][]) =>
    actions.reduce<GameState>(reducer, initialState);

  it('walks through every step in order', () => {
    const s = run(
      { type: 'start' },
      { type: 'solveQuestion', id: 'a' },
      { type: 'solveQuestion', id: 'b' },
      { type: 'findWord', word: 'CAT' },
      { type: 'solveCity', code: 'AAA' },
      { type: 'solveMonth', code: 'AAA' },
      { type: 'solveCity', code: 'BBB' },
      { type: 'solveMonth', code: 'BBB' },
      { type: 'choose', code: 'BBB' }
    );
    expect(s.reached).toBe('reveal');
    expect(s.chosen).toBe('BBB');
  });

  it('does not reveal early or jump ahead', () => {
    const s = run(
      { type: 'start' },
      { type: 'solveQuestion', id: 'a' },
      { type: 'choose', code: 'AAA' },
      { type: 'view', step: 'choice' },
      { type: 'solveQuestion', id: 'nope' }
    );
    expect(s.reached).toBe('verification');
    expect(s.chosen).toBeNull();
    expect(s.view).toBe('verification');
  });

  it('resets', () => {
    const s = run({ type: 'start' }, { type: 'reset' });
    expect(s).toEqual(initialState);
  });
});

describe('encryption', () => {
  it('round-trips and rejects a wrong passphrase', async () => {
    const enc = await encryptJson({ hello: 'świat' }, 'Sto Lat', 1000);
    await expect(decryptJson(enc, 'sto-lat')).resolves.toEqual({
      hello: 'świat',
    });
    await expect(decryptJson(enc, 'wrong')).rejects.toBeTruthy();
  });

  it('ships only ciphertext', () => {
    expect(Object.keys(payload).sort()).toEqual(
      ['data', 'iterations', 'iv', 'kdf', 'salt', 'v'].sort()
    );
    expect(payload.iterations).toBeGreaterThanOrEqual(600_000);
  });
});

describe('saved progress', () => {
  it('drops progress from older puzzles but keeps the code', () => {
    localStorage.setItem(
      'misja30',
      JSON.stringify({
        version: 1,
        passphrase: 'abc',
        state: { ...initialState, reached: 'reveal', view: 'reveal' },
      })
    );
    expect(loadState()).toEqual(initialState);
    expect(loadPassphrase()).toBe('abc');
    expect(loadLang()).toBe('pl');
    localStorage.clear();
  });
});
