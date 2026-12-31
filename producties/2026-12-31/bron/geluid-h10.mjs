// Geluid van hoofdstuk 10. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h10.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h10.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Muziek valt weg als de klap mist; bijna stil op de helling; galop tot het spoor ophoudt; stil bij de koe
  m.muziek(10, 0, M.mis, { gain: 0.8 });
  m.muziek(10, M.klim, M.eind + 0.1, { gain: 0.9, versnel: 1.1 });
  m.muziek(10, M.sein + 0.1, DUUR - 0.3, { gain: 0.8 });

  // Scène 36: kwast in ritme, rennen, een klap in de lucht
  for (let t = 0.3; t < 1.95; t += 0.33) m.voetstap(t, 0.1);
  [M.deur, ...M.plak].forEach((t) => m.plak(t - 0.05, 0.3));
  [[M.erf, M.plak[0]], [M.plak[0] + 0.5, M.plak[1]], [M.plak[1] + 0.5, M.plak[2]], [M.plak[2] + 0.5, M.mis]].forEach(([a, b]) => { for (let t = a; t < b - 0.2; t += 0.17) m.voetstap(t, 0.1); });
  m.wind(M.mis - 0.05, 0.4, 0.25); m.papierklap(M.borst, 0.3); m.druppel(8.65, 0.2);

  // Scène 37: alleen wielen, lucifer, eerste stoomstoot
  m.wielpiep(M.helling + 0.1, M.vuur - M.helling - 0.1, 0.05);
  M.spring.forEach((t) => { m.wind(t, 0.25, 0.1); m.ijzerval(t + 0.34, 0.07); });
  m.lucifer(M.strijk - 0.08, 0.2); m.brand(M.vlam, M.stoom - M.vlam, 0.16);
  M.stoot.forEach((t, i) => m.stoomstoot(t, 0.26 - i * 0.018, 0.5));
  for (let t = 16.95; t < M.hijg; t += 0.17) m.voetstap(t, 0.12); m.zucht(M.hijg + 0.12, 0.16); m.zucht(M.hijg + 0.5, 0.12);

  // Scène 38: opklimmen, galop, wissel, weiland, koe
  for (let t = M.klim; t < 19.45; t += 0.16) m.voetstap(t, 0.12); m.ijzerval(19.62, 0.08); m.stoomfluit(M.weg, 0.5, 0.1);
  m.stoomtrein(M.weg, M.wissel - M.weg, 0.13, { van: 3, naar: 8 }); m.stoomtrein(M.langs[0], 1.3, 0.1, { van: 8, naar: 8 }); m.stoomtrein(M.bocht, M.eind - M.bocht, 0.12, { van: 8, naar: 7 });
  m.wisselklap(M.om, 0.24); m.hobbel(M.eind, 6, 0.2); m.sis(M.stil + 0.1, 1.6, 0.16);
  m.hap(M.hap, 0.3); [0.18, 0.34].forEach((d) => m.kauw(M.hap + d, 0.22)); m.scheur(M.scheur, 0.25, 0.2); [0.25, 0.42].forEach((d) => m.kauw(M.scheur + d, 0.22)); m.koe(M.loei, 0.26, 0.68);

  // Scène 39: morse, vonk, seinarmen, vertrek, twee houten treintjes
  m.morse(M.tik[0], 1.0, 0.09, 3); m.vonk(M.vonk, 0.6, 0.08);
  M.arm.forEach((t) => { m.seinarm(t, 0.13); m.sis(t + 0.1, 0.55, 0.07); });
  m.laarzen(M.perron, M.vertrek - M.perron, 0.1, { los: 7 }); m.stoomfluit(M.teken - 0.3, 0.28, 0.08); m.stoomtrein(M.teken + 0.05, M.kaart - M.teken, 0.12, { van: 2, naar: 5 });
  [M.rood, M.groen].forEach((t) => m.hout(t, 0.16)); m.houtwieltjes(M.rij, M.tweeluik - M.rij, 0.1);
  m.stoomtrein(M.tweeluik, M.slot - M.tweeluik, 0.26, { van: 8, naar: 8 }); m.stoomfluit(M.tweeluik + 0.35, 0.7, 0.16); m.houtwieltjes(M.slot, DUUR - M.slot - 0.1, 0.22);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 122 });
  m.schrijf(uit);
}
