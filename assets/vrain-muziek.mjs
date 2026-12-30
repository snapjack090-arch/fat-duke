// Muziek en effecten voor de video over Vrain-Lucas. Alles is hier zelf gesynthetiseerd.
// Gebruik: const m = new VrainMix(DUUR); m.muziek(1, 0, DUUR, { stiltes: [[a, b]] }); m.winkelbel(3.2); m.stem(...); m.schrijf(uit)
import { Mix, SR } from './geluid.mjs';

let zaadje = 11;
const ruis1 = () => ((zaadje = (zaadje * 16807) % 2147483647) / 2147483647) * 2 - 1; // elke keer dezelfde ruis
const hz = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI-nummer naar Hz
// Het hoofdthema, "de vraag": acht noten met een sprong en een halve toon ernaast. [begin in tellen, lengte in tellen, toontrap]
const THEMA = [[0, 0.5, 0], [0.5, 0.5, 2], [1, 1, 4], [2, 0.5, 3.5], [2.5, 0.5, 4], [3, 1, 2], [4, 0.5, 1], [4.5, 1.5, 0]];
const LADDER = { mineur: [0, 2, 3, 5, 7, 8, 10], majeur: [0, 2, 4, 5, 7, 9, 11], oosters: [0, 1, 4, 5, 7, 8, 10] };
// Halve trap (3.5) is de verhoogde vierde: de kleine valse noot die het thema herkenbaar maakt
const trap = (basis, ladder, d) => (d === 3.5 ? basis + 6 : basis + LADDER[ladder][((Math.floor(d) % 7) + 7) % 7] + 12 * Math.floor(d / 7));

// Per hoofdstuk: grondtoon (MIDI), ladder, slagen per minuut, klank van de melodie, begeleiding
const STEMMING = {
  1: { basis: 62, ladder: 'oosters', bpm: 84, klank: 'harp', bas: 'liggend', maat: 4, akkoord: [0, 5, 3, 0], slag: 'handtrom' }, // Cleopatra: warm, avondlucht
  2: { basis: 62, ladder: 'mineur', bpm: 132, klank: 'pizz', bas: 'loop', maat: 4, akkoord: [0, 0, 3, 4], slag: 'tikker' }, // werkplaats: druk en precies
  3: { basis: 65, ladder: 'majeur', bpm: 92, klank: 'strijk', bas: 'wals', maat: 3, akkoord: [0, 3, 4, 0], slag: '' }, // Chasles: statige wals
  4: { basis: 62, ladder: 'majeur', bpm: 104, klank: 'hoorn', bas: 'mars', maat: 4, akkoord: [0, 3, 4, 0], slag: 'roffel' }, // vaderlandslievende mars
  5: { basis: 62, ladder: 'mineur', bpm: 138, klank: 'klarinet', bas: 'loop', maat: 4, akkoord: [0, 5, 3, 4], slag: 'tikker' }, // pingpong; zie versnel
  6: { basis: 57, ladder: 'mineur', bpm: 58, klank: 'klok', bas: 'liggend', maat: 4, akkoord: [0, 5, 3, 0], slag: '' }, // rechtszaal: bijna niets
  7: { basis: 62, ladder: 'majeur', bpm: 76, klank: 'speeldoos', bas: 'wals', maat: 3, akkoord: [0, 4, 3, 0], slag: '' }, // oude boeken: weemoed
};

