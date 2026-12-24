/**
 * Encrypts the private birthday mission content for the /magda page.
 *
 *   MISSION_PASSPHRASE='...' node scripts/encrypt-mission.ts content.json content.en.json [photo.jpg]
 *
 * content.json is the full Polish content. content.en.json only holds the
 * translated fields and is laid over it, list item by list item.
 * Both stay outside the repository. Only the encrypted result,
 * src/magda/mission.enc.json, is committed.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { encryptJson, decryptJson } from '../src/magda/crypto.ts';
import { validateGrid } from '../src/magda/wordsearch.ts';
import type { MissionBundle, MissionContent } from '../src/magda/types.ts';

const [plPath, enPath, photoPath] = process.argv.slice(2);
const passphrase = process.env.MISSION_PASSPHRASE;
if (!plPath || !enPath || !passphrase) {
  console.error(
    'Usage: MISSION_PASSPHRASE=... node scripts/encrypt-mission.ts content.json content.en.json [photo.jpg]'
  );
  process.exit(1);
}

function overlay(base: unknown, top: unknown): unknown {
  if (top === undefined) return base;
  if (Array.isArray(base) && Array.isArray(top)) {
    return base.map((item, i) => overlay(item, top[i]));
  }
  if (base && top && typeof base === 'object' && typeof top === 'object') {
    const merged: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(top)) {
      merged[key] = overlay(merged[key], value);
    }
    return merged;
  }
  return top;
}

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const pl = readJson(plPath) as MissionContent;
const en = overlay(pl, readJson(enPath)) as MissionContent;

const { rows, words, codeWords } = pl.luggage;
const problems = validateGrid(rows, [...words, ...codeWords]);
const destinationCodes = pl.destinations.map((d) => d.code).join(',');
if (destinationCodes !== codeWords.map((w) => w.word).join(',')) {
  problems.push(`destinations ${destinationCodes} do not match the codes`);
}
if (problems.length) {
  console.error('Content problems:\n- ' + problems.join('\n- '));
  process.exit(1);
}

const bundle: MissionBundle = { pl, en };
if (photoPath) {
  const photo = readFileSync(photoPath).toString('base64');
  bundle.photo = `data:image/jpeg;base64,${photo}`;
}

const payload = await encryptJson(bundle, passphrase);
const check = await decryptJson<MissionBundle>(payload, passphrase);
if (check.pl.passenger !== pl.passenger) throw new Error('Round trip failed');

const out = new URL('../src/magda/mission.enc.json', import.meta.url);
writeFileSync(out, JSON.stringify(payload) + '\n');
console.log(
  `Wrote ${out.pathname} (${Math.round(payload.data.length / 1024)} KB)`
);
