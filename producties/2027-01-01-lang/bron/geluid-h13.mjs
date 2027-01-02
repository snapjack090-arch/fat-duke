// Geluid hoofdstuk 13: alleen stem en bijna stille muziek, geen enkel effect. Vanaf de klok tot na de auto is het helemaal stil.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[12];
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(13, { stiltes: [[27.4, 34.4]] });
  return m.klaar(path.join(hier, 'stem/kort'), uit, { marge: 24, pauze: 18 });
}