export class VrainMix extends Mix {
  // ---------- Instrumenten: (begin, MIDI-noot, lengte, sterkte) ----------
  harp(t, n, d, v = 1) { for (const [k, a, s] of [[1, 1, 3], [2, 0.42, 5], [3, 0.16, 8]]) this.toon(t, Math.max(d, 0.9), v * 0.3 * a, () => hz(n) * k, (x) => Math.min(1, x * 220) * Math.exp(-x * s)); }
  pizz(t, n, d, v = 1) { this.bas(t, hz(n), v * 0.5, 0.45); this.toon(t, 0.2, v * 0.16, () => hz(n), (x) => Math.min(1, x * 300) * Math.exp(-x * 18)); }
  klarinet(t, n, d, v = 1) { for (const [k, a] of [[1, 1], [3, 0.32], [5, 0.12]]) this.toon(t, d, v * 0.2 * a, (x) => hz(n) * k * (1 + 0.003 * Math.sin(x * 33) * Math.min(1, x * 3)), (x) => Math.min(1, x * 35) * Math.min(1, (d - x) * 22)); }
  strijk(t, n, d, v = 1) { const D = d + 0.12; for (const q of [0.996, 1, 1.005]) this.zaag(t, D, v * 0.16, (x) => hz(n) * q * (1 + 0.004 * Math.sin(x * 32 + q * 50)), () => 1250, (x) => Math.min(1, x * 7) * Math.min(1, (D - x) * 8)); }
  hoorn(t, n, d, v = 1) { this.zaag(t, d, v * 0.42, (x) => hz(n - 12) * (1 + 0.002 * Math.sin(x * 30)), (x) => 480 + 700 * Math.exp(-x * 4), (x) => Math.min(1, x * 24) * Math.min(1, (d - x) * 14)); this.toon(t, d, v * 0.1, () => hz(n), (x) => Math.min(1, x * 20) * Math.min(1, (d - x) * 14)); }
  klok(t, n, d, v = 1) { for (const [k, a, s] of [[0.5, 0.5, 0.9], [1, 1, 1.3], [2.01, 0.3, 2.4], [2.76, 0.16, 3.6]]) this.toon(t, 3.2, v * 0.2 * a, () => hz(n) * k, (x) => Math.min(1, x * 90) * Math.exp(-x * s) * Math.min(1, (3.2 - x) * 5)); }
  speeldoos(t, n, d, v = 1) { for (const [k, a, s] of [[1, 1, 3.2], [2, 0.18, 6], [5.4, 0.1, 14]]) this.toon(t, 1.6, v * 0.24 * a, () => hz(n + 12) * k, (x) => Math.min(1, x * 400) * Math.exp(-x * s)); }

