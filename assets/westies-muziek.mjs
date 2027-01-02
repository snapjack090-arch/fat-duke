// Geluid voor de video over de Westies. Alles is zelf gesynthetiseerd, dus zonder licentie van anderen.
// Wens van de eigenaar: weinig effecten, zachte muziek. Deze klasse DWINGT dat af:
//  - per scène hooguit één effect, en alleen het effect dat in de scriptkolom staat (tabel EFFECT); anders stopt hij met een fout;
//  - een effect moet helemaal in een stilte passen; raakt het een stemregel, dan stopt hij met een fout en noemt hij de stiltes van die scène;
//  - pieken van effecten liggen 12 dB onder de stempiek; muziek ligt minstens 18 dB onder elke stemregel (streefwaarde 21).
// Gebruik (meer is er niet nodig):
//   const m = new WestiesMix(H);                 // H = hoofdstuk uit tijdplan.json
//   m.muziek(1, { stiltes: [[23, 26.7]] });      // stemming van hoofdstuk 1
//   m.effect(2, 23.4);                           // effect van scène 2 op 23,4 s
//   m.klaar(path.join(hier, 'stem/kort'), uit);  // stem erbij, alles meten en schrijven. Altijd als laatste
import { SR } from './geluid.mjs';
import fs from 'node:fs';
import { SpoorMix2 } from './spoor-muziek2.mjs';

