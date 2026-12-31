// Extra effecten voor hoofdstuk 3 tot en met 22 van de spoorwegoorlog. Alles is zelf gesynthetiseerd, dus zonder licentie van anderen.
// Gebruik: import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs'; const m = new SpoorMix2(DUUR); daarna werkt alles van SpoorMix, VrainMix en Mix ook.
// Aanroep: (begin in seconden, [duur of aantal], sterkte). De standaardsterkte is goed onder de stem; losse grappen mogen 1,3 keer harder.
import { SpoorMix, SR } from './spoor-muziek.mjs';

const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const r01 = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const boogje = (d) => (x) => Math.sin(Math.min(1, x / d) * Math.PI);
const inUit = (d, a = 0.05, b = 0.05) => (x) => Math.max(0, Math.min(1, x / a, (d - x) / b));

export class SpoorMix2 extends SpoorMix {
  // ---------- Ruimte: werkt op alles wat al gemengd is tussen t0 en t1 ----------
  // Echo (tunnel, heuvel, twee koren): stap in seconden, terug 0..1, keer: aantal herhalingen
  echo(t0, t1, { stap = 0.24, terug = 0.45, keer = 4 } = {}) { const a = Math.round(t0 * SR), n = Math.round((t1 - t0) * SR), bron = this.b.slice(a, a + n), s = Math.round(stap * SR); for (let k = 1; k <= keer; k++) { let l = 0; for (let i = 0; i < n && a + k * s + i < this.b.length; i++) { l += (0.5 / k + 0.12) * (bron[i] - l); this.b[a + k * s + i] += l * terug ** k; } } }
  // Gedempt, alsof het achter een deur of ruit klinkt. hoog: grens in Hz
  dof(t0, t1, hoog = 420) { const a = Math.round(t0 * SR), z = Math.min(this.b.length, Math.round(t1 * SR)), q = 1 - Math.exp((-2 * Math.PI * hoog) / SR); let l = 0, m = 0; for (let i = a; i < z; i++) { l += q * (this.b[i] - l); m += q * (l - m); this.b[i] = m * 1.5; } }
  // Speelt fn(mix) apart, bewerkt dat en mengt het erin: m.apart((q) => { q.gelach(0, 2); q.dof(0, 2); }, 12.5, 3)
  apart(fn, t0, d, v = 1) { const q = new SpoorMix2(d); fn(q); const a = Math.round(t0 * SR); for (let i = 0; i < q.b.length && a + i < this.b.length; i++) if (a + i >= 0) this.b[a + i] += q.b[i] * v; }

  // ---------- Hoofdstuk 3: operahuis ----------
  vangst(t, v = 0.3) { this.toon(t, 0.12, v, (x) => 190 - 500 * x, (x) => Math.exp(-x * 30)); this.ruis(t, 0.1, v * 0.7, () => 900, (x) => Math.exp(-x * 40)); }
  // Iets kleins dat over hout rolt (kooltje, knoop); stuit: onregelmatig
  rol(t, d = 1, v = 0.16, { hoog = 1, uit = true } = {}) { this.ruis(t, d, v, (x) => 520 * hoog + 160 * Math.sin(x * 31), (x) => inUit(d, 0.05, uit ? d * 0.5 : 0.05)(x) * (0.6 + 0.4 * Math.sin(x * 47))); for (let x = 0, i = 0; x < d; i++) { this.toon(t + x, 0.03, v * 0.8 * (uit ? 1 - x / d : 1), () => (700 + 260 * r01(i)) * hoog, (y) => Math.exp(-y * 130)); x += 0.06 + 0.05 * r01(i + 3) + (uit ? 0.1 * (x / d) : 0); } }
  schakelaar(t, v = 0.4) { this.toon(t, 0.04, v, () => 1250, (x) => Math.exp(-x * 130)); this.ruis(t, 0.05, v * 1.1, () => 3400, (x) => Math.exp(-x * 90)); this.toon(t + 0.05, 0.09, v * 0.5, () => 240, (x) => Math.exp(-x * 45)); }
  pauk(t, v = 0.6, n = 38) { this.toon(t, 1.1, v, (x) => hz(n) * (1 + 0.35 * Math.exp(-x * 34)), (x) => Math.min(1, x * 500) * Math.exp(-x * 4.2)); this.toon(t, 0.6, v * 0.4, () => hz(n) * 1.5, (x) => Math.exp(-x * 7)); this.ruis(t, 0.07, v * 0.6, () => 800, (x) => Math.exp(-x * 50)); }
  paukroffel(t, d = 1.2, v = 0.35) { for (let x = 0; x < d; x += 0.065) this.pauk(t + x, v * (0.25 + 0.75 * (x / d)), 38); }
  // Circusorgel: hoempa met een vrolijk loopje, eigen melodie; zak: halve tonen die het geheel aan het eind wegzakt
  circusorgel(t, d = 4, v = 0.22, { zak = 0, bpm = 168 } = {}) { const s = 60 / bpm, W = [72, 76, 79, 78, 79, 76, 77, 81, 84, 83, 81, 77, 79, 76, 72, 74, 71, 67]; const pijp = (q, n, l, a) => { for (const [h, b] of [[1, 1], [2, 0.5], [3, 0.22], [4, 0.14]]) this.toon(q, l, v * a * b * 0.5, (x) => hz(n) * h * (1 + 0.006 * Math.sin(x * 40)) * 2 ** ((-zak * ((q - t + x) / d) ** 3) / 12), inUit(l, 0.012, 0.03)); }; for (let i = 0; i * s < d - 0.1; i++) { const m = Math.floor(i / 3) % 4; if (i % 3 === 0) pijp(t + i * s, [48, 53, 43, 48][m], s * 0.7, 0.9); else for (const n of [[60, 64], [60, 65], [59, 65], [60, 64]][m]) pijp(t + i * s, n, s * 0.35, 0.35); if (i < Math.floor(d / s) - 1 || i % 2 === 0) pijp(t + i * s, W[i % W.length], s * 0.8, 0.75); } }
  // Sopraan zonder woorden: noten als [begin, MIDI, lengte]
  sopraan(t, v = 0.22, noten = [[0, 72, 0.5], [0.5, 76, 0.4], [0.9, 79, 0.4], [1.3, 84, 1.5]]) { for (const [a, n, d] of noten) for (const [k, b] of [[1, 1], [2, 0.45], [3, 0.3], [4, 0.08]]) this.toon(t + a, d, v * 0.6 * b, (x) => hz(n) * k * (1 + 0.013 * Math.sin(x * 37) * Math.min(1, x * 3)) * (1 - 0.05 * Math.exp(-x * 30)), (x) => inUit(d, 0.07, 0.09)(x) * (0.85 + 0.15 * Math.sin(x * 37 + 1))); }
  scheepsbel(t, n = 2, v = 0.3) { for (let i = 0; i < n; i++) for (const [h, a, q] of [[1180, 1, 2.6], [2370, 0.5, 4], [3140, 0.36, 6], [4710, 0.18, 9]]) this.toon(t + Math.floor(i / 2) * 0.75 + (i % 2) * 0.26, 1.6, v * 0.5 * a, () => h, (x) => Math.min(1, x * 700) * Math.exp(-x * q)); }
  papierhout(t, v = 0.3) { this.papier(t, v * 0.7, 0.24); this.ruis(t, 0.24, v * 0.25, () => 700, boogje(0.24)); this.toon(t + 0.22, 0.06, v * 0.5, () => 210, (x) => Math.exp(-x * 60)); }

