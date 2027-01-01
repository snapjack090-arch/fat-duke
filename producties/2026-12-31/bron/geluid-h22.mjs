// Geluid van hoofdstuk 22. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h22.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h22.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Rochester en de kosten; stil rond de hamerslag. Het hoofdthema van hoofdstuk 2 keert terug als Ramsey zijn plankje ophangt,
  // en breekt af als de onbekende man binnenkomt. Daarna geen muziek meer, tot het stille slot van scène 83
  m.muziek(22, 0, M.ramsey + 0.9, { stiltes: [[M.hef, M.ramsey]], gain: 0.75 });
  m.muziek(22, M.rekening, M.alleen - 0.1, { gain: 0.7, bpm: 84, klank: 'pizz', bas: 'loop' });
  m.muziek(2, M.alleen, M.tel + 0.1, { stiltes: [[M.duw - 0.15, M.recht + 0.3]], gain: 0.9 });
  m.themabreuk(M.tel + 0.25, 6, { gain: 0.26 });
  m.muziek(22, M.podium + 0.3, M.nu - 0.1, { gain: 0.5, bpm: 56 });

  // Scène 80: stoelen, hamer, hoedbodem en briefjes
  m.houtwieltjes(0.05, 0.4, 0.1); m.horlogeklik(4.1, 0.14);
  m.hamer(M.hamer, 0.5); m.hoedbodem(M.hamer + 0.12, 0.34); m.briefjes(M.ramsey + 0.1, 3, 0.14, 0.25);

  // Scène 81: rekening, hoek om, terug, geld, plankje
  m.papier(M.rekening + 0.35, 0.2, 0.2); m.papierrol(M.rol, M.grond - M.rol, 0.24); m.klop(M.grond, 1, 0.2);
  const stap = (t0, t1, d, v) => { for (let t = t0 + d * 0.6, i = 0; t < t1; t += d, i++) m.voetstap(t, v * (i % 2 ? 0.85 : 1)); };
  stap(M.gaat, M.hoek, 0.34, 0.2); m.papier(M.hoek - 0.4, 0.1, 0.5); stap(M.terug, M.schoon, 0.34, 0.2); m.klop(M.schoon + 0.08, 2, 0.14);
  m.rol(M.schuif, M.daar - M.schuif, 0.12); m.muntzak(M.daar, 0.28); m.pizz(M.wenk, 76, 0.2, 0.25); m.munten(M.pak + 0.1, 4, 0.12);
  stap(M.alleen - 0.1, M.bij, 0.36, 0.2); m.plankje(M.hang, 0.45); m.haakje(M.hang + 0.2, 0.07, 3);
  m.voetstap(25.9, 0.2); m.voetstap(27.45, 0.2); m.krak(M.duw + 0.05, 0.28, 0.14); m.drogetik(M.recht, 0.3);

  // Scène 82: deur, schoenen, hoed, twee plankjes, haakje
  m.deurzwaai(33.1, 0.35, 0.16); M.binnen.forEach((t) => m.voetstap(t, 0.3)); m.wind(M.ruk, 0.22, 0.14);
  stap(M.loop, 36.05, 0.3, 0.26); m.klop(M.peg, 1, 0.24); stap(M.verder, M.staat, 0.3, 0.26);
  m.haakje(M.los, 0.12, 5); m.hout(M.geef, 0.16); m.papierhout(M.geef + 0.15, 0.14);
  m.plankje(M.op, 0.5); m.haakje(M.op + 0.15, 0.08, 3); m.wind(M.knik, 0.2, 0.12); m.wind(M.ruk2, 0.2, 0.1); m.uurwerk(41.4, M.podium - 0.1, 0.05);

  // Scène 83: lamp uit, stempel in de doos, deksel dicht, handen
  m.lampuit(M.uit, 0.3); m.klop(M.stempel, 1, 0.18); m.doosdicht(M.deksel, 0.26); m.wind(M.stem, 0.5, 0.08); m.wind(M.zakt, 0.7, 0.05);

  // Scène 84: de trein komt en sterft weg, daarna van de andere kant heel ver de volgende
  m.goederentrein(M.nu, 5.5, 0.3, { top: 0.42 }); m.vogels(M.nu, 6.6, 0.05);
  m.verre(M.hoorn, 0.85, 0.5, (q) => q.dieselhoorn(0, 0.7, 0.4));
  // Na regel 297 is alles echt stil, op één kwaak na
  m.stilte(69.12, DUUR);
  m.kwaak(M.kwaak, 0.17);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 281 });
  m.schrijf(uit);
}
