// Geluid van hoofdstuk 12. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h12.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h12.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Rustig liggend; stil voor de ruk aan de bretels en voor de mondharmonica
  m.muziek(12, 0, DUUR, { stiltes: [[M.kwijt, M.bout], [M.hand, M.trein], [M.pan + 4.4, M.wiel]], gain: 0.75 });

  // Scène 44: mes in de taart, plof, verre treinen, gemompel aan twee kanten
  m.wind(M.mes - 0.25, 0.3, 0.14); m.vangst(M.mes, 0.2); m.plof(M.plof, 0.24); m.papierhout(4.05, 0.12);
  m.verre(M.rood, 3.4, 0.16, (q) => q.stoomtrein(0, 3.4, 0.5, { van: 5, naar: 2 })); m.verre(M.taart + 0.7, 1.2, 0.12, (q) => q.stoomfluit(0, 0.8, 0.5));
  m.laarzen(M.rood, 1.1, 0.08, { gras: true, los: 6 }); m.laarzen(M.groen, 1.1, 0.08, { gras: true, los: 6 });
  m.gemompel(M.taart, M.tel - M.taart, 0.07); m.houttegen(M.of, 0.12);
  m.gemompel(M.tel, M.bout - M.tel, 0.09); [...M.wijs, ...M.opnieuw].forEach((t) => m.krijt(t, 0.08, 0.1));
  for (let t = M.langs - 0.3; t < 16.6; t += 0.32) m.voetstap(t, 0.12); m.zucht(M.kwijt + 0.15, 0.14); m.papier(M.veeg, 0.35, 0.14);

  // Scène 45: ratel, ruk, vallende bout; trein, mes, ruil, schouders
  M.draai.forEach((t) => { m.houttegen(t + 0.05, 0.08); m.ijzerval(t + 0.2, 0.05); });
  m.vangst(M.hand, 0.18); m.wind(M.ruk, 0.45, 0.2); m.ijzerval(M.bouteraf + 0.28, 0.17);
  m.stoomtrein(M.trein, M.mouw - M.trein, 0.09, { van: 5, naar: 5 }); m.rails(M.trein, M.mouw - M.trein, 0.06);
  m.snij(M.trein + 0.05, 5, 0.1); m.vangst(M.wissel, 0.16); [0, 1, 2, 3, 4, 5].forEach((i) => m.wind(24.95 + i * 0.42 - 0.04, 0.22, 0.09)); m.zucht(27.2, 0.16);

  // Scène 46: mouwen, hand, wind over de heuvel, mondharmonica die ophoudt, klik, vertrek
  [0, 0.4, 0.85, 1.3].forEach((d) => m.papier(M.mouw + d, 0.16, 0.09)); m.vangst(M.ramsey + 0.05, 0.12); m.vangst(M.pet + 0.1, 0.08);
  m.gemompel(M.pan, 1.6, 0.05); m.wind(33.2, 3.0, 0.09); m.gemompel(36, 3.4, 0.05); m.mondharmonica(36.55, 0.13, { n: 4 });
  m.schakelaar(M.klik, 0.42); m.sis(M.klik + 0.15, 0.8, 0.06);
  [0, 0.75, 1.35].forEach((d) => m.stoomstoot(M.wiel + 0.05 + d, d > 0.4 ? 0.2 : 0.1, 0.5)); m.stoomstoot(42.55, 0.2, 0.5); m.ijzerkreun(42.5, 0.9, 0.06);
  m.tunnelwind(M.gat, DUUR - M.gat - 0.05, 0.13); m.verre(M.licht, 1.2, 0.2, (q) => q.stoomtrein(0, 1.2, 0.5, { van: 2, naar: 2 }));
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 147 });
  m.schrijf(uit);
}
