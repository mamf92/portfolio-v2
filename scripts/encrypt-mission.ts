/**
 * Encrypts the private birthday mission content for the /magda page.
 *
 *   MISSION_PASSPHRASE='...' node scripts/encrypt-mission.ts content.json [photo.jpg]
 *
 * The plaintext content file stays outside the repository. Only the
 * encrypted result, src/magda/mission.enc.json, is committed.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { encryptJson, decryptJson } from '../src/magda/crypto.ts';
import { validateGrid } from '../src/magda/wordsearch.ts';
import type { MissionContent } from '../src/magda/types.ts';

const [contentPath, photoPath] = process.argv.slice(2);
const passphrase = process.env.MISSION_PASSPHRASE;
if (!contentPath || !passphrase) {
  console.error(
    'Usage: MISSION_PASSPHRASE=... node scripts/encrypt-mission.ts content.json [photo.jpg]'
  );
  process.exit(1);
}

const content = JSON.parse(readFileSync(contentPath, 'utf8')) as MissionContent;
const { rows, words, extractionRow, codes } = content.luggage;
const problems = validateGrid(rows, words, extractionRow, codes.join(''));
const destinationCodes = content.destinations.map((d) => d.code).join(',');
if (destinationCodes !== codes.join(',')) {
  problems.push(`destinations ${destinationCodes} do not match the codes`);
}
if (problems.length) {
  console.error('Content problems:\n- ' + problems.join('\n- '));
  process.exit(1);
}

if (photoPath) {
  const photo = readFileSync(photoPath).toString('base64');
  content.photo = `data:image/jpeg;base64,${photo}`;
}

const payload = await encryptJson(content, passphrase);
const check = await decryptJson<MissionContent>(payload, passphrase);
if (check.passenger !== content.passenger) throw new Error('Round trip failed');

const out = new URL('../src/magda/mission.enc.json', import.meta.url);
writeFileSync(out, JSON.stringify(payload) + '\n');
console.log(
  `Wrote ${out.pathname} (${Math.round(payload.data.length / 1024)} KB)`
);
