// Geluid van hoofdstuk 18. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h18.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h18.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Speeldooswals op het water; in de wagon het walsje van Fisk, dat stilvalt als de klink beweegt
  m.muziek(18, 0, M.ren, { gain: 0.8 });
  m.muziek(18, M.ren, M.raam, { gain: 0.8, bpm: 132 });
  m.muziek(18, M.raam, M.klink, { gain: 0.75, wijs: 'erie', bpm: 132, klank: 'kornet' });
  m.muziek(18, M.buiten, M.stroom + 0.4, { gain: 0.65 });
  m.muziek(18, M.vol, DUUR, { gain: 0.8, wijs: 'erie', bpm: 120, klank: 'kornet' });

  // Scène 66: zoeken, het boek, lagen die omhoogklappen, scheepsbel, stappen, de kade die wegschuift
  for (let t = 0.5; t < 2.1; t += 0.5) m.papier(t, 0.1, 0.1);
  m.papier(M.til, 0.2, 0.2); m.plof(M.neer, 0.24); m.kopneer(M.inktNeer, 0.2);
  m.boekrug(M.open, 0.2); m.bladzijde(M.dicht - 0.25, 0.2);
  [M.hemel, M.schip, M.steiger, ...M.heren].forEach((t, i) => m.papierklap(t + 0.05, i > 2 ? 0.14 : 0.2));
  m.water(M.hemel, M.vaart - M.hemel, 0.06); m.scheepsbel(M.door + 0.35, 2, 0.16);
  for (let t = M.loop + 0.2, i = 0; t < M.dek - 0.1; t += 0.36, i++) m.voetstap(t, t > 13 ? 0.15 : 0.1);
  m.vangst(M.hand, 0.14); m.scheepshoorn(M.los - 0.05, 0.9, 0.12);

  // Scène 67: rad, rennen over het dak, horloge, biljetten, takel, plons, riemen, trein halen
  m.water(M.vaart, M.roei - M.vaart, 0.07, { rad: true }); m.rennetjes(M.vaart + 0.05, 1.25, 0.12); m.uurwerk(M.horloge, M.geld, 0.07);
  m.voetstap(20.65, 0.14); m.voetstap(20.95, 0.14); M.biljet.forEach((t) => m.biljetten(t - 0.06, 1, 0.24));
  m.takel(M.zakt, M.plons - M.zakt, 0.13); m.plons(M.plons, 0.36); m.water(M.roei, M.ren - M.roei, 0.06); m.roeislag(M.roei + 0.25, 2, 0.18, 1.15);
  m.rails(M.ren, M.raam - M.ren, 0.14); m.rennetjes(M.ren, M.spring - M.ren, 0.13); m.zwarestap(M.land, 0.3); m.stoomfluit(28.1, 0.5, 0.12); m.zucht(M.raam + 0.05, 0.1);

  // Scène 68: rails, gelach achter glas, knokkels, klink, stilte met blikken, hoed, deur dicht, wind, aankomst
  m.rails(M.raam, M.perron - M.raam, 0.11); m.papierklap(M.op, 0.22); m.ruis(M.op, 0.28, 0.08, (x) => 900 + 2600 * x, (x) => 1 - x / 0.28); m.gelachdof(M.raam + 0.1, M.binnen - M.raam - 0.1, 0.2); m.gelachdof(M.binnen, M.klink - M.binnen, 0.14);
  m.papierklap(M.citaat, 0.16); m.knokkels(M.knak - 0.12, 4, 0.26); m.klink(M.klink, 0.24); m.scharnier(M.klink + 0.12, 0.5, 0.06);
  m.vangst(M.hoed + 0.5, 0.1); m.scharnier(M.sluit, 0.36, 0.05); m.klink(M.sluit + 0.42, 0.16);
  m.wind(M.buiten, M.perron - M.buiten, 0.1); m.stoombel(M.bord - 0.1, 2, 0.1); m.sis(M.perron - 0.15, 0.6, 0.1);
  [40.78, 41.08].forEach((t) => m.poets(t, 0.16, 0.1)); m.laarzen(M.stroom + 0.35, 1.5, 0.2); [42.55, 42.8].forEach((t) => m.zwarestap(t, 0.16));
  [M.tik, M.tik2].forEach((t) => m.vangst(t, 0.3)); m.zucht(44.15, 0.14); m.druppel(43.8, 0.16); m.druppel(44.5, 0.14);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 230 });
  m.schrijf(uit);
}
