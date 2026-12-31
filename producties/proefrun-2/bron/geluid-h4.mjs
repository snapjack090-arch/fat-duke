// Geluid van hoofdstuk 4. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h4.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VrainMix } from '../../../assets/vrain-muziek.mjs';
import { DUUR, STEM, M } from './h4.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));

export function maak(uit) {
  const m = new VrainMix(DUUR);
  // De mars zwijgt bij de greep, bij "a Frenchman" (alleen trom) en stopt als de criticus opstaat. Daarna alleen effecten, een speeldoosje bij het kind, en stilte op de zolder
  m.muziek(4, 0, M.op, { stiltes: [[M.greep, M.wand], [M.dropt, M.buiten], [M.legt - 0.1, M.doek], [M.juich - 0.05, M.op]] });

  // Scène 11
  m.tik(M.licht, 0.35); m.menigte(0, 1.0, 0.05); m.wind(M.duik[0], 0.65, 0.16);
  m.papier(M.blad, 0.2, 0.3); m.wind(M.omhoog, 0.4, 0.22); [0, 0.16, 0.32].forEach((d) => m.krak(M.wiebel + d, 0.1, 0.18)); m.tik(M.valt - 0.02, 0.4);
  m.valtoon(M.valt, M.greep - M.valt - 0.02, 0.17, 1700, 330); m.greep(M.greep, 0.7); m.klap(M.greep, 0.3);
  m.wind(M.weg + 0.1, 0.5, 0.22); m.boekplof(M.leeg + 0.1, 0.3); m.piepje(M.leeg + 0.02, 0.1);
  m.wind(M.wand - 0.2, 0.4, 0.22); M.naam.forEach((t) => { m.tik(t, 0.3); m.hout(t + 0.06, 0.4); });
  M.post.forEach(([, , t]) => { m.papier(t, 0.22, 0.4); m.hout(t + 0.5, 0.2); });
  m.valtoon(M.dropt, M.vangt - M.dropt - 0.02, 0.15, 1700, 520); m.greep(M.vangt, 0.65); m.wind(M.mis - 0.15, 0.25, 0.2); m.krak(M.mis + 0.05, 0.15, 0.2);
  // plechtige trom
  for (let i = 0; i < 7; i++) m.roffeltje(M.fransman - 0.32 + i * 0.045, 0.05 + i * 0.022);
  m.trom(M.fransman, 0.85, 80); [0, 0.13, 0.26].forEach((d) => m.roffeltje(M.fransman + 0.75 + d, 0.22)); m.trom(M.rozet, 0.8, 80); m.piepje(M.rozet, 0.14);

  // Scène 12
  m.wind(M.buiten - 0.2, 0.4, 0.22); for (let t = M.buiten + 0.16; t < M.zaal - 0.1; t += 0.3226) m.voetstap(t, 0.24);
  m.menigte(M.zaal, 1.3, 0.12); m.kuch(19.05, 0.3); m.boekplof(M.legt, 0.6); m.papier(M.legt, 0.2, 0.2);
  m.bank(M.buigt, 0.45, 0.5); m.bank(M.buigt + 0.05, 0.3, 0.35); m.klop(M.buigt + 0.2, 1, 0.3);
  m.tik(M.doek, 0.35); m.wind(M.lint, 0.45, 0.24); m.papier(M.strik - 0.05, 0.3, 0.2); m.piepje(M.strik, 0.15); m.papier(M.kaart - 0.12, 0.2, 0.2); m.winkelbel(M.kaart, 0.4);
  m.fanfare(M.juich + 0.02, 0.5, 1); m.applaus(M.juich, 0.85, 0.26);

  // Scène 13
  m.bank(M.op + 0.1, 0.3, 0.5); M.ruk.forEach((t) => m.hout(t, 0.4)); m.papier(M.leg - 0.02, 0.3, 0.22); m.glas(28.5, 0.16); m.glas(28.95, 0.16);
  m.stempelslag(M.stempel, 0.95); m.papier(M.stempelweg, 0.16, 0.2);
  m.papier(M.blader, 0.25, 0.35); m.piepje(M.schrik, 0.12); m.bank(M.schrik + 0.28, 0.2, 0.3); m.wind(M.wijst - 0.1, 0.25, 0.16); m.kuch(32.25, 0.16);
  m.tik(M.aan, 0.55); m.tik(M.aan + 0.03, 0.3); m.piepje(34.2, 0.08); m.piepje(34.5, 0.08); m.valtoon(M.zakt - 0.04, 0.2, 0.12, 900, 380); m.boekplof(M.zakt + 0.14, 0.35); m.piepje(M.duwt + 0.1, 0.14);
  m.thema(M.heelal + 0.12, { basis: 62, ladder: 'majeur', bpm: 104, klank: 'speeldoos', gain: 0.32 });
  m.hap(M.hap, 0.95); m.papier(M.hap + 0.03, 0.14, 0.12); [0.3, 0.48, 0.63].forEach((d) => m.kauw(M.hap + d, 0.2));
  [0, 1, 2, 3].forEach((i) => { m.hout(M.val + 0.36 + i * 0.05, 0.45); m.boekplof(M.val + 0.37 + i * 0.05, 0.3); });

  // Scène 14: stilte, papier, de veer, één druppel
  m.papier(M.neer + 0.2, 0.2, 0.35); m.wind(M.pakt - 0.05, 0.3, 0.12); m.glas(M.dip + 0.02, 0.12); m.glas(M.uit + 0.05, 0.1);
  m.druppel(M.drup, 0.6);
  m.stem(hier + '/stem/kort', STEM, { eerste: 36 });
  m.schrijf(uit);
}
