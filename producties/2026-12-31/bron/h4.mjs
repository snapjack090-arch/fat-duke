// Hoofdstuk 4: VOTES FOR SALE. Scène 13-16, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[3];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, tel = (t, a, d) => smooth(prog(t, a, a + d));
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const GRIJS = 0.8;

// Momenten die ook het geluid gebruikt
export const M = {
  klap: [2.34, 2.5, 2.62, 2.74, 2.86, 2.98], kal: 3.3, cirkel: 3.62, rond: 4.45, zaal: 4.8, op: [5.2, 5.4, 5.55, 5.75, 5.9],
  bord: 7.0, rood: [7.3, 7.62, 7.94, 8.26, 8.58], man: 9.0, pin: 9.42,
  kaart: 10.5, prijs: [11.0, 12.55, 13.95], grijp: [10.95, 11.35, 11.75, 12.5, 12.95, 13.55, 13.85], ruk: 13.2, totaal: 13.4,
  dorp: 14.7, neer: [14.86, 15.08, 15.3], knijp: 16.1, reik: 16.8, trek: [17.2, 17.75], cash: 19.3,
  hotel: 20.5, blij: 22.0, zak: 22.45, vel: 23.4, schuif: 23.95, stem: 26.0, hand: [26.5, 27.0, 27.4, 27.6, 27.8],
  teken: 28.4, zet: [28.62, 29.42, 30.18], stapel: 30.9, duw: [31.15, 31.5, 31.85], blaas: 32.62, pen: 33.66, pot: 34.3, drup: 34.72,
  boek: 35.4, breek: 38.55, krans: 39.1, rondje: [39.35, 40.45], stop: 40.86, weg: 41.5, deur: 42.2, wijd: 43.65, dicht: 44.45, af: 45.0,
};

