// Geluid van hoofdstuk 2. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h2.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix } from '../../../assets/spoor-muziek.mjs';
import { DUUR, STEM, M } from './h2.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix(DUUR);
  // Stil bij het rechthangen, tijdens de vier seconden, onder de stempels, bij het gesprek met zichzelf en zodra de schaduw valt
  m.muziek(2, 0, M.schaduw + 0.1, { stiltes: [[M.duw - 0.35, M.trots + 0.1], [M.start - 0.25, M.klaar + 0.1], [M.slag[0] - 0.4, M.bureau + 0.1], [42.35, M.dorp]], gain: 0.9 });
  const stap = (t0, t1, n, v) => { for (let i = 0; i < n; i++) m.voetstap(t0 + ((i + 0.75) / n) * (t1 - t0), v * (i % 2 ? 0.85 : 1)); };

  // Scène 5: lopen, ophangen, een stap terug, een millimeter rechter
  m.stoomfluit(0.1, 0.5, 0.1);
  stap(M.in, M.bij, 4, 0.22);
  m.plankje(M.hang, 0.5); m.haakje(M.hang + 0.25, 0.08, 4);
  m.voetstap(M.terug + 0.5, 0.25); m.voetstap(M.weer + 0.5, 0.25);
  m.krak(M.duw + 0.08, 0.28, 0.14); m.drogetik(M.recht, 0.3);
  m.piepje(11.2, 0.05);

  // Scène 6: kool, kachels, potlood, stopwatch
  m.papier(M.kaart, 0.35, 0.4);
  m.klop(M.kool, 1, 0.35); m.steen(M.kool, 0.25, 0.12);
  for (const t of [M.kachel, M.kachel2]) { m.klop(t, 1, 0.3); m.haakje(t + 0.02, 0.1, 2); }
  for (let i = 0; i < 12; i++) m.drogetik(M.ril + i * 0.1, 0.05 + 0.03 * (i % 2));
  for (const t of [M.tikA, M.tikB, M.grens]) m.drogetik(t, 0.35);
  m.potlood(M.grens + 0.1, 0.65, 0.07);
  m.wind(M.horloge - 0.35, 0.35, 0.15); m.tik(M.horloge, 0.12);
  m.stopwatch(M.start, 0.5); m.potlood(M.start + 0.08, M.klaar - M.start - 0.1, 0.16);
  for (let i = 1; i < 16; i++) m.drogetik(M.start + i * 0.25, i % 4 ? 0.07 : 0.2);
  m.stopwatch(M.klaar, 0.6); m.tik(M.klaar, 0.25); m.oplaai(M.klaar + 0.1, 0.6, 0.25);

  // Scène 7: het parlement, acht wetten, zes stempels
  stap(M.staat, 29.95, 3, 0.2); m.papier(M.vraag, 0.25);
  for (const t of M.wet) m.papier(t - 0.03, 0.22, 0.14);
  m.geroezemoes(M.aan, 1.9, 0.1); m.houtwieltjes(M.rij, 0.85, 0.12);
  M.slag.forEach((t, i) => {
    if (M.goed.includes(i)) { m.drogetik(t, 0.35); m.piepje(t + 0.08, 0.07); } else { m.stempelslag(t, i === 7 ? 0.75 : 0.5); if (i === 7) m.trom(t, 0.5, 60); }
    if (i < 7) m.papier(t + 0.18, 0.18, 0.22);
  });

  // Het bureau: drie bordjes, vijf stappen, advies en rekening
  m.potlood(39.05, 0.85, 0.06);
  for (const t of M.bord) { m.hout(t, 0.35); m.hout(t + 0.07, 0.2); }
  m.munten(M.bord[1] + 0.12, 4, 0.12); m.papier(M.bord[2] + 0.05, 0.22);
  m.stoelschuif(M.op - 0.08, 0.14, 0.25); stap(M.loop, M.daar, 5, 0.28);
  m.stoelschuif(M.zit - 0.05, 0.14, 0.22); m.boekplof(M.zit + 0.1, 0.2);
  for (let i = 0; i < 3; i++) m.drogetik(M.advies + 0.17 + i * 0.35, 0.22);
  m.kuch(M.advies + 1.0, 0.16); m.piepje(M.luister + 0.12, 0.06);
  m.papier(M.reken, 0.35, 0.3); m.drogetik(M.reken + 0.32, 0.3);

  // Scène 8: aandelen, lint, trein, schaduw
  for (const t of M.geef) m.papier(t - 0.05, 0.25, 0.2);
  m.geroezemoes(M.dorp, 5.6, 0.1); m.wind(M.geef[3] + 0.05, 0.3, 0.2);
  m.knip(55.1, 0.12); m.knip(M.knip - 0.12, 0.5);
  m.gejuich(M.knip + 0.15, 2.0, 0.3); m.stoomfluit(M.rijdt, 1.1, 0.26);
  m.stoomtrein(M.rijdt + 0.1, M.na - M.rijdt + 0.3, 0.26, { van: 2.5, naar: 7 }); m.stoombel(M.mee, 2, 0.12);
  m.gejuich(M.mee + 0.2, 2.8, 0.2); m.stoomfluit(M.na + 0.1, 0.7, 0.08);
  m.dreiging(M.schaduw + 0.2, DUUR - M.schaduw - 0.25, 0.34); m.wind(61, DUUR - 61, 0.12);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 13 });
  m.schrijf(uit);
}
