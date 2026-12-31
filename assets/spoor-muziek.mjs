// Muziek en effecten voor de video over de spoorwegoorlog. Alles is zelf gesynthetiseerd, dus zonder licentie van anderen.
// Gebruik: const m = new SpoorMix(DUUR); m.muziek(1, 0, DUUR, { stiltes: [[a, b]] }); m.fluit(3.2); m.stem(...); m.schrijf(uit)
// Alle effecten uit geluid.mjs en vrain-muziek.mjs werken ook (stempelslag, papier, potlood, geritsel, menigte, knetter, voetstap ...).
import { SR } from './geluid.mjs';
import { VrainMix } from './vrain-muziek.mjs';

const hz = (n) => 440 * 2 ** ((n - 69) / 12);
let zaadje = 23;
const ruis1 = () => ((zaadje = (zaadje * 16807) % 2147483647) / 2147483647) * 2 - 1;
// Hoofdthema "klein en trots": gepunteerd marsje dat zijn borst vooruit steekt. [begin in tellen, lengte, toontrap]; 0 = grondtoon
export const THEMA = [[0, 0.7, -3], [0.75, 0.22, -3], [1, 0.95, 0], [2, 0.7, 0], [2.75, 0.22, 1], [3, 0.95, 2], [4, 1.4, 4], [5.5, 0.45, 5], [6, 0.45, 4], [6.5, 0.45, 2], [7, 0.9, 0]];
// Thema van Fisk en Gould: zelfgenoegzaam glijdend walsje dat te breed uithaalt
export const ERIE = [[0, 0.95, 4], [1, 0.45, 3.5], [1.5, 0.45, 4], [2, 0.9, 6], [3, 1.9, 5], [5, 0.9, 2], [6, 0.95, 4], [7, 0.45, 3], [7.5, 0.45, 2], [8, 0.9, 1], [9, 2.4, 0]];
const LADDER = { majeur: [0, 2, 4, 5, 7, 9, 11], mineur: [0, 2, 3, 5, 7, 8, 10] };
const trap = (basis, ladder, d) => (d === 3.5 ? basis + 6 : basis + LADDER[ladder][((d % 7) + 7) % 7] + 12 * Math.floor(d / 7));
// Per hoofdstuk: grondtoon (MIDI), ladder, tempo, melodieklank, begeleiding (mars, loop, wals, liggend, trein), slagwerk, melodie (thema of erie)
export const STEMMING = {
  1: { basis: 62, ladder: 'mineur', bpm: 80, klank: 'klarinet', bas: 'liggend', akkoord: [0, 5, 3, 4], slag: '' }, // nacht en brand: het thema fluistert
  2: { basis: 65, ladder: 'majeur', bpm: 100, klank: 'kornet', bas: 'mars', akkoord: [0, 3, 4, 0], slag: 'roffel' }, // klein en trots, voluit
  3: { basis: 60, ladder: 'majeur', bpm: 138, klank: 'klarinet', bas: 'wals', akkoord: [0, 4, 3, 4], slag: 'circus', wijs: 'erie' }, // het operahuis
  4: { basis: 62, ladder: 'mineur', bpm: 126, klank: 'banjo', bas: 'loop', akkoord: [0, 0, 3, 4], slag: 'tikker' }, // stemmen te koop
  5: { basis: 57, ladder: 'mineur', bpm: 96, klank: 'pizz', bas: 'loop', akkoord: [0, 5, 3, 4], slag: 'tikker' }, // sluipen met de boeken
  6: { basis: 62, ladder: 'mineur', bpm: 120, klank: 'hoorn', bas: 'mars', akkoord: [0, 0, 3, 4], slag: 'roffel' }, // stempelduel
  7: { basis: 57, ladder: 'mineur', bpm: 66, klank: 'klok', bas: 'liggend', akkoord: [0, 3, 5, 4], slag: '' }, // de klok van half tien
  8: { basis: 60, ladder: 'mineur', bpm: 76, klank: 'banjo', bas: 'trein', akkoord: [0, 0, 5, 4], slag: '' }, // western aan de tafel
  9: { basis: 65, ladder: 'majeur', bpm: 72, klank: 'speeldoos', bas: 'wals', akkoord: [0, 3, 4, 0], slag: '' }, // zondag
  10: { basis: 62, ladder: 'mineur', bpm: 144, klank: 'kornet', bas: 'trein', akkoord: [0, 0, 3, 4], slag: 'tsjoek' }, // achtervolging
  11: { basis: 57, ladder: 'mineur', bpm: 60, klank: 'klarinet', bas: 'liggend', akkoord: [0, 5, 3, 0], slag: '' }, // hinderlaag
  12: { basis: 62, ladder: 'majeur', bpm: 70, klank: 'harmonium', bas: 'liggend', akkoord: [0, 3, 0, 4], slag: '' }, // avondlicht op de heuvel
  13: { basis: 55, ladder: 'mineur', bpm: 64, klank: 'hoorn', bas: 'trein', akkoord: [0, 0, 0, 5], slag: 'tsjoek' }, // twee trage treinen
  14: { basis: 62, ladder: 'mineur', bpm: 132, klank: 'kornet', bas: 'mars', akkoord: [0, 5, 3, 4], slag: 'roffel' }, // de vechtpartij
  15: { basis: 60, ladder: 'mineur', bpm: 88, klank: 'strijk', bas: 'loop', akkoord: [0, 3, 4, 0], slag: '', wijs: 'erie' }, // de gouverneur
  16: { basis: 57, ladder: 'mineur', bpm: 84, klank: 'pizz', bas: 'loop', akkoord: [0, 5, 3, 4], slag: 'tikker' }, // veertig jaar
  17: { basis: 62, ladder: 'mineur', bpm: 116, klank: 'pizz', bas: 'loop', akkoord: [0, 0, 5, 4], slag: 'uurwerk' }, // het plan
  18: { basis: 65, ladder: 'majeur', bpm: 108, klank: 'speeldoos', bas: 'wals', akkoord: [0, 5, 3, 4], slag: '' }, // de roeiboot
  19: { basis: 62, ladder: 'mineur', bpm: 104, klank: 'banjo', bas: 'loop', akkoord: [0, 3, 0, 4], slag: 'uurwerk' }, // naar twaalf uur
  20: { basis: 60, ladder: 'majeur', bpm: 124, klank: 'klarinet', bas: 'mars', akkoord: [0, 4, 3, 4], slag: 'tikker' }, // de strohoed
  21: { basis: 65, ladder: 'majeur', bpm: 96, klank: 'kornet', bas: 'mars', akkoord: [0, 3, 4, 0], slag: 'roffel' }, // allebei gewonnen
  22: { basis: 65, ladder: 'majeur', bpm: 66, klank: 'harmonium', bas: 'liggend', akkoord: [0, 3, 4, 0], slag: '' }, // het antwoord
};

