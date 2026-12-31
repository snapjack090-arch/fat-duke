// Geluid van hoofdstuk 9. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h9.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h9.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Marsje tot de jas openklapt; speeldoosje bij het kantoor en de zondag. Stil bij de onthulling en van de pot tot de kerkklok
  m.muziek(9, 0, M.open - 0.1, { gain: 0.85, bpm: 126, bas: 'mars', klank: 'klarinet', slag: 'roffel' });
  m.muziek(9, M.vrij + 0.9, DUUR - 0.4, { stiltes: [[M.kier - 0.75, M.hand], [M.land, M.kal], [M.klok - 0.05, DUUR]], gain: 0.85 });

  // Scène 32: fluitje, dribbelpasjes, marsje dat stilvalt
  M.fluit.forEach(([t, d], i) => m.fluit(t, d, i ? 0.2 : 0.24));
  [1.4, 1.75, 2.1, 2.45].forEach((t) => m.voetstap(t, 0.08, true)); m.vangst(M.ster, 0.14); m.vangst(M.pak, 0.16);
  m.dribbel(M.loop, 18, 0.14, 0.14); for (let t = M.loop; t < M.lamp; t += 0.23) m.voetstap(t, 0.1);
  m.wind(M.open - 0.05, 0.2, 0.16); m.vlagklap?.(M.open, 0.12); M.knip.forEach((t) => m.knip(t, 0.2));
  m.dribbel(M.weg, 8, 0.12, 0.172); m.fluitdeuntje(M.weg + 0.25, 0.1);

  // Scène 33: schaduw, deur, handen schudden, kaarten, trein in de pot, stilte
  m.slok(13.7, 0.08); m.deurzwaai(M.kier, 0.2);
  for (let t = M.hand + 0.24; t < M.los; t += 0.37) m.kopneer(t, 0.05);
  for (let t = M.los + 0.1; t < M.speel - 0.1; t += 0.35) m.wind(t, 0.18, 0.08);
  for (let t = M.speel; t < M.waaier - 0.1; t += 0.62) m.schudden(t, 0.5, 0.2);
  m.kaart(M.waaier, 0.3); m.schudden(M.waaier + 0.02, 0.22, 0.24); m.schudden(M.dicht, 0.2, 0.16); m.boekdicht(M.leg + 0.15, 0.12);
  m.munten(M.land, 0.3); m.hout(M.land + 0.02, 0.25); M.klop.forEach((t) => m.klop(t, 1, 0.12));
  m.uurwerk(25.9, M.grijp, 0.09); m.papierhout(M.duw + 0.02, 0.12); m.papierhout(M.duw + 0.47, 0.16); m.slok(M.slok + 0.15, 0.2);
  m.vangst(M.grijp + 0.34, 0.24); m.munten(M.til, 0.2); m.houtwieltjes(M.til + 0.05, 0.6, 0.16);

  // Scène 34: geschreeuw, kerkklok, kalender, lege kamer, vlieg, kauwen
  m.geroezemoes(M.ruzie, M.bel - M.ruzie + 0.05, 0.3); m.stilte(M.bel - 0.02, M.bel); m.kerkklok(M.bel, 2, 0.34, 1.3); m.zucht(M.zak + 0.1, 0.14);
  m.papier(M.scheur, 0.3, 0.3); m.papier(M.spiek + 0.05, 0.12, 0.3); m.klap(M.tikop + 0.03, 0.16);
  for (let t = M.leeg; t < M.deur - 0.4; t += 0.19) m.voetstap(t, 0.09); m.stoelschuif(34.9, 0.08); m.stoelschuif(35.2, 0.08); m.deurdicht(M.deur, 0.24);
  m.uurwerk(M.tijd, M.vlieg, 0.08); m.kerkklok(M.tijd + 0.1, 1, 0.12);
  m.vlieg(M.vlieg - 0.3, M.zit - M.vlieg + 0.3, 0.1); m.vlieg(40.55, 0.5, 0.16);
  m.papier(M.neem, 0.12, 0.2); m.hap(M.hap, 0.26); [0.17, 0.33].forEach((d) => m.kauw(M.hap + d, 0.16));

  // Scène 35: poetsdoek, papier recht, wijzer
  m.poets(42.3, 1.35, 0.16); m.vangst(M.speld, 0.1); m.papierhout(M.stapel, 0.14); m.papierhout(44.95, 0.12);
  m.uurwerk(M.klok + 0.05, M.tikt - 0.1, 0.08); m.wijzertik(M.tikt, 0.42); m.papier(46.75, 0.16, 0.25); m.thema(46.62, { klank: 'banjo', bpm: 170, noten: 3, gain: 0.35 });
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 108 });
  m.schrijf(uit);
}
