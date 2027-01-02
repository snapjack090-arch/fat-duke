// Geluid hoofdstuk 16: één hamerklop na "guilty" (scène 45) en de speelkaart die omdraait (scène 47). Scène 46 heeft geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h16.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[15];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(16, { stiltes: [[10.3, 16.3]] }); // stil vanaf het vonnis tot de cel
  m.effect(45, M.klop);
  m.effect(47, M.draai);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
