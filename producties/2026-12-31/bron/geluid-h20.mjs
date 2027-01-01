// Geluid van hoofdstuk 20. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h20.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h20.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Muziek valt weg als Ramsey inschenkt, als de hoed landt, bij de kuch van de makelaar en als het bureau zakt
  m.muziek(20, 0, M.glas, { gain: 0.75 });
  m.muziek(20, M.nieuw, M.graai, { gain: 0.75 });
  m.muziek(20, M.boven, M.pak + 0.9, { gain: 0.75 });
  m.muziek(20, M.wint, M.samen - 0.05, { gain: 0.8 });

  // Scène 73: tikken, boeien, klok, bel, stoelen op de tel, wandelen, water, zes zachte stempels, slok
  m.houtwieltjes(0.05, 0.4, 0.1); m.uurwerk(1.4, M.noon - 0.1, 0.05);
  M.tik.forEach((t) => m.klop(t, 1, 0.16)); m.horlogeklik(M.kwart, 0.2); m.boeien(M.boei, 0.22);
  m.klokslag(M.noon, 3, 0.16, 0.6); m.handbel(M.noon + 0.05, 0.14);
  M.op.forEach((t) => { m.stoelschuif(t - 0.12, 0.12, 0.2); m.voetstap(t + 0.12, 0.2); });
  for (let t = M.wandel + 0.1; t < 10.45; t += 0.43) m.voetstap(t, 0.18);
  m.inschenken(M.giet + 0.08, M.vol - M.giet - 0.1, 0.2); m.kopneer(M.vol + 0.45, 0.16);
  M.veto.forEach((t) => m.stempelslag(t, 0.14)); m.slok(M.slok + 0.05, 0.3); m.kopneer(M.neer, 0.24);

  // Scène 74: binnenkomst, bijbel open en dicht, stro, briefjes, treintje
  for (let t = M.nieuw + 0.1, i = 0; t < 19.2; t += 0.22, i++) m.voetstap(t, i % 2 ? 0.14 : 0.18);
  m.papier(M.bijbel, 0.12, 0.2); m.boekdicht(M.weg, 0.4); m.pizz(M.ziet, 76, 0.2, 0.25);
  m.stro(M.graai - 0.02, 0.35, 0.24); m.wind(M.graai + 0.06, 0.3, 0.06); m.stro(M.landt, 0.18, 0.28); m.klop(M.landt, 1, 0.3);
  M.val.forEach((t) => m.briefjes(t + 0.1, 1, 0.16)); m.houtwieltjes(M.trein, M.sprong - M.trein, 0.2);
  m.stro(M.erin, 0.3, 0.3); m.hout(M.erin + 0.02, 0.26); m.houtwieltjes(M.erin + 0.1, 0.5, 0.06); m.zucht(28.72, 0.16, 0.5);

  // Scène 75: plof, kuch, sleutels, briefjes, tweede bel, twee briefjes tegelijk, het bureau zakt op de stapel
  m.papier(M.pak + 0.3, 0.14, 0.4); m.plof(M.plof, 0.42); m.stro(M.plof + 0.03, 0.4, 0.2); m.kreun(M.plof + 0.12, 0.5, 0.12);
  m.kuch(M.kuch, 0.36); m.papier(M.wijst, 0.1, 0.12); m.klop(M.zelf + 0.05, 1, 0.12); m.sleutels(M.fluit, 7, 0.14);
  M.nog.forEach((t) => m.briefjes(t + 0.2, 1, 0.16)); m.handbel(M.bel, 0.24, 1.12); m.briefjes(M.groen[0] + 0.2, 1, 0.16);
  m.briefjes(M.samen - 0.05, 2, 0.24, 0.04); m.kreun(M.samen + 0.08, 0.5, 0.26);
  m.plof(M.zakt, 0.5); m.geritsel(M.zakt + 0.12, 0.5, 0.18); m.kreun(M.terug - 0.15, 0.35, 0.12); m.slok(M.proost, 0.24);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 255 });
  m.schrijf(uit);
}
