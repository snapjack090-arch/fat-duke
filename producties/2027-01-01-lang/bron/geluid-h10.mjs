// Geluid hoofdstuk 10: de hamer (scène 26, na "acquitted") en het potlood (scène 27, de streep onder de naam). Scène 28 heeft geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h10.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[9];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(10, { stiltes: [[8.6, 14.5]] }); // stil bij de twee lege stoelen, tot na de hamer
  m.effect(26, M.klop);
  m.effect(27, M.potlood);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
