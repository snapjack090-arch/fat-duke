// Geluid hoofdstuk 18: alleen de draaideur (scène 52), in de stilte voor "Early on May seventh". Scène 51 en 53 hebben geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h18.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[17];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(18, { stiltes: [[14.3, 15.9], [20.3, 22.5]] }); // stil bij de draaideur, en als hij stilvalt
  m.effect(52, M.deur);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}
