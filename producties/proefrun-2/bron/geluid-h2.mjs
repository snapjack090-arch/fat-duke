// Geluid van hoofdstuk 2. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h2.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M } from './h2.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // Stil bij de gans, bij Kerstmis, bij de verveelde blik, bij het nadenken en als Chasles het bijna ziet
  m.muziek(2, 0, DUUR - 0.3, { stiltes: [[2.75, 5.5], [12.55, 13.35], [M.kerst, 23.75], [27.0, 27.95], [33.7, 35.65], [M.bijna, M.vergeet + 0.05]] });

  // Scène 4
  m.kaarsvuur(0, 2.7, 0.14); m.munten(M.munt + 0.08, 3, 0.4); m.druppel(1.1, 0.25); m.wind(1.0, 0.6, 0.08);
  m.wind(M.land, 2.7, 0.1); m.greep(M.pluk, 0.6);
  // gans: drie schorre kreten en gefladder
  [0.06, 0.34, 0.66, 1.0].forEach((d, i) => { const t = M.pluk + d; for (const [k, a] of [[1, 1], [2.02, 0.6], [3.05, 0.4]]) m.toon(t, 0.17, 0.2 * a * (1 - i * 0.18), (x) => (430 + 160 * Math.sin((x / 0.17) * Math.PI)) * k * (1 + 0.05 * Math.sin(x * 420)), (x) => Math.sin((x / 0.17) * Math.PI) ** 0.6); });
  for (let i = 0; i < 9; i++) m.papier(M.pluk + 0.05 + i * 0.1, 0.22 - i * 0.015, 0.09);
  m.piepje(M.oor, 0.12);
  m.kaarsvuur(M.klerk, 4.4, 0.12); m.veer(M.klerk + 0.02, 0.62, 0.24); m.papier(6.25, 0.25); m.blaas(M.blaas, 0.5, 0.25);
  m.papier(7.3, 0.2); m.hout(M.hang, 0.3); m.druppel(8.65, 0.25); m.hout(M.pak, 0.3); m.papier(M.pak + 0.05, 0.3);
  m.papier(10.6, 0.25); m.greep(M.geef, 0.3); m.papier(11.15, 0.3); m.munten(M.betaal + 0.08, 4, 0.4); m.winkelbel(13.0, 0.4);
  m.wind(M.bord - 0.2, 0.45, 0.25);

  // Scène 5
  m.voetstap(13.6, 0.2); m.voetstap(13.85, 0.2);
  for (let i = 0; i < 3; i++) m.ruis(M.wis[i], M.wis[i + 1] - M.wis[i] - 0.05, 0.12, () => 1300, (x) => Math.min(1, x * 20) * 0.8);
  for (const [a, b] of [M.r1, M.r2, M.r3]) m.krijt(a, b - a, 0.24);
  m.krijt(M.streep, 0.12, 0.35); m.krijt(M.streep + 0.16, 0.12, 0.35);
  M.dagen.forEach((t, i) => { m.papier(t, 0.4, 0.13); m.hout(t, 0.2 + i * 0.03); m.veer(t + 0.02, 0.13, 0.2); });
  m.kerstbel(M.kerst, 9, 0.3); m.boekplof(M.kerst + 0.02, 0.4); m.kerstbel(22.75, 3, 0.2); m.piepje(M.cadeau, 0.1); m.veer(23.42, 0.35, 0.22);
  m.boekplof(M.gal, 0.5); m.veer(24.4, 0.7, 0.25); m.uurwerk(M.gal, 25.1, 0.06);
  m.boekplof(M.brood, 0.3); m.hap(M.hap, 0.8);
  m.boekplof(M.cleo, 0.5); m.bank(M.cleo + 0.05, 0.2, 0.3); m.veer(26.1, 0.6, 0.25); m.papier(26.85, 0.25); m.tik(27.55, 0.1);
  m.wind(M.rekening - 0.2, 0.45, 0.25);

  // Scène 6
  M.tags.forEach((t) => m.winkelbel(t, 0.4)); m.munten(28.35, 28, 0.2); m.trom(30.75, 0.6, 80); m.munten(30.8, 6, 0.3);
  M.stamp.forEach((t, i) => { m.stempelslag(t, 0.65); m.winkelbel(t + 0.06, 0.25 + i * 0.03); });
  m.kaarsvuur(M.koopje, 2.8, 0.12); m.tik(34.44, 0.12); m.tik(34.79, 0.12); m.piepje(M.idee, 0.16);
  m.papier(35.5, 0.3, 0.14); m.winkelbel(M.deal, 0.55); m.trom(M.deal, 0.4);
  m.papier(36.7, 0.2); m.uurwerk(M.bijna, M.vergeet, 0.1); m.piepje(M.vergeet + 0.03, 0.12);
  m.boekplof(M.stapel, 0.5); m.papier(40.15, 0.35, 0.35); m.winkelbel(40.45, 0.4);
  m.stem(hier + '/stem/kort', STEM, { eerste: 13 });
  m.schrijf(uit);
}
