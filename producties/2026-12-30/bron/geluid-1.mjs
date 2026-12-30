// Geluidsband van short 1. maak(uit.wav) mengt stem, effecten en muziek.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Mix } from '../../../assets/geluid.mjs';
import { DUUR, STEM, ZWART } from './short-1.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new Mix(DUUR);

  // 1: wind, fluitende val, klap
  m.wind(0, 3.5, 0.22);
  m.toon(1.25, 1.35, 0.07, (t) => 1500 - 820 * t, (t) => (t / 1.35) ** 2);
  m.klap(2.6, 0.95);

  // 2: borrelende ketel, plons
  for (let i = 0; i < 26; i++) m.bubbel(3.45 + i * 0.128 + (i % 3) * 0.03, 0.05, 210 + ((i * 97) % 260));
  m.plons(5.95, 0.6);

  // 3: dreun en ongelijke klappen
  m.koper(6.9, [36.7, 55, 73.4], 2.6, 0.75);
  [7.0, 7.31, 7.52, 7.95, 8.1, 8.47, 8.62, 8.95, 9.12, 9.27].forEach((t, i) => m.klap(t, 0.2 + (i % 3) * 0.09));

  // 4: vork en kauwen
  m.tik(10.25, 0.5); m.kauw(12.0, 0.6);
  for (let t = 12.52; t < 14.4; t += Math.PI / 7.2) m.kauw(t, 0.3);
  m.koper(13.55, [98, 146.8], 0.5, 0.35); m.tik(14.7, 0.6); m.koper(14.85, [110, 164.8], 0.5, 0.35);

  // 5: gieren
  m.wind(15.9, 3.8, 0.2); m.vleugel(16.3, 0.6);
  m.koper(17.28, [73.4, 110, 146.8, 174.6, 293.7], 1.7, 0.8);
  for (let t = 17.3; t < 19.6; t += 0.838) m.vleugel(t, 0.5);
  m.kokhals(18.34, 0.42);
  [18.62, 18.8, 18.93, 19.1, 19.24, 19.4, 19.52].forEach((t, i) => m.klap(t, 0.16 + (i % 2) * 0.08));

  // 6: stil, kauwen stopt, vork valt bij zwart
  m.kauw(19.92, 0.3); m.kauw(20.35, 0.3);
  m.tik(ZWART, 0.9); m.tik(ZWART + 0.13, 0.5); m.tik(ZWART + 0.21, 0.3);

  // Muziek: sluipend basloopje in d klein; stopt voor de gieren en is weg in scène 6
  const loop = [73.4, 87.3, 98, 87.3, 73.4, 69.3, 55, 69.3];
  let i = 0;
  for (let t = 3.4; t < 15.7; t += 0.3125) { if (t < 6.8 || t > 9.4) m.bas(t, loop[i % 8], i % 2 ? 0.16 : 0.26, 0.6); i++; }
  // Stem als laatste, met de rest eronder gedempt
  const duur = JSON.parse(fs.readFileSync(path.join(hier, 'stem', 'kort', 'duren.json'), 'utf8'));
  STEM.forEach((t, k) => m.demp(t, t + duur[k], 0.2));
  STEM.forEach((t, k) => m.wav(path.join(hier, 'stem', 'kort', `r${k + 1}.wav`), t, 1.25));
  m.schrijf(uit);
}
