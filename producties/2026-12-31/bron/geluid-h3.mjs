// Geluid van hoofdstuk 3. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h3.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M, POP } from './h3.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Walsje van Fisk en Gould; stil bij Gould, bij het circusorgel en de sopraan, en zodra het licht koud wordt
  m.muziek(3, 0, M.koud, { stiltes: [[M.gould - 0.15, M.wijd], [M.circus - 0.1, M.open], [M.weg, M.zij + 1.9]], gain: 0.9 });

  // Scène 9: rode lijn, sporen tegen elkaar, treintje, vangst, kool
  m.stoomfluit(0.1, 0.5, 0.1); m.houtwieltjes(2.4, 1.1, 0.12);
  m.potlood(M.rood, M.raak - M.rood, 0.1); m.klop(M.raak, 1, 0.4); m.trom(M.raak, 0.35, 60);
  m.steen(M.breed + 0.05, M.klik - M.breed - 0.05, 0.1); m.klop(M.klik, 1, 0.4);
  m.hout(M.klik + 0.35, 0.3); m.hout(M.past, 0.35); m.hout(M.past + 0.07, 0.25);
  m.houtwieltjes(M.duw, M.pak - M.duw, 0.17); m.speelfluit(M.duw + 0.1, 0.2, 0.08);
  for (const [i, q] of [0, 0.13, 0.3, 0.42].entries()) m.drogetik(M.naad + q, i < 2 ? 0.35 : 0.2);
  for (let i = 0; i < 4; i++) m.hout(M.vang + 0.12 + i * 0.24, 0.12);
  m.vangst(M.pak, 0.35); m.steen(M.kool, 0.2, 0.1); m.klop(M.kool, 1, 0.18);

  // Scène 10: rollend kooltje, kool op de lijn, schakelaar, pauk
  m.dreiging(M.gould, 4.3, 0.1);
  m.rol(M.rol, 0.8, 0.2); m.vangst(M.rol + 0.75, 0.2);
  for (const [i, q] of POP.entries()) m.klop(q + 0.08, 1, 0.16 + i * 0.012);
  m.schakelaar(M.klak, 0.45); m.wind(M.zwiep, 0.32, 0.25);
  m.pauk(M.wijd, 0.6); m.piepje(M.snor + 0.1, 0.07); m.piepje(M.snor + 0.35, 0.07);

  // Scène 11: circusorgel, doek, kantoor, sopraan, badkuip met scheepsbel
  m.circusorgel(M.circus, M.open - M.circus, 0.24); m.houtwieltjes(M.circus, 2.3, 0.1); m.rennetjes(M.circus + 0.1, M.sprong - M.circus - 0.1, 0.12);
  m.klop(M.sprong + 0.36, 1, 0.3);
  m.touwpiep(M.open - 0.05, 2, 0.1, 0.3); m.wind(M.open, 0.7, 0.18);
  m.potlood(M.teken, M.voila - M.teken - 0.3, 0.12); m.paukroffel(M.uit + 0.1, 0.8, 0.12);
  m.touwpiep(M.weg, 2, 0.12, 0.28);
  m.sopraan(M.noot, 0.26, [[0, 79, 0.6], [0.7, 76, 0.4], [1.2, 77, 0.4], [1.7, 79, 0.5]]);
  m.sopraan(M.hoog, 0.24, [[0, 88, 1.3]]);
  m.papier(M.papier, 0.3, 0.6); m.geritsel?.(M.papier + 0.2, 0.7, 0.15);
  m.wind(M.op - 0.2, 0.25, 0.15); m.vangst(M.op, 0.3);
  m.houtwieltjes(M.boot, 1.3, 0.08); m.water(M.boot, M.koud - M.boot, 0.1); m.speelfluit(M.salueer + 0.35, 0.25, 0.08);
  m.scheepsbel(M.salueer, 2, 0.28); m.scheepsbel(M.bots + 0.15, 2, 0.2); m.klop(M.bots, 1, 0.4);

  // Scène 12: orgel zakt, touw, los, papier op hout, kool
  m.schakelaar(M.koud, 0.5); m.circusorgel(M.koud - 1.1, 2.1, 0.13, { zak: 5 });
  m.dreiging(M.koud + 0.3, M.los - M.koud - 0.4, 0.26); m.trom(M.schaduw + 0.5, 0.5, 50);
  for (const q of [38.5, 39.2, 39.8, 40.4]) m.kreun(q, 0.6, 0.14);
  m.knip(M.los, 0.3); m.trom(M.los + 0.3, 0.55, 55); m.voetstap(M.los + 0.15, 0.3); m.voetstap(M.los + 0.38, 0.3);
  m.dreiging(M.loge, DUUR - M.loge - 0.1, 0.22);
  m.papier(M.loge + 0.25, 0.25); m.papierhout(M.een - 0.24, 0.45); m.papierhout(M.twee - 0.24, 0.45);
  m.klop(M.gewicht, 1, 0.6); m.trom(M.gewicht, 0.5, 55); m.steen(M.gewicht, 0.2, 0.15);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 26 });
  m.schrijf(uit);
}
