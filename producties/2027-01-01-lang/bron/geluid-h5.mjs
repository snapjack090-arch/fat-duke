// Geluid hoofdstuk 5: zachte ballade. Verre helikopter (scène 12) en de kruk (scène 14). In scène 13 valt de muziek helemaal weg en is er geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h5.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[4];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(5, { stiltes: [[24.4, 41.4]] });
  m.effect(12, M.heli);
  m.effect(14, M.kruk);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
