// Geluid van hoofdstuk 6. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h6.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h6.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Muziek zwijgt als Ramsey blijft hangen, bij de slapende bode en vanaf het vraagteken
  m.muziek(6, 0, M.go, { stiltes: [[M.til, M.gang], [M.plak - 0.02, M.groen], [M.draad, M.vonk], [M.station + 0.6, M.stapel]], gain: 0.85, versnel: 1.15 });

  // Scène 21: touwtrekken, Ramsey de lucht in, de tafel schiet weg
  M.ruk.forEach((t) => { m.bank(t, 0.2, 0.5); m.stoelschuif(t + 0.12, 0.05, 0.3); });
  M.zeven.forEach((t) => m.hout(t, 0.22));
  m.wind(M.hand, 0.28, 0.1); m.vangst(M.hand + 0.28, 0.24); m.wind(M.til, 0.35, 0.16);
  m.stoelschuif(M.schiet, 0.3, 0.5); m.hout(M.zes, 0.2); m.boekplof(M.plof, 0.4); m.bank(M.plof + 0.05, 0.2, 0.4);
  m.gejuich(7.45, 0.85, 0.1);
  for (let t = M.gang + 0.1; t < M.stil; t += 0.286) m.voetstap(t, 0.13, true);
  m.deurzwaai(9.0, 0.3); m.wind(M.hoed, 0.75, 0.16); m.vangst(M.hoed + 0.75, 0.16); m.voetstap(M.stil + 0.05, 0.24);

  // Scène 22: stempel, vlucht, plakken, het plankje
  m.stempelslag(M.stempel, 0.75);
  m.papier(M.weg, 0.24, 0.3);
  for (let t = M.vlucht; t < M.plak - 0.3; t += 0.42) m.papier(t, 0.09, 0.2);
  m.wind(M.vlucht, 3, 0.05); m.klop(17.4, 2, 0.1);
  m.papierklap(M.plak, 0.6); m.krak(M.plak + 0.35, 0.6, 0.07);
  m.krak1(M.val, 0.22); m.haakje(M.val + 0.2, 0.13, 5); m.plankval(M.val + 0.68, 0.5);

  // Scène 23: het stempelduel als slagwerk, de draad en de trage trein
  m.stempelslag(M.klein, 0.4); m.papier(23.86, 0.2, 0.28); M.raak.forEach((t) => m.papierklap(t, 0.32));
  M.r.forEach((t, i) => m.stempelslag(t, 0.6 + i * 0.05)); M.g.forEach((t, i) => m.stempelslag(t, 0.32 + i * 0.05));
  m.vonk(M.draad, M.vonk - M.draad, 0.22); m.morse(M.vonk, M.trein - M.vonk, 0.1, 3);
  m.stoomtrein(30.9, M.station - 30.9, 0.17, { van: 1.2, naar: 1.4 }); m.rails(M.balkon, 1.4, 0.07);
  m.morse(M.station + 0.1, M.tik - M.station - 0.1, 0.09, 5); m.papierklap(M.tik, 0.16);
  m.krekels(M.station, M.stapel - M.station, 0.035); m.zucht(35.5, 0.1, 0.8); m.zucht(37.02, 0.16, 0.45); m.uil(36.6, 0.08);

  // Scène 24: de stapel groeit, STOP, STOP, STOP, en dan een vraagteken
  M.leg.forEach((t, i) => { m.papier(t - 0.1, 0.1, 0.12); m.boekplof(t, 0.3 + i * 0.008); });
  m.papierklap(M.stop + 0.12, 0.2); M.wis.forEach((t) => m.papierklap(t, 0.24));
  m.papier(43.7, 0.12, 0.2); m.papier(M.pak, 0.14, 0.12); m.papier(M.licht - 0.2, 0.12, 0.25);
  m.papier(M.om, 0.22, 0.35); m.boekplof(M.neer, 0.4); m.krak(M.neer + 0.1, 0.7, 0.08);
  m.drogetik(47.85, 0.12);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 68 });
  m.schrijf(uit);
}
