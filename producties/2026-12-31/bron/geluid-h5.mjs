// Geluid van hoofdstuk 5. maak(uit.wav) mengt muziek, effecten en stem op de momenten M uit h5.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
import { DUUR, STEM, M } from './h5.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));

export async function maak(uit) {
  const m = new SpoorMix2(DUUR);
  // Sluipmuziek; stil bij het aas en de schuldige blik, bij de kast tot de schouders, en vanaf het kerkhof
  m.muziek(5, 0, M.graf - 0.05, { stiltes: [[M.mouw, M.boek], [M.blad - 0.05, M.kast + 0.1], [M.om, M.sluip]], gain: 0.85 });

  // Scène 17: pers, regen van aandelen, pennen, muntjes
  M.pers.forEach((t) => { m.pers(t - 0.26, 1, 0.3); m.papier(t + 0.12, 0.14, 0.2); });
  M.pers2.forEach((t, i) => { m.pers(t - 0.26, 1, 0.13); m.papier(t + 0.1, 0.1, 0.2); if (i % 2) m.boekplof(t + 0.42, 0.06); });
  M.teken.forEach((t) => { m.papier(t, 0.09, 0.12); m.veer(t + 0.13, 0.2, 0.09); });
  M.munten.forEach((t) => m.muntje(t, 0.13));
  m.kaart(10.1, 0.12); [0, 0.05, 0.1].forEach((q) => m.kaart(M.neer + q, 0.2)); m.klop(M.neer, 1, 0.2); m.munten(10.95, 4, 0.05);
  m.stoelschuif(M.weg, 0.1); [11.75, 11.95, 12.12].forEach((t) => m.voetstap(t, 0.12));
  m.pers(M.druk - 0.26, 1, 0.26); m.papier(M.pak, 0.16, 0.25); m.druppel(13.62, 0.1);
  m.voetstap(13.78, 0.2); m.stoelschuif(13.95, 0.2);
  m.papier(M.schuif, 0.22, 0.4); m.kaart(M.betrapt - 0.2, 0.3); m.druppel(M.mouw + 0.45, 0.2);
  m.druppel(16.3, 0.07); m.piepje(M.kijk + 0.05, 0.05);
  for (let i = 0; i < 4; i++) m.veer(M.boek + i * 0.5, 0.42, 0.09);
  m.papier(M.blad + 0.35, 0.06, 0.12); m.piepje(M.blad + 0.1, 0.03); m.veer(M.zet, 0.28, 0.16); m.drogetik(20.86, 0.18);

  // Scène 18: kastdeur, vlieg, schouders, sluipen, glas
  m.kastdeur(M.open - 0.1, 0.13); m.vlieg(21.95, 1.25, 0.03); m.vlieg(24.98, 0.2, 0.03);
  m.zucht(M.schouder, 0.06, 0.5);
  m.tenen(M.sluip + 0.1, 6, 0.06, 0.3); m.stokpiep(26.2, 1, 0.03);
  m.rennetjes(27.35, 1.0, 0.06); m.wind(M.glas - 0.05, 0.2, 0.08); m.haakje(M.glas + 0.05, 0.05, 2);
  m.klop(M.duw + 0.1, 1, 0.3); m.stoelschuif(M.duw + 0.2, 0.18);

  // Scène 19: estafette, dan steen, uil en krekels
  M.plek.forEach((t, i) => {
    m.wind(t, 0.2, 0.09); m.papierhout(t + 0.1, 0.12); m.wind(t + M.grijp, 0.24, 0.1); m.haakje(t + M.loep + 0.1, 0.05, 2);
    if (i === 1) { m.hout(t + 0.4, 0.14); m.hout(t + 0.62, 0.12); }
  });
  m.zucht(M.plek[2] + 0.3, 0.05, 0.5); m.piepje(M.plek[2] + 1.12, 0.05);
  m.krekels(M.graf, M.dag - M.graf, 0.026);
  M.prop.forEach((t) => m.boekplof(t, 0.12));
  m.steen(M.steen[0], M.steen[1] - M.steen[0], 0.08); m.trom(M.steen[1], 0.1, 60);
  m.papier(M.hoed, 0.05, 0.2); m.uil(37.9, 0.16);
  m.papier(M.veeg, 0.06, 0.2); m.papier(M.veeg + 0.3, 0.05, 0.2);
  m.uil(40.72, 0.24); m.papier(M.groet, 0.04, 0.2);
  m.tenen(M.af + 0.1, 5, 0.12, 0.3);

  // Scène 20: zucht, vogels, de rechter en zijn stempel
  m.vogels(M.dag, M.rechter - M.dag, 0.03); m.zucht(M.zucht, 0.08, 0.8);
  m.klop(47.2, 1, 0.14);
  M.kus.forEach((t, i) => m.inktkussen(t, i ? 0.5 : 0.36)); m.trom(M.kus[1], 0.35, 55);
  m.pauk(M.grijns + 0.2, 0.4); m.thema(M.grijns + 0.2, { wijs: 'erie', noten: 4, klank: 'tuba', bpm: 150, ladder: 'mineur', basis: 48, gain: 0.32 });
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 54 });
  m.schrijf(uit);
}
