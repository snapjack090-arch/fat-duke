// Hoofdstuk 5: THE TOMB. Scène 17-20, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[4];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, tel = (t, a, d) => smooth(prog(t, a, a + d));
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const GRIJS = 0.8, ram = (q) => Q.ramseyX({ ...q, kop: { grijs: GRIJS, ...q.kop } });
const reeks = (a, b, d) => Array.from({ length: Math.floor((b - a) / d) + 1 }, (_, i) => a + i * d);

// Momenten die ook het geluid gebruikt
export const M = {
  pers: [0.35, 0.97, 1.59, 2.21, 2.75], regen: 3.05, pers2: reeks(3.2, 5.6, 0.34), tafel: 5.85, teken: reeks(6.0, 8.1, 0.36),
  munt: 8.28, munten: [8.62, 9.0, 9.38], kaart: 9.85, neer: 10.55, weg: 11.55, druk: 12.5, aas: 12.72, pak: 13.0, terug: 13.72, mouw: 14.4, schuif: 14.72,
  betrapt: 15.3, kijk: 16.35, verstop: 17.1, boek: 17.55, blad: 19.75, zet: 20.55,
  kast: 21.02, open: 21.5, om: 23.55, schouder: 24.05, sluip: 25.2, mannen: 27.15, wijs: 27.4, glas: 28.45, duw: 29.2,
  plek: [29.94, 31.38, 32.8], grijp: 0.62, loep: 0.86, graf: 34.22, prop: [34.62, 34.86], steen: [35.1, 36.15], hoed: 36.75, naam: 38.62, veeg: 39.15, haal: 40.0, uil: 40.6, buren: 41.72, groet: 42.55, af: 43.3,
  dag: 44.88, zucht: 45.35, rechter: 46.56, kussen: 47.75, kus: [48.1, 48.62], grijns: 49.0,
};

