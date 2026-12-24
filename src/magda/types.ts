/**
 * Data contract for the birthday mission. Everything personal lives in an
 * encrypted payload (mission.enc.json) that matches MissionContent once
 * decrypted. The shell code only holds generic UI.
 */

export type Cell = [row: number, col: number];

export type IllustrationId = 'gaudi' | 'adriatic' | 'rivers';

export interface VerificationQuestion {
  id: string;
  prompt: string;
  answers: string[];
  hints: string[];
  solution: string;
  success: string;
}

export interface HiddenWord {
  word: string;
  start: Cell;
  end: Cell;
}

export interface Destination {
  code: string;
  city: string;
  country: string;
  flag: string;
  /** Polish "to X" with the right inflection, e.g. "DO SPLITU". */
  to: string;
  clue: string;
  cityAnswers: string[];
  /** Personal question shown above the month picker. */
  monthClue: string;
  /** 1 to 12. */
  month: number;
  hints: string[];
  date: string;
  dateLabel: string;
  dateLong: string;
  season: string;
  tagline: string;
  race: { name: string; distance: string; url: string };
  illustration: IllustrationId;
  extra?: string;
}

export interface MissionContent {
  version: 1;
  passenger: string;
  flightNo: string;
  origin: { code: string; city: string };
  welcome: {
    kicker: string;
    title: string;
    status: string;
    /** Big opening line. The age is set apart so it can shine. */
    lead: string;
    age: string;
    brief: string;
    /** What check-in takes, in the order of the game. */
    tasks: string[];
    cta: string;
  };
  verification: {
    title: string;
    intro: string;
    questions: VerificationQuestion[];
    photoAlt: string;
    photoCaption: string;
    stamp: string;
    stampSub: string;
    next: string;
  };
  luggage: {
    title: string;
    intro: string;
    rows: string[];
    /** Found first. They open the lock on codeWords. */
    words: HiddenWord[];
    /** The airport codes, one per destination and in the same order. */
    codeWords: HiddenWord[];
    doneText: string;
    next: string;
  };
  departures: { title: string; intro: string; next: string };
  destinations: Destination[];
  choice: {
    title: string;
    question: string;
    confirm: string;
    yes: string;
    no: string;
  };
  reveal: {
    kicker: string;
    headline: string;
    /** Three short lines set as a poster. */
    poster: string[];
    gifts: { from: string; what: string }[];
    together: string;
    plan: string;
    wish: string;
    signature: string;
    crossfit?: string;
  };
  voucher: {
    title: string;
    inclusions: string[];
    note: string;
    from: string;
    issued: string;
  };
  /** Photo as a data: URL, shared by both languages. */
  photo?: string;
}

/** What the encrypted payload holds. */
export interface MissionBundle {
  pl: MissionContent;
  en: MissionContent;
  photo?: string;
}

export interface EncryptedPayload {
  v: 1;
  kdf: 'PBKDF2-SHA256';
  iterations: number;
  salt: string;
  iv: string;
  data: string;
}