const hz = (n) => 440 * 2 ** ((n - 69) / 12), db = (v) => 20 * Math.log10(v + 1e-9), lin = (d) => 10 ** (d / 20);
// Hoofdthema "de verkeerde man": klimt beheerst omhoog, zakt terug en landt op de verkeerde noot (verhoogde vierde, trap 3.5).
// [begin in tellen, lengte, toontrap]. Pas in hoofdstuk 25 (goed: true) komt hij op de grondtoon uit.
export const THEMA = [[0, 0.9, 0], [1, 0.45, 2], [1.5, 0.45, 3], [2, 1.35, 4], [3.5, 0.45, 3], [4, 0.9, 2], [5, 0.45, 1], [5.5, 2.3, 3.5]];
const GOED = [...THEMA.slice(0, 7), [5.5, 2.3, 0]];
const LADDER = { mineur: [0, 2, 3, 5, 7, 8, 10], majeur: [0, 2, 4, 5, 7, 9, 11], dorisch: [0, 2, 3, 5, 7, 9, 10] };
const trap = (basis, l, d) => (d === 3.5 ? basis + 6 : basis + LADDER[l][((d % 7) + 7) % 7] + 12 * Math.floor(d / 7));
// Per hoofdstuk: grondtoon (MIDI), ladder, tempo, klank van de melodie (vibrafoon, rhodes, demper, klarinet, strijk, speeldoos, harp),
// begeleiding (liggend, loop, ballade, puls), akkoorden per maat, veeg (borsteltjes op trommel), gain (sterkte ten opzichte van de rest)
export const STEMMING = {
  1: { basis: 62, ladder: 'mineur', bpm: 72, klank: 'vibrafoon', bas: 'liggend', akkoord: [0, 5, 3, 4] }, // kaptafel: geheim
  2: { basis: 65, ladder: 'dorisch', bpm: 96, klank: 'klarinet', bas: 'loop', akkoord: [0, 3, 0, 4], veeg: true }, // de wijk leeft
  3: { basis: 60, ladder: 'dorisch', bpm: 88, klank: 'demper', bas: 'loop', akkoord: [0, 3, 4, 0], veeg: true }, // de nette gangster
  4: { basis: 57, ladder: 'mineur', bpm: 84, klank: 'demper', bas: 'puls', akkoord: [0, 0, 5, 4] }, // het dak
  5: { basis: 62, ladder: 'mineur', bpm: 66, klank: 'rhodes', bas: 'ballade', akkoord: [0, 5, 3, 0] }, // Featherstone jong
  6: { basis: 57, ladder: 'mineur', bpm: 60, klank: 'vibrafoon', bas: 'liggend', akkoord: [0, 3, 5, 4] }, // mei 1977
  7: { basis: 60, ladder: 'mineur', bpm: 76, klank: 'strijk', bas: 'loop', akkoord: [0, 5, 3, 4] }, // de lange tafel
  8: { basis: 62, ladder: 'dorisch', bpm: 100, klank: 'rhodes', bas: 'loop', akkoord: [0, 0, 3, 4], veeg: true }, // het geld
  9: { basis: 65, ladder: 'majeur', bpm: 104, klank: 'klarinet', bas: 'loop', akkoord: [0, 3, 4, 0], veeg: true }, // het museum: adempauze
  10: { basis: 62, ladder: 'dorisch', bpm: 92, klank: 'vibrafoon', bas: 'loop', akkoord: [0, 3, 0, 4], veeg: true }, // de tatoeage
  11: { basis: 57, ladder: 'mineur', bpm: 58, klank: 'strijk', bas: 'liggend', akkoord: [0, 5, 3, 0] }, // de ruzie
  12: { basis: 60, ladder: 'mineur', bpm: 70, klank: 'rhodes', bas: 'puls', akkoord: [0, 0, 5, 4] }, // boodschap door het glas
  13: { basis: 50, ladder: 'mineur', bpm: 50, klank: 'vibrafoon', bas: 'liggend', akkoord: [0, 0, 0, 0], melodie: false, gain: 0.4 }, // de moord: bijna stil
  14: { basis: 62, ladder: 'mineur', bpm: 86, klank: 'vibrafoon', bas: 'loop', akkoord: [0, 5, 3, 4] }, // de getuigen
  15: { basis: 60, ladder: 'mineur', bpm: 68, klank: 'demper', bas: 'ballade', akkoord: [0, 3, 5, 4] }, // de gunst
  16: { basis: 57, ladder: 'mineur', bpm: 56, klank: 'rhodes', bas: 'liggend', akkoord: [0, 5, 3, 4], gain: 0.8 }, // schuldig
  17: { basis: 62, ladder: 'mineur', bpm: 64, klank: 'vibrafoon', bas: 'puls', akkoord: [0, 0, 3, 4], gain: 0.7 }, // Sissy en de band
  18: { basis: 60, ladder: 'mineur', bpm: 78, klank: 'strijk', bas: 'puls', akkoord: [0, 5, 0, 4] }, // elf dagen eerder
  19: { basis: 62, ladder: 'dorisch', bpm: 66, klank: 'rhodes', bas: 'ballade', akkoord: [0, 3, 4, 0] }, // het vonnis gaat van tafel
  20: { basis: 57, ladder: 'mineur', bpm: 80, klank: 'strijk', bas: 'puls', akkoord: [0, 3, 5, 4] }, // het grote proces
  21: { basis: 60, ladder: 'mineur', bpm: 72, klank: 'klarinet', bas: 'loop', akkoord: [0, 5, 3, 4] }, // de slimme verdediging
  22: { basis: 62, ladder: 'mineur', bpm: 62, klank: 'demper', bas: 'ballade', akkoord: [0, 3, 0, 4] }, // de rekening
  23: { basis: 65, ladder: 'dorisch', bpm: 98, klank: 'klarinet', bas: 'loop', akkoord: [0, 0, 3, 4], veeg: true }, // het bordspel
  24: { basis: 57, ladder: 'mineur', bpm: 58, klank: 'vibrafoon', bas: 'liggend', akkoord: [0, 5, 3, 4], gain: 0.8 }, // de spiegel
  25: { basis: 62, ladder: 'mineur', bpm: 60, klank: 'rhodes', bas: 'ballade', akkoord: [0, 5, 3, 0], goed: true }, // het slot: het thema klopt eindelijk
};