export class SpoorMix extends VrainMix {
  // ---------- Instrumenten: (begin, MIDI-noot, lengte, sterkte) ----------
  kornet(t, n, d, v = 1) { for (const q of [1, 1.004]) this.zaag(t, d, v * 0.26, (x) => hz(n) * q * (1 - 0.02 * Math.exp(-x * 60)) * (1 + 0.004 * Math.sin(x * 33) * Math.min(1, x * 4)), (x) => 1100 + 1900 * Math.exp(-x * 7), (x) => Math.min(1, x * 55) * Math.min(1, (d - x) * 22) * (0.75 + 0.25 * Math.exp(-x * 6))); }
  harmonium(t, n, d, v = 1) { const D = d + 0.1; for (const [q, a] of [[1, 1], [1.006, 0.8], [2, 0.3]]) this.zaag(t, D, v * 0.15 * a, () => hz(n) * q, () => 1000, (x) => Math.min(1, x * 9) * Math.min(1, (D - x) * 9) * (0.9 + 0.1 * Math.sin(x * 34))); }
  banjo(t, n, d, v = 1) { this.bas(t, hz(n), v * 0.62, Math.max(0.3, Math.min(0.7, d + 0.2))); this.ruis(t, 0.02, v * 0.3, () => 5200, (x) => Math.exp(-x * 160)); }
  tuba(t, n, d, v = 1) { this.zaag(t, d, v * 0.5, (x) => hz(n) * (1 - 0.03 * Math.exp(-x * 40)), (x) => 230 + 420 * Math.exp(-x * 9), (x) => Math.min(1, x * 40) * Math.min(1, (d - x) * 18)); this.toon(t, d, v * 0.35, () => hz(n), (x) => Math.min(1, x * 40) * Math.min(1, (d - x) * 18)); }

