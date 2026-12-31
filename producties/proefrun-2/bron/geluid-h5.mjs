// Geluid van hoofdstuk 5. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h5.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M } from './h5.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // Steeds sneller in de machine, luchtig bij het tennis, alleen een klok bij Galileo, opjagend bij de stapels en dan niets meer
  m.muziek(5, 0, 10.14, { versnel: 1.9 });
  m.muziek(5, M.hof, M.plak, { versnel: 1.25, gain: 0.9 });
  m.muziek(5, M.aanval, M.stop, { bpm: 176, versnel: 1.35, gain: 0.95 });

  // Scène 15: stempel, veer, belletje
  M.ronde.forEach(([s, v, a, h, l], i) => {
    const k = i > 2 ? 0.75 : 1, w = s + (i ? 0.08 : 0.7);
    m.stempelslag(s, 0.95 * k); if (v - w > 0.12) m.veer(w, v - w, 0.28); m.papier(v, 0.24 * k, 0.2); m.winkelbel(a, 0.45 * k);
    m.klap(h, 0.28 * k); m.hout(h, 0.35 * k); m.papier(l - 0.04, 0.2 * k, 0.14);
  });
  m.papier(4.86, 0.12, 0.15); m.hout(M.bord + 0.1, 0.5); m.krak(M.bord + 0.2, 0.3, 0.1);
  m.papier(10.15, 0.16, 0.35); m.winkelbel(M.hoofd, 0.5);

  // Scène 16: tennis, met publiek
  m.wind(M.hof - 0.2, 0.4, 0.22); m.menigte(M.hof, 1.8, 0.08); m.glas(11.35, 0.16);
  M.slag.forEach(([a, b], i) => { m.wind(a - 0.12, 0.25, 0.16); m.tennis(a, 0.75, i % 2 === 1); m.papier(b - 0.03, 0.22, 0.14); });
  m.klap(M.plak, 0.4); m.papier(M.plak, 0.4, 0.2); m.menigte(M.plak, 0.6, 0.2, (t) => Math.exp(-t * 4)); m.applaus(M.plak + 0.05, 0.4, 0.16);

  // Scène 17: een rustige klok, die stopt als het oog opengaat
  m.wind(M.doek - 0.2, 0.4, 0.22); m.tik(M.doek + 0.2, 0.45); m.uurwerk(M.doek + 0.4, M.kier - 0.1, 0.2); m.kuch(18.5, 0.16);
  m.glas(19.0, 0.12); m.glas(19.8, 0.1); for (let t = M.zwaai + 0.1; t < 22.1; t += 0.2417) m.wind(t, 0.2, 0.1);
  m.stempelslag(M.bezwaar, 0.95); m.papier(24.45, 0.2, 0.35); m.boekplof(M.brief, 0.4); m.winkelbel(M.brief + 0.06, 0.5);
  m.piepje(M.kier + 0.02, 0.4); m.bank(M.kier + 0.14, 0.12, 0.25); m.hout(28.0, 0.12); m.hout(28.42, 0.12); m.piepje(M.betrapt, 0.12); m.greep(M.dicht + 0.05, 0.35);

  // Scène 18
  M.klap.forEach((t, i) => { m.stempelslag(t, 0.66); m.boekplof(t + 0.05, 0.26 + i * 0.04); m.papier(t + 0.06, 0.22, 0.2); });
  m.papier(32.2, 0.25, 0.35); m.boekplof(M.geeft, 0.4); m.winkelbel(M.geeft + 0.05, 0.5); m.munten(M.munt, 3, 0.35); m.wind(M.weg + 0.1, 0.4, 0.16);
  m.papier(34.85, 0.25, 0.3); m.boekplof(M.tweede, 0.4); m.winkelbel(M.tweede + 0.05, 0.5);
  m.wind(M.stop - 0.25, 0.25, 0.14); m.hout(M.neer, 0.5); m.boekplof(M.neer, 0.18);
  // Volledige stilte: tot aan regel 62 en ook erna
  m.stilte(M.stil, DUUR, 0.05);
  m.stem(hier + '/stem/kort', STEM, { eerste: 49 });
  m.schrijf(uit);
}
