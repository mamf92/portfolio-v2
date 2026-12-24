/**
 * Game progress as a small state machine:
 * welcome -> verification -> luggage -> departures -> choice -> reveal.
 * Steps only move forward when their puzzle is solved. Going back to a
 * finished step to look at it is allowed and keeps progress.
 */

import type { Lang } from './ui';

export const STEPS = [
  'welcome',
  'verification',
  'luggage',
  'departures',
  'choice',
  'reveal',
] as const;

export type Step = (typeof STEPS)[number];

export interface GameState {
  /** Furthest step unlocked. */
  reached: Step;
  /** Step on screen, never past reached. */
  view: Step;
  solvedQuestions: string[];
  foundWords: string[];
  /** code -> which halves are solved */
  departures: Record<string, { city: boolean; month: boolean }>;
  chosen: string | null;
  hints: Record<string, number>;
}

export type Action =
  | { type: 'start' }
  | { type: 'solveQuestion'; id: string }
  | { type: 'findWord'; word: string }
  | { type: 'solveCity'; code: string }
  | { type: 'solveMonth'; code: string }
  | { type: 'useHint'; id: string }
  | { type: 'choose'; code: string }
  | { type: 'view'; step: Step }
  | { type: 'reset' };

export interface Goals {
  questions: string[];
  words: string[];
  codes: string[];
}

export const initialState: GameState = {
  reached: 'welcome',
  view: 'welcome',
  solvedQuestions: [],
  foundWords: [],
  departures: {},
  chosen: null,
  hints: {},
};

export const stepIndex = (step: Step) => STEPS.indexOf(step);

function addUnique(list: string[], item: string) {
  return list.includes(item) ? list : [...list, item];
}

export function isStepComplete(state: GameState, step: Step, goals: Goals) {
  switch (step) {
    case 'welcome':
      return stepIndex(state.reached) > 0;
    case 'verification':
      return goals.questions.every((q) => state.solvedQuestions.includes(q));
    case 'luggage':
      return goals.words.every((w) => state.foundWords.includes(w));
    case 'departures':
      return goals.codes.every(
        (c) => state.departures[c]?.city && state.departures[c]?.month
      );
    case 'choice':
    case 'reveal':
      return state.chosen !== null;
  }
}

/** Moves reached on to the next step once the current one is complete. */
function advance(state: GameState, goals: Goals): GameState {
  const i = stepIndex(state.reached);
  if (i < STEPS.length - 1 && isStepComplete(state, state.reached, goals)) {
    return { ...state, reached: STEPS[i + 1] };
  }
  return state;
}

export function createReducer(goals: Goals) {
  return function reducer(state: GameState, action: Action): GameState {
    switch (action.type) {
      case 'start':
        return {
          ...state,
          reached: state.reached === 'welcome' ? 'verification' : state.reached,
          view: 'verification',
        };
      case 'solveQuestion':
        if (!goals.questions.includes(action.id)) return state;
        return advance(
          {
            ...state,
            solvedQuestions: addUnique(state.solvedQuestions, action.id),
          },
          goals
        );
      case 'findWord':
        if (!goals.words.includes(action.word)) return state;
        return advance(
          { ...state, foundWords: addUnique(state.foundWords, action.word) },
          goals
        );
      case 'solveCity':
      case 'solveMonth': {
        if (!goals.codes.includes(action.code)) return state;
        const prev = state.departures[action.code] ?? {
          city: false,
          month: false,
        };
        const part = action.type === 'solveCity' ? 'city' : 'month';
        return advance(
          {
            ...state,
            departures: {
              ...state.departures,
              [action.code]: { ...prev, [part]: true },
            },
          },
          goals
        );
      }
      case 'useHint':
        return {
          ...state,
          hints: {
            ...state.hints,
            [action.id]: (state.hints[action.id] ?? 0) + 1,
          },
        };
      case 'choose':
        if (!goals.codes.includes(action.code)) return state;
        if (stepIndex(state.reached) < stepIndex('choice')) return state;
        return {
          ...state,
          chosen: action.code,
          reached: 'reveal',
          view: 'reveal',
        };
      case 'view':
        if (stepIndex(action.step) > stepIndex(state.reached)) return state;
        return { ...state, view: action.step };
      case 'reset':
        return initialState;
    }
  };
}

const STORAGE_KEY = 'misja30';
// Raise this when the puzzles change, so old progress is dropped.
const STORAGE_VERSION = 2;

interface Stored {
  version: number;
  passphrase?: string;
  lang?: Lang;
  state?: GameState;
}

function readStored(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Stored;
    if (parsed.version === STORAGE_VERSION) return parsed;
    return { version: STORAGE_VERSION, passphrase: parsed.passphrase };
  } catch {
    return null;
  }
}

function writeStored(patch: Partial<Stored>) {
  try {
    const current = readStored() ?? { version: STORAGE_VERSION };
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...current, ...patch, version: STORAGE_VERSION })
    );
  } catch {
    // Private mode or full storage: the game still works, it just forgets.
  }
}

/** Loads saved progress, dropping anything that does not fit the shape. */
export function loadState(): GameState {
  const s = readStored()?.state;
  if (!s || !STEPS.includes(s.reached) || !STEPS.includes(s.view)) {
    return initialState;
  }
  return { ...initialState, ...s };
}

export const saveState = (state: GameState) => writeStored({ state });
export const loadLang = (): Lang => readStored()?.lang ?? 'pl';
export const saveLang = (lang: Lang) => writeStored({ lang });
export const loadPassphrase = () => readStored()?.passphrase ?? null;
export const savePassphrase = (passphrase: string) =>
  writeStored({ passphrase });
export const forgetPassphrase = () => writeStored({ passphrase: undefined });
