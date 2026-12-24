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
  label: string;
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
    story: string[];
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
    extractionRow: number;
    words: HiddenWord[];
    codes: string[];
    extractionText: string;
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
    lines: string[];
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
  /** Optional photo as a data: URL, added by the encrypt script. */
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
