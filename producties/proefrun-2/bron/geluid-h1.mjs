// Geluid van hoofdstuk 1. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h1.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M } from './h1.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // Stil na "in French" en bij haar blik na "invented yet"; stil als de hand uit het graf komt en bij de hand met de inktvingers
  m.muziek(1, 0, 43.2, { stiltes: [[6.62, 8.0], [10.95, 12.3], [28.0, 29.6], [37.0, 39.2]] });

  // Scène 1
  m.klap(0.2, 0.35); m.veer(0.25, 1.85, 0.2);
  m.papier(2.2, 0.25); m.winkelbel(M.kaartje, 0.4);
  m.wind(M.cleo - 0.4, 0.55, 0.14); m.veer(M.cleo + 0.05, 2.3, 0.2);
  m.ruis(6.05, 0.5, 0.12, () => 700, (x) => Math.sin((x / 0.5) * Math.PI)); m.boekplof(M.boek + 0.05, 0.55);
  m.hout(7.62, 0.12);
  m.bank(M.open, 0.22, 0.4); m.papier(M.open + 0.1, 0.35, 0.35); m.ruis(M.blanco, 0.8, 0.05, () => 500, (x) => 0.5 + 0.5 * Math.sin(x * 170) * Math.exp(-x));
  m.tik(11.62, 0.12);
  m.veer(12.45, 0.9, 0.18);
  m.steen(M.zoon - 0.02, 0.42, 0.22); m.piepje(M.zoon + 0.45, 0.1);
  for (let i = 0; i < 2; i++) m.hout(M.tik + 0.06 + i * 0.25, 0.3);
  m.veer(15.45, 1.4, 0.16);
  m.valtoon(M.koffer - 0.24, 0.24, 0.08, 1300, 600); m.boekdicht(M.koffer, 0.75); m.tik(M.koffer + 0.12, 0.3);
  m.valtoon(M.tas - 0.24, 0.24, 0.08, 1500, 800); m.boekplof(M.tas, 0.7);
  m.steen(M.weg, 0.4, 0.28);
  m.wind(M.zwiep1 - 0.25, 0.5, 0.3);

  // Scène 2
  m.veer(20.45, 2.2, 0.22); m.tik(M.alexUit + 0.25, 0.4); m.trom(M.alexUit + 0.25, 0.4);
  m.papier(22.8, 0.35);
  m.ruis(23.5, 0.4, 0.12, () => 700, (x) => Math.sin((x / 0.4) * Math.PI)); m.boekplof(M.alexBoek, 0.55);
  m.winkelbel(M.alexBel, 0.42);
  m.wind(M.zwiep2 - 0.25, 0.5, 0.3);
  m.papier(25.6, 0.12, 0.4); m.papier(26.2, 0.12, 0.4); m.winkelbel(M.landt, 0.42);
  m.steen(M.steen, 0.75, 0.5);
  m.ruis(M.arm, 0.16, 0.4, () => 1600, (x) => Math.exp(-x * 22)); m.trom(M.arm + 0.05, 0.6, 80); m.greep(M.pak, 0.6); m.papier(M.ruk, 0.45, 0.25);
  m.greep(M.dicht + 0.15, 0.2); m.piepje(29.85, 0.08); m.piepje(30.05, 0.08);
  m.greep(M.veer, 0.5); m.blaas(31.1, 0.25, 0.12); m.boekplof(M.op + 0.05, 0.4);
  m.veer(M.op + 0.15, 1.05, 0.3);
  M.vlieg.forEach((t, i) => { m.papier(t, 0.35, 0.22); m.winkelbel(t + 0.18, 0.4 + (i === 2 ? 0.05 : 0)); });
  m.wind(M.veeg - 0.2, 0.45, 0.25);

  // Scène 3: papier zwelt aan, klap op 27.000, dan één belletje
  m.papier(34.5, 0.25); m.telraam(M.teller, 20, 0.12, 0.112);
  m.geritsel(33.9, 2.1, 0.5); m.trom(M.vol, 0.75, 70); m.boekplof(M.vol, 0.6); m.geritsel(M.vol + 0.05, 0.7, 0.25, 0);
  m.papier(37.4, 0.4, 0.5); m.winkelbel(M.neemt + 0.06, 0.45); m.papier(M.neemt + 0.1, 0.25);
  m.papier(M.wijd, 0.2); m.hout(41.72, 0.15);
  m.papier(43.2, 0.2, 0.2); m.munten(M.munt + 0.06, 2, 0.35); m.greep(M.munt + 0.1, 0.25);
  m.pizz(44.2, 38, 0.4, 0.4);
  m.stem(hier + '/stem/kort', STEM, { eerste: 1 });
  m.schrijf(uit);
}
