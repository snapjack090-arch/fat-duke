// Geluid van hoofdstuk 8. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h8.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M, BONZEN } from './h8.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Westernmuziek; zwijgt als de deur openzwaait, als de hand het kopje vangt, na regel 102 en vanaf de klap tot Fisk beneden ligt
  m.muziek(8, 0, M.fluit - 0.1, { stiltes: [[M.stap[2], M.zit + 0.6], [M.pak - 0.5, M.bezet + 0.4], [M.slok2 - 0.1, M.los + 0.25], [M.klap - 0.1, M.breed]], gain: 0.85 });

  // Scène 29: koffie, plankje, zware stappen, deur, tafel, kopje
  m.kopjeschuif(2.3, 0.3, 0.05); m.slok(M.slok1 + 0.15, 0.12); m.kopneer(M.neer1 - 0.3, 0.09);
  m.haakje(M.tik, 0.12, 4); M.stap.forEach((t, i) => m.zwarestap(t, 0.16 + i * 0.06));
  m.deurzwaai(M.deur, 0.4);
  for (let t = 8.0; t < 9.5; t += 0.37) m.voetstap(t, 0.1, true);
  m.kreun(M.zit, 1.0, 0.24); m.bank(M.zit + 0.02, 0.2, 0.3);
  m.kopjeschuif(M.glij, 1.5, 0.05); m.papier(M.geld, 0.3, 0.14); m.papier(M.geld + 0.5, 0.5, 0.08);
  [0, 0.18, 0.34, 0.48, 0.62, 0.75].forEach((d) => m.hout(M.mannen + d, 0.09)); m.wind(M.raam, 0.18, 0.08); [0.08, 0.22, 0.4, 0.5].forEach((d) => m.hout(M.raam + d, 0.09));
  m.kopjeschuif(M.kop, M.pak - M.kop, 0.12); m.kopneer(M.pak, 0.34); m.uurwerk(M.pak + 0.15, M.bezet + 0.3, 0.06);

  // Scène 30: krijt, slok, klok, en dan helemaal niets
  m.hout(M.wijs, 0.12); m.krijt(M.streep[0], M.streep[1] - M.streep[0], 0.09); m.vangst(M.trots + 0.1, 0.1);
  m.slok(M.slok2 + 0.05, 0.3); m.uurwerk(M.samen, M.stil, 0.05); m.kopneer(27.0, 0.07);

  // Scène 31: bevel, bestorming, dichte deur met gestommel erachter
  m.wind(M.beveel, 0.14, 0.12); m.laarzen(31.65, 1.9, 0.12, { tempo: 5, los: 6 }); m.geroezemoes(31.7, 2.1, 0.07);
  m.gestommel(M.storm + 1.16, 0.38, 0.2); m.deurzwaai(M.klap - 0.1, 0.6);
  m.apart((q) => { q.gestommel(0, 1.45, 0.3); q.dof(0, 1.45); }, 34.05, 1.45);
  BONZEN.forEach((t) => m.bank(t, 0.12, 0.14));
  [0.02, 0.22, 0.44].forEach((d) => m.kopneer(M.trilt + d, 0.12));
  m.deurzwaai(M.open, 0.26); m.wind(M.open, 0.4, 0.1);
  m.trapval(36.25, 4, 0.24); m.boekplof(M.plof, 0.8); m.bank(M.plof + 0.02, 0.3, 0.6); // plof valt tussen regel 104 en 105
  m.drogetik(37.85, 0.12); m.knoop(M.knoop[0], M.knoop[1] - M.knoop[0], 0.26);
  m.voetstap(M.hoed, 0.06); m.stro(M.hoed, 0.12); m.stro(M.hang, 0.14); m.hout(M.hang + 0.05, 0.14); m.slok(42.55, 0.08);
  M.stapjes.forEach((t) => m.voetstap(t + 0.18, 0.13, true)); m.dribbel(44.95, 4, 0.14, 0.12);
  m.fluit(M.fluit, 0.75, 0.24); m.vangst(46.6, 0.12); m.thema(46.55, { klank: 'banjo', bpm: 150, noten: 4, gain: 0.5 });
  m.stilte(M.stil + 0.02, M.los - 0.02);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 95 });
  m.schrijf(uit);
}