const boog = (d) => (x) => Math.sin(Math.min(1, x / d) * Math.PI);
// Het enige toegestane effect per scène, met de duur. Scènes die hier niet staan hebben volgens het script geen effect
export const EFFECT = {
  2: ['vleugels van duiven', (q) => { for (let i = 0; i < 15; i++) q.vleugel(0.02 + i * 0.1 + ((i * 7) % 5) * 0.018, (1 - i / 17) * (0.7 + ((i * 3) % 4) / 10)); q.ruis(0, 1.6, 0.22, (x) => 700 - 200 * x, boog(1.6)); }, 2.2],
  3: ['lampklik', (q) => { q.toon(0, 0.05, 0.5, () => 760, (x) => Math.exp(-x * 90)); q.ruis(0, 0.05, 0.6, () => 1700, (x) => Math.exp(-x * 80)); q.toon(0.045, 0.14, 0.4, () => 170, (x) => Math.exp(-x * 30)); }, 0.3],
  4: ['potlood', (q) => q.potlood(0, 0.42, 0.2), 0.45],
  6: ['zacht geroezemoes', (q) => q.gemompel(0, 1.1, 0.2), 1.1],
  7: ['deur valt zacht dicht', (q) => q.deurdicht(0, 0.5), 0.9],
  9: ['rateling ver weg', (q) => { for (let i = 0; i < 9; i++) q.toon(i * 0.085, 0.07, 0.5, (x) => 120 + 60 * Math.exp(-x * 50), (x) => Math.exp(-x * 45)); q.dof(0, 1.2, 500); }, 1.0],
  10: ['celdeur', (q) => q.celdeur(0, 0.5), 1.75],
  12: ['verre helikopter', (q) => { for (let i = 0; i < 17; i++) q.ruis(i * 0.085, 0.08, 0.6 * Math.sin(((i + 1) / 18) * Math.PI), () => 260, boog(0.08)); }, 1.5],
  14: ['kruk schuift', (q) => q.stoelschuif(0, 0.2, 0.4), 0.45],
  15: ['lampklik', (q) => EFFECT[3][1](q), 0.3], 17: ['hamerklop', (q) => q.klop(0, 1, 0.6), 0.4], 18: ['bestek', (q) => q.lepels(0, 1, 0.26), 0.5],
  21: ['hondje blaft', (q) => q.zaag(0, 0.16, 0.7, (x) => 420 + 260 * Math.sin((x / 0.16) * Math.PI), () => 1500, boog(0.16)), 0.25],
  22: ['potloodgum', (q) => { for (let i = 0; i < 4; i++) q.ruis(i * 0.17, 0.15, 0.4, () => 900, boog(0.15)); }, 0.75],
  24: ['kassabel', (q) => q.kassabel(0, 0.3), 0.9], 26: ['hamerklop', (q) => q.klop(0, 1, 0.6), 0.4], 27: ['potlood', (q) => q.potlood(0, 0.6, 0.2), 0.65], 31: ['glas op hout', (q) => q.hout(0, 0.4), 0.3], 33: ['hout op hout', (q) => q.ruis(0, 0.5, 0.4, () => 520, boog(0.5)), 0.55],
  39: ['potlood', (q) => q.potlood(0, 0.6, 0.2), 0.65], 41: ['mappen op tafel', (q) => q.boekplof(0, 0.5), 0.4], 43: ['glas neergezet', (q) => q.hout(0, 0.4), 0.3], 45: ['hamerklop', (q) => q.klop(0, 1, 0.6), 0.4], 47: ['kaart', (q) => q.kaart(0, 0.35), 0.4],
  48: ['klik van de recorder', (q) => q.schakelaar(0, 0.4), 0.3], 49: ['ruis van de band', (q) => q.ruis(0, 1.4, 0.3, () => 2600, (x) => Math.min(1, x * 4, (1.4 - x) * 4)), 1.4], 50: ['ruis van de band', (q) => EFFECT[49][1](q), 1.4], 52: ['draaideur', (q) => q.ruis(0, 1.2, 0.4, (x) => 420 + 160 * Math.sin(x * 9), boog(1.2)), 1.2],
  54: ['drie voetstappen', (q) => [0, 0.5, 1].forEach((t) => q.voetstap(t, 0.4)), 1.3], 55: ['slot klikt open', (q) => q.klink(0, 0.35), 0.5], 56: ['typemachine', (q) => { for (let i = 0; i < 6; i++) q.hout(i * 0.13 + (i % 3) * 0.02, 0.25); }, 0.95], 58: ['karretje', (q) => q.houtwieltjes(0, 1, 0.2), 1.1],
  61: ['ruis van de band', (q) => EFFECT[49][1](q), 1.4], 62: ['deur', (q) => q.deurdicht(0, 0.5), 0.9], 63: ['telmachine', (q) => { for (let i = 0; i < 4; i++) q.hout(i * 0.11, 0.3); q.ruis(0.45, 0.35, 0.4, () => 1400, boog(0.35)); }, 0.9], 65: ['bezem', (q) => q.ruis(0, 0.7, 0.4, (x) => 1500 - 700 * x, boog(0.7)), 0.75],
  66: ['poppetjes op karton', (q) => [0, 0.3].forEach((t) => q.hout(t, 0.3)), 0.5], 68: ['slagboom', (q) => { q.krak(0, 0.5, 0.3); q.klop(0.5, 1, 0.5); }, 0.9], 74: ['vleugels van duiven (korter dan scène 2: de stilte aan het eind is 1,8 s)', (q) => { for (let i = 0; i < 11; i++) q.vleugel(0.02 + i * 0.1 + ((i * 7) % 5) * 0.018, (1 - i / 12.5) * (0.7 + ((i * 3) % 4) / 10)); q.ruis(0, 1.3, 0.2, (x) => 700 - 200 * x, boog(1.3)); }, 1.7],
};
// Deze drie scènes vragen om echte stilte in plaats van een effect: 13, 37 en 59. Gebruik daarvoor stiltes bij muziek()

