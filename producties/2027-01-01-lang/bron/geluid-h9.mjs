// Geluid hoofdstuk 9: vrolijke majeur. Eén effect: de kassabel (scène 24), precies als geld en kaartje van hand wisselen.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h9.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[8];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(9, { stiltes: [[30.2, 31.9]] }); // even stil na "Remember Sissy"
  m.effect(24, M.kassa);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
