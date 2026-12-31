// Geluid van hoofdstuk 3. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h3.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M } from './h3.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // Stil als de passer wegvliegt, als het academielid slaapt, bij de hand van Lazarus, bij de lege beurs en vanaf het donker
  m.muziek(3, 0, M.donker, { stiltes: [[M.gooi, M.cirkel[0]], [M.medaille - 0.5, M.medaille], [23.45, M.beurs], [M.daalt[0], M.nu], [M.plafond, M.donker]] });

  // Scène 7
  m.tik(0.7, 0.08); m.tik(1.3, 0.08); m.wind(M.gooi, 0.4, 0.2); m.glas(M.valt, 0.35); m.munten(M.valt + 0.06, 3, 0.25); m.papier(M.potlood - 0.05, 0.2);
  m.potlood(M.cirkel[0], M.cirkel[1] - M.cirkel[0], 0.26); m.piepje(M.cirkel[1] + 0.03, 0.12);
  m.potlood(M.groei, 1.8, 0.14); M.naam.forEach((t) => m.hout(t, 0.35));
  m.potlood(M.bouw, 0.7, 0.2); m.hout(8.72, 0.3); M.leden.forEach((t, i) => m.bank(t, 0.14 + i * 0.02, 0.2)); m.papier(M.buigt, 0.2, 0.4); m.kuch(M.wakker, 0.25);
  m.wind(M.medaille - 0.2, 0.4, 0.22);

  // Scène 8
  m.papier(M.zak, 0.14, 0.4); m.glas(M.neus, 0.12); m.glas(M.om, 0.45); m.tik(M.om, 0.3); m.applaus(M.om + 0.08, 1.35, 0.3); m.piepje(15.4, 0.1);
  M.jaren.forEach((t, i) => { m.papier(t, 0.4, 0.14); m.hout(t, 0.25); m.winkelbel(t + 0.12, 0.3); if (i) m.boekplof(t + 0.02, 0.2 + i * 0.05); });
  m.papier(20.4, 0.2); m.papier(21.0, 0.2); m.piepje(21.75, 0.1);
  m.glas(M.neer, 0.4); m.tik(M.neer, 0.35); m.papier(M.neer, 0.2, 0.15);
  m.papier(M.wikkel - 0.1, 0.3, 0.35); m.ruis(M.wikkel + 0.22, M.recht - M.wikkel - 0.22, 0.12, () => 1900, (x) => Math.min(1, x * 20) * 0.8); m.glas(M.tik2, 0.25); m.papier(M.weg, 0.25, 0.3);
  m.wind(M.beurs - 0.2, 0.4, 0.22);

  // Scène 9
  m.valtoon(M.daalt[0] + 0.1, M.vloer - M.daalt[0] - 0.12, 0.14, 1500, 260); m.krak(M.daalt[1] + 0.05, 0.15, 0.3); m.trom(M.vloer, 0.7, 70); m.boekplof(M.vloer, 0.5);
  m.ruis(M.vloer + 0.1, 0.9, 0.05, () => 900, (x) => Math.min(1, x * 10, (0.9 - x) * 5));
  m.papier(M.beursleeg, 0.2, 0.15); m.munten(M.stuiver, 1, 0.45); m.munten(29.97, 1, 0.25); m.munten(30.1, 1, 0.16); m.druppel(M.gat, 0.22);
  m.hout(M.hangt, 0.5); m.klop(M.hangt, 1, 0.35); m.krak(M.scheef, 0.18, 0.3); m.hout(M.recht2, 0.3);
  m.valtoon(M.stijgt[0], M.plafond - M.stijgt[0], 0.09, 300, 1900); M.hoofd.forEach((t) => m.winkelbel(t, 0.32));
  m.krak(M.stijgt[1] + 0.05, 0.12, 0.25); m.klap(M.plafond, 0.3); m.papier(M.gruis - 0.12, 0.3, 0.3); m.trom(M.gruis, 0.3, 120);

  // Scène 10: alles valt stil; alleen de lage toon zwelt aan, tot het kaartje valt
  m.tik(M.donker - 0.02, 0.3);
  m.zwel(36.3, M.uit - 36.3, 0.42);
  m.papier(M.pakt, 0.14, 0.3); m.papier(M.los, 0.16, 0.25); m.papier(M.open - 0.1, 0.25, 0.3);
  m.winkelbel(M.valt5 + 0.05, 0.4);
  m.stem(hier + '/stem/kort', STEM, { eerste: 25 });
  m.schrijf(uit);
}
