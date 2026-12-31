// Geluid van hoofdstuk 6. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h6.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M, STAPPEN } from './h6.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // Eén klok, veel lucht. Tijdens de getuigenis (scène 21) geen muziek; bij de lawine ook niet
  m.muziek(6, 1.5, M.bank, { stiltes: [[3.5, 6.6], [10.3, M.bank]] });
  m.muziek(6, M.vonnis, M.hoort, { gain: 0.9 });

  // Scène 19: kloppen, blazen, een hand op de schouder
  m.kaarsvuur(0, 2.4, 0.08); m.veer(0.05, 0.52, 0.3);
  M.klop.forEach((t) => m.klop(t, 1, 0.95));
  m.veer(2.6, 0.9, 0.2); m.kaarsvuur(M.licht, 3.2, 0.08); m.papier(M.licht + 0.1, 0.25, 0.3);
  m.blaas(M.blaas[0], M.blaas[1] - M.blaas[0], 0.6); m.wind(M.hand - 0.25, 0.3, 0.16); m.greep(M.hand, 0.5); m.papier(M.hand + 0.08, 0.2, 0.2);

  // Scène 20: voetstappen die te lang duren
  m.wind(M.zaal - 0.2, 0.4, 0.22); m.menigte(M.zaal + 0.1, 3.3, 0.09); m.kuch(10.62, 0.12);
  m.krak(M.deur, 0.5, 0.4); m.hout(M.deur + 0.42, 0.3);
  STAPPEN.forEach((t) => m.voetstap(t, 0.85)); m.voetstap(M.loop[1], 0.5); m.bank(M.zit + 0.02, 0.4, 0.25);

  // Scène 21: bijna stil. Alleen de bank kraakt bij elke naam
  m.potlood(M.stelling, 0.6, 0.16); m.glas(M.medaille + 0.3, 0.3); m.bank(M.op, 0.28, 0.3);
  m.bank(M.galileo + 0.1, 0.6, 0.5); m.bank(M.neer + 0.04, 0.4, 0.3); m.piepje(M.kier + 0.04, 0.2);
  m.bank(M.cleo + 0.1, 0.6, 0.5); m.boekplof(M.cleo + 0.45, 0.35); m.bank(M.laz + 0.1, 0.7, 0.5);
  m.kuch(25.45, 0.3);

  // Scène 22
  m.hamer(M.hamer, 0.95); m.papier(M.rekening, 0.4, 0.3); m.boekplof(M.rekening + 0.2, 0.45);
  M.telt.forEach((t) => m.telraam(t, 1, 0.6)); m.stempelslag(M.honderd, 0.6); m.telraam(34.85, 10, 0.5, 0.105); m.stempelslag(M.dagen, 0.7); m.winkelbel(M.dagen + 0.12, 0.35);
  for (let t = M.hoort; t < M.breekt - 0.05; t += 0.143) m.hout(t, 0.5); m.krak(M.hoort + 0.1, 0.7, 0.45);
  m.klap(M.breekt, 0.8); m.boekplof(M.breekt, 0.8); m.lawine(M.breekt, M.orde + 0.45 - M.breekt, 0.75); m.winkelbel(M.brief + 0.03, 0.6);
  m.hamer(M.orde, 0.9);
  // de laatste velletjes, dan alleen de appel
  m.papier(42.95, 0.22, 0.3); m.papier(43.35, 0.12, 0.3);
  [42.72, 42.92, 43.13, 43.36, 43.62].forEach((t, i) => m.hout(t, 0.3 - i * 0.045)); m.boekplof(M.einde - 0.02, 0.28);
  m.stem(hier + '/stem/kort', STEM, { eerste: 63 });
  m.schrijf(uit);
}
