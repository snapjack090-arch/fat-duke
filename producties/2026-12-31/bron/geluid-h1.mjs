// Geluid van hoofdstuk 1. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h1.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix } from '../../../assets/spoor-muziek.mjs';
import { DUUR, STEM, M } from './h1.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix(DUUR);
  // Stil om de hoek, bij de kat, als hij het blaadje bekijkt en op het eind met alleen het haakje
  m.muziek(1, 0, 47.0, { stiltes: [[12.9, 16.6], [M.haak, 21.8], [24.95, 26.5], [28.3, 29.3], [32.2, 34.2], [40.9, 42.1]], gain: 0.9 });

  // Scène 1: brand en menigte; het geroezemoes valt weg om de hoek
  m.stoomfluit(0.1, 0.5, 0.12);
  m.brand(0, 13.6, 0.12); m.geroezemoes(0, 9.1, 0.18); m.geroezemoes(9.1, 4.2, 0.2);
  m.oplaai(M.opvlam, 1, 0.5); m.trom(M.opvlam, 0.4, 60); m.menigte(M.opvlam + 0.1, 0.9, 0.3);
  m.papier(M.bied, 0.25); m.papier(M.pak, 0.25); m.hap(12.05, 0.25);
  m.wind(M.hoek, 2, 0.12);

  // Scène 2: piepend touw, haken, los, kat
  m.stoelschuif(M.gluur, 0.1, 0.2);
  for (const t of [...M.ruk, ...M.ruk2]) m.touwpiep(t, 1, 0.2);
  m.mandstoot(M.haak, 0.5);
  for (const t of M.sjor) { m.touwpiep(t, 1, 0.28); m.krak(t + 0.05, 0.25, 0.25); }
  m.tik(M.los, 0.35); m.mandstoot(M.los + 0.03, 0.4); m.ruis(M.los, 0.4, 0.2, () => 800, (x) => Math.sin((x / 0.4) * Math.PI));
  m.mandstoot(M.dorpel + 0.2, 0.35); m.piepje(25.6, 0.07);
  m.ruis(M.weg, 0.3, 0.3, (x) => 700 + 2600 * x, (x) => Math.sin((x / 0.3) * Math.PI)); m.boekplof(M.donker - 0.05, 0.4); m.tik(M.donker + 0.02, 0.2);

  // Scène 3: boek, blazen, spin en blaadje
  m.papier(26.75, 0.25, 0.3); m.boekplof(27.55, 0.3);
  m.blaas(M.blaas - 0.5, 0.35, 0.1); m.blaas(M.blaas, 0.7, 0.45); m.haakje(M.blaas + 0.45, 0.07, 3);
  for (let i = 0; i < 4; i++) m.drogetik(M.spin + i * 0.1, 0.06);
  m.geritsel(M.blad, 0.7, 0.1, 0); m.boekplof(M.houdt, 0.3);
  m.papier(M.houdt + 0.2, 0.12); m.piepje(32.28, 0.06); m.drogetik(M.neer, 0.45);

  // Scène 4: kaart, treintjes, plankjes
  m.papier(M.kaart, 0.35, 0.4);
  m.hout(M.zetR - 0.05, 0.5); m.hout(M.zetF - 0.05, 0.5); m.speelfluit(36.95, 0.16, 0.1);
  m.houtwieltjes(M.rol, M.bots - M.rol, 0.18);
  m.klop(M.bots, 1, 0.45); m.hout(M.bots, 0.6); m.hout(M.bots + 0.22, 0.25); m.speelfluit(41.5, 0.35, 0.12);
  for (let i = 0; i < 6; i++) m.tik(M.klok + i * 0.12, 0.12); m.stoombel(M.twaalf, 1, 0.25);
  for (const t of M.hangt) m.plankje(t, 0.5);
  for (const t of M.ruktaf) { m.greep(t, 0.4); m.wind(t, 0.25, 0.2); }
  m.krak(46.4, 0.55, 0.3);
  m.tik(M.val + 0.1, 0.4); m.plankje(M.val + 0.42, 0.7); m.plankje(M.val + 0.52, 0.6);
  m.haakje(47.25, 0.14, 9); m.haakje(50.45, 0.07, 3);
  for (let i = 0; i < 7; i++) m.drogetik(M.spin2 + 0.1 + i * 0.12, 0.05);
  m.drogetik(M.zit, 0.2); m.haakje(M.zit + 0.05, 0.13, 5);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 1 });
  m.schrijf(uit);
}
