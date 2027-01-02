// Geluid hoofdstuk 17: de klik van de recorder (scène 48) en twee keer even de ruis van de band (49 en 50), telkens in een stilte.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h17.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[16];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(17, { stiltes: [[13.4, 14.6], [26.3, 27.9], [33.2, 36.6], [42.9, 44.8]] }); // stil bij de klik, bij de band en bij haar gezicht
  m.effect(48, M.klik);
  m.effect(49, M.ruis1);
  m.effect(50, M.ruis2);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