  // Hoofdthema één keer, los te plaatsen. noten 4 = alleen de aanhef, 11 = helemaal. toet: het treinfluitje als slotgrap. Geeft de eindtijd terug
  thema(t0, { basis = 65, ladder = 'majeur', bpm = 100, klank = 'kornet', gain = 0.3, noten = 11, toet = false, wijs = 'thema' } = {}) {
    const s = 60 / bpm, W = (wijs === 'erie' ? ERIE : THEMA).slice(0, noten);
    W.forEach(([b, l, d]) => this[klank](t0 + b * s, trap(basis, ladder, d), Math.max(0.1, l * s), gain));
    const e = t0 + (W.at(-1)[0] + W.at(-1)[1]) * s;
    if (toet) { this.speelfluit(e + 0.08 * s, 0.16, gain * 0.5); this.speelfluit(e + 0.08 * s + 0.24, 0.34, gain * 0.5); }
    return e;
  }
  // Achtergrondmuziek van hoofdstuk h tussen t0 en t1. stiltes: [[a, b], ...] alleen de muziek is dan stil. gain 1 = gewoon; versnel: eindtempo gedeeld door begintempo;
  // melodie: false = alleen begeleiding. Iets uit STEMMING veranderen kan met eigen: { bpm, klank, ... }
  muziek(h, t0, t1, { stiltes = [], gain = 1, versnel = 1, melodie = true, ...eigen } = {}) {
    const S = { ...STEMMING[h], ...eigen }, G = gain * 0.3, wals = S.bas === 'wals', T = wals ? 3 : 4, W = S.wijs === 'erie' ? ERIE : THEMA;
    const einde = (t) => Math.min(t1, ...stiltes.filter(([a]) => a > t).map(([a]) => a)), vrij = (t) => t >= t0 && t < t1 - 0.08 && !stiltes.some(([a, b]) => t >= a - 0.06 && t < b);
    const rest = this.b; this.b = new Float32Array(rest.length); // apart mengen, zodat een stilte alleen de muziek raakt
    const speel = (naam, t, n, d, v) => { if (vrij(t)) { const D = Math.min(d, einde(t) - t - 0.02); if (D > 0.05) this[naam](t, n, D, v); } };
    const maten = wals || S.wijs === 'erie' ? 12 / T : 2, wijsMaten = Math.ceil(maten);
    for (let t = t0, m = 0; t < t1; m++) {
      const s = 60 / (S.bpm * (1 + (versnel - 1) * Math.min(1, (t - t0) / (t1 - t0)))), gr = S.akkoord[m % 4], w = trap(S.basis - 24, S.ladder, gr), kw = trap(S.basis - 24, S.ladder, gr - 3), akk = [0, 2, 4].map((q) => trap(S.basis - 12, S.ladder, gr + q));
      if (S.bas === 'mars') for (let i = 0; i < 4; i++) { if (i % 2) for (const n of akk) speel('banjo', t + i * s, n, 0.2, G * 0.2); else speel('tuba', t + i * s, i ? kw : w, s * 0.55, G * 0.75); }
      if (S.bas === 'loop') for (let i = 0; i < 4; i++) { speel('pizz', t + i * s, [w, w + 12, kw, w + 12][i], s, G * (i ? 0.6 : 0.95)); if (i % 2) speel('pizz', t + i * s, akk[1], s, G * 0.3); }
      if (wals) { speel(h === 3 ? 'tuba' : 'harp', t, w + (h === 3 ? 0 : 12), s * 0.8, G * 0.75); for (const i of [1, 2]) for (const n of akk.slice(1)) speel(h === 3 ? 'banjo' : 'harp', t + i * s, n, s * 0.4, G * 0.26); }
      if (S.bas === 'liggend' && m % 2 === 0) for (const [n, v] of [[w + 12, 0.42], [w + 19, 0.26], [akk[1] + 12, 0.16]]) speel(h % 2 ? 'strijk' : 'harmonium', t, n, T * 2 * s - 0.1, G * v);
      if (S.bas === 'trein') for (let i = 0; i < 8; i++) speel('pizz', t + i * s * 0.5, i % 4 === 3 ? kw : w, s * 0.4, G * (i % 2 ? 0.4 : 0.75));
      for (let i = 0; i < T; i++) if (vrij(t + i * s)) {
        if (S.slag === 'tikker') this.hout(t + i * s, (i % 2 ? 0.05 : 0.08) * gain);
        if (S.slag === 'uurwerk') this.toon(t + i * s, 0.05, (i % 2 ? 0.06 : 0.09) * gain, () => (i % 2 ? 1500 : 1900), (x) => Math.exp(-x * 95));
        if (S.slag === 'roffel') { this.roffeltje(t + i * s, (i % 2 ? 0.055 : 0.035) * gain); if (i === 3) for (const q of [0.5, 0.75]) if (vrij(t + (i + q) * s)) this.roffeltje(t + (i + q) * s, 0.04 * gain); }
        if (S.slag === 'circus') { if (i) this.roffeltje(t + i * s, 0.035 * gain); else this.trom(t, 0.12 * gain, 90); }
        if (S.slag === 'tsjoek') for (const q of [0, 0.5]) this.tsjoek(t + (i + q) * s, (q ? 0.05 : 0.09) * gain);
      }
      // wijsje om en om met rust, zodat er lucht in blijft
      if (melodie && m % (wijsMaten * 2) === 0) W.forEach(([b, l, d]) => { const q = t + b * s; speel(S.klank, q, trap(S.basis, S.ladder, d), Math.max(l * s, 0.12), G * 0.85); if (h === 2 || h === 21) speel('hoorn', q, trap(S.basis, S.ladder, d - 2), l * s, G * 0.32); });
      t += T * s;
    }
    for (const [a, b] of stiltes) { const F = 0.18; for (let i = Math.max(0, Math.round((a - F) * SR)); i < Math.min(rest.length, b * SR); i++) this.b[i] *= Math.max(0, (a - i / SR) / F); }
    // elk hoofdstuk even hard: gemiddeld -26 dB over de stukken waar muziek klinkt, maal gain
    let som = 0, n = 0; for (let i = Math.round(t0 * SR); i < Math.min(rest.length, t1 * SR); i += 3) if (vrij(i / SR)) { som += this.b[i] ** 2; n++; }
    const maat = n ? Math.min(3, Math.max(0.4, (0.05 * gain) / (Math.sqrt(som / n) + 1e-9))) : 1;
    for (let i = 0; i < rest.length; i++) rest[i] += this.b[i] * maat;
    this.b = rest;
  }