  // ---------- Hoofdstuk 4 en 5 ----------
  papierklap(t, v = 0.4) { this.ruis(t, 0.07, v * 1.2, (x) => 5200 * Math.exp(-x * 30) + 900, (x) => Math.exp(-x * 45)); this.papier(t + 0.02, v * 0.5, 0.16); }
  kassabel(t, v = 0.32) { this.schakelaar(t, v * 0.6); for (const h of [2093, 4186, 6270]) this.toon(t + 0.06, 0.8, (v * 0.55 * 2093) / h, () => h, (x) => Math.min(1, x * 900) * Math.exp(-x * 6)); this.ruis(t + 0.1, 0.16, v * 0.6, () => 1300, (x) => Math.exp(-x * 22)); this.munten(t + 0.2, 3, v * 0.35); }
  krak1(t, v = 0.28) { this.ruis(t, 0.025, v * 1.6, () => 5600, (x) => Math.exp(-x * 170)); this.toon(t, 0.05, v * 0.7, (x) => 1700 - 9000 * x, (x) => Math.exp(-x * 90)); }
  deurdicht(t, v = 0.5) { this.toon(t, 0.26, v, (x) => 74 + 90 * Math.exp(-x * 40), (x) => Math.exp(-x * 15)); this.ruis(t, 0.09, v * 0.8, () => 1300, (x) => Math.exp(-x * 40)); this.klink(t + 0.07, v * 0.4); }
  klink(t, v = 0.3) { for (const [a, h] of [[0, 1500], [0.07, 1050]]) { this.toon(t + a, 0.05, v, () => h, (x) => Math.exp(-x * 90)); this.ruis(t + a, 0.03, v * 0.7, () => 3600, (x) => Math.exp(-x * 120)); } }
  deuropen(t, v = 0.35, d = 0.7) { this.klink(t, v * 0.8); this.scharnier(t + 0.12, d, v * 0.5); this.ruis(t + 0.1, d, v * 0.35, () => 380, boogje(d)); }
  scharnier(t, d = 0.6, v = 0.18) { this.zaag(t, d, v * 0.7, (x) => 420 + 330 * (x / d) + 60 * Math.sin(x * 37), () => 2300, (x) => boogje(d)(x) * (0.35 + 0.65 * Math.abs(Math.sin(x * 83)))); }
  deurzwaai(t, v = 0.6) { this.klink(t - 0.05, v * 0.3); this.ruis(t, 0.2, v * 0.7, (x) => 300 + 2600 * x, (x) => x * 5); this.klap(t + 0.2, v * 0.6); this.toon(t + 0.2, 0.3, v * 0.5, () => 62, (x) => Math.exp(-x * 12)); }
  // Handpers: n slagen in ritme
  pers(t, n = 4, v = 0.4, stap = 0.62) { for (let i = 0; i < n; i++) { const a = t + i * stap; this.scharnier(a, stap * 0.35, v * 0.22); this.toon(a + stap * 0.42, 0.24, v, (x) => 58 + 70 * Math.exp(-x * 40), (x) => Math.exp(-x * 15)); this.ruis(a + stap * 0.42, 0.1, v * 0.9, () => 900, (x) => Math.exp(-x * 32)); this.sisje(a + stap * 0.6, 0.16, v * 0.25); this.papier(a + stap * 0.74, v * 0.35, 0.16); } }
  muntje(t, v = 0.3) { for (const [a, k] of [[0, 1], [0.13, 0.55], [0.22, 0.35], [0.28, 0.25], [0.32, 0.15]]) for (const h of [3300, 5150]) this.toon(t + a, 0.25, v * k * 0.6, () => h * (1 + a * 0.06), (x) => Math.exp(-x * 20)); }
  kaart(t, v = 0.35) { this.ruis(t, 0.05, v, () => 4200, (x) => Math.exp(-x * 70)); this.ruis(t + 0.045, 0.04, v * 0.8, () => 1900, (x) => Math.exp(-x * 90)); }
  // Kaarten schudden: riffel en waaier
  schudden(t, d = 1, v = 0.28) { for (let x = 0, i = 0; x < d; i++) { this.ruis(t + x, 0.02, v * (0.6 + 0.4 * r01(i)), () => 3600 + 900 * r01(i + 5), (y) => Math.exp(-y * 170)); x += 0.024 + 0.02 * Math.abs(Math.sin((x / d) * Math.PI * 2)); } this.papier(t + d, v * 0.6, 0.18); }
  kastdeur(t, v = 0.35) { this.scharnier(t, 0.55, v * 0.7); this.toon(t + 0.55, 0.12, v, (x) => 140 + 60 * Math.exp(-x * 60), (x) => Math.exp(-x * 30)); }
  // Vlieg: zoemt langs; land: stopt abrupt aan het eind
  vlieg(t, d = 1.6, v = 0.1) { this.zaag(t, d, v, (x) => 212 + 26 * Math.sin(x * 5.2) + 9 * Math.sin(x * 23), (x) => 1500 + 700 * Math.sin(x * 3.1), (x) => Math.min(1, x * 4) * Math.min(1, (d - x) * 60) * (0.45 + 0.55 * Math.abs(Math.sin(x * 2.3 + 0.4)))); }
  krekels(t, d, v = 0.06) { for (const [f0, w, z] of [[4350, 0.52, 0], [4720, 0.67, 0.21], [3980, 0.83, 0.4]]) for (let x = z; x < d - 0.3; x += w) for (let k = 0; k < 3; k++) this.toon(t + x + k * 0.055, 0.045, v * (0.6 + 0.4 * r01(x + k)), () => f0, boogje(0.045)); }
  zucht(t, v = 0.25, d = 0.8) { this.ruis(t, d, v, (x) => 1300 - 850 * (x / d), (x) => Math.min(1, x * 9) * (1 - x / d) ** 1.2); this.zaag(t, d * 0.7, v * 0.12, (x) => 150 - 50 * x, () => 600, (x) => boogje(d * 0.7)(x)); }
  inktkussen(t, v = 0.3) { this.toon(t, 0.12, v, (x) => 120 - 200 * x, (x) => Math.exp(-x * 26)); this.ruis(t + 0.02, 0.1, v * 0.6, () => 600, (x) => Math.exp(-x * 30)); this.ruis(t + 0.17, 0.05, v * 0.4, (x) => 900 + 14000 * x, boogje(0.05)); }

