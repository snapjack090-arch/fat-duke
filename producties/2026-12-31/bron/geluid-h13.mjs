// Geluid van hoofdstuk 13. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h13.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h13.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Traag treinritme tot de laatste man is uitgestapt. Daarna geen muziek meer
  m.muziek(13, 0, M.stil - 0.25, { stiltes: [[M.tunnel, M.uit], [M.klop[1] - 0.2, M.boven]], gain: 0.8 });

  // Scène 47: tsjoeken, echo in de tunnel, hamer op ijzer
  m.stoomtrein(0, M.tunnel, 0.18, { van: 1.5, naar: 1.5 }); for (let t = 0.3; t < M.tunnel; t += 0.43) m.voetstap(t, 0.07);
  m.apart((q) => { q.stoomtrein(0, M.uit - M.tunnel, 0.22, { van: 1.6, naar: 1.6 }); q.echo(0, M.uit - M.tunnel); }, M.tunnel, 2.6, 0.8); m.tunnelwind(M.tunnel, M.uit - M.tunnel, 0.1); m.schakelaar(M.tunnel + 0.24, 0.12);
  m.stoomtrein(M.uit, M.rail - M.uit, 0.16, { van: 1.6, naar: 1.2 }); m.sis(M.rail + 0.05, 0.8, 0.08); m.laarzen(M.rail + 0.3, 1.6, 0.06, { gras: true, tempo: 2 });
  m.ijzerval(M.leg, 0.09); m.hamerijzer(M.klop[0], 1, 0.09); m.hamerijzer(M.klop[1], 2, 0.3, M.klop[2] - M.klop[1]); m.laarzen(M.terug, 0.55, 0.09, { gras: true });

  // Scène 48: twee fluiten, slippende wielen, laarzen in het gras
  m.verre(M.boven, 1.4, 0.55, (q) => q.stoomtrein(0, 1.4, 0.4, { van: 2, naar: 2 })); m.stoomfluit(M.boven + 0.02, 0.5, 0.13); m.stoomfluit(M.spring - 0.2, 0.35, 0.16); m.stoomtrein(M.neus, M.spring - M.neus, 0.13, { van: 2, naar: 2 });
  m.vangst(M.af, 0.14); for (let t = 14.1; t < 14.95; t += 0.19) m.voetstap(t, 0.11); m.stoomtrein(M.af, M.cabine - M.af, 0.08, { van: 1.8, naar: 1.8 });
  for (let t = 14.95; t < M.cabine; t += 0.36) m.wind(t, 0.22, 0.05); m.stoomfluit(M.cabine - 0.2, 0.3, 0.16);
  m.wisselklap(M.cabine + 0.3, 0.12); m.ijzerkreun(M.cabine + 0.45, 0.9, 0.07); m.wielslip(M.slip, M.ramenE - M.slip, 0.12);
  m.slok(M.ramenE + 0.5, 0.07); m.slok(M.ramenR + 0.5, 0.07); m.laarzen(M.ramenE + 0.75, M.breed + 1.2 - M.ramenE - 0.75, 0.09, { gras: true, tempo: 2.4 });

  // Scène 49: de treinen komen, en dan helemaal niets
  m.stoomtrein(M.breed, M.stil - M.breed - 0.15, 0.13, { van: 1.7, naar: 1.2 }); m.vangst(28.35, 0.12);
  m.stilte(M.stil, M.raak, 0.35); // niets tot de bons
  m.bons(M.raak, 0.58); m.ijzerkreun(M.kantel, 0.35, 0.05); m.glasbreuk(M.lamp, 0.2); m.glasbreuk(M.lamp2, 0.08);
  M.buig.forEach((t) => m.klap(t, 0.07)); M.zak.slice(0, 2).forEach((t) => m.ijzerkreun(t, 0.4, 0.07)); m.plof(M.zak[2] + 0.2, 0.14); m.sis(M.zak[2] + 0.35, 1.3, 0.07);
  m.vangst(M.dop, 0.12); m.draaiuit(M.stuit, M.om - M.stuit, 0.14);

  // Scène 50: om, stilte met krekels, en één laars
  m.hout(M.om, 0.16); m.krekels(M.om + 0.7, DUUR - M.om - 0.8, 0.025);
  [0.2, 0.55, 0.75].forEach((d) => m.vangst(M.stokken + d + 0.12, 0.07)); m.zwarestap(M.stap, 0.42); m.draaiuit(M.stap + 0.03, 0.55, 0.08); m.laarzen(M.mee, 0.4, 0.14, { gras: true });
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 160 });
  m.schrijf(uit);
}
