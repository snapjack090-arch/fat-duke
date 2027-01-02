// Geluid hoofdstuk 4: het dak. Scène 8 heeft geen effect; scène 9 één verre rateling na de zin; scène 10 de celdeur.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h4.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[3];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // muziek weg vlak voor de rateling, en stil tot na "He hit nobody"; ook kort rond de celdeur
  m.muziek(4, { stiltes: [[10.5, 13.6], [39.4, 41.2]] });
  m.effect(9, M.rateling);
  m.effect(10, M.celdeur);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
