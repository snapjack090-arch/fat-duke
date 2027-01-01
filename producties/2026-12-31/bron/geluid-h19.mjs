// Geluid van hoofdstuk 19. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h19.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h19.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // 's Nachts zacht, aan de ontbijttafel lomp, op straat een mars, en in het kantoor alleen nog de klok
  m.muziek(19, 0, M.dicht, { gain: 0.65 });
  m.muziek(19, M.ontbijt, M.kijk, { gain: 0.7, bpm: 116 });
  m.muziek(19, M.mars, M.stem, { gain: 0.75, bpm: 116, bas: 'mars' });
  m.cello(M.bureau, M.klok - M.bureau, 0.13, [38, 36, 34]);

  // Scène 69: brand ver weg, touw, mand op de vensterbank, drie boeken op hout, blaadje, kastdeuren
  m.brand(0, M.kast, 0.03); M.ruk.forEach((t) => m.touwpiep(t, 1, 0.13));
  m.mandstoot(M.vang, 0.3); for (let t = 2.6; t < 3.8; t += 0.42) m.voetstap(t, 0.1);
  M.zet.forEach((t) => { m.boekplof(t, 0.34); m.hout(t + 0.02, 0.1); });
  m.poets(M.veeg, 0.2, 0.1); m.kastdeur(M.ontbijt - 0.14, 0.2);

  // Scène 70: lepels op eitjes, smakken, één ei in zijn geheel, vallend zilver, laars, tellen
  m.ontbijt(M.ontbijt, M.onder - M.ontbijt, 0.09); M.tik.forEach((t) => m.eierlepel(t, 1, 0.16));
  m.hap(M.slik, 0.18); m.smak(M.slik + 0.25, 3, 0.14);
  m.ontbijt(M.onder, M.lepel - M.onder, 0.04); m.glas(M.lepel + 0.28, 0.22); m.glas(M.lepel + 0.45, 0.12); m.zwarestap(M.laars, 0.28);
  m.lepels(M.tel + 0.1, 7, 0.13, 0.16); m.kuch(20.42, 0.2); m.lepels(M.opnieuw, 7, 0.16, 0.1);

  // Scène 71: ongelijke mars met een blote voet, briefjes, tromgeroffel van niets: twee stemmen
  m.ongelijk(M.mars, M.stop - M.mars, 0.16); [22.1, 23.2, 24.3, 25.3].forEach((t) => m.blotevoet(t, 0.14));
  m.zwarestap(M.stop, 0.2); M.trek.forEach((t) => m.papier(t - 0.1, 0.13, 0.18)); m.papier(M.stem + 0.05, 0.12, 0.16); m.keelschraap(28.3, 0.16);

  // Scène 72: volle kamer, horloge, klok die steeds harder tikt en dan stilvalt
  m.geroezemoes(M.kamer, M.bureau - M.kamer, 0.05);
  m.aftellen(M.kamer, M.zweef, { van: 0.05, naar: 0.34, snel: 2.4 });
  m.wijzertik(M.spring, 0.3); m.stro(M.hoed, 0.1); m.druppel(M.zweet + 0.1, 0.12); m.wijzertik(37.0, 0.3);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 243 });
  m.schrijf(uit);
}