  // ---------- Hoofdstuk 6 tot en met 8 ----------
  plankval(t, v = 0.45) { this.hout(t, v * 0.8); for (const [a, k] of [[0.28, 1], [0.46, 0.55], [0.56, 0.3], [0.62, 0.18]]) { this.toon(t + a, 0.13, v * k, () => 270, (x) => Math.exp(-x * 32)); this.hout(t + a, v * k * 0.6); } }
  // Morse: onregelmatig patroon zonder echte tekst
  morse(t, d = 2, v = 0.14, zaad = 1) { for (let x = 0, i = 0; x < d - 0.05; i++) { const l = r01(zaad * 7 + i) > 0.55 ? 0.17 : 0.055, D = Math.min(l, d - x); this.toon(t + x, D, v, () => 760, inUit(D, 0.004, 0.006)); this.toon(t + x, 0.012, v * 0.7, () => 2400, (y) => Math.exp(-y * 300)); x += l + (r01(zaad * 3 + i * 5) > 0.75 ? 0.19 : 0.06); } }
  vonk(t, d = 0.6, v = 0.2) { this.ruis(t, d, v * 1.3, (x) => 5200 + 2600 * Math.sin(x * 97), (x) => inUit(d)(x) * (Math.sin(x * 233) > 0.1 ? 1 : 0.2)); this.toon(t, d, v * 0.35, (x) => 1400 + 1500 * (x / d), (x) => inUit(d)(x) * (0.5 + 0.5 * Math.sin(x * 160))); }
  sleutels(t, n = 7, v = 0.2) { for (let i = 0; i < n; i++) { const a = i * 0.085 + 0.03 * r01(i); for (const h of [2700 + 1500 * r01(i + 2), 5200 + 900 * r01(i + 9)]) this.toon(t + a, 0.2, v * (0.5 + 0.5 * r01(i + 4)), () => h, (x) => Math.exp(-x * 26)); } }
  fluitdeuntje(t, v = 0.12) { [[0, 79, 0.16], [0.18, 79, 0.1], [0.3, 84, 0.3], [0.64, 83, 0.14], [0.8, 79, 0.36]].forEach(([a, n, d]) => { this.toon(t + a, d, v, (x) => hz(n) * (1 + 0.01 * Math.sin(x * 36)), inUit(d, 0.02, 0.05)); this.ruis(t + a, d, v * 0.35, () => 2600, inUit(d, 0.02, 0.05)); }); }
  mist(t, d, v = 0.05) { this.ruis(t, d, v, (x) => 230 + 60 * Math.sin(x * 0.7), (x) => inUit(d, 0.8, 0.8)(x) * (0.75 + 0.25 * Math.sin(x * 0.9))); }
  stokpiep(t, n = 3, v = 0.16) { for (let i = 0; i < n; i++) this.zaag(t + i * 0.32, 0.18, v, (x) => (i % 2 ? 1150 : 980) * (1 + 0.8 * x), () => 3200, (x) => boogje(0.18)(x) * (0.5 + 0.5 * Math.sin(x * 240))); }
  lantaarnzoem(t, d, v = 0.06) { for (const [h, a] of [[100, 1], [200, 0.6], [400, 0.25]]) this.toon(t, d, v * a, () => h, (x) => inUit(d, 0.2, 0.2)(x) * (0.85 + 0.15 * Math.sin(x * 13))); }
  haakkraak(t, v = 0.2) { this.krak(t, 0.5, v); this.haakje(t + 0.3, v * 0.35, 2); }
  zwarestap(t, v = 0.5) { this.toon(t, 0.2, v, (x) => 52 + 60 * Math.exp(-x * 40), (x) => Math.exp(-x * 17)); this.ruis(t, 0.08, v * 0.5, () => 900, (x) => Math.exp(-x * 45)); this.krak(t + 0.05, 0.2, v * 0.16); }
  // Tafel die kreunt onder Fisk
  kreun(t, d = 1.2, v = 0.32) { this.zaag(t, d, v, (x) => 62 + 40 * boogje(d)(x) + 7 * Math.sin(x * 33), () => 900, (x) => boogje(d)(x) ** 0.8); this.krak(t + d * 0.3, d * 0.5, v * 0.8); }
  kopjeschuif(t, d = 1.6, v = 0.16) { this.ruis(t, d, v, (x) => 1500 + 500 * Math.sin(x * 11), (x) => inUit(d, 0.2, 0.05)(x) * (0.5 + 0.5 * Math.abs(Math.sin(x * 19)))); for (let x = 0.1, i = 0; x < d; x += 0.13 + 0.05 * r01(i), i++) this.toon(t + x, 0.08, v * 0.7, () => 2500 + 300 * r01(i), (y) => Math.exp(-y * 55)); }
  kopneer(t, v = 0.3) { for (const [a, k] of [[0, 1], [0.05, 0.4]]) for (const h of [1900, 3150]) this.toon(t + a, 0.16, v * k * 0.7, () => h, (x) => Math.exp(-x * 32)); }
  slok(t, v = 0.3) { this.ruis(t, 0.3, v * 0.6, (x) => 1300 + 900 * Math.sin(x * 60), boogje(0.3)); this.slik(t + 0.42, v); this.zucht(t + 0.75, v * 0.4, 0.4); }
  // Gestommel achter een deur: doffe klappen, schuiven, geen stemmen
  gestommel(t, d = 2, v = 0.35) { for (let x = 0, i = 0; x < d - 0.15; i++) { const z = 0.5 + 0.5 * r01(i); this.toon(t + x, 0.18, v * z, (y) => 60 + 60 * r01(i + 3) + 60 * Math.exp(-y * 50), (y) => Math.exp(-y * 19)); this.ruis(t + x, 0.08, v * z * 0.7, () => 480 + 500 * r01(i + 7), (y) => Math.exp(-y * 38)); if (i % 4 === 2) this.stoelschuif(t + x, v * 0.3, 0.22); x += 0.09 + 0.17 * r01(i + 11); } }
  // Van de trap: n treden, steeds sneller, en een plof onderaan. Geeft de tijd van de plof terug
  trapval(t, n = 9, v = 0.5) { let x = 0; for (let i = 0; i < n; i++) { this.toon(t + x, 0.16, v * (0.7 + 0.3 * r01(i)), (y) => 70 + 14 * (i % 3) + 80 * Math.exp(-y * 45), (y) => Math.exp(-y * 20)); this.hout(t + x, v * 0.35); if (i % 3 === 1) this.sleutels(t + x, 2, v * 0.16); x += 0.24 - (i / n) * 0.1; } this.boekplof(t + x + 0.06, v * 1.1); this.toon(t + x + 0.06, 0.4, v, (y) => 44 + 50 * Math.exp(-y * 25), (y) => Math.exp(-y * 9)); return t + x + 0.06; }
  // Knoop of munt die wegrolt en uitdraait
  knoop(t, d = 1.6, v = 0.18) { this.rol(t, d, v * 0.6, { hoog: 2.2 }); this.draaiuit(t + d * 0.7, d * 0.5, v * 0.6, 2600); }
  // Schijf die uitdraait: tikken die steeds sneller komen en dan stoppen. Voor de wieldop: d 4 tot 6, toon 640
  draaiuit(t, d = 4, v = 0.25, toon = 640) { for (let x = 0; x < d; ) { const u = x / d, w = Math.max(0.018, 0.2 * (1 - u) ** 1.3); for (const [h, a] of [[1, 1], [2.31, 0.5], [3.87, 0.25]]) this.toon(t + x, Math.min(0.16, w * 1.6), v * (1 - u * 0.55) * a, () => toon * h * (1 + u * 0.12), (y) => Math.min(1, y * 900) * Math.exp(-y * 24)); x += w; } }

