// Geluid hoofdstuk 11: alleen een glas dat op de bar komt (scène 31, na de laatste zin). Scène 29 en 30 hebben geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h11.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[10];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(11, { stiltes: [[12.6, 20.1], [23.9, 27.4]] }); // stil bij het schot en bij de sinaasappels in de goot
  m.effect(31, M.glas);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
