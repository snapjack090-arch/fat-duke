// Geluid van hoofdstuk 15. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h15.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h15.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Het walsje van Fisk op strijkers. Stil van het dichtklappende luikje tot de hotelkamer, bij de hand van de gouverneur, op zondag en bij de natte hond
  m.muziek(15, 0, M.dicht, { gain: 0.85 });
  m.muziek(15, M.hotel, M.schoenen - 0.1, { gain: 0.8, bpm: 104, klank: 'pizz' });
  m.muziek(15, M.binnen, M.hand - 0.05, { gain: 0.75, bas: 'mars' });
  m.muziek(15, M.samen, M.hond, { gain: 0.8, stiltes: [[M.zondag - 0.05, M.duw]] });

  // Scène 55: wandelen, kloppen met een buidel munten, luikje, vuist, rinkelen, twee tikken, keelschraap
  for (let t = 0.3; t < 3.9; t += 0.42) m.voetstap(t, 0.1); m.krekels(0, M.dicht, 0.03);
  M.klop.forEach((t) => { m.klop(t, 1, 0.2); m.muntje(t + 0.03, 0.06); }); m.luikje(M.luik, 0.18);
  [6.4, 6.72, 7.04].forEach((t) => m.wind(t, 0.16, 0.07)); m.geritsel(M.bloem - 0.1, 0.3, 0.1); m.munten(M.rinkel, 7, 0.17); m.luikje(M.dicht - 0.1, 0.34);
  m.krekels(M.dicht, M.hotel - M.dicht, 0.045); M.tik.forEach((t) => m.vangst(t, 0.16)); [11.2, 11.44, 11.68].forEach((t) => m.voetstap(t, 0.07)); m.keelschraap(M.schraap, 0.34);

  // Scène 56: snelle pen, vallende vellen, vellen over de vloer
  m.veer(M.hotel + 0.05, M.spijt - M.hotel - 0.1, 0.11); M.gooi.forEach((t) => { m.papier(t - 0.05, 0.13, 0.2); m.papier(t + 0.62, 0.08, 0.16); });
  m.vangst(M.hart, 0.14); m.zucht(18.05, 0.1); for (let i = 0; i < 5; i++) m.papier(M.spoor + 0.1 + i * 0.62, 0.1, 0.4);
  m.papierhout(M.citaat, 0.14); m.voetstap(22.1, 0.1); m.voetstap(22.4, 0.1); m.papier(M.jongen + 0.08, 0.16, 0.2);

  // Scène 57: voetstappen met zand, koffers, mappen, rolkaart, laarzen, klok
  for (let t = M.schoenen + 0.1; t < 26.6; t += 0.36) { m.voetstap(t, 0.13); m.ruis(t + 0.03, 0.12, 0.05, () => 5200, (x) => Math.exp(-x * 24)); }
  m.koffer(M.neer, 0.3); m.zucht(M.neer + 0.35, 0.14); [0, 0.04].forEach((d) => m.papier(M.op + 0.1 + d, 0.18, 0.16)); m.vangst(M.hand, 0.16);
  m.papierrol(M.zakt, 0.35, 0.16); m.plankval(M.zakt + 0.34, 0.12); m.krijt(31.95, 0.5, 0.07);
  m.marcheer(M.wijst + 0.3, M.ogenR - M.wijst - 0.3, 0.13); m.klokslag(M.weg, 1, 0.12); m.papier(M.weg + 0.3, 0.12, 0.25);

  // Scène 58: blikken, knik, trein op het blad, kerkklok, duwen, prikken, schudden
  m.pizz(M.ogenR + 0.4, 45, 0.3, 0.3); m.pizz(M.ogenF + 0.4, 48, 0.3, 0.3); m.vangst(M.knik + 0.15, 0.12);
  m.hout(M.land, 0.24); m.houtwieltjes(M.land + 0.05, 0.3, 0.1); m.kerkklok(M.zondag, 1, 0.26);
  [[M.duw, 0.85], [45.3, 0.8], [46.3, 0.65]].forEach(([t, d]) => m.houtwieltjes(t, d, 0.13));
  m.houtwieltjes(M.prik, 0.25, 0.14); m.houtwieltjes(M.terug - 0.25, 0.55, 0.14); m.houtwieltjes(M.ril, 0.4, 0.2); m.zucht(49.75, 0.18);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 188 });
  m.schrijf(uit);
}
