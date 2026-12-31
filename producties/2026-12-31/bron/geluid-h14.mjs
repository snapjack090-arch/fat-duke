// Geluid van hoofdstuk 14. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h14.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M, TREK } from './h14.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Muziek alleen in het gevecht en in de ochtend; in de nacht zingen de twee koren
  m.muziek(14, 0, DUUR - 0.3, { stiltes: [[M.cabine - 0.1, M.golf], [M.top + 0.2, M.monteur], [M.nacht, M.duw], [M.brug + 1.3, M.gras + 0.3], [M.tel, M.vlag], [48.6, DUUR]], gain: 0.8 });

  // Scène 51: hout op hout, twee schoten in de lucht, de cabine, honderden voeten, een beleefde stok
  m.stokgevecht(0.1, M.cabine - 0.15, 0.2); M.paf.forEach((t, i) => m.schot(t, i ? 0.24 : 0.16));
  m.glasbreuk(M.gat, 0.2); m.apart((q) => { q.stokgevecht(0, 2.9, 1); q.dof(0, 2.9, 420); }, M.gat, 3, 0.12); m.slok(5.95, 0.14);
  m.geroep(M.golf + 0.1, 0.8, 0.16); m.laarzen(M.draai, 5, 0.2, { tempo: 4, los: 8, gras: true }); m.laarzen(M.monteur, 3.7, 0.08, { tempo: 4, los: 8, gras: true });
  [0, 0.09, 0.17, 0.3].forEach((d) => m.houttegen(M.draai + 0.3 + d, 0.1)); [0, 0.3, 0.62].forEach((d) => m.zucht(M.top + d, 0.1, 0.26));
  m.wind(M.bied, 0.25, 0.08); m.vangst(M.neem + 0.05, 0.16); m.rennetjes(M.weg, 0.9, 0.16); m.houttegen(15.72, 0.08);

  // Scène 52: donker, lantaarns, twee koren om de beurt, een schot, een tak, stilte, en verder
  [16.75, 16.95, 17.1, 17.25, 17.4].forEach((t) => m.schakelaar(t, 0.08)); m.krekels(M.nacht, M.koren - M.nacht, 0.05); m.krekels(M.schot + 0.3, 1.0, 0.05);
  m.zucht(M.adem - 0.05, 0.16, 0.5); m.koren(M.beurt[0], 4, 0.3, 0.55, 0.1); m.koren(M.tak, 3, 0.24, 0.36, 0.06); m.geroep(M.hef, 0.8, 0.2);
  m.schot(M.schot, 0.42); m.takbreuk(M.breuk, 0.4); m.plof(M.plof, 0.3);
  m.koren(M.neus, 6, 0.32, 0.3, 0.06);

  // Scène 53: trommels, de vloeken vallen, wagon, plop, planken in het water
  m.militie(M.trom, 3.6, 0.5, { van: 0.5, naar: 1 }); [0, 0.07, 0.14].forEach((d) => m.houttegen(M.trom + 0.62 + d, 0.1));
  m.wagonpiep(M.duw, 1.75, 0.22); m.laarzen(M.duw, 1.7, 0.1, { tempo: 3, los: 4, gras: true }); m.bons(M.plop, 0.3); m.vangst(M.plop, 0.3); m.klap?.(33.1, 0.08);
  m.planken(M.brug + 0.1, 4, 0.3, 0.38); TREK.filter((_, i) => i % 3 === 0).forEach((t) => m.plons(t + 0.72, 0.12)); m.water(M.brug, M.gras - M.brug, 0.07); m.zucht(35.12, 0.2, 0.4);

  // Scène 54: vogels, wind, een vlag, en heel veel niets
  m.vogels(M.gras, DUUR - M.gras - 0.3, 0.07); m.wind(M.gras, 5, 0.06); m.papier(37.1, 0.12, 0.1); m.vangst(M.alles + 0.1, 0.1);
  M.hand.forEach((t) => m.wind(t, 0.2, 0.09)); m.papierhout(M.om, 0.12); m.zucht(42.7, 0.14, 0.4);
  m.houttegen(M.plant, 0.34); m.plof(M.plant, 0.24); m.gejuich(M.plant + 0.1, 2.0, 0.2);
  m.vlagklap(M.vlag, 6, 0.12); m.vlagklap(49, 2.7, 0.05); m.wind(46, DUUR - 46.2, 0.1); m.kwaak(51.35, 0.2);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 174 });
  m.schrijf(uit);
}
