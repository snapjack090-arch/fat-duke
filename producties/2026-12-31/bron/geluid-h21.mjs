// Geluid van hoofdstuk 21. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h21.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h21.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Scène 76: mars onder het tellen; twee stemmen die elkaar in de war brengen, krijt, en twee keer dezelfde fanfare
  m.muziek(21, 0, M.war, { gain: 0.7 });
  m.muziek(21, M.weer, M.pak, { gain: 0.7, bpm: 116 });
  m.tellen(0.3, M.krijt1 - 0.3, 0.07); m.tellen(0.42, M.krijt1 - 0.42, 0.06, { hoog: 1.3 });
  m.tellen(M.samen, M.war - M.samen, 0.1); m.tellen(M.samen + 0.1, M.schrik - M.samen - 0.1, 0.09, { hoog: 1.3 });
  m.tellen(M.weer + 0.1, M.krijt2 - M.weer - 0.1, 0.09, { stap: 0.15 }); m.tellen(M.weer + 0.2, M.krijt2 - M.weer - 0.2, 0.08, { hoog: 1.3, stap: 0.15 });
  m.krijt(M.k1[0], M.k1[1] - M.k1[0], 0.12); m.krijt(M.k2[0], M.k2[1] - M.k2[0], 0.12);
  m.klop(M.heel, 1, 0.16); m.hout(M.pak + 0.15, 0.14); m.hout(M.pak + 0.24, 0.12);
  m.dubbelfanfare(M.op, 0.3);
  // Scène 77: alles weg. Alleen een hoest, schoenen en een deur
  m.stilte(M.stil, M.loge);
  m.kuch(M.hoest, 0.34); m.klink(M.deur, 0.14);
  m.laarzen(M.loop + 0.05, M.na - M.loop, 0.13, { tempo: 2.2, los: 4 });
  for (const t of [M.eerst + 0.15, M.bots, M.weg, M.weg + 0.14, M.weg + 0.28, M.weg + 0.4]) m.voetstap(t, 0.22);
  m.deurdicht(M.dicht, 0.34);

  // Scène 78: papier in de wind, kool weg, goud rolt, walsje dat meeklimt en met de koers omlaag valt
  m.wind(M.blad[0] - 0.1, 2.5, 0.07); M.blad.forEach((t) => m.papier(t, 0.13, 0.2));
  m.dreiging(M.loge + 0.1, M.markt - M.loge - 0.2, 0.09);
  m.steen(M.koolweg + 0.1, 0.16, 0.3); m.klop(M.goud - 0.26, 1, 0.24); m.goudrol(M.rol, M.rolEind - M.rol, 0.22);
  m.muziek(3, M.markt, M.val, { gain: 0.7, versnel: 1.5 });
  m.glas(M.piek, 0.1); m.daling(M.val, M.plof - M.val, 0.13); m.hout(M.plof, 0.2);
  m.stro?.(M.weg2, 0.15, 0.1); m.klop(M.plons, 1, 0.5); m.glas(M.plons + 0.02, 0.22); m.kuch(37.68, 0.14);

  // Scène 79: papier heen, hand op het hart, kaarten, papier terug; daarna alleen nog het getal
  m.muziek(21, M.huur, M.mouw, { gain: 0.6, bpm: 84 });
  m.papier(M.toon - 0.15, 0.16, 0.2); m.klop(M.leg, 1, 0.22); m.papierhout(M.schuif, 0.3); m.papierhout(M.vel, 0.16);
  m.klop(M.tik + 0.08, 1, 0.16); m.klop(M.tik + 0.3, 1, 0.16); m.klop(M.hand, 1, 0.14); m.kaart(M.mouw + 0.2, 0.24);
  m.papierhout(M.terug, 0.3); m.papierhout(M.slot + 0.05, 0.24);
  m.houtwieltjes(M.pen, 0.7, 0.07); m.kaart(M.kaart, 0.24);
  m.thema(M.kaart + 0.2, { noten: 4, klank: 'kornet', gain: 0.13, bpm: 110 });
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 267 });
  m.schrijf(uit);
}
