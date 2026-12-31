// Geluidsband van de proefrun-short: effecten, eigen muziek en stem. maak(uit.wav)
import { Mix } from '../../../assets/geluid.mjs';
import { BOOS, BRAND, DUUR, FLUIT, HOP, KNAL, LEEG, SCHEUR, STEM, ZUIG } from './short-1.mjs';

const N = { bes2: 116.5, c3: 130.8, d3: 146.8, es3: 155.6, f2: 87.3, f3: 174.6, f4: 349.2, g4: 392, a4: 440, bes4: 466.2, c5: 523.3, d5: 587.3, es5: 622.3, f5: 698.5, bes3: 233.1, d4: 293.7 };
export const STIL = [LEEG[1] + 0.03, 18.0];

export function maak(uit) {
  const m = new Mix(DUUR);
  // vrolijke fanfare: [begin, noot, duur]
  const speel = (t0, tel, noten, gain) => noten.forEach(([b, h, d]) => { m.trompet(t0 + b * tel, N[h], d * tel * 0.92, gain); m.trompet(t0 + b * tel, N[h] * 0.75, d * tel * 0.92, gain * 0.45); });
  const oempa = (t0, t1, tel, gain) => { for (let i = 0, t = t0; t < t1 - 0.05; i++, t += tel) { m.bas(t, i % 2 ? N.d3 : i % 4 ? N.f2 : N.bes2, gain * (i % 2 ? 0.7 : 1), 0.4); if (i % 2) m.ruis(t, 0.06, gain * 0.35, 6000, (x) => Math.exp(-x * 60)); } };

  // 1: krakend touw, fanfare die op "audience" vals stilvalt
  m.ruis(0, 0.7, 0.5, (t) => 400 + 2400 * t, (t) => Math.sin((t / 0.7) * Math.PI) ** 2);
  [0.55, 1.6, 2.75].forEach((t) => m.krak(t, 0.5, 0.22));
  speel(0.3, 0.26, [[0, 'f4', 0.5], [0.5, 'f4', 0.5], [1, 'bes4', 1], [2, 'bes4', 0.5], [2.5, 'c5', 0.5], [3, 'd5', 1.5], [4.5, 'bes4', 0.5], [5, 'd5', 1], [6, 'es5', 0.5], [6.5, 'd5', 0.5], [7, 'c5', 1], [8, 'a4', 1], [9, 'c5', 1], [10, 'd5', 1]], 0.3);
  oempa(0.3, 3.15, 0.26, 0.3);
  m.trompet(3.16, N.f5, 0.62, 0.36, -7); m.trompet(3.16, N.bes4 * 1.03, 0.62, 0.26, -5);
  m.klap(3.2, 0.3);

  // 2: fanfare opnieuw, geroezemoes zwelt aan, slik
  speel(4.05, 0.26, [[0, 'bes4', 1], [1, 'd5', 0.5], [1.5, 'es5', 0.5], [2, 'f5', 1.5], [3.5, 'd5', 0.5], [4, 'es5', 1], [5, 'c5', 1]], 0.27);
  speel(5.61, 0.26, [[0, 'bes4', 0.5], [0.5, 'c5', 0.5], [1, 'd5', 0.5], [1.5, 'es5', 0.5], [2, 'f5', 1], [3, 'es5', 0.5], [3.5, 'd5', 0.5], [4, 'c5', 1], [5, 'f5', 1.4]], 0.2);
  oempa(4.05, 7.2, 0.26, 0.28);
  m.menigte(4, 6, 0.55, (t) => 0.2 + 0.8 * Math.min(1, Math.max(0, t - 1.4) / 1.8));
  [5.6, 5.95, 6.3, 6.65].forEach((t, i) => m.klap(t + 0.1, 0.22 + i * 0.05));
  m.tik(6.95, 0.3);
  m.demp(7.3, 7.75, 0.25); m.slik(7.42, 0.6);
  speel(8.25, 0.26, [[0, 'f4', 0.5], [0.5, 'bes4', 0.5], [1, 'd5', 1], [2, 'f5', 1], [3, 'd5', 0.5], [3.5, 'es5', 0.5], [4, 'c5', 1], [5, 'bes4', 1.4]], 0.27);
  oempa(8.25, 9.9, 0.26, 0.28); m.tik(9.05, 0.25);

  // 3: muziek weg, gefluister, een kuch, wenkbrauwen
  m.menigte(10, 1.1, 0.16);
  m.fluister(10.98, 0.5, 0.34);
  HOP.forEach((t, i) => { m.bubbel(t, 0.35, 300 + i * 70); m.fluister(t + 0.06, 0.24, 0.32); });
  m.kuch(12.76, 0.55);
  m.klap(BOOS, 0.75); m.koper(BOOS, [58.3, 87.3, 92.5], 1, 0.75);

  // 4: gemor, ruk aan het koord, leeglopen en dan niets
  m.menigte(14, 1.3, 0.32); m.krak(14.45, 0.24, 0.35);
  m.leeglopen(LEEG[0], LEEG[1] - LEEG[0], 0.62);
  m.stilte(...STIL);
  m.leeglopen(18.72, 0.2, 0.16); // laatste pufje uit het zakje

  // 5: scheuren in ritme, vechtmuziek, fluitje, vuur
  m.menigte(20, 4, 0.5);
  SCHEUR.forEach((t, i) => { m.scheur(t, 0.55); m.klap(t, 0.3 + (i % 2) * 0.1); });
  for (let t = 20, i = 0; t < BRAND - 0.05; t += 0.19, i++) m.bas(t, [N.bes2, N.f2, N.c3, N.f2][i % 4] * (i > 5 ? 1.06 : 1), 0.3, 0.3);
  m.fluit(FLUIT, ZUIG + 0.42 - FLUIT, 0.2, 0.42);
  m.vleugel(ZUIG, 0.7); m.plons(ZUIG + 0.36, 0.25);
  m.oplaai(BRAND, 1.8, 1.1); m.klap(BRAND, 0.7); m.koper(BRAND, [58.3, 87.3, 116.5, 138.6], 1.7, 0.8); m.knetter(BRAND, 1.8, 0.35);

  // 6: vuur, de fanfare nog een keer heel klein, droge knal
  m.knetter(24, KNAL - 24, 0.42);
  [[24.3, 'f3'], [24.45, 'f3'], [24.6, 'bes3'], [25.0, 'bes3'], [25.15, 'c3'], [25.3, 'd4'], [25.75, 'bes3'], [26.24, 'd4'], [26.24, 'bes2']].forEach(([t, h]) => m.bas(t, N[h], 0.32, 0.9));
  m.tik(26.42, 0.22);
  m.stilte(KNAL - 0.03, KNAL);
  m.knal(KNAL, 1);
  m.stem(`${import.meta.dirname}/stem/kort`, STEM, { niveau: 0.13 });
  m.schrijf(uit);
}