// ==================== Scène 13: aandelen zijn stemmen ====================
const klok13 = [10, 12], A13 = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }], klok: klok13 });
const HANDEN = [[1010, 'groen'], [1290, 'rood'], [850, 'rood'], [1150, 'groen'], [440, 'groen'], [1410, 'rood']];
function opening(t) {
  const n = M.klap.filter((m) => t >= m).length, laatste = M.klap[Math.max(0, n - 1)], schrik = n ? Math.exp(-(t - M.klap[0]) * 3) : 0;
  const kaarten = HANDEN.map(([x, mouw], i) => { const k = prog(t, M.klap[i] - 0.06, M.klap[i] + 0.16), hup = bult(t, M.klap[i], M.klap[i] + 0.3) * 34, bob = t < M.klap[i] ? 0 : Math.sin(t * 7 + i) * 5; return g(V2.aandeelHand({ k, mouw }), { x, y: lerp(822, 745, prog(t, M.klap[i] - 0.06, M.klap[i] + 0.1)) - hup + bob, s: 0.98, r: t < M.klap[i] ? 0 : Math.sin(t * 6 + i * 2) * 4 }); }).join('');
  // Ramsey tikt zijn stapeltje recht en schrikt als de aandelen handen worden
  const tik = n ? 0 : Math.abs(Math.sin(t * 7)) * 12;
  const ram = P.aanTafel(Q.ramseyX, { l: n ? [-150, -545 - schrik * 60] : [-92, -575 - tik], r: n ? [150, -545 - schrik * 60] : [92, -575 - tik], handL: n ? 'open' : 'greep', handR: n ? 'open' : 'greep', ky: schrik * 18, adem: Math.sin(t * 2),
    kop: { grijs: GRIJS, wide: schrik, look: n ? sl(t, [[2.34, 0], [2.45, -0.9, 'snel'], [2.7, -0.9], [2.8, 0.9, 'snel']]) : 0, lookY: n ? 0 : 1, trek: n ? 1 : 0, blink: T.knipper(t, 0.9, 2.0) } }, { x: 610, y: 1340, s: 1 }, A13.meubel, 774);
  const pak = t < M.klap[0] ? g(V.aandeel(), { x: 610, y: 716 - tik, s: 0.84 }) : g(V.aandeel(), { x: 610, y: 780, s: 0.84, sy: 0.3 });
  return cam(A13.achter + kaarten + ram + pak, sl(t, [[0, 1.05], [2.3, 1.1], [3.3, 1.18]]), 930, 555, stoot(t, laatste, n ? 5 : 0));
}
const WAND = rect(-300, -300, 2520, 1700, '#6b2f3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, INK, 0.12)).join('') + f([[300, -200], [1100, -200], [1900, 1300], [900, 1300]], '#ffe2a6', 0.13);
const potloodhand = (x, y, wie = 'erie') => g(V.potlood(), { x, y, r: 34, s: 1.5 }) + g(P.losseArm({ wie, van: 70, hand: 'schrijf' }), { x: x + 80, y: y - 116, s: 1.8 });
function kalender(t) {
  const S = 1.75, X = 900, Y = 470, k = prog(t, M.cirkel, M.rond), i = 29 * k, a = ((-100 + i * 12.8) * Math.PI) / 180;
  const punt = [X + Math.cos(a) * (112 + i * 0.7) * S, Y + (26 + Math.sin(a) * (104 + i * 0.5)) * S];
  const q = t < M.cirkel ? sl(t, [[M.kal, [1350, 760]], [M.cirkel, punt, 'snel']]) : sl(t, [[M.rond, punt], [M.rond + 0.12, [punt[0] + 30, punt[1] - 26]], [M.zaal, [1500, 1000]]]);
  return cam(WAND + g(V2.kalender({ cirkel: k }), { x: X, y: Y, s: S, r: bult(t, M.rond, M.rond + 0.25) * 1.5 }) + potloodhand(...q), sl(t, [[M.kal, 1], [M.zaal, 1.1]]), 960, 530, stoot(t, M.rond, 6));
}
function kiezers(t) {
  const u = t - M.zaal, wijs = (i) => sl(t, [[M.op[i] - 0.05, 0], [M.op[i] + 0.22, 1, 'veer']]);
  const w = cam(D.decorA({ plankjes: [{ tekst: 'RAMSEY', r: Math.sin(t * 5) * 2.5 * prog(t, 6, 7) }], klok: klok13 }).achter, sl(t, [[M.zaal, 1.02], [M.bord, 1.3]]), 1010, sl(t, [[M.zaal, 500], [M.bord, 400]]), { naarY: 440 });
  const rand = '#e8b070', hs = 'open';
  return w + rect(0, 0, 1920, 1080, '#1a0d18', 0.12) + g(P.menigte({ t, n: 6, x0: 70, stap: 355, y: 1080, s: 0.78, zaad: 3, rand, wijs: { 1: wijs(1), 4: wijs(3) }, extra: { 1: { handsoort: hs, hoek: -24 }, 4: { handsoort: hs, hoek: -24 } } }), { y: -u * 5 }) + g(P.menigte({ t: t + 3, n: 5, x0: 100, stap: 430, y: 1200, s: 1.12, zaad: 0, rand, wijs: { 0: wijs(0), 2: wijs(2), 4: wijs(4) }, extra: { 0: { handsoort: hs, hoek: -24, zij: 1 }, 2: { handsoort: hs, hoek: -24 }, 4: { handsoort: hs, hoek: -24, zij: -1 } } }), { y: 10 + u * 6 });
}
function bordshot(t) {
  const n = M.rood.filter((m) => t >= m).length, laatste = n ? M.rood[n - 1] : t, kr = n * 3.2;
  const r = n ? kr * Math.exp(-(t - laatste) * 1.2) * Math.sin((t - laatste) * 15 + 0.4) : Math.sin(t * 5) * 2;
  const w = cam(D.decorA({ plankjes: [{ tekst: 'RAMSEY', r }], haak: r * 0.4, klok: klok13 }).achter, sl(t, [[M.bord, 1.95], [M.man, 2.15]]), 1010, 372, stoot(t, laatste, n ? 3 + n : 0));
  const rij = [[360, 'groen', -1], [1610, 'groen', -1], [620, 'rood', M.rood[0]], [1370, 'rood', M.rood[1]], [860, 'rood', M.rood[2]], [1130, 'rood', M.rood[3]], [150, 'rood', M.rood[4]], [1810, 'rood', M.rood[4]]];
  return w + rij.map(([x, mouw, m], i) => { const k = m < 0 ? 1 : sl(t, [[m - 0.12, 0], [m + 0.12, 1, 'veer']]), rs = n > 2 && mouw === 'groen' ? 90 * tel(t, M.rood[2], 0.5) : 0; return k > 0 ? g(V2.aandeelHand({ k: 1, mouw }), { x, y: 1290 + (x > 800 && x < 1200 ? 95 : 0) - 330 * k + rs + Math.sin(t * 6 + i) * 8, s: 1.75, r: Math.sin(t * 5 + i * 2) * 4 }) : ''; }).join('');
}
function pinnen(t) {
  const na = t - M.pin, r = na < 0 ? 15 * Math.sin((t - 9) * 16) : 0;
  const hand = sl(t, [[M.man, [150, -560]], [M.pin, [174, -800], 'snel'], [DUUR, [174, -800]]]);
  const fig = g(Q.ramseyX({ r: hand, handR: na < -0.1 ? 'open' : 'plat', leun: sl(t, [[M.man, -4], [M.pin, 5, 'snel'], [10.0, 3]]), draai: sl(t, [[9.8, 0.55], [10.0, 0.05]]), adem: Math.sin(t * 2), kop: { grijs: GRIJS, look: sl(t, [[9.78, 0.8], [9.95, 0]]), wide: na < 0 ? 0.7 : 0, trek: sl(t, [[10.02, 0], [10.14, 1, 'snel']]), blink: T.knipper(t, 9.82), mond: -0.4 } }), { x: 745, y: 985, s: 0.76 });
  return cam(D.decorA({ plankjes: [{ tekst: 'RAMSEY', r }], haak: r * 0.3, klok: klok13 }).achter + fig, sl(t, [[M.man, 1.5], [M.kaart, 1.66]]), 890, 385, stoot(t, M.pin, 9));
}

// ==================== Scène 14: boodschappen doen op de kaart ====================
const KAART = D.decorK({ lijn: 1, erie: true, namen: ['albany', 'binghamton'] }).achter;
// Arm die binnenschiet, iets vastpakt (t0) en er weer mee verdwijnt (t1)
function grijper(t, wie, [x, y], van, t0, t1, { vast = '', s = 1.4, hand = 'greep', knik = 1, tril = 0 } = {}) {
  const uit = 1 - easeOut(prog(t, t0 - 0.2, t0)) + easeIn(prog(t, t1, t1 + 0.26)); if (uit >= 1) return '';
  const a = (van * Math.PI) / 180, d = 1000 * uit + tril;
  return g(P.losseArm({ wie, van, hand: t < t0 - 0.03 ? 'open' : hand, knik, vast: t >= t0 ? vast : '' }), { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, s });
}
const buit = g(V.aandeel(), { y: -10, s: 0.5 });
const BUIT = [[0.06, 'groen', 285], [0.2, 'erie', 80], [0.33, 'groen', 262], [0.62, 'erie', 95], [0.75, 'groen', 270], [0.88, 'erie', 105], [0.47, 'groen', 275]];
function markt(t) {
  let s = KAART, armen = '';
  BUIT.forEach(([k, wie, van], i) => {
    const m = M.grijp[i], [x, y] = D.opLijn(k), q = [x, y - 14 - 9 * Math.abs(Math.sin(t * 6 + i))], ruzie = i === 4;
    if (t < m) s += g(V.aandeel(), { x: q[0], y: q[1], s: 0.7, r: (i % 2 ? 7 : -7) });
    armen += grijper(t, wie, q, van, m, ruzie ? M.ruk + 0.12 : m + 0.1, { vast: buit, s: 1.35, tril: ruzie && t > m && t < M.ruk ? Math.sin(t * 34) * 14 : 0 });
    if (ruzie) armen += grijper(t, 'erie', [q[0] + 20, q[1] + 40], 85, m + 0.08, M.ruk, { s: 1.35, tril: t < M.ruk ? -Math.sin(t * 34) * 14 : 0 });
  });
  let w;
  if (t < 12.05) w = cam(s + armen, sl(t, [[M.kaart, 1.35], [12.05, 1.45]]), 1230, 510);
  else if (t < M.totaal) w = cam(s + armen, sl(t, [[12.05, 1.45], [M.totaal, 1.6]]), 850, 610, stoot(t, M.ruk, 8));
  else w = cam(s + armen, sl(t, [[M.totaal, 1.0], [M.dorp, 1.06]]), 960, 560);
  // het prijskaartje klimt, buiten de camera
  const n = M.prijs.filter((m) => t >= m).length, m = M.prijs[Math.max(0, n - 1)], y = sl(t, [[10.6, 760], [M.prijs[0], 600, 'veer'], [M.prijs[1] - 0.1, 600], [M.prijs[1] + 0.15, 390, 'veer'], [M.prijs[2] - 0.1, 390], [M.prijs[2] + 0.15, 112, 'veer']]);
  return w + line([[1582, -40], [1582, y - 88]], 7, '#c9a263') + g(V2.prijskaartje({ tekst: '$'.repeat(Math.max(1, n)), r: Math.exp(-Math.max(0, t - m) * 3) * Math.sin((t - m) * 14) * 9 }), { x: 1590, y, s: 1.3 + 0.1 * n + 0.3 * bult(t, m, m + 0.25) });
}
const KAARTLEEG = D.decorK({ lijn: 1, erie: true, namen: [], streken: false }).achter; // hier staan de dorpjes over de plaatsnamen heen
const DORPEN = [0.27, 0.42, 0.56].map((k) => D.opLijn(k));
function dorpen(t) {
  const reik = t >= M.reik, C = DORPEN[1], bang = tel(t, M.knijp, 0.2), na = t - M.cash;
  const X = [C[0] - 270, C[0], C[0] + 270], Y = [C[1] + 92, C[1] + 60, C[1] + 20];
  let s = KAARTLEEG;
  [2, 1, 0].forEach((i) => {
    const m = M.neer[2 - i], dy = sl(t, [[m - 0.3, -520], [m, 0, 'snel']]); if (t < m - 0.3) return;
    const ruk = M.trek.reduce((a, q) => a + (t > q && t < q + 0.5 ? Math.sin((t - q) * 26) * 8 * (1 - (t - q) * 2) : 0), 0), nee = reik && na < 0 && t > 18.3 ? Math.sin(t * 15 + i) * 4 : 0;
    const plet = bult(t, m, m + 0.2) * 0.14, hop = na > 0 ? bult(t, M.cash + 0.02 * i, M.cash + 0.28) * 26 : t > 15.5 && t < M.knijp ? Math.abs(Math.sin(t * 6 + i)) * 10 : 0;
    s += g(V2.dorpje({ i, knijp: 0.2 + 0.8 * bang + 0.5 * bult(t, M.trek[0], 18.3) }), { x: X[i] + (i === 1 ? 0 : ruk * 0.4), y: Y[i] + dy - hop, s: 1.32 - bang * 0.06, sx: 1 + plet, sy: 1 - plet, r: ruk + nee });
  });
  // twee handen die toch willen: eerst voorzichtig, dan trekken, en terugschrikken van het bordje
  const g1 = [X[2] + 6, Y[2] - 6], g2 = [X[0] - 4, Y[0] + 14], trekt = (m, eind) => (t > m && t < eind ? Math.abs(Math.sin((t - m) * 13)) * 26 : 0);
  s += grijper(t, 'groen', [g1[0], g1[1] - 60 * (1 - prog(t, 16.8, 17.1))], 300, 16.35, 19.32, { s: 1.3, tril: trekt(M.trek[0], 18.2) }) + grijper(t, 'erie', [g2[0], g2[1] + 50 * (1 - prog(t, 17.3, 17.6))], 110, 16.6, 19.36, { s: 1.3, tril: trekt(M.trek[1], 18.6) });
  const by = sl(t, [[M.cash - 0.22, -700], [M.cash, 0, 'snel']]), bord = t > M.cash - 0.22 ? g(V2.bordje({ b: 178 }), { x: C[0], y: C[1] - 145 + by, s: 1.5, r: na > 0 ? Math.exp(-na * 3) * Math.sin(na * 17) * 7 : 0 }) : '';
  // Fisks hand komt nog eens langs en laat een lege palm zien
  const leeg = t > 19.75 ? g(P.losseArm({ wie: 'fisk', van: 100, hand: 'open', knik: 1 }), { x: C[0] + 385 + sl(t, [[19.75, 260], [20.02, 0, 'snel']]), y: C[1] + 135 + sl(t, [[19.75, 760], [20.02, 0, 'snel']]) + Math.sin(t * 12) * 6, s: 1.35 }) : '';
  const z = reik ? sl(t, [[M.reik, 1.62], [18.9, 1.78], [M.cash, 1.45, 'snel'], [M.hotel, 1.52]]) : sl(t, [[M.dorp, 1.3], [M.reik, 1.46]]);
  return cam(s + bord + leeg, z, C[0] + (reik ? 0 : 20), C[1] + (reik ? -8 : 10), stoot(t, M.cash, 16));
}

// ==================== Scène 15: de hotelkamer ====================
const HO = D2.decorHotel({ licht: 'dag' }), TY = 742, SH = 0.75;
const HEREN = [[0, 1140, 1000], [1, 1365, 1000], [2, 1580, 1000]];
const KRUL = [Array.from({ length: 34 }, (_, i) => [-96 + i * 5.8, -16 - Math.sin(i * 0.9) * 17 - (i < 5 ? 10 : 0)]), Array.from({ length: 22 }, (_, i) => [-84 + i * 4.4, -8 - Math.abs(Math.sin(i * 1.1)) * 11]), Array.from({ length: 28 }, (_, i) => [-96 + i * 6.2, -10 - Math.sin(i * 1.4) * 12])];
// Het vel: één leesbaar woord, krabbels en drie lijnen. n = hoeveelste handtekening nu loopt, k = hoe ver
const belofte = (n = 0, k = 0) => p([[-150, -190], [150, -190], [150, 190], [-150, 190]], V.K.papier, 6) + f([[112, -187], [147, -187], [147, 187], [84, 187]], V.K.papierS, 0.55) + text('PROMISE', 0, -118, 66, { fill: '#2a1a14', sw: 0, ls: 4 }) + [0, 1, 2].map((i) => V.krabbel(-118, -78 + i * 26, i === 2 ? 150 : 226, i + 5)).join('') +
  [0, 1, 2].map((i) => line([[-110, 44 + i * 52], [116, 44 + i * 52]], 4, '#6d5a3a') + (i <= n ? line(KRUL[i].slice(0, Math.max(2, Math.ceil(KRUL[i].length * (i < n ? 1 : k)))).map(([x, y]) => [x, y + 44 + i * 52]), 6, '#1d2f6a') : '')).join('');
const plat = (x, svg = belofte(-1), y = TY - 4) => g(svg, { x, y, s: 0.62, sy: 0.26 });
const penOpTafel = (x) => g(V2.pen(), { x, y: TY - 6, r: 78, s: 0.62 });
const pot = (x = 905) => g(V2.inktpot(), { x, y: TY + 2, s: 0.72 });
const heer = (j, q = {}) => { const [i, x, y] = HEREN[j]; return g(Q.dorpsbestuurder(i, { ...q, kop: { look: -0.8, ...q.kop } }), { x, y, s: SH }); };
const gould = (q = {}) => g(Q.gouldX(q), { x: 820, y: 985, s: SH });
const wapper = (t, i, q = {}) => ({ adem: Math.sin(t * 2 + i), draai: -0.4, ...q });
function zakken(t) {
  const k = sl(t, [[M.zak - 0.12, 0], [M.zak + 0.12, 1, 'veer']]), dicht = t >= M.blij, klop = t < 21.9 ? Math.abs(Math.sin(t * 11)) * 22 : 0;
  // de heren houden hun hand op, Gould kijkt opzij naar Fisk, Fisk voelt in zijn zakken
  const heren = [2, 1, 0].map((j) => heer(j, wapper(t, j, { l: [lerp(-120, -236, tel(t, 20.75 + j * 0.13, 0.25)), lerp(-420, -560, tel(t, 20.75 + j * 0.13, 0.25)) + Math.abs(Math.sin(t * 5 + j)) * 10], handL: 'open', kop: { blink: T.knippert(t, j), liftL: t > M.zak ? 1 : 0, brow: 0.4 } }))).join('');
  const go = gould({ draai: sl(t, [[21.3, 0.5], [21.5, -0.6]]), l: [-60, -350], r: [60, -350], handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { look: sl(t, [[21.3, 0.8], [21.42, -0.9, 'snel']]), liftR: t > 21.5 ? 1 : 0, blink: T.knipper(t, 21.36, 23.1) } });
  const fi = Q.fiskZakken({ k, handschoenen: true, l: [-205 - 8 * k, -212 + klop + 22 * k], r: [205 + 8 * k, -190 - klop + 12 * k], ky: k * -6 + klop * 0.3, kr: sl(t, [[20.5, 0], [21, -4], [21.5, 5], [22, 0], [M.zak + 0.3, 0], [M.zak + 0.5, 7]]), adem: Math.sin(t * 2), draai: dicht ? 0 : 0.3, kop: { look: dicht ? sl(t, [[22.0, -0.4], [22.6, 0], [22.95, 0.7]]) : 0.7, lookY: dicht && t < 22.7 ? 1 : 0, liftL: k, brow: -0.6, mond: k > 0.5 ? 0.9 : -0.3, blij: k * 0.8, blink: T.knipper(t, 21.7, 23.05) } });
  const u = t - M.zak, m = u > 0 ? g(V2.mot({ t }), { x: 648 + 60 * u + Math.sin(u * 9) * 24, y: 850 - 330 * u + Math.cos(u * 7) * 16, s: 0.95 }) : '';
  const w = HO.achter + go + heren + HO.meubel + pot() + g(fi, { x: 460, y: 1010, s: SH }) + m;
  return dicht ? cam(w, sl(t, [[M.blij, 1.38], [M.vel, 1.46]]), 560, sl(t, [[M.blij, 640], [M.vel, 655]]), stoot(t, M.zak, 6)) : cam(w, sl(t, [[M.hotel, 1.0], [M.blij, 1.08]]), 960, 560, { naarY: 505 });
}
function voorstel(t) {
  const k = sl(t, [[M.schuif, 0], [M.schuif + 0.45, 1, 'snel']]), knik = bult(t, 25.2, 25.6) * 12, px = lerp(800, 1010, k);
  const go = gould({ draai: 0.55, leun: sl(t, [[23.6, 0], [24.3, 7], [25.0, 7], [25.3, 1]]), r: t < 24.8 ? sl(t, [[M.vel, [60, -340]], [23.8, [60, -330]], [M.schuif, [20, -325]], [M.schuif + 0.45, [200, -326], 'snel']]) : sl(t, [[24.8, [200, -326]], [25.1, [120, -470]]]), handR: t < 24.8 ? 'plat' : 'open', l: [-50, -330], handL: 'plat', ky: knik, adem: Math.sin(t * 2), kop: { look: 0.8, lookY: t < 24.3 ? 0.8 : 0, liftR: t > 24.6 ? 1 : 0, blink: T.knipper(t, 24.5, 25.5) } });
  const ho = heer(0, wapper(t, 0, { draai: -0.5, kr: sl(t, [[24.4, 0], [24.7, 6], [25.4, 6], [25.6, 0]]), l: sl(t, [[24.7, [-120, -400]], [25.0, [-60, -560]]]), handL: t > 24.8 ? 'greep' : 'rust', leun: sl(t, [[24.3, 0], [24.7, -6]]), kop: { look: -0.6, lookY: t > 24.1 ? 1 : 0, brow: 0.6, wide: bult(t, 24.1, 24.6) * 0.5, blink: T.knipper(t, 25.1) } }));
  const h1 = heer(1, wapper(t, 1, { leun: sl(t, [[24.5, 0], [24.9, -8]]), kop: { lookY: 0.8, blink: T.knipper(t, 25.3) } }));
  return cam(HO.achter + h1 + go + ho + HO.meubel + pot(690) + plat(px) + penOpTafel(px + 105), sl(t, [[M.vel, 1.55], [M.stem, 1.72]]), sl(t, [[M.vel, 880], [24.6, 960]]), 560);
}
function hoezo(t) {
  const op = (i) => sl(t, [[M.hand[i] - 0.05, 0], [M.hand[i] + 0.2, 1, 'veer']]), kn = (i) => bult(t, 27.9 + i * 0.06, 28.2 + i * 0.06) * 10;
  // Gould doet het stemmen voor, Fisk doet mee, de drie heren volgen
  const a = op(0), b = op(1);
  const go = gould({ draai: 0.4, r: [lerp(70, 92, a), lerp(-330, -770, a)], handR: a > 0.4 ? 'open' : 'plat', l: [-60, -330], handL: 'plat', adem: Math.sin(t * 2), kop: { look: 0.8, liftL: a, blink: T.knipper(t, 26.9), mond: 0.2 } });
  const fi = g(Q.fiskX({ draai: 0.35, r: [lerp(215, 190, b), lerp(-330, -860, b) + Math.sin(t * 9) * 8 * b], handR: b > 0.4 ? 'open' : 'rust', l: [-210, -290], handL: 'greep', adem: Math.sin(t * 2), kop: { look: 0.8, blij: b, mond: b, blink: T.knipper(t, 26.4, 28.0) } }), { x: 460, y: 1010, s: SH });
  const heren = [2, 1, 0].map((j) => { const k = op(j + 2), z = [160, 150, 150][j]; return heer(j, wapper(t, j, { draai: lerp(-0.45, -0.2, k), r: [lerp(130, z, k), lerp(-420, -930, k)], handR: k > 0.4 ? 'open' : 'rust', ky: kn(j), kop: { look: t < 27.3 ? sl(t, [[26.2 + j * 0.1, -0.8], [27.1, -0.8], [27.25, j === 1 ? 0.8 : -0.2]]) : -0.8, brow: 0.3 - k * 0.6, wide: k * 0.3, blink: T.knipper(t, 27.2 + j * 0.05) } })); }).join('');
  return cam(HO.achter + go + heren + HO.meubel + pot(690) + plat(1010) + penOpTafel(1115) + fi, sl(t, [[M.stem, 1.02], [M.teken, 1.1]]), 990, 560, { naarY: 505 });
}
const HOUT = rect(-300, -300, 2520, 1700, '#a8633a') + Array.from({ length: 7 }, (_, i) => line([[-300, 60 + i * 190], [2220, 40 + i * 190]], 5, '#7d4426') + line([[200 + i * 230, 120 + i * 120], [620 + i * 230, 116 + i * 120]], 4, '#8a4e2c')).join('') + f([[1300, -300], [2220, -300], [2220, 1400], [1000, 1400]], '#5f321e', 0.35);
const inktVanBoven = (x, y) => ell(x + 8, y + 10, 92, 88, INK) + p(V.veelhoek(x, y, 88, 10, 0.5), '#26324c', 7) + p(V.veelhoek(x, y, 54, 12, 0.5), V.K.goud, 6) + ell(x, y, 38, 38, INK) + ell(x - 10, y - 10, 10, 7, '#6d7ea0');
function tekenen(t) {
  const S = 2.05, X = 860, Y = 430, R = -4, nr = Math.max(0, M.zet.filter((m) => t >= m - 0.16).length - 1), m = M.zet[nr], d = 0.5, k = prog(t, m, m + d), wie = ['fisk', 'gould', 'secretaris'][nr];
  const K = KRUL[nr], pt = K[Math.min(K.length - 1, Math.max(0, Math.ceil(K.length * k) - 1))], c = Math.cos((R * Math.PI) / 180), s = Math.sin((R * Math.PI) / 180), lx = pt[0] * S, ly = (pt[1] + 44 + nr * 52) * S;
  const weg = 1 - easeOut(prog(t, m - 0.16, m)) + easeIn(prog(t, m + d + 0.04, m + d + 0.2)), q = [X + lx * c - ly * s + weg * 260, Y + lx * s + ly * c + weg * 760];
  const blad = g(belofte(k > 0 ? nr : nr - 1, k), { x: X, y: Y, s: S, r: R });
  return cam(HOUT + f([[X - 290, Y - 360], [X + 330, Y - 390], [X + 380, Y + 400], [X - 240, Y + 420]], INK, 0.3) + blad + inktVanBoven(1480, 300) + g(V2.pen(), { x: q[0], y: q[1], r: 32, s: 1.7 }) + g(P.losseArm({ wie, van: 66, hand: 'schrijf' }).replaceAll('#7a7f8c', '#2f6470').replaceAll('#454956', '#15353f'), { x: q[0] + 88, y: q[1] - 142, s: 1.9 }), sl(t, [[M.teken, 1.0], [M.stapel, 1.08]]), 960, 530);
}
function opbrengst(t) {
  const n = M.duw.filter((m) => t >= m + 0.3).length, blij = tel(t, M.duw[0] + 0.3, 0.25);
  let pak = '';
  M.duw.forEach((m, j) => { const k = easeOut(prog(t, m, m + 0.32)); pak += g(V2.aandelenpak(), { x: lerp(1060 + j * 70, 765 + (j - 1) * 8, k), y: TY + 4 - j * 78 * k - bult(t, m, m + 0.32) * 60 * (j ? 1 : 0), s: 0.68, r: j === 1 ? 2 : -1.5 }); });
  const heren = [2, 1, 0].map((j) => { const m = M.duw[j], k = bult(t, m - 0.2, m + 0.4); return heer(j, wapper(t, j, { leun: -k * 9, l: [lerp(-130, -262, k), -400], handL: 'plat', kop: { lookY: 0.5, mond: t > m + 0.3 ? -0.5 : 0.2, brow: t > m + 0.3 ? -0.7 : 0, blink: T.knipper(t, m + 0.35) } })); }).join('');
  const go = gould({ draai: 0.3, l: [-70, -470], r: [70 - 14 * Math.sin(t * 16), -475], handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { look: 0.6, lookY: 0.6, mond: 0.6, blink: T.knippert(t, 4) } });
  const om = tel(t, M.duw[2] + 0.25, 0.25), fi = g(Q.fiskX({ draai: 0.5, leun: om * 8, l: [lerp(-190, 60, om), lerp(-340, -470, om)], r: [lerp(250, 318, om), lerp(-470, -430, om)], handL: 'open', handR: 'open', ky: -Math.abs(Math.sin(t * 9)) * 8 * blij, adem: Math.sin(t * 2), kop: { look: 0.8, blij, mond: 1, blink: T.knipper(t, 31.6) } }), { x: 520, y: 1010, s: SH });
  return cam(HO.achter + go + heren + HO.meubel + pak + fi, sl(t, [[M.stapel, 1.12], [M.blaas, 1.2]]), sl(t, [[M.stapel, 1000], [M.blaas, 930]]), 575, stoot(t, M.duw[Math.max(0, n - 1)] + 0.3, n ? 5 : 0));
}
function droogblazen(t) {
  const bl = t < 33.4 ? bult(t, 32.8, 33.4) : 0, weg = tel(t, 33.42, 0.24), na = t > M.pen + 0.1;
  const hr = na ? [-60, -395 + Math.abs(Math.sin((t - M.pen) * 11)) * 14] : sl(t, [[33.3, [215, -420]], [M.pen - 0.18, [90, -560]], [M.pen + 0.06, [-60, -395]]]);
  const vel = g(belofte(3, 1), { x: 0, y: -70, s: 0.62, r: -6 });
  const fi = g(Q.fiskX({ draai: 0.35, r: hr, handR: na ? 'plat' : 'greep', vastR: t > M.pen + 0.02 ? '' : g(V2.pen(), { r: 150, s: 0.95, y: -44 }), l: [lerp(-330, -300, weg), lerp(-600, -330, weg)], handL: 'greep', vastL: vel, kop: { look: na ? 0.6 : bl ? -0.7 : 0.7, lookY: na ? 0 : bl ? 0.8 : 0.3, open: bl * 0.55, blij: na ? 1 : 0, mond: na ? 1 : 0, knijp: bl * 0.6, blink: T.knipper(t, 33.44, 34.12) }, kr: na ? 4 : -bl * 7, ky: bl * 8 }), { x: 700, y: 1010 });
  const adem = bl > 0.05 ? [0, 1, 2].map((i) => line([[592 - bl * 20, 352 + i * 16], [560 - bl * 66, 344 + i * 26]], 7, '#f4ead2')).join('') : '';
  const kijkt = heer(0, wapper(t, 0, { r: sl(t, [[33.85, [120, -400]], [34.05, [-60, -600], 'snel']]), handR: 'open', kop: { lookY: 0.4, wide: na ? 0.8 : 0, brow: na ? -0.8 : 0.3, blink: T.knipper(t, 33.9) } }));
  return cam(HO.achter + kijkt + HO.meubel + pot(930) + fi + adem, sl(t, [[M.blaas, 1.32], [M.pot, 1.4]]), 780, sl(t, [[M.blaas, 490], [M.pot, 510]]));
}
function inktpot(t) {
  const X = 960, Y = 880, B = 740, INKT = '#2f55b0';
  // één druppel loopt over de rand en langs de pot naar de tafel
  const pad = [[X + 92, Y - 372], [X + 128, Y - 352], [X + 134, Y - 300], [X + 182, Y - 268], [X + 252, Y - 74], [X + 268, Y + 10]], n = pad.length - 1, k = prog(t, M.pot + 0.12, M.drup + 0.2) ** 1.6 * n, i = Math.min(n - 1, Math.floor(k)), kop = pad[i].map((v, j) => lerp(v, pad[i + 1][j], k - i)), plas = tel(t, M.drup + 0.2, 0.2);
  const muur = rect(-300, -300, 2520, 1200, '#7a2c38') + Array.from({ length: 6 }, (_, i) => rect(-120 + i * 400, -300, 46, 1200, '#5a1d2a')).join('');
  const blad = p([[-300, B], [2220, B], [2220, 1400], [-300, 1400]], '#a8633a', 9) + f([[-300, 1020], [2220, 970], [2220, 1400], [-300, 1400]], '#7d4426') + [0, 1].map((i) => line([[100 + i * 900, B + 60 + i * 60], [700 + i * 800, B + 54 + i * 60]], 5, '#7d4426')).join('');
  const lek = k > 0 ? line([...pad.slice(0, i + 1), kop], 17) + line([...pad.slice(0, i + 1), kop], 9, INKT) : '', drup = k > 0 && plas < 0.5 ? g(V2.druppel(), { x: kop[0], y: kop[1], s: 2.7 }) + g(V2.druppel({ kleur: INKT }), { x: kop[0], y: kop[1], s: 1.9 }) : '';
  const vlek = plas > 0 ? g(ell(0, 0, 92 * plas, 24 * plas, INKT, 7) + ell(-24, -6, 26 * plas, 5 * plas, '#8fb0f0'), { x: X + 290, y: Y + 16 }) : '';
  return cam(muur + blad + g(V2.inktpot(), { x: X, y: Y, s: 5.2 }) + vlek + lek + drup, sl(t, [[M.pot, 1.0], [M.boek, 1.14]]), 1010, 640, { naarY: 520 });
}

// ==================== Scène 16: de schrijver en de deur ====================
const RUIT = (i) => -265 + i * 26, BS = 2.15, BX = 700, BY = 850, LEN = [178, 160, 190, 150, 118];
const bk = (x, y) => [BX + x * BS, BY + y * BS];
const veerhand = (x, y, breek = 0, hef = 0) => g(V2.veer({ breek }), { x, y: y - hef, r: 16, s: 1.75 }) + g(P.losseArm({ wie: 'secretaris', van: 66, hand: 'schrijf' }), { x: x + 50, y: y - 122 - hef, s: 1.9 });
const klad = (k) => (k ? p(V.veelhoek(0, 0, 17 * k, 9), INK, 0.1) + ell(24 * k, 10, 6 * k, 5 * k, INK) + ell(-20 * k, 15, 4 * k, 4 * k, INK) + ell(10, 28 * k, 4 * k, 5 * k, INK) : '');
// Klein portretje van Ramsey dat de schrijver omkranst
const kopje = g(Q.portret('ramsey', { lijst: false, kop: { grijs: GRIJS } }), { x: 170, y: -80, s: 0.36 });
// Kransje dat meeloopt met de veer, begint onderaan
const krans = (k) => Array.from({ length: 18 }, (_, i) => { if (i / 18 > k) return ''; const h = 90 - i * 20, a = (h * Math.PI) / 180, x = 170 + Math.cos(a) * 45, y = -80 + Math.sin(a) * 45; return [-1, 1].map((q) => g(p([[0, 0], [8, -6], [21, 0], [8, 6]], q < 0 ? '#5f8a45' : '#416132', 2.5), { x, y, r: h - 90 + q * 30 })).join(''); }).join('');
function schrijven(t) {
  const na = t >= M.krans, regel = na ? 5 : clamp(((t - M.boek) / (M.breek - M.boek)) * 5, 0, 4.999), i = Math.floor(regel), u = clamp((regel - i) / 0.86), br = t - M.breek, kk = prog(t, ...M.rondje);
  let blad = V2.openBoek({ k: 0 });
  for (let q = 0; q < Math.min(5, i + 1); q++) { const w = q < i ? LEN[q] : LEN[q] * u; if (w > 8) blad += V.krabbel(66, RUIT(q), w, q + 31, INK, q === 4 ? 3.5 + 3 * prog(t, 37.9, M.breek) : 3.5); }
  if (br > 0) blad += g(klad(tel(t, M.breek, 0.12)), { x: 66 + LEN[4], y: RUIT(4) + 2 });
  if (na) blad += kopje + (kk > 0 ? krans(kk) : '');
  const w = HOUT + rect(-300, -300, 2520, 1700, '#2a1020', 0.35) + D.gloed(230, 300, 620, 'warm', 0.75) + g(blad, { x: BX, y: BY, s: BS }) + g(V2.inktpot(), { x: 1600, y: 420, s: 1.7 });
  if (!na) {
    const druk = prog(t, 37.9, M.breek), [x, y] = bk(66 + LEN[i] * u, RUIT(i)), tr = druk && br < 0 ? Math.sin(t * 60) * 4 * druk : 0;
    const hef = br > 0 ? sl(t, [[M.breek, 0], [M.breek + 0.1, 46, 'snel'], [M.krans, 60]]) : u >= 1 ? 16 : Math.abs(Math.sin(t * 19)) * 7 * (1 - druk);
    return cam(w + veerhand(x + tr, y, br > 0 ? 1 : 0, hef), sl(t, [[M.boek, 1.0], [37.8, 1.1], [M.breek, 1.5]]), sl(t, [[M.boek, 940], [37.8, 960], [M.breek, 1010]]), sl(t, [[M.boek, 560], [M.breek, 500]]), stoot(t, M.breek, 14));
  }
  // lauwerkransje, daarna stopt de veer en trekt de hand zich langzaam terug
  const a = ((90 - 360 * kk) * Math.PI) / 180, c = bk(170 + Math.cos(a) * 46, -80 + Math.sin(a) * 46), rust = bk(70, -24);
  const q = t < M.rondje[0] ? sl(t, [[M.krans, [c[0] + 130, c[1] + 160]], [M.rondje[0], c, 'snel']]) : t < M.rondje[1] ? c : sl(t, [[M.rondje[1], c], [40.75, rust], [M.weg, rust], [M.deur, [rust[0] + 330, rust[1] + 330]]]);
  const hef = t < M.rondje[1] ? 0 : sl(t, [[40.45, 0], [40.6, 30], [40.75, 6], [M.stop, 0], [41.05, 14], [41.2, 2], [41.3, 24], [M.weg, 24]]), stip = tel(t, 41.0, 0.5);
  return cam(w + (stip ? ell(rust[0], rust[1], 9 * stip, 8 * stip, INK) : '') + veerhand(q[0], q[1], 0, hef), sl(t, [[M.krans, 1.62], [40.5, 1.76], [M.stop, 1.7], [M.deur, 1.4]]), sl(t, [[M.krans, 1060], [40.5, 1050], [M.deur, 1000]]), sl(t, [[M.krans, 650], [M.deur, 660]]));
}
function deur(t) {
  const wijd = t >= M.wijd, open = t < 44.05 ? 0.82 : 0.82 * (1 - easeIn(prog(t, 44.05, M.dicht))), na = t - M.dicht, toe = open < 0.05;
  const kijk = sl(t, [[42.45, 0], [42.62, -0.95, 'snel'], [43.0, -0.95], [43.14, 0.95, 'snel'], [43.5, 0.95], [43.62, -0.6, 'snel'], [43.95, -0.6], [44.05, 0]]);
  const weg = toe ? sl(t, [[M.af, 0], [DUUR, 190]]) : 0, loopt = toe && t > M.af;
  const fig = g(Q.ramseyX({ rol: true, houding: loopt ? 'loop' : 'sta', fase: weg / 220, draai: loopt ? 0.8 : lerp(0.2, kijk * 0.75, 0.8), r: toe ? undefined : sl(t, [[43.7, [130, -470]], [44.0, [180, -520]]]), handR: 'greep', leun: t > 43.62 && !toe ? -3 : 0, kr: kijk * 5, adem: Math.sin(t * 2), kop: { grijs: GRIJS, look: kijk, lookY: 0, knijp: 0.35, brow: 0.3, trek: t > 43.7 ? 1 : 0, mond: t > 43.7 ? 0.5 : -0.2, blink: T.knipper(t, 42.5, 43.08, 43.9) } }), { x: -6 + weg, y: toe ? -14 : -4, s: 0.53 });
  const r = na > 0 ? 9 * Math.exp(-na * 1.7) * Math.sin(na * 11) : 0;
  const w = D.decorA({ plankjes: [{ tekst: 'RAMSEY', r }], haak: r * 0.4, deur: open, glas: fig, klok: [10, 40] }).achter;
  return wijd ? cam(w, sl(t, [[M.wijd, 1.28], [DUUR, 1.4]]), sl(t, [[M.wijd, 1330], [DUUR, 1370]]), 470, stoot(t, M.dicht, 18)) : cam(w, sl(t, [[M.deur, 2.0], [M.wijd, 2.25]]), 1600, sl(t, [[M.deur, 470], [M.wijd, 440]]));
}

function beeld(t) {
  if (t < M.kal) return opening(t);
  if (t < M.zaal) return kalender(t);
  if (t < M.bord) return kiezers(t);
  if (t < M.man) return bordshot(t);
  if (t < M.kaart) return pinnen(t);
  if (t < M.dorp) return markt(t);
  if (t < M.hotel) return dorpen(t);
  if (t < M.vel) return zakken(t);
  if (t < M.stem) return voorstel(t);
  if (t < M.teken) return hoezo(t);
  if (t < M.stapel) return tekenen(t);
  if (t < M.blaas) return opbrengst(t);
  if (t < M.pot) return droogblazen(t);
  if (t < M.boek) return inktpot(t);
  if (t < M.deur) return schrijven(t);
  return deur(t);
}
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.stoot(t, 'ABOUT $450,000', M.stapel + 0.1, M.blaas, { x: 640, y: 175, maat: 118 }) + T.hoofdstuktitel(t, 4, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