export class WestiesMix extends SpoorMix2 {
  constructor(H) {
    super(H.DUUR); this.H = H; this.fx = [];
    this.gaten = []; let t = 0; for (const r of H.regels) { if (r.start - t > 0.25) this.gaten.push([t, r.start]); t = r.start + r.duur; } this.gaten.push([t, H.DUUR]);
  }
  // ---------- Eigen instrumenten: (begin, MIDI-noot, lengte, sterkte) ----------
  vibrafoon(t, n, d, v = 1) { const D = Math.max(1.5, d + 0.9); for (const [k, a, s] of [[1, 1, 1.7], [4, 0.12, 5], [10, 0.025, 14]]) this.toon(t, D, v * 0.32 * a, () => hz(n) * k, (x) => Math.min(1, x * 130) * Math.exp(-x * s) * (1 - 0.22 * (0.5 + 0.5 * Math.sin(x * 29))) * Math.min(1, (D - x) * 6)); }
  rhodes(t, n, d, v = 1) { const D = Math.max(0.9, d + 0.5); for (const [k, a, s] of [[1, 1, 1.6], [2, 0.3, 3.4], [7, 0.03, 16]]) this.toon(t, D, v * 0.32 * a, (x) => hz(n) * k * (1 + 0.0012 * Math.sin(x * 26)), (x) => Math.min(1, x * 90) * Math.exp(-x * s) * Math.min(1, (D - x) * 8)); }
  demper(t, n, d, v = 1) { this.zaag(t, d, v * 0.34, (x) => hz(n) * (1 - 0.025 * Math.exp(-x * 30)) * (1 + 0.005 * Math.sin(x * 32) * Math.min(1, x * 2.5)), (x) => 760 + 500 * Math.exp(-x * 6), (x) => Math.min(1, x * 22) * Math.min(1, (d - x) * 14)); }
  contrabas(t, n, d, v = 1) { this.toon(t, Math.max(0.5, d), v * 0.5, (x) => hz(n) * (1 + 0.02 * Math.exp(-x * 30)), (x) => Math.min(1, x * 90) * Math.exp(-x * 3.4) * Math.min(1, (Math.max(0.5, d) - x) * 14)); this.toon(t, 0.4, v * 0.2, () => hz(n) * 2, (x) => Math.min(1, x * 90) * Math.exp(-x * 7)); }
  veegje(t, v = 1) { this.ruis(t, 0.3, v * 0.14, () => 2400, boog(0.3)); }