  // ---------- Trein ----------
  tsjoek(t, v = 0.3) { this.ruis(t, 0.13, v * 1.7, (x) => 2600 * Math.exp(-x * 14) + 350, (x) => Math.min(1, x * 160) * Math.exp(-x * 26)); }
  // Rijdende stoomtrein; van en naar: slagen per seconde
  stoomtrein(t, d, v = 0.3, { van = 2, naar = 5 } = {}) { for (let x = 0, i = 0; x < d; i++) { const q = van + (naar - van) * (x / d), rand = Math.min(1, x * 2 + 0.3, (d - x) * 1.5); this.tsjoek(t + x, v * rand * (i % 4 ? 0.6 : 1)); if (i % 2 === 0) this.toon(t + x, 0.09, v * 0.35 * rand, () => 70, (y) => Math.exp(-y * 40)); x += 1 / q; } }
  // Echte stoomfluit: drieklank met lucht
  stoomfluit(t, d = 1.1, v = 0.3) { const env = (x) => Math.min(1, x * 14) * Math.min(1, (d - x) * 7) * (0.92 + 0.08 * Math.sin(x * 39)), k = (x) => 1 - 0.09 * Math.exp(-x * 16) - 0.07 * Math.max(0, 1 - (d - x) * 6); for (const [h, a] of [[466, 1], [554, 0.8], [698, 0.7], [932, 0.25]]) this.toon(t, d, v * 0.32 * a, (x) => h * k(x), env); this.ruis(t, d, v * 0.35, () => 2600, env); }
  // Klein speelgoedfluitje, twee tonen: de toet aan het eind van het thema
  speelfluit(t, d = 0.3, v = 0.15) { for (const h of [1397, 1661]) this.toon(t, d, v * 0.5, (x) => h * (1 - 0.05 * Math.exp(-x * 40)), (x) => Math.min(1, x * 60) * Math.min(1, (d - x) * 25)); this.ruis(t, d, v * 0.25, () => 4000, (x) => Math.min(1, x * 60) * Math.min(1, (d - x) * 25)); }
  // Houten treintje op papier en hout
  houtwieltjes(t, d, v = 0.15) { this.ruis(t, d, v * 1.4, (x) => 480 + 120 * Math.sin(x * 23), (x) => Math.min(1, x * 8, (d - x) * 8) * (0.6 + 0.4 * Math.sin(x * 38) ** 2)); for (let x = 0.05, i = 0; x < d; x += 0.17, i++) this.hout(t + x, v * (i % 2 ? 0.28 : 0.42)); }
  stoombel(t, n = 3, v = 0.2, stap = 0.55) { for (let i = 0; i < n; i++) for (const [h, a, q] of [[820, 1, 3], [1640, 0.5, 5], [2230, 0.35, 7]]) this.toon(t + i * stap, 1, v * 0.5 * a, () => h, (x) => Math.min(1, x * 500) * Math.exp(-x * q)); }

