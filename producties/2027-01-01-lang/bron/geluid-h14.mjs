// Geluid hoofdstuk 14: het potlood (scène 39, de krul onder de tekening) en één klap bij de derde map (scène 41). Scène 40 heeft geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h14.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[13];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(14, { stiltes: [[23.3, 24.3]] });
  m.effect(39, M.potlood);
  m.effect(41, M.map3);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
