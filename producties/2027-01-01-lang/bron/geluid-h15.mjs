// Geluid hoofdstuk 15: alleen het glas dat op de toog klapt als Bokun zich verslikt (scène 43). Scène 42 en 44 hebben geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h15.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[14];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(15, { stiltes: [[40.5, 42.9]] }); // stil bij "And you did commit it"
  m.effect(43, M.glas);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