// ==================== Scène 17: de pers ====================
const klok = [2, 20], A = (o = {}) => D.decorA({ plankjes: [{ tekst: 'RAMSEY' }], klok, ...o });
const DAG = A();
const vlakAandeel = (x, y, s = 0.8, r = 0) => g(V.aandeel(), { x, y, s, sy: 0.34, r });
// Slordige stapel aandelen, midden onder, n vellen van 13 hoog
const stapel = (n) => Array.from({ length: Math.floor(n) }, (_, i) => { const d = Math.sin(i * 7.3) * 9, y = -i * 13; return p([[-104 + d, y], [-106 + d, y - 13], [104 + d, y - 13], [106 + d, y]], i % 2 ? '#f1e6c4' : '#d8c890', 4); }).join('') + (n >= 1 ? g(p([[-104, 0], [-84, -28], [124, -28], [106, 0]], '#f1e6c4', 5) + line([[-82, -7], [-70, -22], [106, -22], [94, -7], [-82, -7]], 5, V.K.groen), { x: Math.sin((Math.floor(n) - 1) * 7.3) * 9, y: -Math.floor(n) * 13 }) : '');
const drukOp = (t, lijst, d = 0.3) => Math.max(0, ...lijst.map((m) => (t > m - d * 0.45 && t < m + d ? (t < m ? smooth(prog(t, m - d * 0.45, m)) : 1 - smooth(prog(t, m + 0.04, m + d))) : 0)));
const vlieger = (t, m, van, naar, d, i, hoog = 200, s = 0.7) => { const k = prog(t, m, m + d); return k <= 0 || k >= 1 ? '' : g(V.aandeel(), { x: lerp(van[0], naar[0], k), y: lerp(van[1], naar[1], k) - Math.sin(k * Math.PI) * hoog, s, r: lerp(0, i % 2 ? 320 : -380, k), sy: 0.35 + 0.65 * Math.abs(Math.cos(k * 7 + i)) }); };
function pers(t) {
  const X = 850, S = 1.35, k = drukOp(t, M.pers), laatste = M.pers.filter((m) => t >= m).at(-1) ?? -9, n = M.pers.filter((m) => t >= m + 0.42).length;
  const dr = 8 + 40 * k, hx = X + 150 * S * Math.cos((dr * Math.PI) / 180), hy = 985 - 444 * S;
  const fig = g(ram({ draai: -0.6, leun: -4 - 5 * k, l: [(hx - 1290) / 0.76, (hy - 985) / 0.76], handL: 'greep', r: [60, -560 + 20 * k], handR: 'greep', ky: 14 * k, kop: { look: -0.8, lookY: 0.5, knijp: k * 0.5, brow: 0.4, blink: T.knipper(t, 1.3, 2.5) } }), { x: 1290, y: 985, s: 0.76 });
  const w = DAG.achter + g(stapel(3 + n), { x: 380, y: 975, s: 1.1 }) + fig + g(V2.handpers({ druk: k, draai: dr, vel: t < laatste + 0.1 ? undefined : '', uit: 0 }), { x: X, y: 985, s: S }) + M.pers.map((m, i) => vlieger(t, m + 0.08, [X - 180, 780], [380, 930 - i * 13], 0.4, i, 150)).join('');
  return cam(w, sl(t, [[0, 1.02], [M.regen, 1.1]]), 900, 540, stoot(t, laatste, 7));
}
const VAN = (q = {}) => Q.vriend(0, q), VBN = (q = {}) => Q.vriend(1, q);
function regen(t) {
  const X = 850, S = 1.0, k = drukOp(t, M.pers2, 0.2), laatste = M.pers2.filter((m) => t >= m).at(-1) ?? -9, na = sl(t, [[M.regen, 9], [M.tafel, 31]]);
  const dr = 8 + 40 * k, hx = X + 150 * Math.cos((dr * Math.PI) / 180), hy = 960 - 444;
  const fig = g(ram({ draai: -0.6, leun: -4 - 6 * k, l: [(hx - 1160) / 0.72, (hy - 985) / 0.72], handL: 'greep', r: [60, -560 + 30 * k], handR: 'greep', ky: 16 * k, kop: { look: -0.6, wide: 0.4 * k, open: 0.3 * k, blink: T.knipper(t, 4.1) } }), { x: 1160, y: 985, s: 0.72 });
  // de vrienden: links wordt de stapel hoger dan hijzelf, rechts vangt er een op
  const kijk = sl(t, [[3.6, 0], [4.2, -0.35], [5.6, -1]]);
  const v0 = g(VAN({ draai: 0.6, l: [-150, -430 - 25 * Math.sin(t * 9)], r: [170, -430 + 25 * Math.sin(t * 9)], handL: 'open', handR: 'open', kr: kijk * 9, kop: { look: 0.8, lookY: 0, wide: 0.6 - 0.2 * kijk, brow: -0.8, open: 0.3, blink: T.knipper(t, 3.7, 4.9) } }), { x: 150, y: 985, s: 0.74 });
  const op = Math.abs(Math.sin(t * 9.2)) * 26, v1 = g(VBN({ draai: -0.4, l: [-104, -520 - op], r: [104, -520 - op], handL: 'open', handR: 'open', kop: { look: -0.7, lookY: 0.3, wide: 0.6, open: 0.2, blink: T.knipper(t, 4.4) }, tussen: g(stapel(3 + (t - M.regen) * 2.4), { y: -505 - op, s: 0.85 }) }), { x: 1590, y: 985, s: 0.74 });
  const vl = M.pers2.map((m, i) => (i % 3 === 2 ? vlieger(t, m, [X + 120, 800], [1590, 540], 0.62, i, 430, 0.62) : vlieger(t, m, [X - 130, 800], [420, 930 - (9 + i * 2.6) * 14], 0.46, i, 230, 0.66))).join('');
  const w = DAG.achter + v0 + v1 + fig + g(stapel(na), { x: 420, y: 985, s: 1.12, r: Math.sin(t * 5) * 1.4 * prog(t, 4, 5.4) }) + g(V2.handpers({ druk: k, draai: dr }), { x: X, y: 985, s: S }) + vl;
  return cam(w, sl(t, [[M.regen, 1.0], [M.tafel, 1.07]]), 960, 580, { ...stoot(t, laatste, 5), naarY: 545 });
}
const penH = (r = 18) => g(V2.pen(), { x: -14, y: 62, r, s: 0.9 });
function tekenen(t) {
  // lopende band: elk vel schuift per tel één man verder
  const i = M.teken.filter((m) => t >= m).length, m = M.teken[Math.max(0, i - 1)], u = i ? prog(t, m, m + 0.15) : 0, z = t - m, pr = i ? bult(z, 0.14, 0.34) : 0;
  const stap = (i - 1 + smooth(u)) * 340, vellen = Array.from({ length: 6 }, (_, j) => { const x = -400 + ((stap % 340) + 340) % 340 + j * 340; return x > 400 && x < 1510 ? vlakAandeel(x, 778, 0.86) : ''; }).join('');
  const kr = Math.sin(z * 34) * 16 * pr, blik = sl(t, [[7.15, 0], [7.3, 1, 'snel'], [7.75, 1], [7.9, 0, 'snel']]);
  const man = (fig, x, y, dy, kop, q = {}) => P.aanTafel(fig, { l: [-128, dy + 8], handL: 'plat', r: [58 + kr, dy - 50 + (1 - pr) * -16], handR: 'schrijf', vastR: penH(), ky: 6 * pr, adem: Math.sin(t * 2), kop, ...q }, { x, y, s: 0.96 }, '', 774);
  const w = DAG.achter + D.tafelA({ x: 330, b: 1260 }) + vellen;
  const a = [[VAN, 620, 1268, -522, { look: blik * 0.9, lookY: 1 - blik, blink: T.knipper(t, 6.5) }], [ram, 960, 1318, -575, { lookY: 1 - blik, trek: blik, mond: 0.4, blink: T.knipper(t, 7.0) }], [VBN, 1300, 1318, -575, { look: blik * -0.9, lookY: 1 - blik, mond: blik, blink: T.knipper(t, 6.8, 8.0) }]];
  // eerst de lijven, dan tafel en vellen, dan de handen: aanTafel per man met alleen eigen laag
  const lijf = a.map(([fig, x, y, dy, kop]) => g(fig({ benen: false, l: [-128, dy + 8], handL: 'plat', r: [58 + kr, dy - 50 + (1 - pr) * -16], handR: 'schrijf', vastR: penH(), ky: 6 * pr, adem: Math.sin(t * 2), kop }), { x, y, s: 0.96 })).join('');
  const voor = a.map(([fig, x, y, dy, kop]) => g(fig({ benen: false, deel: 'voor', rand: (774 - y) / 0.96, l: [-128, dy + 8], handL: 'plat', r: [58 + kr, dy - 50 + (1 - pr) * -16], handR: 'schrijf', vastR: penH(), ky: 6 * pr, adem: Math.sin(t * 2), kop }), { x, y, s: 0.96 })).join('');
  return cam(DAG.achter + lijf + D.tafelA({ x: 330, b: 1260 }) + vellen + voor, sl(t, [[M.tafel, 1.2], [M.munt, 1.04]]), 960, 560, {});
}
const HOUT = (y) => p([[-300, y], [2220, y], [2220, 1400], [-300, 1400]], '#a8633a', 9) + f([[-300, y + 190], [2220, y + 150], [2220, 1400], [-300, 1400]], '#7d4426') + [0, 1].map((i) => line([[100 + i * 900, y + 50 + i * 50], [700 + i * 800, y + 45 + i * 50]], 5, '#7d4426')).join('');
const WAND = rect(-300, -300, 2520, 1700, '#6b2f3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, INK, 0.12)).join('');
const mouwkleur = (svg, van, naar) => van.reduce((s, c, i) => s.replaceAll(c, naar[i]), svg);
const ERIEK = ['#7d2430', '#43101c'], armIn = (kleur, o) => mouwkleur(P.losseArm({ wie: 'erie', ...o }), ERIEK, kleur);
const VK = [['#4d6a58', '#263a2f'], ['#2f3f6a', '#1a2342']], DK = ['#8a7a58', '#4c4230'];
function munten(t) {
  const n = M.munten.filter((m) => t >= m).length, X = 1330, Y = 800;
  const hand = M.munten.map((m, i) => { const uit = 1 - easeOut(prog(t, m - 0.26, m - 0.04)) + easeIn(prog(t, m + 0.05, m + 0.28)); if (uit >= 1) return ''; const o = { van: 318, hand: t < m ? 'greep' : 'open', knik: -1 }, x = X + 66 + uit * 760, y = Y - 78 - i * 26 - uit * 660; return (t < m ? g(V2.munten({ n: 1 }), { x: X + uit * 760, y: Y - 46 - i * 26 - uit * 660, s: 2 }) : '') + g(i ? armIn(VK[i - 1], o) : P.losseArm({ wie: 'ramsey', ...o }), { x, y, s: 1.7 }); }).join('');
  const l = M.munten[Math.max(0, n - 1)], w = WAND + HOUT(740) + f([[380, 838], [1010, 838], [1100, 870], [380, 870]], INK, 0.3) + g(stapel(27), { x: 680, y: 850, s: 2.1, r: Math.sin(t * 6) * 0.8 }) + f([[X - 80, Y + 2], [X + 90, Y + 2], [X + 150, Y + 24], [X - 70, Y + 24]], INK, 0.3) + (n ? g(V2.munten({ n }), { x: X, y: Y + 6, s: 2 }) : '') + hand;
  return cam(w, sl(t, [[M.munt, 1.0], [M.kaart, 1.12]]), 1010, 560, stoot(t, l, n ? 5 : 0));
}
// Kaartkamer links, drukkerij rechts, muur ertussen
const kamer = (x0, x1, c, cs, l, ls) => rect(x0, -300, x1 - x0, 1300, c) + Array.from({ length: Math.ceil((x1 - x0) / 170) }, (_, i) => rect(x0 + i * 170, -300, 60, 940, cs, 0.5)).join('') + rect(x0, 660, x1 - x0, 240, l) + rect(x0, 660, x1 - x0, 18, ls) + rect(x0, 890, x1 - x0, 600, '#4d2c22') + line([[x0, 890], [x1, 890]], 6);
const LINKS = kamer(-500, 1560, '#1f4a44', '#143430', '#5e3222', '#8a4a2c') + D.gloed(760, 330, 760, 'warm', 0.7) + g(p([[-150, 0], [150, 0], [60, -90], [-60, -90]], V.K.goud, 7) + f([[50, -3], [142, -3], [56, -87], [20, -87]], V.K.goudS) + line([[0, -90], [0, -500]], 9) + p([[-120, 0], [120, 0], [80, 26], [-80, 26]], '#fff0b8', 5), { x: 760, y: 90 });
const RECHTS = kamer(1560, 3700, '#8a4f3a', '#6b3528', '#5e3222', '#8a4a2c') + D.gloed(2380, 420, 700, 'warm', 0.5) + line([[1800, 210], [3300, 210]], 5, '#d8c890') + [1900, 2060, 2700, 2880, 3060].map((x, i) => g(V.aandeel(), { x, y: 262, s: 0.6, r: i % 2 ? 3 : -3 })).join('');
const MUUR = p([[1500, -300], [1700, -300], [1700, 1300], [1500, 1300]], '#3a1c22', 9) + rect(1640, -296, 56, 1592, '#241016') + rect(1500, 660, 200, 18, '#5e3222');
const VILT = p([[150, 800], [230, 752], [1290, 752], [1370, 800], [1370, 840], [150, 840]], '#8a4a2c', 9) + f([[190, 798], [250, 762], [1270, 762], [1330, 798]], '#2f7a54') + f([[900, 798], [960, 762], [1270, 762], [1330, 798]], '#22593f') + f([[155, 814], [1365, 814], [1365, 836], [155, 836]], '#532a1a') + p([[190, 840], [1330, 840], [1350, 1400], [170, 1400]], '#2f7a54', 8) + [0, 1, 2, 3, 4, 5].map((i) => f([[300 + i * 190, 844], [350 + i * 190, 844], [372 + i * 190, 1400], [290 + i * 190, 1400]], '#22593f')).join('');
const KTAFEL = VILT + g(V2.kaartspel(), { x: 760, y: 792, s: 0.9 }) + g(V2.munten({ n: 5 }), { x: 560, y: 786 }) + g(V2.munten({ n: 7 }), { x: 640, y: 796 }) + g(V2.munten({ n: 4 }), { x: 490, y: 798 });
function kaarten(t) {
  const na = t >= M.terug, neer = prog(t, M.neer - 0.1, M.neer), weg = na ? 0 : t < M.weg ? 0 : prog(t, M.weg, 11.9);
  // Fisk legt met een klap zijn kaarten neer en wijst Ramseys muntje naar zich toe
  const lach = !na && t > M.neer ? Math.abs(Math.sin((t - M.neer) * 11)) : 0, bet = t >= M.betrapt;
  const fiP = { draai: 0.35, l: na ? [-120, -400 + Math.sin(t * 3) * 6] : [-170, -345], handL: na ? 'greep' : 'plat', vastL: na ? g(V2.kaartwaaier({ n: 5, ruggen: true }), { s: 0.62, y: 30 }) : '', r: na ? [170, -345] : sl(t, [[M.kaart, [90, -440]], [M.neer - 0.18, [110, -540]], [M.neer, [200, -345], 'snel']]), handR: !na && t < M.neer ? 'greep' : 'plat', vastR: !na && t < M.neer ? g(V2.kaartwaaier({ n: 5, ruggen: true }), { s: 0.62, y: 30 }) : '', ky: -lach * 10, adem: Math.sin(t * 2), kop: { look: na ? (bet ? 0 : -0.5) : 0.8, lookY: na ? 1 : 0, blij: na ? 0.2 : 1, mond: 1, open: lach * 0.4, blink: T.knipper(t, 10.2, 14.2, 16.1) } };
  const tafel = KTAFEL + (!na && t >= M.neer ? [0, 1, 2, 3].map((i) => g(V2.kaart({ soort: ['harten', 'ruiten', 'klaver', 'harten'][i], teken: ['K', 'Q', 'K', 'Q'][i] }), { x: 640 + i * 66, y: 776, s: 0.62, sy: 0.42 })).join('') : '');
  let rP;
  if (!na) { const schrik = tel(t, M.neer, 0.12); rP = { benen: undefined, draai: t > M.weg ? 0.8 : -0.3, l: [-100, -640 + schrik * 30], handL: 'greep', vastL: g(V2.kaartwaaier({ n: 4, ruggen: true }), { s: 0.62, y: 30 }), r: t > M.weg ? [90, -640] : [110, -606], handR: t > M.weg ? 'greep' : 'plat', adem: Math.sin(t * 2), kop: { look: sl(t, [[M.neer, -0.2], [M.neer + 0.12, -0.9, 'snel'], [11.1, -0.9], [11.25, 0.9, 'snel']]), lookY: t < M.neer ? 1 : 0, wide: schrik * (t < 11.1 ? 0.9 : 0.1), brow: -0.7, trek: t > 11.2 ? 1 : 0, mond: -0.7, blink: T.knipper(t, 10.15, 11.1) } }; }
  else {
    const kijk = sl(t, [[15.45, -0.9], [15.75, 0.9, 'snel'], [16.15, 0.9], [M.kijk, 0, 'snel']]), dicht = tel(t, M.verstop, 0.25);
    rP = { draai: bet ? kijk * 0.4 : -0.3, l: bet ? [-150, lerp(-606, -520, dicht)] : sl(t, [[M.terug, [-60, -620]], [14.0, [-150, -606]]]), handL: 'plat', r: bet ? [130, -606] : [120, -606], handR: 'plat', ky: sl(t, [[M.kijk, 0], [M.kijk + 0.15, 12, 'snel'], [M.verstop, 12], [17.3, 2]]), adem: Math.sin(t * 2), kop: { look: bet ? kijk : sl(t, [[M.terug, -0.9], [14.3, -0.9]]), wide: t > M.kijk ? 0.5 : 0, brow: -0.8, trek: t > M.kijk + 0.3 ? 1 : 0, mond: t > 16.7 ? 0.9 : -0.6, open: !bet ? 0.12 : 0, blink: T.knipper(t, 13.9, 15.6, 16.6, 16.85) } };
  }
  const rx = 1080 + weg * 720 + (na ? (1 - easeOut(prog(t, M.terug, M.terug + 0.25))) * 380 : 0);
  // Ramsey zit achter dezelfde tafel; zodra hij opstaat glipt hij achter de muur langs
  let w = LINKS + g(Q.fiskX({ benen: false, ...fiP }), { x: 400, y: 1120 }) + g(ram(rP), { x: rx, y: 1370 }) + tafel + g(Q.fiskX({ benen: false, ...fiP, deel: 'voor', rand: 750 - 1120 }), { x: 400, y: 1120 }) + (weg ? '' : g(ram({ benen: false, ...rP, deel: 'voor', rand: 750 - 1370 }), { x: rx, y: 1370 })) + RECHTS + MUUR;
  // punt van het aas steekt uit zijn mouw
  if (bet && t < M.verstop + 0.3) { const d = prog(t, 15.5, 16.3) * 1; w += g(V2.kaart({ nat: 0 }), { x: rx - 176, y: 742 + tel(t, M.verstop, 0.25) * 110, s: 0.42, r: -24 }) + ell(rx - 176, 790 + (d % 1) * 10, 9 * d, 5 * d, INK) ; }
  if (t > 11.5 && !na) {
    const in2 = prog(t, 11.92, 12.22), k = drukOp(t, [M.druk], 0.22), x = lerp(1560, 2065, easeOut(in2)), dr = 8 + 42 * k;
    const hx = 2380 - 165 * Math.cos((dr * Math.PI) / 180);
    w += (t < 11.94 ? '' : g(ram({ houding: in2 < 1 ? 'loop' : 'sta', fase: in2 * 1.2, draai: 0.7, ...(in2 >= 1 ? { r: [(hx - x) / 0.76, (985 - 488 - 985) / 0.76], handR: 'greep', leun: 4 + 7 * k, ky: 14 * k } : {}), kop: { look: 0.9, knijp: k * 0.6, brow: 0.5 } }), { x, y: 985, s: 0.76 })) + g(V2.handpers({ druk: k, draai: dr }), { x: 2380, y: 985, s: 1.1 }) + MUUR;
    return cam(w, sl(t, [[M.weg, 1.12], [12.2, 1.12], [M.aas, 1.3]]), sl(t, [[M.weg, 780], [11.7, 800], [12.2, 2260], [M.aas, 2280]]), 560, { ...stoot(t, M.druk, 10), naarY: 530 });
  }
  if (bet) return cam(w, sl(t, [[M.betrapt, 1.35], [M.kijk, 1.45], [M.kijk + 0.2, 1.72, 'snel'], [M.boek, 1.85]]), sl(t, [[M.kijk, 1010], [M.kijk + 0.2, 1040]]), sl(t, [[M.kijk, 540], [M.kijk + 0.2, 500], [M.boek, 490]]));
  return cam(w, na ? 1.25 : sl(t, [[M.kaart, 1.04], [M.weg, 1.12]]), na ? 900 : 780, 560, na ? { naarY: 530 } : { ...stoot(t, M.neer, 12), naarY: 530 });
}
function aas(t) {
  // het verse aas komt uit de pers en wordt eraf geplukt, druipend van de inkt
  const op = tel(t, M.pak + 0.06, 0.24), k = sl(t, [[M.aas, 1], [M.aas + 0.2, 0]]), tr = Math.sin(t * 22) * 2 * op;
  const w = kamer(-500, 2500, '#8a4f3a', '#6b3528', '#5e3222', '#8a4a2c') + D.gloed(960, 420, 900, 'warm', 0.5) + g(V2.handpers({ druk: k, draai: 40 * k, vel: ' ' }), { x: 900, y: 1330, s: 3 });
  const y = lerp(850, 400, op), kaart = g(V2.kaart({ nat: op * (0.5 + 0.6 * prog(t, 13.2, 13.7)) }), { x: 960, y, s: 2.6, sy: lerp(0.24, 1, op), r: tr - 5 * op });
  const uit = 1 - easeOut(prog(t, M.pak - 0.22, M.pak)), hand = uit < 1 ? g(P.losseArm({ wie: 'ramsey', van: 28, hand: t < M.pak ? 'open' : 'greep', knik: 1 }), { x: 1110 + uit * 900, y: y + lerp(20, 130, op) + uit * 260, s: 1.9 }) : '';
  const drup = prog(t, 13.35, 13.65), dr2 = drup > 0 && drup < 1 ? g(V2.druppel({ kleur: INK }), { x: 990, y: 640 + drup * drup * 330, s: 1.8 }) : '';
  return cam(w + kaart + dr2 + hand, sl(t, [[M.aas, 1.0], [M.terug, 1.1]]), 980, 500, { naarY: 520 });
}
function mouw(t) {
  // van dichtbij: de ene hand schuift het aas in de mouw van de andere
  const k = sl(t, [[M.mouw, 0], [M.schuif, 0.12], [M.betrapt - 0.18, 1, 'snel']]), los = tel(t, M.betrapt - 0.12, 0.2);
  const cx = 860, cy = 640, ax = lerp(1290, 742, k), ay = lerp(500, 612, k), blad = rect(-300, -300, 2520, 1000, '#1f4a44') + D.gloed(700, 60, 800, 'warm', 0.6) + p([[-300, 560], [2220, 560], [2220, 1400], [-300, 1400]], '#2f7a54', 9) + f([[1100, 565], [2220, 565], [2220, 1400], [760, 1400]], '#22593f');
  const arm = g(P.losseArm({ wie: 'ramsey', van: 186, hand: 'plat', knik: -1 }), { x: cx + 130, y: cy + 60 + Math.sin(k * 9) * 5, s: 3 });
  const kaart = g(V2.kaart({ nat: 0.7 }), { x: ax, y: ay, s: 1.75, r: lerp(76, 98, k) });
  const vlek = [[1180, 700, 26], [1240, 742, 15], [1090, 790, 19]].map(([x, y, r], i) => { const q = tel(t, M.schuif + i * 0.13, 0.1); return q ? ell(x, y, r * q, r * 0.5 * q, INK) : ''; }).join('');
  const hand = g(P.losseArm({ wie: 'ramsey', van: 20, hand: 'greep', knik: 1 }), { x: ax + 140 + los * 420, y: ay + 16 + los * 130, s: 2.2 });
  return cam(blad + f([[-300, 760], [1010, 760], [1080, 800], [-300, 830]], INK, 0.28) + vlek + kaart + arm + (t > M.betrapt - 0.18 ? '' : '') + hand, sl(t, [[M.mouw, 1.0], [M.betrapt, 1.12]]), 900, 600, { naarY: 520 });
}
// Het boek van de schrijver uit hoofdstuk 4, met het portretje in de krans
const BS = 2.15, BX = 700, BY = 850, bk = (x, y) => [BX + x * BS, BY + y * BS], RUIT = (i) => -265 + i * 26;
const kopje = g(Q.portret('ramsey', { lijst: false, kop: { grijs: GRIJS } }), { x: 170, y: -80, s: 0.36 });
const blaadje = (x, y, r, q = 1) => g(p([[0, 0], [8, -6], [21, 0], [8, 6]], q < 0 ? '#5f8a45' : '#416132', 2.5), { x, y, r });
const krans = Array.from({ length: 18 }, (_, i) => { const h = 90 - i * 20, a = (h * Math.PI) / 180; return [-1, 1].map((q) => (i === 7 && q > 0 ? '' : blaadje(170 + Math.cos(a) * 45, -80 + Math.sin(a) * 45, h - 90 + q * 30, q))).join(''); }).join('');
function schrijver(t) {
  const L = [178, 160, 190, 150], tt = clamp((t - M.boek) / (19.55 - M.boek)) * 4, i = Math.min(3, Math.floor(tt)), u = clamp((tt - i) / 0.88);
  let blad = V2.openBoek({ k: 0 });
  for (let q = 0; q <= i; q++) { const w = q < i ? L[q] : L[q] * u; if (w > 8) blad += V.krabbel(66, RUIT(q), w, q + 51, INK, 3.5); }
  // één blaadje laat los; de punt van de veer duwt het netjes terug
  const h = -50, a = (h * Math.PI) / 180, P0 = [170 + Math.cos(a) * 45, -80 + Math.sin(a) * 45], val = easeIn(prog(t, M.blad, M.blad + 0.4)), te = tel(t, M.zet, 0.3), d = val * (1 - te);
  const Lx = P0[0] + 34 * d + Math.sin(val * 6) * 8 * d, Ly = P0[1] + 104 * d;
  blad += kopje + krans + blaadje(Lx, Ly, h - 60 + 150 * d);
  const w = rect(-300, -300, 2520, 1700, '#a8633a') + Array.from({ length: 7 }, (_, j) => line([[-300, 60 + j * 190], [2220, 40 + j * 190]], 5, '#7d4426')).join('') + rect(-300, -300, 2520, 1700, '#2a1020', 0.35) + D.gloed(230, 300, 620, 'warm', 0.75) + g(blad, { x: BX, y: BY, s: BS }) + g(V2.inktpot(), { x: 1620, y: 420, s: 1.7 });
  const S = bk(66 + L[i] * u, RUIT(i)), los = bk(Lx + 14, Ly + 4), q = t < 19.55 ? S : t < 20.15 ? sl(t, [[19.55, S], [19.75, [S[0] + 60, S[1] - 40]], [20.15, [S[0] + 70, S[1] - 50]]]) : t < M.zet ? sl(t, [[20.15, [S[0] + 70, S[1] - 50]], [M.zet, los]]) : sl(t, [[20.86, los], [M.kast, [los[0] + 60, los[1] + 40]]]);
  const hef = t < 19.55 ? (u >= 1 ? 14 : Math.abs(Math.sin(t * 19)) * 7) : 0;
  return cam(w + g(V2.veer(), { x: q[0], y: q[1] - hef, r: 16, s: 1.75 }) + g(P.losseArm({ wie: 'secretaris', van: 66, hand: 'schrijf' }), { x: q[0] + 50, y: q[1] - 122 - hef, s: 1.9 }), sl(t, [[M.boek, 1.02], [M.blad, 1.14], [M.kast, 1.4]]), sl(t, [[M.boek, 940], [M.blad, 980], [M.kast, 1040]]), sl(t, [[M.boek, 540], [M.kast, 610]]));
}

// ==================== Scène 18: de lege kast ====================
function kast(t) {
  const o = sl(t, [[M.open - 0.12, 0], [M.open, 0.12, 'snel'], [21.8, 1, 'snel']]), d = D2.decorKast({ open: o });
  const om = tel(t, M.om, 0.2) - tel(t, 24.85, 0.2), v = [-0.8, 0, 0.8], kijk = sl(t, [[22.1, -0.9], [22.45, -0.9], [22.55, 0, 'snel'], [22.85, 0], [22.95, 0.9, 'snel'], [M.om, 0.9]]);
  const man = g(Q.erieMan(0, { draai: lerp(kijk * 0.4, 0.8, om), leun: sl(t, [[21.8, 0], [22.2, 5], [M.om, 5], [23.8, 0]]), l: [-230, sl(t, [[21.6, -640], [22.1, -420]])], handL: 'plat', r: sl(t, [[21.6, [230, -640]], [22.3, [180, -420]], [M.om, [180, -420]], [23.85, [205, -540]]]), handR: om > 0.5 ? 'open' : 'plat', kr: om * 6, ky: sl(t, [[21.9, 0], [22.3, 34]]), adem: Math.sin(t * 2), kop: { look: lerp(kijk, 1, om), lookY: om > 0.5 ? 0 : 1, wide: sl(t, [[22.95, 0], [23.1, 0.9, 'snel']]), brow: -0.5, open: t > 23.1 && t < M.om ? 0.4 : 0, blink: T.knipper(t, 22.5, 23.35, 24.6) } }), { x: 700, y: 1180, s: 1 });
  const k = sl(t, [[M.schouder, 0], [M.schouder + 0.2, 1, 'veer'], [24.75, 1], [25.0, 0]]), po = Q.pose('schouders', 'valkenburg', { k });
  const vv = g(Q.valkenburgX({ ...(k > 0.02 ? po : { l: [70, -560], r: [-70, -590] }), draai: -0.4, adem: Math.sin(t * 2 + 1), kop: { ...(k > 0.02 ? po.kop : {}), look: t < M.om + 0.1 ? 0.2 : -0.9, blink: T.knipper(t, 22.7, 23.9, 24.9) } }), { x: 1395, y: 1130, s: 0.86 });
  // de vlieg is de enige die nog in de kast woont
  const u = t - 21.9, zit = t > 23.2 && t < 25.0, vl = u > 0 ? g(V2.vlieg({ t, zit }), { ...(zit ? { x: 390, y: 872 } : { x: lerp(1300, 390, prog(t, 21.9, 23.2)) + Math.sin(u * 7) * 90 * (1 - prog(t, 22.6, 23.2)), y: lerp(330, 872, prog(t, 21.9, 23.2) ** 2) + Math.cos(u * 9) * 60 * (1 - prog(t, 22.6, 23.2)) }), s: 1.7, r: Math.sin(u * 4) * 20 }) : '';
  return cam(d.achter + vv + man + d.deuren + d.kader + (o < 0.1 ? rect(200, 120, 1520, 720, '#120a0e', 0.55) : '') + vl, sl(t, [[M.kast, 1.12], [22.0, 1.0], [M.sluip, 1.09]]), 960, 560, { ...stoot(t, 21.72, 9), naarY: 535 });
}
const boeken3 = (s = 1, r = 0) => g([0, 1, 2].map((i) => g(V.boek({ stand: 'plat', nr: i + 1 }), { x: i % 2 ? 9 : -6, y: -i * 57 })).join(''), { s, r });
const AVOND = D.decorA({ licht: 'avond', plankjes: [{ tekst: 'RAMSEY' }], boeken: 0, klok: [9, 10], deur: 0.92 });
function sluip(t) {
  const u = t - M.sluip, stop = t > 26.15 && t < 26.6, weg = u < 0.95 ? u : u < 1.4 ? 0.95 : u - 0.45, x = 800 + weg * 330, fase = (weg * 330) / (293 * 0.76 * (520 / 430));
  const fig = g(ram({ houding: 'sluip', fase, draai: stop ? -0.6 : 0.8, richting: 1, l: [40, -560], r: [226, -545], handL: 'greep', handR: 'greep', tussen: g(boeken3(0.92), { x: 140, y: -540 }), kop: { look: stop ? -1 : 0.8, wide: stop ? 0.7 : 0, brow: -0.4, trek: stop ? 1 : 0, blink: T.knipper(t, 26.35) } }), { x, y: 985, s: 0.76 });
  return cam(AVOND.achter + fig, sl(t, [[M.sluip, 1.08], [M.mannen, 1.17]]), x + 90, 548, { naarY: 530 });
}
const LEEG = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }], boeken: 0, klok: [11, 45], deur: 0.9 });
const oogV = g(ell(0, 0, 78, 60, '#c98d66') + p([[-62, 4], [-30, -30], [30, -30], [62, 4], [30, 30], [-30, 30]], '#f6efdf', 6) + ell(-6, 0, 24, 26, '#5a3a24', 4) + ell(-6, 0, 11, 12, INK) + line([[-72, -44], [70, -36]], 17, '#3a2418'));
function mannen(t) {
  const w1 = tel(t, M.wijs, 0.16) - tel(t, 28.35, 0.2), du = sl(t, [[M.duw, 0], [M.duw + 0.2, 1, 'snel']]), tegen = t > M.glas;
  const wz = Q.pose('wijs', 'valkenburg', { k: 1 });
  const rr = du > 0 ? [lerp(60, 250, du), lerp(-520, -640, du)] : w1 > 0.02 ? [lerp(150, 330, w1), lerp(-440, -700, w1)] : [150, -440];
  const vv = g(Q.valkenburgX({ l: [-150, -440], handL: 'greep', r: rr, handR: du ? 'wijs' : w1 > 0.4 ? 'wijs' : 'rust', draai: w1 > 0.5 ? 0.6 : tegen ? 0.5 : 0, ky: tegen && !du ? -6 : 0, adem: Math.sin(t * 2), kop: { look: tegen || w1 > 0.4 ? 0.9 : -0.6, brow: tegen ? 1 : 0.4, lid: tegen ? 0.5 : 0, mond: -0.8, blink: T.knipper(t, 27.3, 28.95) } }), { x: 860, y: 990, s: 0.76 });
  const er = g(Q.erieMan(0, { draai: 0.4, l: [-120, -400], r: sl(t, [[28.9, [120, -400]], [29.1, [70, -930]]]), handR: t > 29 ? 'plat' : 'rust', adem: Math.sin(t * 2 + 2), kop: { look: 0.8, wide: tegen ? 0.4 : 0, blink: T.knipper(t, 27.9, 29.3) } }), { x: 470, y: 990, s: 0.74 });
  // detective 1 rent naar de deur, detective 2 vindt alvast Van Valkenburg
  const x1 = -150 + (t - 27.3) * 1750, d1 = x1 < 2150 ? g(Q.detective({ i: 0, houding: 'ren', draai: 0.8, fase: x1 / (761 * 0.76), r: [200, -640], handR: 'greep', vastR: Q.vergrootglas(), kop: { look: 0.9 } }), { x: x1, y: 1030, s: 0.76 }) : '';
  const x2 = sl(t, [[27.75, 2150], [M.glas - 0.05, 1185, 'snel'], [M.duw, 1185], [M.duw + 0.2, 1400, 'snel'], [29.9, 1560]]), loopt = t < M.glas - 0.05 || t > M.duw;
  const d2 = g(Q.detective({ i: 1, houding: t < M.glas - 0.05 ? 'sluip' : 'sta', fase: (2150 - x2) / 230, draai: -0.7, leun: tegen ? (du ? 9 * du * (1 - prog(t, 29.5, 29.9)) : -7) : 0, l: tegen && !du ? [-250, -760] : [-210, -560], handL: 'greep', vastL: tegen && !du ? '' : Q.vergrootglas(), r: [120, -380], kop: { look: -0.9, knijp: tegen && !du ? 0.5 : 0, wide: du * 0.7, blink: T.knipper(t, 29.45) } }), { x: x2, y: 1000, s: 0.76 });
  // het grote glas voor Van Valkenburgs oog
  const G = [x2 - 250 * 0.76, 1000 - 760 * 0.76], groot = tegen && !du ? g(V2.vergrootglas({ beeld: g(oogV, { x: Math.sin(t * 5) * 6 }) }), { x: G[0] - 14, y: G[1], s: 1.15, r: -30 }) : '';
  return cam(LEEG.achter + er + vv + d1 + d2 + groot, sl(t, [[M.mannen, 1.05], [M.glas, 1.1], [M.glas + 0.15, 1.42, 'snel'], [29.9, 1.5]]), sl(t, [[M.mannen, 960], [M.glas, 980], [M.glas + 0.15, 990, 'snel']]), sl(t, [[M.glas, 570], [M.glas + 0.15, 500, 'snel']]), { naarY: 530 });
}

