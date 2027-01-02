// Geluid hoofdstuk 3: de nette gangster. Twee effecten uit de tabel: geroezemoes (scène 6) en een deur die zacht dichtvalt (scène 7).
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h3.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[2];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // stil rond de deur, en als de vader zijn hoed probeert recht te duwen
  m.muziek(3, { stiltes: [[16.9, 18.6], [24.0, 26.1]] });
  m.effect(6, M.bar);
  m.effect(7, M.deur);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
