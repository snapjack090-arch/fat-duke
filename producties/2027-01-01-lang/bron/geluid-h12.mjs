// Geluid hoofdstuk 12: alleen hout op hout als het scheepje terugschuift (scène 33). Scène 32 en 34 hebben geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h12.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[11];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(12, { stiltes: [[24.4, 28.2], [35.7, 39.8]] }); // stil bij "no" en bij de lege pier
  m.effect(33, M.hout);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