  // Hoofdthema één keer. Geeft de eindtijd terug. klank: naam van een instrument hierboven; noten: hoeveel noten (3 = alleen het begin)
  thema(t0, { basis = 62, ladder = 'mineur', bpm = 100, klank = 'pizz', gain = 0.3, noten = 8, vrij = () => true } = {}) {
    const s = 60 / bpm;
    THEMA.slice(0, noten).forEach(([b, l, d]) => { const t = t0 + b * s, D = l * s * 0.94; if (vrij(t, D)) this[klank](t, trap(basis, ladder, d), D, gain); });
    return t0 + 6 * s;
  }
  // Achtergrondmuziek van hoofdstuk h tussen t0 en t1.
  // stiltes: [[a, b], ...] daar is de muziek helemaal stil (sterft weg in de 0,18 s vóór a); effecten blijven hoorbaar; gain: 1 is gewoon;
  // versnel: 1 = gelijk tempo, 2 = aan het eind twee keer zo snel (hoofdstuk 5); melodie: false = alleen begeleiding
  muziek(h, t0, t1, { stiltes = [], gain = 1, versnel = 1, melodie = true, bpm: eigen } = {}) {
    const S = STEMMING[h], bpm0 = eigen ?? S.bpm, G = gain * 0.3;
    const einde = (t) => Math.min(t1, ...stiltes.filter(([a]) => a > t).map(([a]) => a));
    const vrij = (t) => t >= t0 && t < t1 - 0.08 && !stiltes.some(([a, b]) => t >= a - 0.06 && t < b);
    const rest = this.b; this.b = new Float32Array(rest.length); // apart mengen, zodat een stilte alleen de muziek raakt
    const speel = (naam, t, n, d, v) => { if (vrij(t)) { const D = Math.min(d, einde(t) - t - 0.02); if (D > 0.05) this[naam](t, n, D, v); } };
    let t = t0, maat = 0;
    while (t < t1) {
      const bpm = bpm0 * (1 + (versnel - 1) * Math.min(1, (t - t0) / (t1 - t0))), s = 60 / bpm, M = S.maat * s, graad = S.akkoord[maat % 4], wortel = trap(S.basis - 24, S.ladder, graad);
      const akk = [0, 2, 4].map((q) => trap(S.basis - 12, S.ladder, graad + q));
      if (S.bas === 'liggend') { if (maat % 2 === 0) { speel('strijk', t, wortel + 12, M * 2 - 0.1, G * 0.5); speel('strijk', t, wortel + 19, M * 2 - 0.1, G * 0.3); } if (h === 1) [0, 1, 2, 1].forEach((q, i) => speel('harp', t + i * s, akk[q], s, G * 0.34)); }
      if (S.bas === 'loop') for (let i = 0; i < 4; i++) { speel('pizz', t + i * s, [wortel, wortel + 12, trap(S.basis - 24, S.ladder, graad + 4), wortel + 12][i], s, G * (i ? 0.62 : 0.95)); if (i % 2) speel('pizz', t + i * s, akk[1], s, G * 0.34); }
      if (S.bas === 'wals') { speel(h === 3 ? 'strijk' : 'harp', t, wortel + 12, s * 0.9, G * 0.7); for (const i of [1, 2]) for (const n of akk.slice(1)) speel(h === 3 ? 'pizz' : 'harp', t + i * s, n, s * 0.5, G * 0.3); }
      if (S.bas === 'mars') for (let i = 0; i < 4; i++) speel('hoorn', t + i * s, i % 2 ? akk[1] + 12 : wortel + 24, s * 0.4, G * (i % 2 ? 0.26 : 0.5));
      if (S.slag === 'tikker') for (let i = 0; i < 4; i++) if (vrij(t + i * s)) this.hout(t + i * s, (i % 2 ? 0.05 : 0.08) * gain);
      if (S.slag === 'handtrom') for (const [i, k] of [[0, 1], [1.5, 0.5], [2, 0.7], [3.5, 0.5]]) if (vrij(t + i * s)) this.trom(t + i * s, 0.1 * k * gain, 150);
      if (S.slag === 'roffel') for (const [i, k] of [[0, 1], [1, 0.6], [1.5, 0.45], [2, 1], [3, 0.6], [3.25, 0.4], [3.5, 0.5]]) if (vrij(t + i * s)) this.roffeltje(t + i * s, 0.06 * k * gain);
      // thema om en om met rust, zodat er lucht in blijft
      if (melodie && maat % 4 === 0) THEMA.forEach(([b, l, d]) => { const x = t + b * s; speel(S.klank, x, trap(S.basis, S.ladder, d), Math.max(l * s * 0.94, 0.12), G * 0.9); if (h === 4 && b >= 4) speel('hoorn', x, trap(S.basis, S.ladder, d - 2), l * s * 0.9, G * 0.4); });
      t += M; maat++;
    }
    for (const [a, b] of stiltes) { const F = 0.18; for (let i = Math.max(0, Math.round((a - F) * SR)); i < Math.min(rest.length, b * SR); i++) this.b[i] *= Math.max(0, (a - i / SR) / F); }
    for (let i = 0; i < rest.length; i++) rest[i] += this.b[i];
    this.b = rest;
  }
  // Slotklap van een hoofdstuk: eerste drie noten van het thema plus een lage toon
  slot(t, { basis = 62, ladder = 'mineur', klank = 'pizz', gain = 0.35 } = {}) { this.thema(t, { basis, ladder, bpm: 150, klank, gain, noten: 3 }); this.pizz(t + 0.95, basis - 24, 0.5, gain * 1.2); }
  // Lage aanzwellende toon (scène 10)
  zwel(t, d, gain = 0.3) { for (const n of [26, 33, 38]) this.zaag(t, d, gain * 0.6, (x) => hz(n) * (1 + 0.003 * Math.sin(x * 5 + n)), (x) => 120 + 500 * (x / d) ** 2, (x) => (x / d) ** 1.6 * Math.min(1, (d - x) * 6)); }
  // Korte fanfare; zak: 0 = zuiver, 1 = zakt aan het eind weg (scène 13)
  fanfare(t, gain = 0.35, zak = 0) { [[0, 62, 0.16], [0.18, 62, 0.16], [0.36, 66, 0.16], [0.54, 69, 0.9]].forEach(([a, n, d], i) => { for (const q of [0, -5]) this.zaag(t + a, d, gain * 0.5, (x) => hz(n + q) * 2 ** ((-zak * (i === 3 ? 9 : 0) * (x / d) ** 2) / 12), (x) => 800 + 1500 * Math.exp(-x * 5), (x) => Math.min(1, x * 50) * Math.min(1, (d - x) * 12)); }); }

