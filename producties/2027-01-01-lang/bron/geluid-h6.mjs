// Geluid hoofdstuk 6: liggende mineur. De lamp die uitgaat (scène 15) en de hamer (scène 17). Scène 16 heeft geen effect; de hoed rolt in stilte.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h6.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[5];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // stil zolang de lamp uit is, en als alleen de hoed nog beweegt
  m.muziek(6, { stiltes: [[11.8, 15.3], [28.0, 30.0]] });
  m.effect(15, M.uit);
  m.effect(17, M.klop);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