// ==================== Scène 19: de estafette en het graf ====================
const glasArm = (x, y, beeld, van = 30, s = 1.75) => g(armIn(DK, { van, hand: 'greep', knik: 1, vast: '' }), { x, y, s }) + g(V2.vergrootglas({ beeld }), { x, y, s: s * 1.15, r: -16 });
const sok = p([[-20, -52], [18, -52], [20, 6], [58, 22], [54, 44], [-10, 40], [-24, 14]], '#5f8a8a', 5) + rect(-19, -50, 36, 12, '#f4ead2') + line([[-16, -16], [16, -16]], 7, '#b3503a');
const hondoog = (w) => rect(-90, -90, 180, 180, '#c98650') + (w ? ell(0, 0, 40, 36, '#f6efdf', 6) + ell(-8, 3, 15, 17, INK) : line([[-42, -4], [0, 14], [42, -4]], 9)) + line([[-52, -44], [40, -58]], 13, '#7a4524');
function plek(t, i) {
  const t0 = M.plek[i], u = t - t0, soort = ['bed', 'keuken', 'hond'][i], [bx, by] = [[700, 948], [960, 688], [960, 1000]][i];
  // boeken binnen (0,05-0,3), eruit gegrist (0,62-0,86), loep komt net te laat
  const kin = easeOut(prog(u, 0.05, 0.3)), uit = easeIn(prog(u, M.grijp, M.loep - 0.02)), zij = i === 1 ? 1 : -1;
  const lucht = kin < 1 ? { x: lerp(bx - zij * 1300, bx, kin), y: by - Math.sin(kin * Math.PI) * 60 } : { x: bx + zij * uit * 1500, y: by - uit * 120 };
  const trek = u > 0.42 && u < M.grijp ? Math.sin(u * 60) * 8 : 0, wak = i === 2 && u > 1.12;
  const d = D2.decorPlek({ soort, boeken: 0, dicht: i === 1 ? sl(u, [[0.3, 0], [0.4, 1, 'snel'], [0.52, 1], [0.62, 0, 'snel']]) : 0, adem: Math.sin(t * 3) });
  const boek = uit < 1 ? g(boeken3(1.12), { x: lucht.x + trek, y: lucht.y, r: uit * zij * 10 }) : '';
  const armpje = u < 0.42 ? g(armIn(VK[i % 2], { van: zij > 0 ? 192 : -12, hand: 'plat', knik: zij }), { x: lucht.x - zij * 130 - zij * easeIn(prog(u, 0.3, 0.42)) * 900, y: lucht.y - 70, s: 1.7 }) : u > 0.42 && uit < 1 ? g(P.losseArm({ wie: 'ramsey', van: zij > 0 ? -12 : 192, hand: 'greep', knik: -zij }), { x: lucht.x + trek + zij * (118 + (1 - easeOut(prog(u, 0.42, 0.54))) * 900), y: lucht.y - 70, s: 1.7 }) : '';
  const l = easeOut(prog(u, M.loep, M.loep + 0.16)), LX = [[840, 880], [1090, 690], [840, 990]][i], zoek = Math.sin(u * 9) * 26;
  const loep = u > M.loep ? glasArm(LX[0] + (1 - l) * 900 + zoek * 0.8, LX[1] + (1 - l) * 500, i === 0 ? sok : i === 1 ? g(D2.PLEK ? p([[-44, 20], [-36, -20], [0, -34], [36, -20], [44, 20]], '#c98a4c', 5) + line([[-20, -14], [-6, 6]], 5, '#7a4a20') + line([[8, -18], [20, 2]], 5, '#7a4a20') : '', {}) : hondoog(wak), 26) : '';
  const hd = i === 2 ? g(D2.hond({ adem: Math.sin(t * 3), wakker: wak ? 1 : 0 }), { x: 960, y: 1004 - bult(u, 0.02, 0.36) * 70 - bult(u, 0.56, 0.82) * 60, s: 1.5 }) : d.voor;
  const w = d.achter + boek + (i === 0 ? '' : '') + hd + armpje + loep, sch = (1 - easeOut(prog(u, 0, 0.16))) * 480;
  return cam(w, sl(u, [[0, 1.1], [M.loep, 1.14], [1.4, 1.26]]), [820, 980, 920][i], [640, 600, 680][i], { dx: sch, naarY: 520 });
}
// Uil op de tak: oorsprong bij de poten, 150 hoog
function uil({ look = 0, blink = 0, open = 0, kr = 0 } = {}) {
  const c = '#5a5f86', cs = '#2c3054', l = '#a9c2e4', oog = (x) => p(V.veelhoek(x, -112, 23, 10, 0.5), '#c4cfe6', 4) + (blink ? line([[x - 14, -110], [x, -104], [x + 14, -110]], 5) : ell(x, -112, 14, 14, '#ffd24a', 3.5) + ell(x + look * 5, -111, 6.5, 8, INK));
  return p([[-34, 0], [-52, -44], [-46, -92], [46, -92], [52, -44], [34, 0], [10, 26], [-10, 26]], c, 6) + f([[10, -89], [43, -89], [49, -44], [32, -2], [10, 22]], cs) + [0, 1, 2].map((r) => [-1, 0, 1].map((q) => line([[q * 18 - 8, -62 + r * 19], [q * 18, -54 + r * 19], [q * 18 + 8, -62 + r * 19]], 4, q > 0 ? '#7480aa' : l)).join('')).join('') + [-14, 14].map((x) => line([[x - 7, 4], [x - 7, 12]], 6, V.K.goud) + line([[x + 4, 4], [x + 4, 12]], 6, V.K.goud)).join('') +
    g(p([[-50, -86], [-56, -128], [-58, -168], [-28, -146], [28, -146], [58, -168], [56, -128], [50, -86], [24, -72], [-24, -72]], c, 6) + f([[18, -143], [28, -143], [55, -162], [53, -127], [47, -88], [23, -75], [12, -75]], cs) + line([[-52, -100], [-54, -156], [-29, -141]], 4, l) + oog(-24) + oog(24) + p([[-9, -102], [9, -102], [0, -82 + open * 8]], V.K.goud, 4), { r: kr, y: 0 });
}
const UILPLEK = { x: 124, y: 262 }, TAK = line([[238, 396], [170, 300], [86, 279], [40, 290]], 24) + line([[238, 396], [170, 300], [86, 279], [40, 290]], 13, '#23345a');
const hoedH = (r = 0) => g(Q.hogeHoed(), { y: 26, s: 0.96, r });
function graf(t) {
  const [a, b] = M.steen, open = 1 - sl(t, [[a, 0.18], [a + 0.45, 0.42], [a + 0.62, 0.45], [b, 1]]), bezig = t > a && t < b, prop = M.prop.filter((m) => t >= m).length;
  // drie boeken passen er net niet in: eerst twee keer drukken, dan het deksel erop
  const d = D2.decorD({ open: Math.max(0, open), boeken: t < b ? 3 - prop : 0, t }), dr = Math.max(bult(t, M.prop[0] - 0.14, M.prop[0] + 0.12), bult(t, M.prop[1] - 0.12, M.prop[1] + 0.14));
  // duwen vanaf rechts achter de tombe; het deksel is 266 breed vanaf het midden
  const rand = 1060 - open * 235 + 262;
  let ramP, x = 1400, y = 905;
  if (t < b + 0.1) { const vk = tel(t, 34.98, 0.12), hx = lerp(1215, rand - 4, vk), hy = lerp([474, 508, 542][prop] - 26 * (1 - dr), 590, vk); x = Math.max(rand + 150, 1390); const p0 = [(hx - x) / 0.6, (hy - y) / 0.6]; ramP = { hoed: true, draai: -0.7, leun: bezig ? -12 + Math.sin(t * 13) * 1.5 : -7, l: p0, r: [p0[0] + 48, p0[1] - 26], handL: 'plat', handR: 'plat', ky: bezig ? 10 : 24 * dr, kop: { look: -0.7, lookY: 0.7, knijp: bezig ? 0.6 : dr * 0.7, brow: 0.7, blink: T.knipper(t, 34.5) } }; }
  else {
    x = 1322 + 150 + sl(t, [[b + 0.1, 0], [b + 0.5, 30]]); const af = tel(t, M.hoed, 0.42);
    const op = t < M.hoed ? tel(t, b + 0.2, 0.36) : 1, kopT = [40, -1190], borst = [-60, -690];
    const hand = t < M.hoed ? [lerp(140, 90, op), lerp(-520, -1140, op)] : [lerp(90, -20, af), lerp(-1140, -700, af)];
    ramP = { hoed: t < M.hoed + 0.02, draai: -0.35, r: hand, handR: 'greep', vastR: t >= M.hoed + 0.02 ? hoedH(lerp(0, -12, af)) : '', l: [-110, -520], kr: -5 * af, ky: 14 * tel(t, 37.2, 0.4), adem: Math.sin(t * 1.6), kop: { look: -0.6, lookY: tel(t, 37.2, 0.4), brow: -0.8, mond: -0.4, blink: T.knipper(t, 36.6, 38.2) || (t > 37.55 && t < 37.95 ? 1 : 0) } };
  }
  const w = d.achter + TAK + g(uil({ look: t > 36.2 ? 0.9 : 0.4, blink: T.knipper(t, 35.4, 37.4) }), { ...UILPLEK, s: 0.62 }) + g(ram(ramP), { x, y, s: 0.6 }) + d.tombe + d.voor;
  return cam(w, sl(t, [[M.graf, 1.0], [M.steen[1], 1.05], [M.naam, 1.22]]), sl(t, [[M.graf, 960], [M.steen[1], 980], [M.naam, 1120]]), sl(t, [[M.graf, 540], [M.naam, 510]]), stoot(t, b, 7));
}
function naam(t) {
  // hij zoekt vooraan op de tombe naar een naam: niets, dus haalt hij zijn schouders op
  const k = sl(t, [[M.haal, 0], [M.haal + 0.2, 1, 'veer'], [40.55, 1]]), po = Q.pose('schouders', 'ramsey', { k }), d = D2.decorD({ open: 0, t }), buk = t < M.haal, x = 1370;
  const v = Math.sin((t - M.veeg) * 15) * 34 * (t > M.veeg && t < 39.75 ? 1 : 0);
  const P1 = buk ? { houding: 'sta', ky: sl(t, [[M.naam, 16], [M.veeg, 34]]), leun: sl(t, [[M.naam, -7], [M.veeg, -12]]), draai: -0.7, l: [-300 + v, -330 + Math.abs(v) * 0.3], handL: 'plat', r: [120, -430], handR: 'greep', vastR: hoedH(10), kop: { look: -0.8, lookY: 1, knijp: 0.3, trek: t > 39.6 ? 1 : 0, blink: T.knipper(t, 39.0) } } : { ...po, vastR: hoedH(16), handR: 'greep', draai: 0, kop: { ...po.kop, look: 0, trek: 1, blink: T.knipper(t, 40.35) } };
  return cam(d.achter + d.tombe + g(ram(P1), { x, y: 985, s: 0.66 }) + (t > 39.2 && buk ? [0, 1, 2].map((i) => g(V.stofwolk(prog(t, 39.2 + i * 0.16, 39.6 + i * 0.16)), { x: 1130 + i * 26, y: 745, s: 0.28 })).join('') : '') + d.voor, sl(t, [[M.naam, 1.3], [M.uil, 1.42]]), 1180, sl(t, [[M.naam, 600], [M.haal, 600], [M.haal + 0.2, 560]]), { naarY: 520 });
}
function uilShot(t) {
  const d = D2.decorD({ open: 0, t }), roep = bult(t, 40.72, 40.95) + bult(t, 41.1, 41.6), kr = sl(t, [[41.3, 0], [41.5, 16, 'snel'], [M.buren, 16]]);
  return cam(d.achter + TAK + g(uil({ look: sl(t, [[40.6, 0.8], [41.2, 0.8], [41.3, 0, 'snel']]), open: roep, blink: T.knipper(t, 41.02, 41.58), kr }), { ...UILPLEK, y: UILPLEK.y - roep * 2, s: 1, sx: 1 + roep * 0.05 }), sl(t, [[M.uil, 2.2], [M.buren, 2.4]]), 124, 190, { naarX: 800 });
}
function buren(t) {
  // stil totaal: hij neemt zijn hoed af voor de buren en gaat op zijn tenen weg
  const d = D2.decorD({ open: 0, t }), op = (m) => bult(t, m, m + 0.62), g1 = op(M.groet), loopt = t > M.af, weg = loopt ? (t - M.af) * 330 : 0, x = 1450 + weg;
  const zet = tel(t, 41.8, 0.4), hoedop = t > 42.15 && (g1 < 0.12 || loopt);
  const hand = t < 42.15 ? [lerp(-20, 90, zet), lerp(-700, -1150, zet)] : [90 + g1 * 60, -1150 - g1 * 30];
  const P1 = loopt ? { hoed: true, houding: 'sluip', fase: weg / 215, draai: 0.8, kop: { look: 0.6, blink: T.knipper(t, 44.0) } } : { hoed: hoedop, draai: -0.6, r: t > 43.12 ? [lerp(90, 130, tel(t, 43.12, 0.18)), lerp(-1150, -560, tel(t, 43.12, 0.18))] : hand, handR: 'greep', vastR: !hoedop ? hoedH(g1 * 18) : '', l: [-110, -520], ky: g1 * 16, kr: -g1 * 6, adem: Math.sin(t * 2), kop: { look: -0.9, lookY: 0.4, mond: 0.5, trek: g1 > 0.3 ? 1 : 0, blink: T.knipper(t, 42.1) } };
  return cam(d.achter + TAK + g(uil({ look: sl(t, [[M.af, 0.9], [44.8, 1.3]]), blink: t > 44.35 ? 1 : T.knipper(t, 42.4) }), { ...UILPLEK, s: 0.62 }) + d.tombe + g(ram(P1), { x, y: 965, s: 0.6 }) + d.voor, sl(t, [[M.buren, 1.0], [M.dag, 1.05]]), 960, 540);
}