  // ---------- Hoofdstuk 9 en 10 ----------
  dribbel(t, n = 8, v = 0.2, stap = 0.14) { for (let i = 0; i < n; i++) this.voetstap(t + i * stap, v * (i % 2 ? 0.8 : 1), true); }
  // Marsje op kornet en trom dat stilvalt: laatste noot zakt weg
  marsval(t, v = 0.26) { [[0, 67], [0.25, 67], [0.5, 72], [0.75, 72], [1, 74], [1.25, 74], [1.5, 76]].forEach(([a, n], i) => { this.kornet(t + a, n, 0.18, v); if (i % 2 === 0) this.roffeltje(t + a, v * 0.5); }); this.zaag(t + 1.75, 0.9, v * 0.5, (x) => hz(72) * 2 ** (-x * 1.1), (x) => 1600 - 1300 * x, inUit(0.9, 0.02, 0.4)); }
  kerkklok(t, n = 1, v = 0.35, stap = 2, noot = 55) { for (let i = 0; i < n; i++) for (const [k, a, s] of [[0.5, 0.6, 0.6], [1, 1, 0.9], [1.19, 0.5, 1.3], [1.5, 0.35, 1.7], [2, 0.55, 1.5], [2.74, 0.25, 3], [4.1, 0.12, 5]]) this.toon(t + i * stap, 3.5, v * 0.36 * a, () => hz(noot) * k, (x) => Math.min(1, x * 250) * Math.exp(-x * s) * Math.min(1, (3.5 - x) * 4)); }
  poets(t, d = 1.2, v = 0.2) { this.ruis(t, d, v, (x) => 2100 + 700 * Math.sin(x * 26), (x) => inUit(d)(x) * Math.abs(Math.sin(x * 13)) ** 0.8); this.toon(t + d, 0.4, v * 0.5, () => 4200, (x) => Math.exp(-x * 12)); }
  wijzertik(t, v = 0.35) { this.toon(t, 0.05, v, () => 980, (x) => Math.exp(-x * 90)); this.hout(t + 0.01, v * 0.5); }
  // Kwast: twee natte halen en een klap
  plak(t, v = 0.35) { for (const a of [0, 0.15]) this.ruis(t + a, 0.13, v * 0.9, (x) => 700 + 5200 * x, boogje(0.13)); this.ruis(t + 0.32, 0.07, v * 1.3, () => 1500, (x) => Math.exp(-x * 45)); this.toon(t + 0.32, 0.1, v * 0.7, () => 150, (x) => Math.exp(-x * 35)); }
  // Droge wielen die langzaam rollen: piepjes in een ronde
  wielpiep(t, d = 3, v = 0.12, { van = 0.9, naar = 2.2 } = {}) { for (let x = 0, i = 0; x < d - 0.1; i++) { const q = van + (naar - van) * (x / d), l = 0.4 / q; this.zaag(t + x, l, v, (y) => (i % 2 ? 1320 : 1180) * (1 + 0.12 * Math.sin((y / l) * Math.PI)), () => 3000, (y) => boogje(l)(y) ** 2); x += 1 / q / 1.6; } this.ruis(t, d, v * 0.7, () => 240, inUit(d, 0.3, 0.3)); }
  railtik(t, d = 3, v = 0.22, tempo = 1.4) { for (let x = 0; x < d - 0.1; x += 1 / tempo) for (const a of [0, 0.12]) { this.toon(t + x + a, 0.1, v, () => 118, (y) => Math.exp(-y * 40)); this.ruis(t + x + a, 0.05, v * 0.8, () => 1500, (y) => Math.exp(-y * 70)); } this.ruis(t, d, v * 0.35, () => 210, inUit(d, 0.2, 0.2)); }
  lucifer(t, v = 0.35) { this.ruis(t, 0.14, v * 0.9, (x) => 2600 + 9000 * x, (x) => x * 7); this.ruis(t + 0.14, 0.7, v, (x) => 700 + 4200 * Math.exp(-x * 9), (x) => Math.min(1, x * 60) * Math.exp(-x * 5)); }
  stoomstoot(t, v = 0.36, d = 0.7) { this.ruis(t, d, v * 1.4, (x) => 420 + 3000 * Math.exp(-x * 6), (x) => Math.min(1, x * 45) * Math.exp(-x * 5)); this.toon(t, 0.2, v * 0.6, () => 66, (x) => Math.exp(-x * 14)); }
  sis(t, d = 1.5, v = 0.2) { this.ruis(t, d, v * 1.3, (x) => 6200 - 2600 * (x / d), (x) => Math.min(1, x * 25) * (1 - x / d) ** 1.4); }
  sisje(t, d = 0.2, v = 0.1) { this.sis(t, d, v); }
  koe(t, v = 0.32, d = 1.4) { const f0 = (x) => 118 + 46 * boogje(d)(x) - 14 * (x / d); this.zaag(t, d, v * 1.2, f0, (x) => 420 + 700 * boogje(d)(x), (x) => inUit(d, 0.14, 0.25)(x)); this.zaag(t, d, v * 0.4, (x) => f0(x) * 2.01, () => 900, (x) => inUit(d, 0.3, 0.4)(x)); }
  wisselklap(t, v = 0.5) { this.scharnier(t, 0.22, v * 0.35); this.toon(t + 0.24, 0.35, v * 0.6, () => 330, (x) => Math.exp(-x * 13)); this.klopijzer(t + 0.24, v * 0.7); this.toon(t + 0.24, 0.2, v, (x) => 80 + 60 * Math.exp(-x * 50), (x) => Math.exp(-x * 20)); }
  hobbel(t, n = 6, v = 0.3) { for (let i = 0; i < n; i++) { this.toon(t + i * (0.17 + i * 0.03), 0.15, v * (1 - i / (n + 2)), () => 74 + 20 * (i % 2), (x) => Math.exp(-x * 20)); this.krak(t + i * (0.17 + i * 0.03), 0.14, v * 0.4); } }
  seinarm(t, v = 0.3) { this.scharnier(t, 0.25, v * 0.5); this.klink(t + 0.25, v); }

