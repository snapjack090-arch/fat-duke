// Geluid van hoofdstuk 4. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h4.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h4.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Stil als Fisk zijn zakken omkeert, bij de ene druppel en vanaf het moment dat de veer stopt
  m.muziek(4, 0, M.stop, { stiltes: [[M.blij, M.vel], [M.blaas + 0.1, M.boek], [M.breek - 0.05, M.krans]], gain: 0.85 });

  // Scène 13: aandelen worden handen, kalender, bord
  m.stoomfluit(0.1, 0.5, 0.1);
  for (let i = 1; i < 5; i++) m.papier(i * 0.45, 0.14, 0.08);
  M.klap.forEach((t, i) => m.papierklap(t, i ? 0.16 : 0.26));
  m.uurwerk(M.kal, M.zaal, 0.09); m.potlood(M.cirkel, M.rond - M.cirkel, 0.12); m.drogetik(M.rond, 0.16);
  m.geroezemoes(M.zaal, M.bord - M.zaal, 0.07); M.op.forEach((t) => m.papier(t, 0.16, 0.07));
  m.uurwerk(M.bord, M.man, 0.08); M.rood.forEach((t, i) => { m.papierklap(t, 0.12); m.haakje(t + 0.05, 0.05 + i * 0.012, 2); });
  m.haakje(M.man, 0.12, 4); m.plankje(M.pin, 0.26); m.piepje(10.12, 0.05);

  // Scène 14: de veiling op de kaart
  m.geroezemoes(M.kaart, M.dorp - M.kaart, 0.1);
  M.grijp.forEach((t) => m.papier(t, 0.18, 0.15));
  M.prijs.forEach((t, i) => m.kassabel(t, 0.09 + 0.02 * i)); m.krak(M.ruk - 0.2, 0.2, 0.07);
  M.neer.forEach((t) => m.klop(t, 1, 0.16));
  for (const t of M.trek) m.krak(t, 0.4, 0.08);
  m.wind(M.cash - 0.25, 0.25, 0.08); m.hout(M.cash, 0.3); m.haakje(M.cash + 0.08, 0.08, 3); m.wind(19.8, 0.25, 0.1);

  // Scène 15: lege zakken, de belofte, de inkt
  for (let t = 20.6; t < 21.9; t += 0.286) m.papier(t, 0.09, 0.07);
  m.papierklap(M.zak, 0.18); m.vlieg(M.zak + 0.2, 0.7, 0.025);
  m.papierhout(M.schuif + 0.05, 0.16);
  M.hand.forEach((t) => m.papier(t, 0.14, 0.08));
  M.zet.forEach((t) => m.veer(t, 0.5, 0.12));
  M.duw.forEach((t) => { m.papier(t, 0.28, 0.1); m.boekplof(t + 0.3, 0.12); });
  m.blaas(32.8, 0.6, 0.09); m.papier(33.45, 0.18, 0.08); m.drogetik(M.pen + 0.05, 0.12);
  m.druppel(M.drup + 0.2, 0.34);

  // Scène 16: de veer breekt, de krans, de deur
  for (let i = 0; i < 5; i++) m.veer(M.boek + i * 0.63, 0.52, 0.1 + (i === 4 ? 0.03 : 0));
  m.krak1(M.breek, 0.26); m.papier(38.95, 0.14, 0.1);
  m.veer(M.rondje[0], M.rondje[1] - M.rondje[0], 0.09); m.drogetik(M.stop, 0.12);
  m.uurwerk(M.stop + 0.2, DUUR - 0.2, 0.06);
  m.voetstap(M.deur + 0.05, 0.12); m.krak(43.98, 0.42, 0.18);
  m.deurdicht(M.dicht, 0.6); m.haakje(M.dicht + 0.08, 0.12, 5);
  for (let i = 0; i < 4; i++) m.voetstap(M.af + 0.1 + i * 0.24, 0.24 - i * 0.045);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 40 });
  m.schrijf(uit);
}