// ==================== Scène 20: de detective en de rechter ====================
function dag(t) {
  const d = D2.decorD({ licht: 'dag', open: 0, t }), z = bult(t, M.zucht, 46.2), af = tel(t, 45.05, 0.25);
  const nr2 = Q.detective({ i: 1, houding: 'sluip', fase: (t - M.dag) * 0.9, draai: -0.8, r: [60, -430], l: [-220, -470], handL: 'greep', vastL: Q.vergrootglas(), leun: -8, kop: { look: -0.8, lookY: 1 } });
  const det = Q.detective({ i: 0, draai: -0.3, leun: -13 + z * -4, l: [-262, -478], handL: 'plat', r: sl(t, [[M.dag, [150, -520]], [45.2, [-70, -905]], [45.75, [-105, -905]], [46.05, [150, -470]]]), handR: 'plat', ky: z * 26, kr: -z * 8, kop: { lookY: 0.8, look: -0.3, lid: 0.6, brow: -0.8, mond: -0.8, open: z * 0.45, blink: t > 45.4 && t < 45.95 ? 1 : 0 } });
  // het hoekje van een rood boek steekt onder het deksel uit, precies onder zijn hand
  const hoekje = p([[1150, 646], [1214, 646], [1206, 690], [1158, 684]], V.K.rood, 5) + f([[1190, 648], [1211, 648], [1204, 687], [1188, 685]], V.K.roodS);
  const zw = z > 0.1 ? g(V.stofwolk(prog(t, 45.4, 46.2)), { x: 1160, y: 380, s: 0.4, sx: -1, op: 0.8 }) : '';
  return cam(d.achter + g(nr2, { x: 760 - (t - M.dag) * 110, y: 860, s: 0.46 }) + d.tombe + hoekje + g(det, { x: 1455, y: 950, s: 0.68 }) + zw + d.voor, sl(t, [[M.dag, 1.12], [M.rechter, 1.3]]), 1160, sl(t, [[M.dag, 560], [M.rechter, 545]]), { naarY: 520 });
}
const E = D.decorE({ gordijn: 'rood' }), STP = V.stempel({ tekst: 'STOP' });
function rechter(t) {
  const kus = Math.max(bult(t, M.kus[0] - 0.12, M.kus[0] + 0.2), bult(t, M.kus[1] - 0.12, M.kus[1] + 0.2)), gr = t >= M.grijns;
  // stempel in de hand: greep bij de knop, zool 118 lager
  const r = gr ? sl(t, [[M.grijns, [290, -720]], [49.3, [398, -815], 'veer'], [DUUR, [392, -822]]]) : sl(t, [[M.rechter, [398, -820]], [M.rechter + 0.4, [380, -800]], [47.2, [262, -668], 'snel'], [M.kussen, [262, -668]]]);
  const P1 = { l: [-58, -596], handL: 'greep', r, buigR: gr ? 0.9 : sl(t, [[46.96, 0.9], [47.2, -0.8]]), handR: 'greep', vastR: g(STP, { x: gr ? 24 : 0, y: gr ? 12 : 0 }), draai: gr ? 0 : 0.2, kr: gr ? sl(t, [[49.2, 0], [49.5, -5]]) : 0, adem: Math.sin(t * 2), kop: { look: gr ? sl(t, [[49.1, 0.7], [49.3, 0, 'snel']]) : 0.6, lookY: gr ? 0 : 0.8, mond: gr ? 1 : sl(t, [[47.2, 0], [47.6, 0.6]]), liftR: gr ? 1 : 0, brow: 0.3, blink: T.knipper(t, 47.0, 49.15, 50.0) } };
  const kussen = g(V2.stempelkussen(), { x: 760, y: 566, s: 0.85 });
  const w = E.achter + P.aanTafel(Q.barnard, P1, { x: 960, y: 1020, s: 0.85 }, E.balie + kussen + p([[1120, 566], [1246, 566], [1262, 596], [1104, 596]], V.K.papier, 5) + line([[1136, 576], [1226, 576]], 3, '#8a7a5a') + line([[1132, 585], [1210, 585]], 3, '#8a7a5a'), 560) + E.voor;
  if (gr) return cam(w, sl(t, [[M.grijns, 1.5], [DUUR, 1.95]]), 985, sl(t, [[M.grijns, 380], [DUUR, 330]]), { naarY: 500 });
  return cam(w, sl(t, [[M.rechter, 1.0], [M.kussen, 1.3]]), 960, sl(t, [[M.rechter, 540], [M.kussen, 440]]), { ...stoot(t, 47.2, 8), naarY: 520 });
}
function inkt(t) {
  // van dichtbij: het stempel gaat twee keer in de rode inkt
  const op = M.kus.map((m) => bult(t, m - 0.16, m + 0.24)), op1 = Math.max(...op), y = 505 - (1 - op1) * 190 - easeIn(prog(t, 48.85, M.grijns)) * 250, l = M.kus.filter((m) => t >= m).at(-1) ?? 0;
  const w = rect(-300, -300, 2520, 1100, '#8d1e2c') + Array.from({ length: 13 }, (_, i) => f([[-280 + i * 190, -300], [-190 + i * 190, -300], [-190 + i * 190, 760], [-250 + i * 190, 760]], '#5c1020')).join('') + HOUT(740);
  const spat = op1 > 0.5 ? [-1, 1].map((q) => [0, 1, 2].map((i) => ell(930 + q * (270 + i * 46 + op1 * 40), 730 - i * 34 * op1, 11 - i * 2, 9 - i * 2, '#d8283c', 4)).join('')).join('') : '';
  const kus = g(V2.stempelkussen(), { x: 925, y: 850, s: 2.6 });
  return cam(w + f([[640, 850], [1210, 850], [1330, 896], [640, 896]], INK, 0.32) + kus + g(STP, { x: 940, y: y + 0, s: 1.95 }) + spat + g(P.losseArm({ wie: 'secretaris', van: 318, hand: 'greep', knik: -1 }).replaceAll('#7a7f8c', '#3a3148').replaceAll('#454956', '#1d1828').replaceAll('#e8bb98', '#dda07a').replaceAll('#a87356', '#935540').replaceAll('#efe5cb', '#c22c3c').replaceAll('#a3987e', '#6e1422'), { x: 940, y: y - 20, s: 2.4 }), sl(t, [[M.kussen, 1.0], [M.grijns, 1.1]]), 960, 560, stoot(t, l, 9));
}

