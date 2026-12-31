// Geluid van hoofdstuk 11. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h11.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h11.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Hinderlaag: zacht liggend, stil rond de kwaak en tot de plof; op de kaart het vrolijke thema, dat stokt
  m.muziek(11, 0, M.kaart, { stiltes: [[M.naam + 1.2, M.aan], [M.gooi[0], M.kaart]], gain: 0.8 });

  // Scène 40: rijden, en dan drie keer bel, papier, stoom
  m.stoomfluit(0.15, 0.7, 0.14); m.stoomtrein(0, M.st[0], 0.17, { van: 5, naar: 6 }); m.vlagklap(2.4, 1.4, 0.07);
  M.st.slice(0, 3).forEach((a, i) => { const d = M.st[i + 1] - a; m.stoombel(a + 0.02, 1, 0.16); m.sis(a + 0.2 * d, 0.35, 0.07); m.papier(a + 0.42 * d, 0.22, 0.2); m.stoomstoot(a + 0.64 * d, 0.13, 0.4); m.stoomstoot(a + 0.84 * d, 0.13, 0.35); });

  // Scène 41: krekels, lucifer, de wig, de kikker en één kwaak
  m.stoomtrein(M.bain, 1.7, 0.13, { van: 5, naar: 5 }); m.krekels(M.bain + 0.5, M.rol - M.bain - 0.5, 0.05);
  m.lucifer(M.lucifer, 0.13); m.zucht(M.uit - 0.12, 0.14, 0.3); M.klop.forEach((t) => m.vangst(t, 0.16));
  m.vangst(M.land, 0.2); m.vangst(M.op, 0.16); for (let i = 1; i < 5; i++) m.voetstap(M.op + 0.2 + i * 0.2, 0.09, true); m.plof(M.neer, 0.2); m.vangst(20.72, 0.12);
  m.kwaak(M.kwaak, 0.42); m.stoomtrein(M.licht, M.raak - M.licht, 0.15, { van: 2.6, naar: 1.6 });

  // Scène 42: kreunend ijzer, plof, sis; Ramseys trein; wissel; papier
  m.vangst(M.wegsprong - 0.5, 0.12); m.ijzerkreun(M.raak, 1.5, 0.13); m.bons(M.plof, 0.3); m.sis(M.plof + 0.05, 1.3, 0.12);
  m.schakelaar(M.aan, 0.3); m.stoomstoot(M.uitrit + 0.05, 0.14); m.stoomtrein(M.uitrit + 0.4, M.sluit - M.uitrit - 0.4, 0.14, { van: 2.5, naar: 5 }); m.rails(M.langs, M.sluit - M.langs, 0.08);
  m.wisselklap(M.wissel - 0.1, 0.2); m.bons(M.vast, 0.16);
  m.laarzen(M.gevangen, 0.9, 0.07, { gras: true, tempo: 2 }); [0, 0.07, 0.13].forEach((d) => m.hout(M.beseft + 0.74 + d, 0.12));
  m.krekels(M.zoekt, M.kaart - M.zoekt, 0.05); M.gooi.forEach((t) => { m.papier(t - 0.36, 0.14, 0.2); m.papier(t, 0.16, 0.24); }); m.bladeren(35.75, 3, 0.16, 0.16); m.vangst(M.hoed, 0.28); m.papier(36.78, 0.2, 0.22);

  // Scène 43: thema met treintje en vlaggetjes, stokt voor de heuvel; remmen, klimmen, wind uit de tunnel
  m.houtwieltjes(37.6, M.stokt - 37.6, 0.09); m.themabreuk(37.4, 11, { bpm: 130, gain: 0.17 }); M.pop.forEach((t) => m.vangst(t, 0.16)); m.houttegen?.(M.stokt, 0.14); m.papierhout(M.mijl, 0.12);
  m.wielpiep(M.heuvel, M.remt - M.heuvel, 0.06, { van: 3, naar: 1.4 }); m.sis(M.remt, 0.7, 0.09); M.klim.forEach((t) => m.voetstap(t + 0.26, 0.16));
  m.tunnelwind(M.zien, DUUR - M.zien - 0.05, 0.13); m.wind(M.tocht, 1.9, 0.13); m.vlagklap(49.3, 1.0, 0.1); m.ruis(M.pet, 0.35, 0.2, (x) => 700 + 2600 * x, (x) => Math.sin((x / 0.35) * Math.PI)); m.klap(M.pet + 0.38, 0.14);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 134 });
  m.schrijf(uit);
}
