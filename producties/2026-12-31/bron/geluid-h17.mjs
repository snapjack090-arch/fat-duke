// Geluid van hoofdstuk 17. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h17.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M, BPM, tel } from './h17.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // De muziek loopt gelijk met de metronoom; bij de sterren zwevende tonen; na de kuch en in het donker bijna niets
  m.muziek(17, 0, M.horloges, { gain: 0.75, bpm: BPM });
  m.muziek(17, M.horloges, M.binnen, { gain: 0.8 });
  m.sterren(M.binnen, M.terug - M.binnen + 0.5, 0.12);
  m.muziek(17, M.terug, M.ring, { gain: 0.8 });
  m.muziek(17, M.karton, M.kuch - 0.1, { gain: 0.7 });
  m.muziek(17, M.zaal, M.coul, { gain: 0.7, bpm: 104 });
  m.cello(M.coul, M.licht - M.coul - 0.15, 0.16, [38, 36, 34]);
  m.muziek(17, M.licht + 0.1, DUUR, { gain: 0.8 });

  // Scène 63: metronoom, decorstukken aan touwen, trekken, schrijven, stappen op de tel
  m.metronoom(tel(4), M.horloges, 0.13, BPM);
  m.touwpiep(M.klok, 2); m.hout(M.klok + 0.42, 0.18); m.klokslag?.(M.noon, 1, 0.14); m.papierklap(M.blad, 0.16);
  M.ruk.forEach((t) => m.kreun?.(t, 0.3, 0.1)); m.papierhout(M.los, 0.14); m.houtwieltjes(M.los + 0.05, 0.6, 0.16);
  m.veer(M.schrijf + 0.05, 0.9, 0.08); m.papier(8.52, 0.16, 0.4); m.veer(9.05, 0.4, 0.08); m.klop(M.punt, 1, 0.12); m.wind(M.op - 0.1, 0.25, 0.06);
  m.krijt(M.boven, 0.45, 0.07); m.voetstap(M.op1, 0.22); m.stoelschuif(M.zit2, 0.1, 0.2); m.voetstap(M.zit2, 0.2); m.papier(M.hand3, 0.12, 0.14); m.wrijf?.(M.duw, M.goed - M.duw, 0.1); m.stoelschuif(M.duw, 0.07, M.goed - M.duw); m.voetstap(M.goed, 0.22);

  // Scène 64: tikken door elkaar, rennen, horloge erin, één ster, één klik, één kuch
  [0, 0.13, 0.29, 0.41].forEach((d, i) => m.uurwerk(M.horloges + d, M.koepel - 0.1, 0.035 + i * 0.006));
  m.rennetjes(M.ren0, M.koepel - M.ren0, 0.16); m.rennetjes(M.koepel, M.knie - M.koepel, 0.13); m.vangst(M.knie, 0.14); m.horlogeklik(M.ster, 0.12);
  m.rennetjes(M.terug, M.stolp - M.terug, 0.12); m.kopneer?.(M.stolp + 0.08, 0.16); m.uurwerk(M.sec0, M.sec15, 0.08); m.klop(M.sec15, 1, 0.14);
  m.horlogeklik(M.klik, 0.5); M.stem.forEach((t) => m.papier(t, 0.1, 0.12)); m.kuch(M.kuch, 0.32);

  // Scène 65: script dicht, briefje, kapstok, koord, licht, knokkels, handen
  m.boekdicht(M.dicht, 0.2); m.papier(M.pak + 0.15, 0.2, 0.3); m.papier(M.vinger - 0.08, 0.12, 0.16); m.wind(M.mee - 0.15, 0.25, 0.05);
  m.papier(M.haak, 0.13, 0.3); m.hout(M.hangt, 0.16); m.hout(M.steekt, 0.2); m.pizz(M.steekt + 0.04, 74, 0.2, 0.16);
  m.schakelaar(M.licht, 0.45); M.knok.forEach((t, i) => m.knokkels(t - 0.08, i ? 3 : 5, 0.3)); M.hand.forEach((t, i) => m.pizz(t, 62 + [0, 3, 5, 7][i], 0.2, 0.2));
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 217 });
  m.schrijf(uit);
}