function beeld(t) {
  if (t < M.regen) return pers(t);
  if (t < M.tafel) return regen(t);
  if (t < M.munt) return tekenen(t);
  if (t < M.kaart) return munten(t);
  if (t < M.aas) return kaarten(t);
  if (t < M.terug) return aas(t);
  if (t < M.mouw) return kaarten(t);
  if (t < M.betrapt) return mouw(t);
  if (t < M.boek) return kaarten(t);
  if (t < M.kast) return schrijver(t);
  if (t < M.sluip) return kast(t);
  if (t < M.mannen) return sluip(t);
  if (t < M.plek[0]) return mannen(t);
  if (t < M.graf) return plek(t, t < M.plek[1] ? 0 : t < M.plek[2] ? 1 : 2);
  if (t < M.naam) return graf(t);
  if (t < M.uil) return naam(t);
  if (t < M.buren) return uilShot(t);
  if (t < M.dag) return buren(t);
  if (t < M.rechter) return dag(t);
  if (t < M.kussen) return rechter(t);
  if (t < M.grijns) return inkt(t);
  return rechter(t);
}
const titels = (t) => T.stoot(t, '9,500 NEW SHARES', 3.95, M.tafel, { x: 610, y: 150, maat: 112 }) + T.stoot(t, '10% DOWN', M.munten[0], M.kaart, { x: 1330, y: 250, maat: 150 }) + M.plek.map((m, i) => T.stoot(t, `TOWN ${i + 1}`, m + 0.08, m + 1.38, { x: 1560, y: 190, maat: 120 })).join('');
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + titels(t) + T.hoofdstuktitel(t, 5, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