  // ---------- Hoofdstuk 11 tot en met 14 ----------
  kwaak(t, v = 0.35, n = 1) { for (let k = 0; k < n; k++) for (const [a, d, h] of [[0, 0.13, 92], [0.16, 0.22, 112]]) this.zaag(t + k * 0.8 + a, d, v * 1.5, (x) => h * (1 + 0.25 * (x / d)), () => 1250, (x) => boogje(d)(x) * (0.35 + 0.65 * Math.abs(Math.sin(x * 95)))); }
  ijzerkreun(t, d = 1.6, v = 0.35) { for (const [h, a] of [[88, 1], [141, 0.7], [233, 0.45]]) this.zaag(t, d, v * a * 0.7, (x) => h * (1 + 0.32 * (x / d) + 0.03 * Math.sin(x * 21)), () => 1300, (x) => boogje(d)(x) * (0.55 + 0.45 * Math.sin(x * 57))); this.klap(t + d, v * 0.7); this.sis(t + d + 0.1, 1.2, v * 0.5); }
  bladeren(t, n = 5, v = 0.25, stap = 0.26) { for (let i = 0; i < n; i++) this.papier(t + i * stap * (0.8 + 0.4 * r01(i)), v * (0.7 + 0.3 * r01(i + 5)), 0.18); }
  tunnelwind(t, d, v = 0.12) { this.ruis(t, d, v, (x) => 190 + 70 * Math.sin(x * 1.1), (x) => inUit(d, 0.6, 0.6)(x)); for (const h of [98, 147]) this.toon(t, d, v * 0.4, (x) => h * (1 + 0.012 * Math.sin(x * 1.7)), (x) => inUit(d, 0.8, 0.8)(x) * (0.6 + 0.4 * Math.sin(x * 1.3))); }
  gemompel(t, d, v = 0.13) { this.apart((q) => { q.menigte(0, d, 1); q.dof(0, d, 520); }, t, d, v); }
  // Mompelend tellen: korte, gelijkmatige lettergrepen zonder woorden. hoog: tweede stem
  tellen(t, d = 2, v = 0.2, { hoog = 1, stap = 0.21 } = {}) { for (let x = 0, i = 0; x < d - 0.1; x += stap, i++) { const h = (112 + 16 * ((i * 3) % 4)) * hoog; this.zaag(t + x, stap * 0.72, v, (y) => h * (1 - 0.25 * y), () => 620 + 380 * r01(i), boogje(stap * 0.72)); this.ruis(t + x, 0.03, v * 0.35, () => 2600, (y) => Math.exp(-y * 90)); } }
  // Moersleutel of ander ijzer dat valt
  ijzerval(t, v = 0.4) { for (const [a, k] of [[0, 1], [0.17, 0.6], [0.28, 0.4], [0.35, 0.25], [0.4, 0.16]]) this.klopijzer(t + a, v * k, 1 + a); }
  klopijzer(t, v = 0.4, hoog = 1) { for (const [h, a, s] of [[940, 1, 9], [2140, 0.7, 13], [3680, 0.45, 18], [5400, 0.25, 26]]) this.toon(t, 0.5, v * 0.5 * a, () => h * hoog, (x) => Math.min(1, x * 1200) * Math.exp(-x * s)); this.ruis(t, 0.03, v * 0.8, () => 4800, (x) => Math.exp(-x * 130)); }
  hamerijzer(t, n = 3, v = 0.4, stap = 0.48) { for (let i = 0; i < n; i++) { this.klopijzer(t + i * stap, v); this.toon(t + i * stap, 0.14, v * 0.7, () => 130, (x) => Math.exp(-x * 30)); } }
  snij(t, n = 4, v = 0.25) { for (let i = 0; i < n; i++) { this.ruis(t + i * 0.34, 0.2, v, (x) => 1700 + 7000 * x, (x) => boogje(0.2)(x) * (0.6 + 0.4 * Math.sin(x * 190))); this.hout(t + i * 0.34 + 0.2, v * 0.25); } }
  // Mondharmonica: thema in de verte; breekt af na n noten
  mondharmonica(t, v = 0.2, { n = 11, bpm = 84, basis = 74 } = {}) { const W = [[0, 1, 0], [1, 0.5, 4], [1.5, 1.4, 5], [3, 0.9, 4], [4, 0.45, 0], [4.5, 1.4, -3], [6, 0.9, 0], [7, 0.45, 2], [7.5, 0.45, 4], [8, 1.9, 2], [10, 1.6, 0]].slice(0, n), s = 60 / bpm; for (const [b, l, i] of W) { const d = l * s; for (const [m, a] of [[0, 1], [-5, 0.45]]) for (const q of [1, 1.006]) this.zaag(t + b * s, d, v * 0.45 * a, (x) => hz(basis + i + m) * q * (1 - 0.03 * Math.exp(-x * 25)), () => 2600, (x) => inUit(d, 0.05, 0.07)(x) * (0.8 + 0.2 * Math.sin(x * 31))); } const e = W.at(-1); return t + (e[0] + e[1]) * s; }
  wielslip(t, d = 1.6, v = 0.25) { for (let x = 0, i = 0; x < d; x += 0.115, i++) this.tsjoek(t + x, v * (0.7 + 0.3 * (i % 2))); this.zaag(t, d, v * 0.5, (x) => 1650 + 380 * Math.sin(x * 9) + 90 * Math.sin(x * 61), () => 3600, (x) => inUit(d, 0.08, 0.15)(x) * (0.4 + 0.6 * Math.abs(Math.sin(x * 27)))); }
  // Veel laarzen: n stappen, in de maat (marcheren) of door elkaar (gras, rennen). klein/zacht met v
  laarzen(t, d = 2, v = 0.2, { maat = false, tempo = 2, gras = false, los = 5 } = {}) { if (maat) for (let x = 0; x < d - 0.1; x += 1 / tempo) for (let k = 0; k < los; k++) this.voetstap(t + x + 0.022 * r01(x * 9 + k), v * (0.45 + 0.4 * r01(k))); else for (let i = 0; i < d * tempo * los; i++) { const x = ((i * 0.6180339) % 1) * (d - 0.12); if (gras) this.ruis(t + x, 0.09, v * (0.5 + 0.5 * r01(i)), () => 1500 + 900 * r01(i + 3), boogje(0.09)); else this.voetstap(t + x, v * (0.4 + 0.5 * r01(i))); if (gras && i % 3 === 0) this.toon(t + x, 0.08, v * 0.7, () => 80, (y) => Math.exp(-y * 40)); } }
  // Marcherende soldaten in de verte
  marcheer(t, d = 4, v = 0.2, tempo = 1.9) { this.laarzen(t, d, v, { maat: true, tempo, los: 4 }); }
  // De botsing: één doffe bons, niet groot
  bons(t, v = 0.62) { this.toon(t, 0.7, v, (x) => 41 + 60 * Math.exp(-x * 26), (x) => Math.min(1, x * 500) * Math.exp(-x * 6.5)); this.ruis(t, 0.2, v * 0.7, () => 420, (x) => Math.exp(-x * 20)); this.toon(t, 0.5, v * 0.16, () => 233, (x) => Math.exp(-x * 9)); }
  glasbreuk(t, v = 0.35) { this.ruis(t, 0.09, v * 1.1, () => 7000, (x) => Math.exp(-x * 45)); for (let i = 0; i < 16; i++) { const a = r01(i) ** 2 * 0.7; this.toon(t + a, 0.18, v * 0.4 * (1 - a), () => 2700 + 4800 * r01(i + 20), (x) => Math.min(1, x * 900) * Math.exp(-x * 30)); } }
  houttegen(t, v = 0.4) { this.hout(t, v); this.toon(t, 0.1, v * 0.8, () => 420, (x) => Math.exp(-x * 42)); this.ruis(t, 0.04, v * 0.6, () => 2300, (x) => Math.exp(-x * 90)); }
  // Vechtpartij van stokken, d seconden, klein gehouden
  stokgevecht(t, d = 3, v = 0.3) { for (let i = 0; i < d * 5; i++) this.houttegen(t + ((i * 0.6180339) % 1) * (d - 0.1), v * (0.45 + 0.55 * r01(i))); this.geroep(t, d, v * 0.55); }
  // Schot met naklank over de heuvel
  schot(t, v = 0.24) { this.knal(t, v); this.ruis(t + 0.05, 1.2, v * 0.4, (x) => 900 * Math.exp(-x * 2.4) + 160, (x) => Math.exp(-x * 3.4)); for (const [a, k] of [[0.42, 0.2], [0.83, 0.1]]) this.ruis(t + a, 0.4, v * k, () => 500, (x) => Math.exp(-x * 8)); }
  // Woordeloos geschreeuw van een groep; hoog: 1 of 1.25 voor de andere kant. Zet er echo() overheen
  geroep(t, d = 1.5, v = 0.3, hoog = 1) { for (let i = 0; i < 9; i++) { const h = (165 + i * 21) * hoog, a = 0.18 * r01(i), D = d - a - 0.15 * r01(i + 4); this.zaag(t + a, D, v * 0.22, (x) => h * (1 + 0.24 * boogje(D)(x) + 0.05 * Math.sin(x * (17 + i))), (x) => 900 + 700 * Math.sin(x * (5 + i * 0.6) + i), (x) => inUit(D, 0.06, 0.16)(x) * (0.6 + 0.4 * Math.max(0, Math.sin(x * (9 + i) + i)))); } this.ruis(t, d, v * 0.25, () => 1300, (x) => inUit(d, 0.08, 0.2)(x)); }
  // Twee koren om de beurt: [links, rechts, links ...], elk d lang, met echo
  koren(t, n = 4, v = 0.3, d = 1.1, rust = 0.25) { for (let i = 0; i < n; i++) this.apart((q) => { q.geroep(0, d, 1, i % 2 ? 1.22 : 1); q.echo(0, d, { stap: 0.31, terug: 0.4, keer: 3 }); }, t + i * (d + rust), d + 1.2, v * (i % 2 ? 0.85 : 1)); return t + n * (d + rust); }
  takbreuk(t, v = 0.28) { this.krak1(t, v); this.scheur(t + 0.05, v * 0.6, 0.25); this.ruis(t + 0.5, 0.25, v * 0.6, () => 1500, boogje(0.25)); this.toon(t + 0.72, 0.14, v * 0.8, () => 110, (x) => Math.exp(-x * 28)); }
  // Trommels van de militie: komen van ver (van) dichterbij (naar)
  militie(t, d = 4, v = 0.32, { van = 0.25, naar = 1, bpm = 108 } = {}) { const s = 60 / bpm; for (let i = 0; i * s * 0.25 < d - 0.1; i++) { const x = i * s * 0.25, k = i % 16, w = v * (van + (naar - van) * (x / d)); if ([0, 4, 6, 8, 12, 13, 14, 15].includes(k)) this.roffeltje(t + x, w * (k % 4 ? 0.5 : 0.9)); if (k % 8 === 0) this.trom(t + x, w * 0.9, 88); } }
  wagonpiep(t, d = 2, v = 0.25) { this.wielpiep(t, d, v * 0.6, { van: 1, naar: 0.7 }); this.railtik(t, d, v * 0.5, 0.9); this.kreun(t + d - 0.3, 0.6, v); }
  planken(t, n = 4, v = 0.38, stap = 0.42) { for (let i = 0; i < n; i++) { this.scheur(t + i * stap, v * 0.4, 0.14); this.toon(t + i * stap + 0.2, 0.16, v, () => 190 + 60 * r01(i), (x) => Math.exp(-x * 24)); this.hout(t + i * stap + 0.2, v * 0.7); } }
  vogels(t, d, v = 0.09) { for (let x = 0.1, i = 0; x < d - 0.4; i++) { const n = 2 + Math.floor(r01(i) * 3), f0 = 2700 + 1500 * r01(i + 7); for (let k = 0; k < n; k++) this.toon(t + x + k * 0.12, 0.09, v * (0.5 + 0.5 * r01(i + k)), (y) => f0 * (1 + 0.24 * Math.sin((y / 0.09) * Math.PI) * (i % 2 ? 1 : -1)), boogje(0.09)); x += 0.5 + 1.1 * r01(i + 13); } }
  vlagklap(t, d = 2, v = 0.2) { for (let x = 0, i = 0; x < d; i++) { this.ruis(t + x, 0.09, v * (0.5 + 0.5 * r01(i)), () => 900 + 900 * r01(i + 2), (y) => Math.exp(-y * 30)); x += 0.1 + 0.13 * r01(i + 6); } }