  // ---------- Hoofdstuk 1 en 2 ----------
  // Piepend touw of katrol: elke ruk een piepje. n rukken
  touwpiep(t, n = 3, v = 0.16, stap = 0.55) { for (let i = 0; i < n; i++) { const h = 780 + (i % 3) * 90; this.zaag(t + i * stap, 0.24, v * 0.5, (x) => h * (1 + 1.3 * x) * (1 + 0.03 * Math.sin(x * 170)), () => 2300, (x) => Math.sin((x / 0.24) * Math.PI) ** 1.4); this.krak(t + i * stap + 0.05, 0.22, v * 0.8); } }
  mandstoot(t, v = 0.35) { this.toon(t, 0.12, v, (x) => 150 + 120 * Math.exp(-x * 60), (x) => Math.exp(-x * 34)); this.scheur(t, v * 0.35, 0.14); this.hout(t + 0.03, v * 0.3); }
  // Los plankje aan de haak: hout op hout en een tikje metaal
  plankje(t, v = 0.4) { this.hout(t, v * 0.9); this.toon(t, 0.12, v * 0.7, () => 310, (x) => Math.exp(-x * 34)); this.hout(t + 0.09, v * 0.35); this.haakje(t + 0.02, v * 0.3, 1); }
  // Leeg haakje dat uitzwaait: n tikjes, steeds zachter en verder uit elkaar
  haakje(t, v = 0.16, n = 5) { for (let i = 0, x = 0; i < n; i++, x += 0.3 + i * 0.05) for (const [h, a] of [[2350, 1], [3710, 0.5], [5830, 0.25]]) this.toon(t + x, 0.22, v * a * 0.72 ** i, () => h * (i % 2 ? 0.94 : 1), (y) => Math.min(1, y * 900) * Math.exp(-y * 20)); }
  drogetik(t, v = 0.3) { this.toon(t, 0.05, v, () => 1500, (x) => Math.exp(-x * 120)); this.ruis(t, 0.03, v * 0.8, () => 4200, (x) => Math.exp(-x * 160)); }
  stopwatch(t, v = 0.35) { this.toon(t, 0.04, v, () => 2600, (x) => Math.exp(-x * 150)); this.toon(t + 0.05, 0.05, v * 0.7, () => 1750, (x) => Math.exp(-x * 120)); this.tik(t, v * 0.12); }
  knip(t, v = 0.35) { this.ruis(t, 0.16, v * 0.9, (x) => 3000 + 22000 * x, (x) => Math.sin((x / 0.16) * Math.PI)); this.tik(t + 0.14, v * 0.6); this.toon(t + 0.14, 0.06, v * 0.6, () => 900, (x) => Math.exp(-x * 80)); }
  // Gejuich: menigte die omhoog gaat, met klappen
  gejuich(t, d = 2, v = 0.3) { const sterk = (x) => Math.min(1, x * 5) * Math.min(1, (d - x) * 1.6); this.menigte(t, d, v, sterk); for (let i = 0; i < 6; i++) this.zaag(t + 0.05 * i, d - 0.1 * i, v * 0.12, (x) => (240 + i * 47) * (1 + 0.28 * Math.min(1, x * 4)) * (1 + 0.03 * Math.sin(x * (21 + i))), () => 1300, (x) => sterk(x) * 0.8); this.applaus(t + 0.15, d - 0.3, v * 0.5); }
  geroezemoes(t, d, v = 0.2) { this.menigte(t, d, v, (x) => 0.7 + 0.3 * Math.sin(x * 1.3)); }
  brand(t, d, v = 0.12) { this.knetter(t, d, v); this.ruis(t, d, v * 0.9, (x) => 150 + 40 * Math.sin(x * 2.1), (x) => Math.min(1, x * 3, (d - x) * 3)); }
  // Lage dreigende toon (Fisks schaduw)
  dreiging(t, d = 2, v = 0.3) { for (const n of [29, 36]) this.zaag(t, d, v * 0.7, (x) => hz(n) * (1 + 0.004 * Math.sin(x * 5)), (x) => 130 + 260 * (x / d), (x) => Math.min(1, x * 2.5) * Math.min(1, (d - x) * 3)); this.trom(t, v * 0.9, 60); }
  stoelschuif(t, v = 0.2, d = 0.3) { this.zaag(t, d, v, (x) => 120 + 60 * Math.sin(x * 47), () => 900, (x) => Math.sin((x / d) * Math.PI)); this.ruis(t, d, v * 0.6, () => 900, (x) => Math.sin((x / d) * Math.PI)); }
  uil(t, v = 0.16) { for (const [a, d] of [[0, 0.22], [0.42, 0.6]]) this.toon(t + a, d, v, (x) => 390 - 50 * (x / d), (x) => Math.sin((x / d) * Math.PI)); }
  // Slotklap van een hoofdstuk: aanhef van het thema plus lage toon
  slot(t, { gain = 0.32, klank = 'kornet', ladder = 'majeur', basis = 65 } = {}) { const e = this.thema(t, { basis, ladder, bpm: 150, klank, gain, noten: 3 }); this.tuba(e + 0.05, basis - 24, 0.5, gain); }
}
export { SR };
