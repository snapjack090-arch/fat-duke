// Geluid van hoofdstuk 7. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h7.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h7.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Muziek alleen rond scène 25, 27 en 28. In scène 26 zwijgt alles op de mist en de klok na; na de laatste zin horen we alleen nog stappen
  m.muziek(7, 0, 52.75, { stiltes: [[M.grijp, M.brief], [M.klok - 0.1, M.doos], [M.bots, M.groen]], gain: 0.9, versnel: 1.2 });

  // Scène 25: poppetje, vechtende eigenaren, Fisk
  m.wind(2.3, 0.35, 0.08); m.hout(M.pop, 0.4); m.sleutels(M.pop + 0.05, 5, 0.16);
  for (let t = M.kast + 0.1; t < 7.7; t += 0.294) m.hout(t, 0.13);
  for (let t = M.kast + 0.15, i = 0; t < M.neutraal - 0.1; t += 0.37, i++) m.wind(t, 0.16, 0.07 + 0.02 * (i % 2));
  m.sleutels(3.6, 7, 0.1); m.sleutels(5.7, 9, 0.13); m.fluitdeuntje(6.5, 0.1);
  m.krak1(8.05, 0.1); m.krak1(8.55, 0.1);
  m.wind(M.grijp - 0.28, 0.28, 0.12); m.vangst(M.grijp, 0.32); m.sleutels(M.grijp + 0.1, 5, 0.2); m.wind(M.grijp + 0.14, 0.35, 0.16);
  m.veer(M.brief + 0.05, 2.0, 0.16); m.papier(11.58, 0.2, 0.22);
  m.wind(M.fiskkast + 0.05, 0.5, 0.18); m.plof(M.plof, 0.75); m.krak(M.plof + 0.06, 0.6, 0.18);
  for (let t = M.plof + 0.25; t < M.vang - 0.1; t += 0.58) m.sleutels(t, 4, 0.13);
  m.wind(M.graai - 0.1, 0.2, 0.08); m.sleutels(M.vang - 0.15, 3, 0.24); m.vangst(M.vang, 0.4);

  // Scène 26: tikkende klok en mist, verder niets
  m.wijzertik(M.tik, 0.34); m.uurwerk(M.tik + 0.5, M.kaart, 0.06);
  M.wijs.forEach((t) => m.klop(t, 1, 0.12)); m.hout(M.bord75, 0.3); m.papier(M.bord75 + 0.05, 0.1, 0.15);
  m.uurwerk(M.stil, M.straat, 0.05); m.stro(M.op, 0.16); m.papier(M.geef, 0.2, 0.2);
  m.mist(M.straat, M.getekend - M.straat, 0.06);
  [25.75, 26.13, 26.51, 26.9].forEach((t, i) => m.voetstap(t, 0.2 - 0.045 * i));
  m.uurwerk(M.weg, M.sprong - 0.1, 0.05); m.wijzertik(M.sprong, 0.5); m.uurwerk(M.sprong + 0.5, M.terug + 0.2, 0.05);
  [29.55, 29.93, 30.31, 30.69].forEach((t, i) => m.voetstap(t, 0.08 + 0.04 * i));
  m.papier(M.getekend, 0.24, 0.2); m.uurwerk(M.plafond, M.doos, 0.09); m.kuch(33.3, 0.12);

  // Scène 27: stokjes, zoemende lantaarn, botsing
  m.wind(M.doos, 0.25, 0.08); m.hout(34.25, 0.3); for (let t = M.halvemijl; t < 35.3; t += 0.08) m.drogetik(t, 0.04); m.hout(35.0, 0.18);
  m.lantaarnzoem(M.toneel, M.groen - M.toneel, 0.07);
  M.stap.forEach((t) => m.stokpiep(t, 1, 0.13)); m.klap(M.bots, 0.3); m.hout(M.bots, 0.6); m.stro(M.bots + 0.45, 0.22); m.krak(M.uit, 0.5, 0.09);

  // Scène 28: Peckham, de klok terug, twee plankjes, Fisk
  m.papier(40.6, 0.1, 0.25); m.papier(42.42, 0.16, 0.16); m.stempelslag(M.stempel, 0.25);
  for (let t = M.terugdraai, i = 0; t < M.halftien; i++, t += 0.055 + 0.0022 * i) m.drogetik(t, 0.08);
  m.wijzertik(M.halftien, 0.4);
  m.plankje(M.fisk, 0.3); m.haakje(M.fisk + 0.05, 0.08, 3); m.plankje(M.twee, 0.35); m.haakkraak(M.kraak, 0.26);
  m.slok(48.85, 0.16); m.haakkraak(49.45, 0.1);
  for (let t = M.mars + 0.05; t < M.deur; t += 0.22) m.voetstap(t, 0.15, true);
  for (let t = M.mars + 0.1; t < M.deur; t += 0.35) m.voetstap(t, 0.12);
  M.stappen.forEach((t, i) => { m.zwarestap(t, 0.34 + 0.12 * i); m.haakje(t + 0.05, 0.05 + 0.012 * i, 2); });
  m.haakkraak(53.75, 0.18); m.wijzertik(54.2, 0.16);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 82 });
  m.schrijf(uit);
}
