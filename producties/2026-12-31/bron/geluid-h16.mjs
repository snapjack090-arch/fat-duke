// Geluid van hoofdstuk 16. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h16.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M, JM } from './h16.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Tikkend plukmotief; sneller op de kaart. In de rechtszaal alleen cello, en na de hamer stilte. Op de rivier het walsje van Fisk
  m.muziek(16, 0, M.cel, { gain: 0.8, stiltes: [[M.dicht - 0.1, M.breed]] });
  m.muziek(16, M.cel, M.rem, { gain: 0.8, bpm: 132, versnel: 1.2 });
  m.cello(M.zaal, M.hamer - M.zaal - 0.3, 0.2, [38, 36, 34, 33, 38, 36, 34, 33]);
  m.muziek(16, M.lees, M.boot, { gain: 0.65 });
  m.muziek(16, M.boot, M.valt - 0.05, { gain: 0.85, wijs: 'erie', bas: 'wals', ladder: 'majeur', bpm: 132, klank: 'kornet', slag: '' });

  // Scène 59: twee plankjes van de haak, in de la, een nieuw plankje erop
  [M.fisk, M.twee].forEach((t) => { m.hout(t, 0.2); m.haakje(t + 0.02, 0.1, 3); }); M.in.forEach((t) => m.plankval(t, 0.2));
  m.wielpiep?.(M.dicht - 0.2, 0.18, 0.03); m.deurdicht(M.dicht, 0.24); m.plankje(M.hang, 0.34); m.zucht(5.85, 0.16);

  // Scène 60: boeien, inktpot, bladzijde, sleutel en celdeur, rennende voetjes, stempel, tenen
  M.boei.forEach((t) => m.boeien(t, 0.24)); m.papierhout(M.schuif + 0.05, 0.16); for (let i = 0; i < 4; i++) m.voetstap(M.weg + 0.1 + i * 0.17, 0.12);
  m.bladzijde(M.blad - 0.1, 0.24); m.sleutels(M.sleutel, 4, 0.13); m.schakelaar(M.deur - 0.04, 0.2); m.scharnier(M.deur, 0.34, 0.12); m.klopijzer(M.deur + 0.36, 0.16, 1.2);
  for (let t = M.loop + 0.1; t < M.kaart; t += 0.3) m.voetstap(t, 0.12);
  m.rennetjes(M.ren, M.rem - M.ren, 0.17); m.ruis(M.rem - 0.1, 0.3, 0.12, () => 1800, (x) => Math.exp(-x * 9)); m.stempelslag(M.stempel, 0.26); M.wenk.forEach((t) => m.wind(t, 0.2, 0.05));
  m.tenen(M.tenen + 0.05, 7, 0.17, (M.thuis - M.tenen) / 7); m.vangst(M.thuis + 0.1, 0.14);

  // Scène 61: horloge, veertig jaar aan de muur, tikken op het blad, stoel, blaadjes, hamer, niets
  m.uurwerk(M.zaal + 0.1, M.klik, 0.08); m.horlogeklik(M.klik, 0.26);
  for (let i = 0; i < 40; i += i < 8 ? 1 : 2) m.papier(JM(i), i < 8 ? 0.2 : 0.12, 0.12); m.kalenderregen(M.plak0 + 1, M.plak1 - M.plak0 - 1, 0.1);
  M.tik.forEach((t) => m.vangst(t, 0.16)); m.stoelschuif(M.stoel, 0.13, 0.18); m.stoelschuif(M.stoel + 0.3, 0.15, 0.22); m.papier(M.eigen, 0.18, 0.18);
  m.schakelaar(M.licht + 0.6, 0.18); m.hamer(M.hamer, 0.4); m.stilte(M.hamer + 0.4, M.lees - 0.05);

  // Scène 62: bladzijde, plof, wiebelende stapel, water en hoorn, muntjes, één muntje valt
  m.bladzijde(M.lees + 0.2, 0.2); m.papier(M.spiek + 0.25, 0.12, 0.2); m.plof(M.plof, 0.42); [0.1, 0.45].forEach((d) => m.krak1?.(M.wiebel + d, 0.05)); m.vangst(40.42, 0.16);
  m.water(M.boot, M.kade - M.boot, 0.1, { rad: true }); m.scheepshoorn(M.boot - 0.02, 0.7, 0.2); m.water(M.kade, DUUR - M.kade, 0.05);
  for (let t = M.kade + 0.05, i = 0; t < M.stop; t += 0.21, i++) m.muntje(t, 0.06 + (i % 3) * 0.02); m.klik?.(M.bijt, 0.1);
  m.muntje(M.land, 0.34); m.munten(M.land + 0.35, 3, 0.09); m.scheepshoorn(M.terug - 0.05, 0.7, 0.16);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 203 });
  m.schrijf(uit);
}