  // ---------- Slagwerk en effecten: (begin, sterkte) ----------
  hout(t, v = 0.2) { this.toon(t, 0.06, v, () => 1150, (x) => Math.exp(-x * 90)); this.toon(t, 0.05, v * 0.5, () => 1830, (x) => Math.exp(-x * 110)); }
  trom(t, v = 0.4, f0 = 95) { this.toon(t, 0.4, v, (x) => f0 * (0.6 + 0.4 * Math.exp(-x * 26)), (x) => Math.min(1, x * 400) * Math.exp(-x * 9)); this.ruis(t, 0.06, v * 0.35, () => 1500, (x) => Math.exp(-x * 60)); }
  roffeltje(t, v = 0.2) { this.ruis(t, 0.11, v * 1.8, () => 5200, (x) => Math.exp(-x * 34)); this.toon(t, 0.08, v * 0.7, () => 190, (x) => Math.exp(-x * 40)); }
  // Droog winkelbelletje bij het prijskaartje: overal hetzelfde
  winkelbel(t, v = 0.35) { for (const [a, k] of [[0, 1], [0.085, 0.55]]) [2637, 5290, 7930].forEach((h, i) => this.toon(t + a, 0.5, (v * k * 0.5) / (i * 1.6 + 1), () => h, (x) => Math.min(1, x * 900) * Math.exp(-x * (11 + i * 7)))); }
  // Krassende veer gedurende d seconden
  veer(t, d, v = 0.2) { let l = 0; this.add(t, d, v, (x) => { const w = ruis1(); l += 0.3 * (w - l); const haal = Math.abs(Math.sin(x * 15 + 2.2 * Math.sin(x * 4.3))); return (w - l) * haal ** 2 * (0.6 + 0.4 * Math.sin(x * 210)) * Math.min(1, x * 30, (d - x) * 30); }); }
  papier(t, v = 0.25, d = 0.28) { let l = 0; this.add(t, d, v, (x) => { const w = ruis1(); l += 0.45 * (w - l); return (w - l * 0.7) * Math.sin((x / d) * Math.PI) * (0.35 + 0.65 * Math.abs(Math.sin(x * 47 + 3 * Math.sin(x * 23)))); }); }
  // Zwellend geritsel; lawine is de zware versie voor scène 22
  geritsel(t, d, v = 0.25, zwel = 1) { let k = 0; for (let x = 0; x < d - 0.2; x += 0.07 + ((k * 37) % 11) / 90, k++) this.papier(t + x, v * (zwel ? 0.25 + 0.75 * (x / d) : 1) * (0.6 + ((k * 53) % 10) / 22), 0.2 + ((k * 29) % 9) / 50); }
  lawine(t, d = 3, v = 0.4) { this.geritsel(t, d, v * 0.9); this.geritsel(t + 0.13, d - 0.13, v * 0.7); this.ruis(t, d, v * 0.5, (x) => 260 + 500 * (x / d), (x) => Math.min(1, x * 2) * Math.min(1, (d - x) * 3)); }
  stempelslag(t, v = 0.7) { this.toon(t, 0.24, v, (x) => 62 + 130 * Math.exp(-x * 45), (x) => Math.exp(-x * 17)); this.ruis(t, 0.09, v * 0.9, () => 2300, (x) => Math.exp(-x * 48)); this.papier(t + 0.11, v * 0.12, 0.12); }
  // Kloppen op hout; n keer
  klop(t, n = 3, v = 0.6, stap = 0.3) { for (let i = 0; i < n; i++) { this.toon(t + i * stap, 0.16, v, (x) => 125 + 110 * Math.exp(-x * 60), (x) => Math.exp(-x * 27)); this.ruis(t + i * stap, 0.05, v * 0.6, () => 1500, (x) => Math.exp(-x * 75)); } }
  hamer(t, v = 0.7, n = 1) { for (let i = 0; i < n; i++) { const a = t + i * 0.42; this.toon(a, 0.3, v * 0.8, (x) => 210 + 190 * Math.exp(-x * 70), (x) => Math.exp(-x * 19)); this.toon(a, 0.1, v * 0.4, () => 940, (x) => Math.exp(-x * 55)); this.ruis(a, 0.05, v * 0.8, () => 3600, (x) => Math.exp(-x * 80)); } }
  bank(t, v = 0.3, d = 0.5) { this.krak(t, d, v); this.krak(t + d * 0.7, d * 0.4, v * 0.5); }
  // Druppel inkt
  druppel(t, v = 0.3) { this.toon(t, 0.09, v, (x) => 760 + 5200 * x, (x) => Math.sin((x / 0.09) * Math.PI)); this.toon(t + 0.075, 0.13, v * 0.35, (x) => 1300 + 1800 * x, (x) => Math.exp(-x * 28)); }
  blaas(t, d = 0.6, v = 0.2) { this.ruis(t, d, v, (x) => 1700 - 700 * (x / d), (x) => Math.sin((x / d) * Math.PI) ** 0.7); }
  munten(t, n = 6, v = 0.2) { for (let i = 0; i < n; i++) [3100 + ((i * 613) % 900), 4870 + ((i * 377) % 700)].forEach((h, k) => this.toon(t + i * 0.075 + ((i * 7) % 3) * 0.02, 0.22, (v * 0.5) / (k + 1), () => h, (x) => Math.exp(-x * 22))); }
  krijt(t, d, v = 0.16) { let l = 0; this.add(t, d, v, (x) => { const w = ruis1(); l += 0.55 * (w - l); return (w - l * 0.5) * (Math.sin(x * 19) > -0.2 ? 1 : 0.04) * Math.min(1, x * 40, (d - x) * 40); }); for (let x = 0; x < d; x += 0.33) this.ruis(t + x, 0.03, v * 2, () => 2600, (y) => Math.exp(-y * 90)); }
  potlood(t, d, v = 0.12) { this.ruis(t, d, v * 2, (x) => 2400 + 700 * Math.sin(x * 9), (x) => Math.min(1, x * 12, (d - x) * 12) * (0.75 + 0.25 * Math.sin(x * 70))); }
  kerstbel(t, n = 5, v = 0.16) { for (let i = 0; i < n; i++) for (const h of [4200, 5650, 7100]) this.toon(t + i * 0.19, 0.16, v * 0.4, () => h, (x) => Math.exp(-x * 26) * (0.5 + 0.5 * Math.sin(x * 260))); }
  // Hap uit appel of boterham
  hap(t, v = 0.5) { this.ruis(t, 0.07, v * 1.3, () => 4200, (x) => Math.exp(-x * 45)); this.scheur(t + 0.02, v * 0.35, 0.16); this.toon(t, 0.08, v * 0.4, (x) => 210 - 900 * x, (x) => Math.exp(-x * 40)); }
  voetstap(t, v = 0.3, klein = false) { this.toon(t, 0.1, v, (x) => (klein ? 190 : 105) + 60 * Math.exp(-x * 60), (x) => Math.exp(-x * 42)); this.ruis(t, 0.05, v * 0.5, () => (klein ? 3000 : 1700), (x) => Math.exp(-x * 80)); this.ruis(t + 0.055, 0.04, v * 0.2, () => 1900, (x) => Math.exp(-x * 80)); }
  // Celdeur of zware deur: grendel, knarsen, dreun
  celdeur(t, v = 0.5) { this.tik(t, v * 0.6); this.tik(t + 0.16, v * 0.4); this.krak(t + 0.35, 0.9, v * 0.5); this.klap(t + 1.3, v * 0.4); }
  steen(t, d = 0.8, v = 0.35) { this.ruis(t, d, v * 1.6, (x) => 240 + 130 * Math.sin(x * 31), (x) => Math.min(1, x * 9, (d - x) * 14) * (0.6 + 0.4 * Math.sin(x * 57) ** 2)); this.trom(t + d - 0.03, v * 0.7, 70); }
  telraam(t, n = 6, v = 0.2, stap = 0.11) { for (let i = 0; i < n; i++) this.hout(t + i * stap, v * (0.7 + (i % 3) * 0.15)); }
  applaus(t, d = 1.6, v = 0.2) { for (let i = 0; i < d * 55; i++) { const a = ((i * 0.6180339) % 1) * d; this.ruis(t + a, 0.035, v * (0.35 + ((i * 31) % 10) / 15) * Math.sin(Math.min(1, (a / d) * 1.05) * Math.PI) ** 0.5, () => 1500 + ((i * 97) % 1500), (x) => Math.exp(-x * 110)); } }
  greep(t, v = 0.5) { this.ruis(t - 0.09, 0.1, v * 0.5, (x) => 700 + 9000 * x, (x) => x * 10); this.toon(t, 0.09, v * 0.7, (x) => 330 - 1300 * x, (x) => Math.exp(-x * 34)); this.ruis(t, 0.05, v, () => 2100, (x) => Math.exp(-x * 60)); }
  tennis(t, v = 0.45, hoog = false) { this.toon(t, 0.1, v, (x) => (hoog ? 560 : 440) + 300 * Math.exp(-x * 70), (x) => Math.exp(-x * 42)); this.ruis(t, 0.03, v * 0.5, () => 2600, (x) => Math.exp(-x * 120)); }
  // Vallend (of met neg. halve tonen: stijgend) fluittoontje
  valtoon(t, d = 1, v = 0.12, van = 1500, naar = 420) { this.toon(t, d, v, (x) => van * (naar / van) ** (x / d) * (1 + 0.006 * Math.sin(x * 38)), (x) => Math.min(1, x * 20, (d - x) * 40)); }
  piepje(t, v = 0.14) { this.toon(t, 0.09, v, (x) => 1750 + 2600 * x, (x) => Math.sin((x / 0.09) * Math.PI)); }
  uurwerk(t0, t1, v = 0.08) { for (let t = t0, i = 0; t < t1; t += 0.5, i++) this.toon(t, 0.05, v * (i % 2 ? 0.75 : 1), () => (i % 2 ? 1500 : 1900), (x) => Math.exp(-x * 95)); }
  glas(t, v = 0.25) { [3350, 6120].forEach((h, i) => this.toon(t, 0.35, (v * 0.6) / (i + 1), () => h, (x) => Math.exp(-x * (13 + i * 9)))); }
  boekplof(t, v = 0.35) { this.toon(t, 0.16, v, (x) => 80 + 70 * Math.exp(-x * 50), (x) => Math.exp(-x * 24)); this.papier(t, v * 0.25, 0.1); }
  boekdicht(t, v = 0.9) { this.toon(t, 0.3, v * 0.7, (x) => 72 + 170 * Math.exp(-x * 50), (x) => Math.exp(-x * 15)); this.ruis(t, 0.12, v * 0.6, () => 1900, (x) => Math.exp(-x * 36)); }
  kaarsvuur(t0, d, v = 0.12) { this.knetter(t0, d, v); }
}
export { SR };
