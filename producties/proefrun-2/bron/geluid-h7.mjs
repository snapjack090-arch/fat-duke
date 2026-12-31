// Geluid van hoofdstuk 7. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h7.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M, STAPPEN23, STAPPEN25, PLOF, BERG } from './h7.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR), dicht = M.snede - 0.05;
  // Speeldoos bij de toren, stilte bij de celdeur, weer in de bibliotheek tot de hand valt, en zacht in de winkel tot vlak voor de vraag
  m.muziek(7, M.zoom, M.knik[1] + 0.6);
  m.muziek(7, M.bieb, M.hand, { bpm: 104, gain: 0.85 });
  m.muziek(7, 26.2, 31.6, { gain: 0.8 });

  // Scène 23: wind in een lege kamer
  m.wind(0, 8.2, 0.16);
  STAPPEN23.forEach((t) => m.voetstap(t, 0.28, true));
  M.weg.forEach((t) => m.papier(t, 0.26, 0.2)); m.papier(M.kaart, 0.14, 0.3);
  m.greep(M.pak, 0.28); m.papier(M.trek[0] + 0.12, 0.3, 0.24); m.wind(M.gooi - 0.05, 0.3, 0.16); m.greep(M.vang, 0.42); m.winkelbel(M.land, 0.45);

  // Scène 24: warme strijkers onder de speeldoos, glas dat tikt
  for (const [t, n] of [[9.7, 50], [11.3, 54], [12.4, 57], [12.4, 62]]) m.strijk(t, n, 15.2 - t, 0.08);
  m.wind(M.glas - 0.1, 0.4, 0.14); m.glas(M.glas + 0.35, 0.3); M.knik.forEach((t) => m.glas(t + 0.18, 0.45));

  // Scène 25: celdeur (de dreun valt op M.open[1]), voetstappen, een plof per boek
  m.wind(M.cel - 0.2, 0.4, 0.2); m.celdeur(M.open[1] - 1.3, 0.8);
  [M.stap[0] + 0.1, M.stap[0] + 0.45, M.stap[1]].forEach((t) => m.voetstap(t, 0.5)); m.papier(18.72, 0.14, 0.14);
  STAPPEN25.forEach((t) => m.voetstap(t, 0.32));
  PLOF.forEach((t) => m.papier(t, 0.18, 0.14)); BERG.forEach((t, i) => m.boekplof(t, 0.4 + i * 0.035));
  m.stempelslag(M.drie, 0.5); m.stempelslag(M.vier, 0.55);
  m.wind(M.hand - 0.22, 0.25, 0.16); m.greep(M.hand, 0.6); m.boekplof(M.hand + 0.05, 0.3);

  m.wind(M.winkel - 0.2, 0.4, 0.2); m.krak(M.deur[0], 0.45, 0.25); m.winkelbel(M.deur[0] + 0.08, 0.6); m.winkelbel(M.deur[0] + 0.32, 0.35);
  m.hout(M.recht, 0.4); m.boekplof(M.om + 0.18, 0.4); m.hout(M.weer, 0.4); m.boekplof(M.leg, 0.45);
  // Volledige stilte, van de snede tot het kaartje hangt. Precies zoals in hoofdstuk 5
  m.stilte(dicht, M.slot, 0.15);

  // Scène 26: belletje, stilte, dicht
  m.winkelbel(M.hang, 0.5);
  m.boekdicht(M.zwart - 0.02, 1);
  m.stem(hier + '/stem/kort', STEM, { eerste: 77 });
  m.schrijf(uit);
}
