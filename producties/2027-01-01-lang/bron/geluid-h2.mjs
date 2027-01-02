// Geluid hoofdstuk 2: een zacht wandelend thema. Eén effect: het potlood op 34th Street (scène 4). Scène 5 heeft er volgens het script geen.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h2.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[1];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // stil als het strookje loslaat en valt, en kort als de postbode moet kiezen
  m.muziek(2, { stiltes: [[27.0, 29.4], [51.2, 52.5]] });
  m.effect(4, M.potlood);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
