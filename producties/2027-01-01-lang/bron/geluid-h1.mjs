// Geluid van hoofdstuk 1: stem, zachte muziek, duiven (scène 2) en één lampklik (scène 3).
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h1.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[0];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // Stil vanaf de duiven tot en met de lamp, en na "But he didn't do this"
  m.muziek(1, { stiltes: [[22.9, 33.3], [42.0, 43.5]] });
  m.effect(2, M.duiven);
  m.effect(3, M.lamp);
  m.klaar(path.join(hier, 'stem/kort'), uit); // altijd als laatste
}