  // ---------- Hoofdstuk 15 en 16 ----------
  luikje(t, v = 0.32) { this.ruis(t, 0.1, v * 0.7, () => 1300, boogje(0.1)); this.hout(t + 0.1, v); this.toon(t + 0.1, 0.08, v * 0.7, () => 260, (x) => Math.exp(-x * 45)); }
  // Diepe keelschraap van de echte agent
  keelschraap(t, v = 0.4) { for (const [a, d] of [[0, 0.28], [0.36, 0.42]]) { this.zaag(t + a, d, v * 1.2, (x) => 74 - 14 * (x / d) + 5 * Math.sin(x * 90), () => 640, (x) => inUit(d, 0.03, 0.1)(x) * (0.5 + 0.5 * Math.abs(Math.sin(x * 66)))); this.ruis(t + a, d, v * 0.35, () => 1100, (x) => inUit(d, 0.03, 0.1)(x)); } }
  koffer(t, v = 0.45) { this.boekplof(t, v); this.toon(t, 0.2, v * 0.7, () => 84, (x) => Math.exp(-x * 17)); this.klink(t + 0.12, v * 0.35); }
  // Plankjes in een la en de la dicht
  la(t, v = 0.4, n = 2) { for (let i = 0; i < n; i++) this.plankje(t + i * 0.42, v * 0.8); const a = t + n * 0.42 + 0.15; this.ruis(a, 0.32, v * 0.7, (x) => 380 + 500 * x, boogje(0.32)); this.toon(a + 0.32, 0.14, v, () => 135, (x) => Math.exp(-x * 28)); }
  boeien(t, v = 0.35) { for (let i = 0; i < 5; i++) this.klink(t + i * 0.035, v * 0.4); this.klopijzer(t + 0.2, v * 0.6, 1.7); this.sleutels(t + 0.25, 4, v * 0.35); }
  // Bladzijde die wordt omgeslagen
  bladzijde(t, v = 0.28) { this.papier(t, v, 0.34); this.ruis(t + 0.3, 0.05, v * 0.6, () => 2600, (x) => Math.exp(-x * 70)); }
  rennetjes(t, d = 1.6, v = 0.2) { this.dribbel(t, Math.floor(d / 0.105), v, 0.105); }
  tenen(t, n = 6, v = 0.12, stap = 0.34) { for (let i = 0; i < n; i++) { this.toon(t + i * stap, 0.05, v, () => 620 + 60 * (i % 2), (x) => Math.exp(-x * 70)); this.pizz(t + i * stap, 72 + [0, 2, 3, 5, 3, 2][i % 6], 0.12, v * 0.8); } }
  kalenderregen(t, d = 3, v = 0.22) { this.geritsel(t, d, v); }
  // Lage cello, langzaam; noten MIDI
  cello(t, d = 6, v = 0.2, noten = [38, 36, 34, 33]) { const l = d / noten.length; noten.forEach((n, i) => { for (const q of [1, 1.004, 0.997]) this.zaag(t + i * l, l + 0.25, v * 0.42, (x) => hz(n) * q * (1 + 0.004 * Math.sin(x * 30) * Math.min(1, x * 2)), () => 520, inUit(l + 0.25, 0.25, 0.25)); }); }
  scheepshoorn(t, d = 1.8, v = 0.38) { for (const [h, a] of [[116.5, 1], [146.8, 0.8], [233, 0.35]]) this.zaag(t, d, v * a * 0.75, (x) => h * (1 - 0.05 * Math.exp(-x * 9)), () => 760, inUit(d, 0.12, 0.3)); this.ruis(t, d, v * 0.15, () => 1500, inUit(d, 0.12, 0.3)); }

