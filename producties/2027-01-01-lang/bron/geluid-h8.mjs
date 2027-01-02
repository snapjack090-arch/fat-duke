// Geluid hoofdstuk 8: lichte loop met borsteltjes. Het hondje (scène 21) en de gum (scène 22). Scène 20 heeft geen effect.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h8.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[7];
export async function maak(uit) {
  const m = new WestiesMix(H);
  // stil zodra de man aan de boom staat, tot de vakbond; en aan het eind als de gum zakt
  m.muziek(8, { stiltes: [[17.5, 25.6], [44.9, H.DUUR]] });
  m.effect(21, M.blaf);
  m.effect(22, M.gum);
  return m.klaar(path.join(hier, 'stem/kort'), uit);
}