  // Het thema los, bijvoorbeeld op een plek zonder stem. noten: 4 is alleen de aanhef. goed: eindigt op de juiste noot
  thema(t0, { basis = 62, ladder = 'mineur', bpm = 72, klank = 'vibrafoon', gain = 0.3, noten = 8, goed = false } = {}) { const s = 60 / bpm, W = (goed ? GOED : THEMA).slice(0, noten); W.forEach(([b, l, d]) => this[klank](t0 + b * s, trap(basis, ladder, d), l * s, gain)); return t0 + (W.at(-1)[0] + W.at(-1)[1]) * s; }
  // Muziek van hoofdstuk h van t0 tot t1 (standaard het hele hoofdstuk). stiltes: [[a, b], ...]: daar valt de muziek helemaal weg, zacht uitgeblend.
  // Meer dan één stuk met een andere stemming mag: roep muziek() vaker aan. Iets uit STEMMING veranderen: geef het mee, bijvoorbeeld { bpm: 60, melodie: false }
  muziek(h, { t0 = 0, t1 = this.H.DUUR, stiltes = [], gain = 1, ...eigen } = {}) {
    const S = { melodie: true, gain: 1, ...STEMMING[h], ...eigen }, s = 60 / S.bpm, G = 0.3, rest = this.b; this.b = new Float32Array(rest.length);
    const vrij = (t) => t >= t0 && t < t1 - 0.1 && !stiltes.some(([a, b]) => t >= a - 0.1 && t < b), speel = (naam, t, n, d, v) => { if (vrij(t)) this[naam](t, n, Math.max(0.12, Math.min(d, t1 - t - 0.05)), v); };
    for (let t = t0, m = 0; t < t1; t += 4 * s, m++) {
      const gr = S.akkoord[m % 4], w = trap(S.basis - 24, S.ladder, gr), w5 = trap(S.basis - 24, S.ladder, gr + 4), ak = [0, 2, 4, 6].map((q) => trap(S.basis - 12, S.ladder, gr + q));
      if (S.bas === 'liggend') { speel('contrabas', t, w, 3.6 * s, G * 0.7); if (m % 2 === 0) ak.slice(0, 3).forEach((n, i) => speel('strijk', t, n, 8 * s - 0.3, G * [0.3, 0.2, 0.17][i])); }
      if (S.bas === 'loop') { [w, trap(S.basis - 24, S.ladder, gr + 2), w5, trap(S.basis - 24, S.ladder, gr + 5)].forEach((n, i) => speel('contrabas', t + i * s, n, s * 0.95, G * (i ? 0.62 : 0.85))); for (const q of [1.5, 3]) ak.slice(1).forEach((n) => speel('rhodes', t + q * s, n, s * 0.5, G * 0.17)); }
      if (S.bas === 'ballade') { speel('contrabas', t, w, 3.4 * s, G * 0.8); [0, 1, 2, 3, 2, 1].forEach((k, i) => speel('rhodes', t + (0.5 + i * 0.5) * s, ak[k], s, G * 0.24)); }
      if (S.bas === 'puls') { for (let i = 0; i < 8; i++) speel('contrabas', t + i * 0.5 * s, i === 6 ? w5 : w, s * 0.4, G * (i % 4 ? 0.34 : 0.6)); if (m % 2 === 0) ak.slice(0, 2).forEach((n) => speel('strijk', t, n, 8 * s - 0.3, G * 0.2)); }
      if (S.veeg) for (const i of [1, 3]) if (vrij(t + i * s)) this.veegje(t + i * s, 1);
      if (S.melodie && m % 4 === 0) (S.goed ? GOED : THEMA).forEach(([b, l, d]) => speel(S.klank, t + b * s, trap(S.basis, S.ladder, d), l * s, G * 0.8));
    }
    for (const [a, b] of [...stiltes, [t1, this.H.DUUR + 9]]) { const F = 0.5; for (let i = Math.max(0, Math.round((a - F) * SR)); i < Math.min(rest.length, b * SR); i++) this.b[i] *= Math.max(0, Math.min(1, (a - i / SR) / F)); }
    let som = 0, n = 0; for (let i = Math.round(t0 * SR); i < Math.min(rest.length, t1 * SR); i += 3) if (vrij(i / SR)) { som += this.b[i] ** 2; n++; }
    const maat = (0.05 * gain * S.gain) / (Math.sqrt(som / Math.max(1, n)) + 1e-9); for (let i = 0; i < rest.length; i++) rest[i] += this.b[i] * maat; this.b = rest;
  }
  // Het effect van scène sc op tijd t. Stopt met een fout als het script daar geen effect toestaat, als het er al is of als het de stem raakt
  effect(sc, t, { v = 1 } = {}) {
    const E = EFFECT[sc], r = this.H.regels.filter((q) => q.scene === sc); if (!r.length) throw new Error(`Scène ${sc} zit niet in hoofdstuk ${this.H.hoofdstuk}`);
    if (!E) throw new Error(`Scène ${sc} heeft volgens het script geen effect`); if (this.fx.some((q) => q.sc === sc)) throw new Error(`Scène ${sc} heeft al een effect; één per scène is het maximum`);
    const van = Math.max(0, r[0].start - 2.6), tot = r.at(-1).start + r.at(-1).duur + 4, past = this.gaten.filter(([a, b]) => b - a >= E[2] && b > van && a < tot).map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(', ');
    if (!this.gaten.some(([a, b]) => t >= a - 0.01 && t + E[2] <= b + 0.05)) throw new Error(`Effect "${E[0]}" (${E[2]} s) op ${t} raakt de stem. Past in deze stiltes: ${past || 'geen, maak het korter'}`);
    if (v > 1) throw new Error('v is hooguit 1'); const q = new SpoorMix2(E[2] + 0.1); E[1](q); let piek = 0; for (const x of q.b) piek = Math.max(piek, Math.abs(x));
    this.fx.push({ sc, naam: E[0], t, duur: E[2], b: q.b, piek, v });
  }
  // Stem erbij, muziek wegduwen, alles meten en wegschrijven. Geeft de meting terug
  klaar(map, uit, { gain = 1.25, marge = 21, pauze = 13 } = {}) {
    const H = this.H, N = this.b.length, duur = JSON.parse(fs.readFileSync(`${map}/duren.json`, 'utf8')), st = new SpoorMix2(H.DUUR), muz = this.b;
    H.regels.forEach((r, i) => { if (Math.abs(duur[r.nr - 1] - r.duur) > 0.02) console.log(`LET OP: regel ${r.nr} duurt ${duur[r.nr - 1]} s, tijdplan zegt ${r.duur}`); if (i && r.start < H.regels[i - 1].start + H.regels[i - 1].duur) throw new Error(`Regel ${r.nr} begint te vroeg`); st.wav(`${map}/r${r.nr}.wav`, r.start, gain); });
    const vak = (b, r) => { let s = 0, p = 0; const a = Math.round(r.start * SR), z = Math.min(N, Math.round((r.start + r.duur) * SR)); for (let i = a; i < z; i++) { s += b[i] ** 2; p = Math.max(p, Math.abs(b[i])); } return [Math.sqrt(s / (z - a)), p]; };
    const S = H.regels.map((r) => vak(st.b, r)), med = (l) => [...l].sort((a, b) => a - b)[l.length >> 1], stemRms = med(S.map((q) => q[0])), stemPiek = med(S.map((q) => q[1]));
    // vaste niveaus: in een pauze `pauze` dB onder de stem, onder de stem `marge` dB. Pauzes korter dan 1 s blijven weggeduwd, anders pompt het
    let som = 0, n = 0; for (let i = 0; i < N; i += 3) if (Math.abs(muz[i]) > 1e-5) { som += muz[i] ** 2; n++; } const mr = Math.sqrt(som / Math.max(1, n)) + 1e-9, hoog = (stemRms * lin(-pauze)) / mr, laag = (stemRms * lin(-marge)) / mr;
    const ven = []; for (const r of H.regels) { const e = r.start + r.duur; if (ven.length && r.start - ven.at(-1)[1] < 1) ven.at(-1)[1] = e; else ven.push([r.start, e]); }
    const env = (t) => { let k = 1; for (const [a, b] of ven) { if (t >= a - 0.05 && t <= b + 0.1) return 0; if (t < a) k = Math.min(k, (a - 0.05 - t) / 0.5); else k = Math.min(k, (t - b - 0.1) / 0.9); } return Math.max(0, k); };
    let e = 0; for (let i = 0; i < N; i++) { if (i % 240 === 0) e = laag + (hoog - laag) * env(i / SR); muz[i] *= e; }
    for (const r of H.regels) { const m = db(S[H.regels.indexOf(r)][0]) - db(vak(muz, r)[0]); if (m < 18.5) { const k = lin(m - 18.5), a = Math.round((r.start - 0.3) * SR), z = Math.round((r.start + r.duur + 0.3) * SR); for (let i = Math.max(0, a); i < Math.min(N, z); i++) muz[i] *= 1 + (k - 1) * Math.min(1, (i - a) / (0.25 * SR), (z - i) / (0.25 * SR)); } }
    const m2 = H.regels.map((r, i) => db(S[i][0]) - db(vak(muz, r)[0]));
    for (const q of this.fx) { const k = (stemPiek * lin(-12) * q.v) / q.piek, a = Math.round(q.t * SR); for (let i = 0; i < q.b.length && a + i < N; i++) { const fa = Math.min(1, i / 48, (q.b.length - i) / 480); muz[a + i] += q.b[i] * k * fa; } console.log(`effect scène ${q.sc}: ${q.naam} op ${q.t.toFixed(2)} s, piek ${(-12 + db(q.v)).toFixed(1)} dB t.o.v. de stem`); }
    let piek = 0; for (let i = 0; i < N; i++) { muz[i] += st.b[i]; piek = Math.max(piek, Math.abs(muz[i])); }
    const min = Math.min(...m2); if (min < 18) throw new Error(`Muziek te hard: maar ${min.toFixed(1)} dB onder de stem`);
    console.log(`stem: ${H.regels.length} regels, muziek minstens ${min.toFixed(1)} dB onder de stem, ${this.fx.length} effecten, piek ${db(piek).toFixed(1)} dB`);
    this.schrijf(uit); return { marge: min, effecten: this.fx.length, piek: db(piek) };
  }
}
export { SR };
