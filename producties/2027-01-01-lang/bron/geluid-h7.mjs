// Geluid hoofdstuk 7: strijkers in een rustige loop. Eén effect: het bestek dat Castellano neerlegt (scène 18). Scène 19 heeft geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h7.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[6];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // stil bij het tellen van de tien procent, en aan het eind bij de barst
  m.muziek(7, { stiltes: [[24.1, 27.1], [47.6, H.DUUR]] });
  m.effect(18, M.bestek);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}