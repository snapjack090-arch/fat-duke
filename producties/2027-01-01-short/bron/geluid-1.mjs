// Geluidsband: zachte recherchemuziek, vier effecten (hoeven, blaat, stempel, lichtknop) en de stem. maak(uit.wav)
import { Mix } from '../../../assets/geluid.mjs';
import { BLAAT, DUUR, STEM, STEMPEL, UIT, VLUCHT } from './short-1.mjs';

export function maak(uit) {
  const m = new Mix(DUUR);
  // Sluipende bas in d-klein met een zachte toon erboven
  const LOOP = [73.4, 0, 87.3, 98, 103.8, 98, 87.3, 0], HOOG = [293.7, 349.2, 329.6, 277.2];
  const stuk = (t0, t1) => {
    for (let t = t0, i = 0; t < t1 - 0.1; t += 0.36, i++) {
      if (LOOP[i % 8]) m.bas(t, LOOP[i % 8], 0.3, Math.min(0.7, t1 - t));
      if (i % 2) m.ruis(t, 0.07, 0.05, 6500, (x) => Math.exp(-x * 55));
      if (i % 8 === 4) m.toon(t, Math.min(1.5, t1 - t), 0.05, () => HOOG[Math.floor(i / 8) % 4], (x) => Math.min(1, x * 12) * Math.exp(-x * 2.2));
    }
  };
  stuk(0, VLUCHT);
  stuk(6.95, 22.3);
  stuk(23.2, UIT - 0.1);
  m.stilte(VLUCHT, 6.9); m.stilte(22.3, 23.15); m.stilte(UIT - 0.1, DUUR);

  // Hoeven: pas na de eerste zin
  for (let i = 0; i < 26; i++) {
    const t = 3.74 + i * 0.033 + ((i * 7) % 5) * 0.005, v = 0.2 * Math.min(1, (i + 3) / 6) * (1 - i / 27);
    m.toon(t, 0.1, v, (x) => 62 + 70 * Math.exp(-x * 50) + (i % 3) * 9, (x) => Math.exp(-x * 38));
    m.ruis(t, 0.05, v * 0.9, 900, (x) => Math.exp(-x * 70));
  }
  // Blaat: trillende zaagtand
  m.zaag(BLAAT, 0.52, 0.2, (t) => (335 - 70 * t) * (1 + 0.05 * Math.sin(t * 58)), (t) => 1500 + 500 * Math.sin(t * 58), (t) => Math.min(1, t * 22, (0.52 - t) * 9) * (0.66 + 0.34 * Math.sin(t * 58)));
  m.klap(STEMPEL, 0.28);
  m.knal(UIT, 0.07); m.knal(UIT + 0.055, 0.035);
  m.stem(`${import.meta.dirname}/stem/kort`, STEM, { niveau: 0.24 });
  m.schrijf(uit);
}