  // ---------- Hoofdstuk 17 en 18 ----------
  metronoom(t0, t1, v = 0.22, bpm = 92) { for (let t = t0, i = 0; t < t1 - 0.05; t += 60 / bpm, i++) { this.hout(t, v * (i % 4 ? 0.8 : 1.1)); this.toon(t, 0.03, v * 0.5, () => (i % 4 ? 1700 : 2300), (x) => Math.exp(-x * 140)); } }
  // Zwevende sterrentonen
  sterren(t, d = 5, v = 0.12) { [74, 81, 85, 88, 90].forEach((n, i) => { for (const q of [1, 1.003]) this.toon(t + i * d * 0.09, d - i * d * 0.09, v * 0.4, (x) => hz(n) * q * (1 + 0.002 * Math.sin(x * 4 + i)), (x) => inUit(d - i * d * 0.09, d * 0.25, d * 0.3)(x) * (0.7 + 0.3 * Math.sin(x * 1.9 + i))); }); }
  horlogeklik(t, v = 0.45) { this.toon(t, 0.05, v, () => 2900, (x) => Math.exp(-x * 110)); this.toon(t, 0.4, v * 0.3, () => 5200, (x) => Math.exp(-x * 14)); this.toon(t, 0.08, v * 0.6, () => 620, (x) => Math.exp(-x * 60)); }
  // Tikken dat luider en sneller wordt en stopt op t1
  aftellen(t0, t1, { van = 0.05, naar = 0.3, snel = 1.8 } = {}) { for (let t = t0, i = 0; t < t1 - 0.02; i++) { const u = (t - t0) / (t1 - t0), v = van + (naar - van) * u * u; this.toon(t, 0.05, v, () => (i % 2 ? 1500 : 1900), (x) => Math.exp(-x * 95)); this.hout(t, v * 0.4); t += 0.5 / (1 + (snel - 1) * u); } }
  knokkels(t, n = 5, v = 0.28) { for (let i = 0; i < n; i++) this.krak1(t + i * 0.13 + 0.05 * r01(i), v * (0.6 + 0.4 * r01(i + 2))); }
  boekrug(t, v = 0.3) { this.krak(t, 0.7, v); this.scharnier(t + 0.1, 0.6, v * 0.35); this.boekplof(t + 0.75, v * 0.5); }
  // Water: kabbelen tegen de romp. rad: schoepen van de stoomboot erbij
  water(t, d, v = 0.12, { rad = false } = {}) { this.ruis(t, d, v, (x) => 560 + 240 * Math.sin(x * 1.9) + 90 * Math.sin(x * 5.3), (x) => inUit(d, 0.3, 0.3)(x) * (0.6 + 0.4 * Math.sin(x * 2.4))); for (let x = 0.2, i = 0; x < d - 0.1; x += 0.35 + 0.5 * r01(i), i++) this.bubbel(t + x, v * 0.5, 330 + 260 * r01(i + 3)); if (rad) for (let x = 0; x < d - 0.2; x += 0.32) this.ruis(t + x, 0.24, v * 1.1, (y) => 1500 * Math.exp(-y * 9) + 300, boogje(0.24)); }
  biljetten(t, n = 6, v = 0.22) { for (let i = 0; i < n; i++) { this.ruis(t + i * 0.2, 0.09, v, (x) => 3000 + 2600 * x * 10, boogje(0.09)); this.ruis(t + i * 0.2 + 0.09, 0.03, v * 0.8, () => 1800, (x) => Math.exp(-x * 90)); } }
  // Roeislag: dol piept, blad in het water, druppels
  roeislag(t, n = 1, v = 0.28, stap = 1.5) { for (let i = 0; i < n; i++) { const a = t + i * stap; this.scharnier(a, 0.25, v * 0.35); this.plons(a + 0.22, v * 0.4); this.ruis(a + 0.3, 0.55, v * 0.6, (x) => 700 + 500 * x, boogje(0.55)); for (let k = 0; k < 4; k++) this.druppel(a + 0.95 + k * 0.11, v * 0.2); } }
  takel(t, d = 1.4, v = 0.2) { this.touwpiep(t, Math.floor(d / 0.4), v * 0.8, 0.4); }
  // Rijden in een wagon
  rails(t, d, v = 0.18) { this.railtik(t, d, v, 1.7); }
  // Gelach van een groep zonder woorden; gebruik apart() met dof() voor achter het raam
  gelach(t, d = 1.6, v = 0.25) { for (let i = 0; i < 6; i++) for (let x = 0.1 * r01(i), k = 0; x < d - 0.1; x += 0.17 + 0.02 * i, k++) this.zaag(t + x, 0.1, v * 0.3 * (1 - (x / d) * 0.6), (y) => (120 + i * 26) * (1.25 - 0.03 * k) * (1 - y), () => 950 + 90 * i, boogje(0.1)); }
  gelachdof(t, d = 1.6, v = 0.3) { this.apart((q) => { q.gelach(0, d, 1); q.dof(0, d, 430); }, t, d, v); }

