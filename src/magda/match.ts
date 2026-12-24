/** Loose answer matching: case, Polish and Nordic diacritics, punctuation. */

const SPECIAL: Record<string, string> = {
  ø: 'o',
  æ: 'ae',
  å: 'a',
  ł: 'l',
  ß: 'ss',
  đ: 'd',
};

export function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .replace(/[øæåłßđ]/g, (ch) => SPECIAL[ch] ?? ch)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function editDistance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      prev = tmp;
    }
  }
  return row[b.length];
}

/**
 * True when the guess matches one of the accepted answers. Answers of five
 * letters or more forgive one typo.
 */
export function isMatch(guess: string, answers: string[]): boolean {
  const g = normalizeAnswer(guess);
  if (!g) return false;
  return answers.some((answer) => {
    const a = normalizeAnswer(answer);
    if (g === a) return true;
    return a.length >= 5 && editDistance(g, a) <= 1;
  });
}