  // ---------- Hoofdstuk 19 en 20 ----------
  eierlepel(t, n = 6, v = 0.22) { for (let i = 0; i < n; i++) { const a = i * 0.17 + 0.09 * r01(i); for (const h of [3700 + 500 * r01(i + 2), 6100]) this.toon(t + a, 0.13, v * (0.5 + 0.5 * r01(i + 5)), () => h, (x) => Math.exp(-x * 38)); this.ruis(t + a, 0.02, v * 0.6, () => 4800, (x) => Math.exp(-x * 170)); } }
  // Vijftig man aan het ontbijt: lepeltjes, smakken, geen stemmen
  ontbijt(t, d = 4, v = 0.2) { for (let i = 0; i < d * 6; i++) this.eierlepel(t + ((i * 0.6180339) % 1) * (d - 0.3), 1, v * (0.4 + 0.5 * r01(i))); for (let i = 0; i < d * 3; i++) this.kauw(t + ((i * 0.7548777) % 1) * (d - 0.2), v * (0.4 + 0.5 * r01(i + 9))); }
  smak(t, n = 3, v = 0.28) { for (let i = 0; i < n; i++) { this.kauw(t + i * 0.3, v); this.ruis(t + i * 0.3 + 0.13, 0.03, v * 0.9, () => 2400, (x) => Math.exp(-x * 100)); } }
  // Zilveren lepels tellen: regelmatig, één voor één
  lepels(t, n = 6, v = 0.26, stap = 0.36) { for (let i = 0; i < n; i++) for (const h of [2450 + 60 * (i % 3), 4700, 7300]) this.toon(t + i * stap, 0.4, (v * 0.6 * 2450) / h, () => h, (x) => Math.min(1, x * 900) * Math.exp(-x * 13)); }
  // Ongelijke mars van vijftig man met één blote voet
  ongelijk(t, d = 4, v = 0.22, tempo = 1.8) { for (let x = 0, i = 0; x < d - 0.15; x += 1 / tempo, i++) { for (let k = 0; k < 5; k++) this.voetstap(t + x + 0.1 * r01(i * 5 + k), v * (0.35 + 0.4 * r01(k))); if (i % 2) this.blotevoet(t + x + 0.13, v * 1.1); } }
  blotevoet(t, v = 0.3) { this.ruis(t, 0.05, v * 1.2, () => 2300, (x) => Math.exp(-x * 60)); this.toon(t, 0.06, v * 0.6, (x) => 260 - 1200 * x, (x) => Math.exp(-x * 50)); }
  // Staande klok slaat n keer
  klokslag(t, n = 3, v = 0.34, stap = 0.9) { for (let i = 0; i < n; i++) for (const [h, a, s] of [[392, 1, 2.4], [787, 0.6, 3.4], [1190, 0.3, 5], [2120, 0.18, 8]]) this.toon(t + i * stap, 1.6, v * 0.5 * a, () => h, (x) => Math.min(1, x * 500) * Math.exp(-x * s) * Math.min(1, (1.6 - x) * 6)); }
  inschenken(t, d = 1.6, v = 0.2) { this.ruis(t, d, v * 0.8, (x) => 1200 + 1100 * (x / d), (x) => inUit(d, 0.06, 0.1)(x) * (0.7 + 0.3 * Math.sin(x * 43))); this.toon(t, d, v * 0.35, (x) => 480 + 620 * (x / d) ** 1.3, (x) => inUit(d, 0.1, 0.1)(x) * (0.5 + 0.5 * Math.sin(x * 67))); for (let x = 0.05, i = 0; x < d; x += 0.09, i++) this.bubbel(t + x, v * 0.35, 420 + 380 * (x / d) + 90 * r01(i)); }
  stro(t, d = 0.6, v = 0.22) { this.ruis(t, d, v, (x) => 4300 + 1600 * Math.sin(x * 37), (x) => boogje(d)(x) * (0.35 + 0.65 * Math.abs(Math.sin(x * 61)))); for (let i = 0; i < d * 18; i++) this.ruis(t + r01(i) * d * 0.9, 0.012, v * 0.9, () => 5600, (x) => Math.exp(-x * 260)); }
  briefjes(t, n = 6, v = 0.18, stap = 0.2) { for (let i = 0; i < n; i++) { this.papier(t + i * stap, v, 0.14); this.stro(t + i * stap + 0.12, 0.09, v * 0.6); } }
  plof(t, v = 0.45) { this.toon(t, 0.2, v, (x) => 68 + 50 * Math.exp(-x * 40), (x) => Math.exp(-x * 17)); this.ruis(t, 0.14, v * 0.7, () => 620, (x) => Math.exp(-x * 24)); this.papier(t + 0.04, v * 0.3, 0.14); }
  // Handbel van de vergadering; hoog 1.12 voor de tweede (Ramseys kant)
  handbel(t, v = 0.28, hoog = 1) { for (let i = 0; i < 5; i++) for (const [h, a] of [[1720, 1], [3480, 0.45], [5210, 0.25]]) this.toon(t + i * 0.13, 0.45, v * 0.5 * a * (i % 2 ? 0.75 : 1), () => h * hoog, (x) => Math.min(1, x * 900) * Math.exp(-x * 9)); }

  // ---------- Hoofdstuk 21 en 22 ----------
  // Twee fanfares die net niet gelijk lopen; verschil in seconden
  dubbelfanfare(t, v = 0.32, verschil = 0.17) { this.fanfare(t, v); this.apart((q) => { q.fanfare(0, 1); }, t + verschil, 1.7, v * 0.85); this.kornet(t + verschil + 0.54, 73, 0.8, v * 0.5); }
  goudrol(t, d = 1.4, v = 0.26) { this.ruis(t, d, v * 0.9, () => 260, inUit(d, 0.1, 0.2)); for (let x = 0, i = 0; x < d; x += 0.19, i++) { this.toon(t + x, 0.12, v, () => 128, (y) => Math.exp(-y * 28)); this.toon(t + x, 0.35, v * 0.22, () => 1860 + 40 * (i % 2), (y) => Math.exp(-y * 12)); } }
  daling(t, d = 1.6, v = 0.2) { this.valtoon(t, d, v, 1250, 150); this.pauk(t + d, v * 1.4, 36); }
  // Rekening die uitrolt over de vloer
  papierrol(t, d = 1.8, v = 0.24) { this.ruis(t, d, v * 0.8, (x) => 1900 + 500 * Math.sin(x * 29), (x) => inUit(d, 0.08, 0.3)(x) * (0.6 + 0.4 * Math.sin(x * 51))); this.rol(t, d, v * 0.4, { hoog: 0.8 }); }
  muntzak(t, v = 0.4) { this.plof(t, v * 0.8); this.munten(t + 0.03, 9, v * 0.5); }
  // Bodem valt uit de hoed: scheur in stro en dwarrelende briefjes
  hoedbodem(t, v = 0.38) { this.stro(t, 0.35, v); this.scheur(t + 0.02, v * 0.5, 0.2); this.papier(t + 0.3, v * 0.4, 0.4); this.geritsel(t + 0.35, 1.2, v * 0.45, 0); this.hout(t + 0.75, v * 0.25); }
  // Thema dat midden in een zin afbreekt. noten: hoeveel er nog klinken
  themabreuk(t, noten = 6, { basis = 65, bpm = 88, gain = 0.3, klank = 'kornet' } = {}) { const e = this.thema(t, { basis, bpm, klank, gain, noten }); this.haakje(e + 0.03, gain * 0.35, 1); return e; }
  lampuit(t, v = 0.4) { this.schakelaar(t, v); this.toon(t + 0.06, 0.9, v * 0.18, (x) => 120 - 60 * x, (x) => Math.exp(-x * 4)); }
  doosdicht(t, v = 0.38) { this.ruis(t, 0.12, v * 0.6, () => 800, boogje(0.12)); this.toon(t + 0.12, 0.18, v, (x) => 96 + 40 * Math.exp(-x * 40), (x) => Math.exp(-x * 20)); this.ruis(t + 0.12, 0.07, v * 0.6, () => 1100, (x) => Math.exp(-x * 40)); }
  // Moderne goederentrein: komt en gaat; top = moment (0..1) dat hij het dichtst bij is
  goederentrein(t, d = 8, v = 0.3, { top = 0.4 } = {}) { const s = (x) => { const u = x / d; return (u < top ? (u / top) ** 1.6 : ((1 - u) / (1 - top)) ** 2) || 0; }; this.ruis(t, d, v * 1.1, (x) => 210 + 520 * s(x), (x) => s(x)); for (const h of [43, 58, 87]) this.zaag(t, d, v * 0.55, (x) => h * (1 + 0.02 * Math.sin(x * 3)) * (x / d < top ? 1.02 : 0.98), () => 260, (x) => s(x) * (0.75 + 0.25 * Math.sin(x * 24))); for (let x = 0.4; x < d - 0.4; x += 0.86) for (const a of [0, 0.11, 0.3, 0.41]) { const w = v * 0.8 * s(x + a); if (w > 0.004) { this.toon(t + x + a, 0.09, w, () => 105, (y) => Math.exp(-y * 40)); this.ruis(t + x + a, 0.05, w * 0.9, () => 1700, (y) => Math.exp(-y * 65)); } } }
  dieselhoorn(t, d = 1.4, v = 0.25) { for (const h of [311, 370, 466]) this.zaag(t, d, v * 0.42, () => h, () => 1500, inUit(d, 0.05, 0.2)); }
  verre(t, d, v, fn) { this.apart((q) => { fn(q); q.dof(0, d, 700); q.echo(0, d * 0.8, { stap: 0.35, terug: 0.35, keer: 3 }); }, t, d + 1.2, v); } // iets ver weg: m.verre(3, 2, 0.4, (q) => q.stoomfluit(0, 1.2, 0.5))
}
export { SR };
