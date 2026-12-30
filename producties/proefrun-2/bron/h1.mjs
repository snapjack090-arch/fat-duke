// Hoofdstuk 1: Cleopatra's French. Rode draad in beeld: dezelfde hand met inktvingers schuift steeds het woordenboek,
// de veer en ten slotte een brief naar binnen. Pas bij regel 11 ("the same man") valt dat op zijn plek.
import fs from 'node:fs';
import { g, kader, rect, p, f, line, clamp, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[0];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
const REGELS = H.regels, sl = T.sleutels, veer = (r = 25) => g(V.ganzenveer(), { r });

// Momenten waar beeld en geluid allebei op lopen
export const M = {
  chasles: 2.12, kaartje: 3.45, cleo: 4.27, boek: 6.55, dichtbij: 8.03, open: 9.75, blanco: 10.25, blik: 11.1, terug: 12.08, zoon: 13.35, tik: 14.55,
  kist: 15.3, koffer: 17.1, tas: 18.12, weg: 19.55, zwiep1: 20.12, alexUit: 21.75, alexBrief: 23.05, alexBoek: 23.95, alexBel: 24.45,
  zwiep2: 24.98, landt: 26.85, steen: 27.35, arm: 28.45, pak: 29.05, ruk: 29.25, dicht: 29.55, vraagt: 30.35, veer: 30.95, op: 31.45, vlieg: [31.75, 32.1, 32.45],
  veeg: 33.12, teller: 33.75, vol: 36.05, zelfde: 36.92, hand: 37.95, neemt: 38.55, lees: 39.35, wijd: 41.3, palm: 43.35, munt: 43.85, trek: 44.1,
};

// De arm van de vervalser, zonder de rest: van links (zij 1) of van rechts (zij -1); X, Y is de plek van de hand
const inkt = (X, Y, { zij = 1, s = 1.4, hand = 'plat', vast = '', hr = 0 } = {}) => {
  const q = [zij * 363, -662], O = { benen: false, deel: 'voor', rand: -900 };
  return g(P.vrain(zij > 0 ? { ...O, r: q, handR: hand, vastR: vast, hrR: hr, l: [-120, -300] } : { ...O, l: q, handL: hand, vastL: vast, hrL: hr, r: [120, -300] }), { x: X - q[0] * s, y: Y - q[1] * s, s });
};
const vogels = (t) => [[250, 190, 0], [330, 230, 1.3], [1230, 250, 2.1]].map(([x, y, z]) => { const w = Math.sin(t * 7 + z) * 12; return line([[x + t * 9 - 26, y - w], [x + t * 9, y], [x + t * 9 + 26, y - w]], 5, '#2d1530'); }).join('');
const kaartje = (t, t0, { s = 0.7 } = {}) => (t < t0 ? '' : g(V.prijskaartje({ touw: 22, zwaai: 34 * Math.exp(-(t - t0) * 2.6) * Math.cos((t - t0) * 11) }), { s: s * backOut(prog(t, t0 - 0.01, t0 + 0.14)) }));
const munt = () => p([[-16, -14], [0, -20], [16, -14], [16, 14], [0, 20], [-16, 14]], V.GOUD, 4);

// ---------- Scène 1: Cleopatra ----------
const CX = 820, CY = 1330, CS = 1.12, KX = 1290, KY = 990;
const rel = (x, y) => [(x - CX) / CS, (y - CY) / CS];
const boekOpen = (t) => sl(t, [[M.open, 0], [M.open + 0.42, 1]]);
const boekX = (t) => sl(t, [[6.05, 150], [6.33, 470], [M.boek + 0.05, 560, 'snel']]);
function cleo(t) {
  const schrijft = t < M.boek + 0.1 ? 1 : t > 12.45 && t < 14.2 ? 1 : t > 15.4 && t < 18.3 ? 1 : 0, [hx, hy] = T.schrijfhand(t, schrijft);
  const tik = Math.sin(prog(t, M.tik, M.tik + 0.5) * Math.PI * 4) * 14;
  const r = sl(t, [[6.62, [130, -480]], [6.8, [150, -520], 'snel'], [8.6, [150, -520]], [9.0, [165, -560]], [12.05, [165, -560]], [12.4, [130, -480]], [14.2, [130, -480]], [14.5, rel(1222, 455), 'veer'], [15.0, rel(1222, 455)], [15.35, [130, -480]], [18.4, [130, -480]], [18.75, [215, -800], 'veer'], [19.75, [215, -800]], [20.0, [130, -480]]]);
  const rand = 560 + 0.8 * (-100 + 200 * Math.cos(Math.min(boekOpen(t), 0.62) * Math.PI));
  const l = sl(t, [[8.9, [-40, -462]], [9.55, rel(632, 700), 'snel'], [M.open, rel(632, 700)], [M.open + 0.001, rel(rand, 700)], [10.4, rel(rand, 700)], [11.0, [-60, -462]]]);
  const wuift = t > 18.55 && t < 19.9, zwaai = t > 18.7 && t < 19.8 ? Math.sin(t * 15) * 26 : 0;
  const look = sl(t, [[4.7, 0.5], [4.85, 0, 'snel'], [5.45, 0], [5.6, 0.5], [6.75, 0.5], [6.95, -1, 'snel'], [7.45, -1], [7.6, 0, 'snel'], [8.5, 0], [8.7, -1], [11.25, -1], [11.4, 0, 'snel'], [12.2, 0], [12.4, 0.5], [13.65, 0.5], [13.8, 1, 'snel'], [15.2, 1], [15.4, 0.5], [18.3, 0.5], [18.5, 0.9]]);
  const lookY = sl(t, [[4.7, 1], [4.85, 0.2, 'snel'], [5.45, 0.2], [5.6, 1], [6.75, 1], [6.95, 0.7, 'snel'], [7.6, 0.2], [8.7, 0.9], [11.25, 0.9], [11.4, 0.15], [12.2, 0.15], [12.4, 1], [13.65, 1], [13.8, 0.7], [15.2, 0.7], [15.4, 1], [18.3, 1], [18.5, 0.6]]);
  const lift = sl(t, [[4.8, 0], [4.95, 1.3, 'snel'], [5.45, 1.3], [5.6, 0], [7.6, 0], [7.8, 1.5, 'snel'], [8.6, 1.3], [8.9, 0], [11.55, 0], [11.75, 1.5, 'snel'], [12.2, 1.5], [12.4, 0]]);
  return {
    l, handL: t > 9.2 && t < 10.6 ? 'greep' : 'plat', r: [r[0] + hx + zwaai, r[1] + hy + tik], handR: wuift ? 'open' : 'schrijf', vastR: wuift ? '' : veer(25 + Math.sin(t * 23) * 4 * schrijft),
    draai: sl(t, [[6.8, 0], [7, -0.35, 'snel'], [7.5, -0.35], [7.7, 0], [8.8, 0], [9.2, -0.45], [11.2, -0.45], [11.4, 0], [13.6, 0], [13.85, 0.5], [15.2, 0.5], [15.5, 0], [18.3, 0], [18.6, 0.45]]),
    kr: sl(t, [[4.7, 3], [4.9, -4, 'snel'], [5.5, -4], [5.7, 3], [6.8, 3], [7, -3], [7.7, -3], [7.9, 4], [11.3, 2], [11.5, -6], [12.2, -6], [12.5, 3], [13.7, 3], [13.9, 6], [15.2, 6], [15.5, 2]]),
    adem: Math.sin(t * 2.2), kop: { look, lookY, liftR: lift, brow: -lift * 0.15, blink: T.knipper(t, 3, 5.2, 7.15, 9.05, 11.62, 13.1, 14.3, 16.2, 17.6, 19.1), mond: t > 11.3 && t < 12.2 ? -0.9 : t > 18.6 ? 0.5 : -0.3, lid: 0.42 + 0.12 * (t < 12.2 ? prog(t, 11.4, 11.8) : 0) },
  };
}
const mot = (t) => {
  const u = t - M.open - 0.42; if (u < 0 || u > 2.2) return '';
  const w = 0.35 + 0.65 * Math.abs(Math.sin(t * 27)), x = 590 + Math.sin(u * 5) * 38 - u * 20, y = 705 - u * 125 + Math.sin(u * 11) * 10;
  return g([-1, 1].map((s) => g(p([[0, 0], [22, -20], [30, -4], [18, 12], [2, 8]], s < 0 ? '#c9b088' : '#8f7650', 3) + f([[14, -8], [20, -10], [20, -3], [14, -3]], '#4a3626'), { sx: s * w })).join('') + p([[-3, -10], [3, -10], [3, 14], [-3, 14]], '#4a3626', 2), { x, y, s: 0.95, r: Math.sin(u * 5) * 20 });
};
function caesarion(t) {
  if (t < M.zoon - 0.05) return '';
  const x = t < M.kist ? lerp(2150, KX, easeOut(prog(t, M.zoon, M.zoon + 0.42))) : KX + (t > M.kist ? 105 : 0) - 26 * smooth(prog(t, M.weg - 0.28, M.weg)) + 1100 * easeIn(prog(t, M.weg, M.weg + 0.5));
  const klap = (t0, a) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 7) * Math.cos((t - t0) * 17)), kof = t >= M.koffer, tas = t >= M.tas;
  const val = (t0, h) => -h * (1 - prog(t, t0 - 0.24, t0) ** 2);
  const schrik = Math.max(Math.abs(klap(M.koffer, 1)), Math.abs(klap(M.tas, 1)), t > M.tik && t < M.tik + 0.3 ? 0.8 : 0);
  return g(P.caesarion({
    tas, koffer: kof, leun: klap(M.zoon + 0.38, 9) + klap(M.koffer, 8) - klap(M.tas, 6) + sl(t, [[M.weg - 0.28, 0], [M.weg - 0.02, -9], [M.weg + 0.1, 9]]), kr: klap(M.tik + 0.05, 5) + (kof ? 3 : 0),
    ...(t > 16.5 ? { r: [150, -190 + klap(M.koffer, 16)], handR: 'greep' } : {}), draai: sl(t, [[15.9, 0], [16.05, -0.5, 'snel'], [16.7, -0.5], [16.85, 0.1, 'snel']]),
    kop: { look: sl(t, [[13.8, 0], [13.95, -0.9, 'snel'], [15.25, -0.9], [15.4, 0, 'snel'], [15.9, 0], [16.05, -1, 'snel'], [16.7, -1], [16.85, 0.2, 'snel'], [M.koffer, 0.6], [17.5, 0.8], [17.65, 0, 'snel'], [M.tas, 0], [18.3, -0.6, 'snel'], [18.8, -0.6], [18.95, 0, 'snel']]), lookY: t > 17.1 && t < 17.6 ? 1 : 0.3, brow: 1, wide: schrik, blink: T.knipper(t, 14.2, 15.6, M.tik + 0.35, 17.9, 19.15) },
  }) + (t > M.koffer - 0.24 && !kof ? g(V.koffer(), { x: 150, y: -190 + val(M.koffer, 760) }) : '') + (t > M.tas - 0.24 && !tas ? g(P.schooltasRiem() + P.schooltas(), { sx: -1, y: val(M.tas, 700) }) : ''), { x, y: KY, s: 0.95 });
}
function kamerA(t) {
  const d = D.decorA({ t }), duw = t > 6 && t < 6.95 ? inkt(boekX(Math.min(t, 6.33)) - 92 - 420 * smooth(prog(t, 6.5, 6.9)), 745) : '';
  const vol = t < M.terug ? 0.1 + 0.1 * t : 0.7 + (t - 12) * 0.03;
  const tafel = D.tafelA(-300, 1560) + (t > 6 ? g(V.woordenboek({ open: boekOpen(t) }), { x: boekX(t), y: 806, s: 0.8, r: t < 6.33 ? 0 : 5 * Math.sin(prog(t, 6.6, 6.9) * Math.PI) }) : '') + g(V.brief({ vol: clamp(vol) }), { x: 930, y: 800, s: 1, sy: 0.22 }) + g(V.inktpot(), { x: 1130, y: 804, s: 0.9 }) + duw;
  return d.achter + vogels(t) + caesarion(t) + P.aanTafel(P.cleopatra, cleo(t), { x: CX, y: CY, s: CS }, tafel) + mot(t);
}
function scene1(t) {
  let c;
  if (t < 3) c = { z: lerp(2.5, 2.15, smooth(prog(t, 0, 2.2))), cx: lerp(925, 985, prog(t, 0, 2.2)), cy: 770, naarX: 960, naarY: 720 };
  else if (t < M.dichtbij) { const k = easeOut(prog(t, M.cleo + 0.12, M.cleo + 0.52)), q = smooth(prog(t, 5.4, 8)); c = { z: lerp(3, 1.25, k) + 0.05 * q, cx: lerp(945, 800, k) - 20 * q, cy: lerp(780, 590, k), naarX: 960, naarY: lerp(660, 540, k) }; }
  else if (t < M.blanco) c = { z: lerp(1.38, 1.46, prog(t, M.dichtbij, M.blanco)), cx: 735, cy: 545, naarX: 960, naarY: 540 };
  else if (t < M.blik) c = { z: lerp(2.6, 2.75, prog(t, M.blanco, M.blik)), cx: 480, cy: 690, naarX: 960, naarY: 560 };
  else if (t < M.terug) c = { z: lerp(2.5, 2.75, prog(t, M.blik, M.terug)), cx: 815, cy: 400, naarX: 900, naarY: 560 };
  else if (t < M.kist) c = { z: lerp(1.1, 1.18, prog(t, M.terug, M.kist)), cx: lerp(960, 1000, smooth(prog(t, 13, 14))), cy: 640, naarX: 960, naarY: 540 };
  else { const a = T.schok(t, M.koffer, 12), b = T.schok(t, M.tas, 12); c = { z: lerp(1.24, 1.32, prog(t, M.kist, 19)), cx: 1190, cy: 680, naarX: 960, naarY: 540, dx: (a[0] + b[0]) * 0.3, dy: a[1] + b[1] }; }
  return T.camera(kamerA(t), c);
}
function chaslesVooraf(t) {
  const d = D.decorC({ hoogte: 0.12 }), k = easeIn(prog(t, 3.8, M.cleo)), hef = sl(t, [[2.1, 40], [2.5, 0, 'veer']]);
  const vast = g(V.brief({ zaad: 3 }), { x: -75, y: 0 }) + g(kaartje(t, M.kaartje), { x: -20, y: 100 });
  return T.camera(d.achter + P.aanTafel(P.chasles, { l: [-40, -640 + hef], r: [110, -640 + hef], handL: 'greep', handR: 'greep', vastR: vast, adem: Math.sin(t * 2.4), kr: sl(t, [[2.4, 0], [2.8, 4], [3.45, 4], [3.6, -3, 'snel']]), kop: { lookY: 1, look: sl(t, [[2.3, -0.5], [3.3, 0.5]]), mond: 1, wide: sl(t, [[2.6, 0], [2.75, 0.6, 'snel'], [3.1, 0.2]]), brow: -0.4, blink: T.knipper(t, 3.2) } }, { x: 960, y: 1310, s: 1.05 }, d.meubel, 774) + d.voor,
    { z: lerp(1.4, 1.5, prog(t, 2.1, 3.8)) + 2 * k, cx: lerp(900, 995, k), cy: lerp(560, 640, k), naarX: 960, naarY: 540 });
}

// ---------- Scène 2: Alexander, het graf, Lazarus ----------
function alexander(t) {
  const d = D.decorA({ t: t + 9 }), bx = sl(t, [[23.5, 120], [23.75, 450], [M.alexBoek, 600, 'snel']]), [hx, hy] = T.schrijfhand(t * 1.15, t < 22.75 ? 1 : 0);
  const hef = sl(t, [[22.7, 0], [M.alexBrief + 0.05, 1, 'veer']]), l = [lerp(-120, -170, hef), lerp(-470, -690, hef)];
  const uit = easeOut(prog(t, M.alexUit, M.alexUit + 0.35)), [dx, dy] = T.schok(t, M.alexUit + 0.25, 10);
  const tafel = D.tafelA(-300, 2000) + (t > 23.4 ? g(V.woordenboek(), { x: bx, y: 806, s: 0.8 }) : '') + (t > 22.8 ? '' : g(V.brief({ vol: clamp((t - 19.6) / 3.2), zaad: 5 }), { x: 1300, y: 800, sy: 0.22 })) + g(V.inktpot(), { x: 1500, y: 804, s: 0.9 }) +
    (t > 23.4 && t < 24.3 ? inkt(Math.min(bx, 450) - 92 - 420 * smooth(prog(t, 23.9, 24.25)), 745) : '');
  const fig = P.aanTafel(P.alexander, {
    r: [150 + hx, -520 + hy], handR: 'schrijf', vastR: veer(25), l, handL: t > 22.75 ? 'greep' : 'plat', vastL: t > 22.8 ? g(V.brief({ naam: 'ARISTOTLE', zaad: 5 }), { x: -62, y: 66 }) + g(kaartje(t, M.alexBel, { s: 0.75 }), { x: -90, y: 164 }) : '',
    draai: sl(t, [[21.9, 0.3], [22.2, 0, 'snel'], [23.8, 0], [23.95, -0.55, 'snel']]), adem: Math.sin(t * 2.5), leun: sl(t, [[21.8, 3], [22.1, -2, 'veer'], [23, 0]]), kr: sl(t, [[21.8, 6], [22.1, 0, 'veer'], [23.95, 0], [24.15, -7, 'snel'], [24.55, -7], [24.7, 3, 'snel']]),
    kop: { look: sl(t, [[21.8, 0.7], [22, 0, 'snel'], [23.8, 0], [23.95, -1, 'snel'], [24.5, -1], [24.65, 0.1, 'snel']]), blink: T.knipper(t, 22.5, 24.55) },
  }, { x: 1180, y: 1330, s: 0.98 }, tafel, 774);
  return T.camera(d.achter + fig, { z: lerp(2.3, 1.12, uit) + 0.05 * prog(t, 22, 25), cx: lerp(1330, 1030, uit) - 25 * prog(t, 22.6, 24), cy: lerp(745, 602, uit), naarX: 960, naarY: lerp(600, 540, uit), dx, dy });
}
const drempel = () => p([[800, 896], [1360, 896], [1384, 924], [776, 924]], '#a5857c', 6) + p([[776, 924], [1384, 924], [1384, 984], [776, 984]], '#7c5c5f', 6) + f([[1130, 927], [1381, 927], [1381, 981], [1100, 981]], '#4d3540');
const decorGraf = (t) => D.decorA({ t: t + 20 }).achter + rect(-400, -300, 2800, 1800, '#2a1a5e', 0.36);
const lazArm = (r, o = {}, op = 0) => g(P.lazarusArm({ h: 330, dx: 10, ...o }), { x: 1000, y: 960 + op, s: 1.2, r });
// Alleen tekenen boven beeldhoogte y, zodat figuren achter een rand verdwijnen
const boven = (svg, y, id) => `<clipPath id="${id}"><rect x="-400" y="-400" width="2800" height="${y + 400}"/></clipPath><g clip-path="url(#${id})">${svg}</g>`;
function graf(t) {
  const steen = easeOut(prog(t, M.steen, M.steen + 0.8)), v = prog(t, 25.0, M.landt), los = 1 - v;
  const pakt = t >= M.pak, bx = 650 + Math.sin(v * Math.PI * 3.5) * 190 * los, by = lerp(-160, 800, v ** 1.15), br = Math.cos(v * Math.PI * 3.5) * 26 * los - 8 * v;
  const brf = V.brief({ naam: 'LAZARUS', zaad: 8 }) + g(kaartje(t, M.landt), { x: 45, y: -96 });
  // arm: omhoog, tasten, grijpen, terugtrekken
  const op = sl(t, [[M.arm, 470], [M.arm + 0.14, 0, 'veer'], [M.ruk, 0], [M.ruk + 0.22, 560]]), ar = sl(t, [[M.arm + 0.16, 0], [M.arm + 0.3, 14], [M.arm + 0.42, -20], [M.pak - 0.02, -63, 'snel'], [M.ruk - 0.03, -63], [M.ruk + 0.18, -8, 'snel']]);
  const arm = t > M.arm ? boven(lazArm(ar, { hand: pakt ? 'greep' : 'open', vast: pakt ? g(brf, { y: 30, r: -ar }) : '' }, op), 940, 'gr1') : '';
  const oog = t > 28.0 && t < 28.42 && !T.knipper(t, 28.15) ? [1035, 1105].map((x) => f([[x - 26, 726], [x + 26, 730], [x + 21, 758], [x - 21, 758]], '#f6efdf') + f([[x - 9, 730], [x + 9, 731], [x + 9, 758], [x - 9, 758]], '#0b0910')).join('') : '';
  const stof = steen > 0 && steen < 1 ? [0, 1, 2, 3, 4].map((i) => g(p([[-20, 0], [-10, -18], [12, -16], [20, 0]], '#b89a92', 4), { x: 1000 + i * 95 + steen * 160, y: 925 - ((i * 37) % 30) * steen, s: 1.2 * (1 - steen) + 0.1 })).join('') : '';
  const [dx, dy] = T.schok(t, M.arm + 0.05, 14), trek = Math.sin(t * 60) * 5 * (t > M.steen && t < M.steen + 0.5 ? 1 : 0);
  return T.camera(decorGraf(t) + g(D.graf(steen), { x: 1080 + trek, y: 930, s: 1.5 }) + oog + arm + drempel() + stof + (pakt ? '' : g(brf, { x: bx, y: by, r: br })),
    { z: lerp(1.0, 1.16, smooth(prog(t, 25.6, 29))), cx: lerp(960, 930, prog(t, 25.6, 29)), cy: lerp(540, 610, smooth(prog(t, 25.6, 29))), naarX: 960, naarY: 540, dx, dy });
}
function lazarus(t) {
  const heeft = t >= M.veer, op = sl(t, [[M.dicht, 420], [M.dicht + 0.18, 0, 'veer'], [31.12, 0], [31.35, 560]]), krab = t > 29.78 && t < 30.3;
  const wx = krab ? Math.sin(t * 24) * 5 : t > M.vraagt && !heeft ? 6 + Math.sin(t * 17) * 4 : 0;
  const arm = t < 31.4 ? boven(lazArm(wx, { hand: heeft ? 'greep' : krab || t < M.vraagt ? 'schrijf' : 'open', vast: heeft ? veer(20) : '', hr: krab ? Math.sin(t * 24) * 14 : 0 }, op), 940, 'gr2') : '';
  const gx = sl(t, [[30.4, 420], [30.82, 985, 'snel'], [M.veer + 0.03, 985], [31.35, 380]]);
  const geef = t > 30.4 && t < 31.4 ? inkt(gx - 65, 560, { s: 1.75, hand: 'greep', vast: heeft ? '' : g(veer(20), { s: 0.75 }) }) : '';
  let fig = drempel();
  if (t >= M.op - 0.12) {
    const [hx, hy] = T.schrijfhand(t * 3, t > M.op + 0.12 ? 1 : 0), y = sl(t, [[M.op - 0.12, 2050], [M.op + 0.12, 1520, 'veer']]), kijk = t > 32.55, n = Math.floor(t * 2.86);
    const Q = { benen: false, l: [-60, -655], handL: 'plat', r: [70 + hx * 0.8, -665 + hy], handR: 'schrijf', vastR: veer(25 + Math.sin(t * 40) * 6), draai: 0.15, kr: Math.sin(t * 13) * 4, kop: { lookY: kijk ? 0.3 : 1, look: kijk ? 0 : Math.sin(t * 13) * 0.6, wide: 0.5, blink: T.knipper(t, 32.72) } };
    fig = boven(g(P.lazarus(Q), { x: 1080, y, s: 0.95 }), 900, 'gr3') + drempel() + (t > M.op + 0.1 ? g(V.brief({ vol: t * 2.86 - n, zaad: n }), { x: 1110, y: 900, sy: 0.2 }) + g(P.lazarus({ ...Q, deel: 'voor', rand: (888 - y) / 0.95 }), { x: 1080, y, s: 0.95 }) : '');
  }
  const vlieg = M.vlieg.map((t0, i) => {
    if (t < t0) return ''; const u = Math.min(t - t0, 0.62 + i * 0.05), z = [-1, 1, -1][i];
    return g(V.brief({ naam: ['MARTHA', 'MARY', 'PETER'][i], zaad: 11 + i }) + g(kaartje(t, t0 + 0.18), { x: 30, y: 100 }), { x: 1080 + z * (190 + u * [560, 420, 270][i]), y: 850 - u * 1150 + u * u * [1650, 1720, 1560][i], r: z * u * [25, 20, 14][i], s: Math.min(1, 0.4 + u * 2) });
  }).join('');
  return T.camera(decorGraf(t) + g(D.graf(1), { x: 1080, y: 930, s: 1.5 }) + arm + fig + geef + vlieg, { z: lerp(1.3, 1.24, prog(t, M.dicht, 33)), cx: 1190, cy: 690, naarX: 960, naarY: 560 });
}

// ---------- Scène 3: Chasles tussen de brieven ----------
function chasles(t) {
  const d = D.decorC({ hoogte: sl(t, [[33.6, 0.03], [34.4, 0.2], [M.vol, 1]]) }), S = { x: 960, y: 1310, s: 1.05 }, W = (x, y) => [(x - S.x) / S.s, (y - S.y) / S.s];
  const brf = (naam, zaad, bel) => g(V.brief({ naam, zaad }), { x: -75 }) + (bel ? g(kaartje(t, bel, { s: 0.75 }), { x: -20, y: 100 }) : '');
  let Q, na = '';
  if (t < M.zelfde) Q = {
    l: sl(t, [[34.5, [-40, -640]], [34.85, [-90, -480]]]), r: sl(t, [[34.5, [110, -640]], [34.85, [100, -480]]]), handL: t < 34.75 ? 'greep' : 'plat', handR: t < 34.75 ? 'greep' : 'plat', vastR: t < 34.75 ? brf('PASCAL', 4) : '',
    draai: sl(t, [[34.9, 0], [35.1, -0.5, 'snel'], [35.55, -0.5], [35.75, 0.5, 'snel'], [36.15, 0.5], [36.35, 0, 'snel']]), kr: sl(t, [[34.4, 4], [34.9, 0]]), adem: Math.sin(t * 2.3),
    kop: { look: sl(t, [[33.3, -0.4], [34.4, 0.5], [34.9, 0], [35.05, -0.9, 'snel'], [35.55, -0.9], [35.75, 0.9, 'snel'], [36.15, 0.9], [36.35, 0, 'snel']]), lookY: t < 34.7 ? 1 : 0.2, mond: 1, wide: sl(t, [[35, 0], [35.15, 0.6], [36.2, 0.6], [36.5, 0]]), brow: -0.3, blink: T.knipper(t, 34.65, 35.62, 36.6) },
  };
  else {
    const eind = t >= M.wijd, rust = [100, -480], pak = W(1300, 780), geef = W(1318, 700), bx = sl(t, [[37.35, 1660], [M.hand, 1335, 'snel']]);
    // Tot 41,3 houdt hij de brief met twee handen vast; daarna alleen links, zodat rechts kan wijzen en betalen
    const r = eind ? sl(t, [[41.5, [60, -640]], [41.75, [215, -960], 'veer'], [42.95, [215, -960]], [43.3, [150, -600]], [43.68, geef, 'snel'], [44.0, geef], [44.3, [110, -600]]]) : sl(t, [[38.15, rust], [38.45, pak, 'snel'], [M.neemt, pak], [38.95, [95, -640], 'veer']]);
    const l = eind ? [-130, -650 + Math.sin(t * 2) * 4] : sl(t, [[M.neemt + 0.1, [-90, -480]], [38.95, [-55, -640], 'veer']]);
    Q = {
      l, r, handL: t > M.neemt + 0.2 ? 'greep' : 'plat', handR: eind ? (t > 41.5 && t < 43.1 ? 'wijs' : 'greep') : t > 38.25 ? 'greep' : 'plat',
      vastR: t >= M.neemt && !eind ? brf('CLEOPATRA', 9, M.neemt + 0.06) : t > 43.35 && t < M.munt ? g(munt(), { x: -2, y: 26 }) : '',
      vastL: eind ? g(V.brief({ naam: 'CLEOPATRA', zaad: 9 }), { y: 72 }) + g(kaartje(t, 38, { s: 0.75 }), { x: 40, y: 172 }) : '',
      draai: sl(t, [[37.4, 0], [37.6, 0.5, 'snel'], [38.9, 0.5], [39.1, 0], [43.2, 0], [43.4, 0.45], [44.1, 0.45], [44.35, 0]]), adem: Math.sin(t * 2.3),
      kr: sl(t, [[39, 0], [40.2, 5], [41.3, -3], [41.7, -3], [43, 2]]),
      kop: { look: sl(t, [[37.4, 0], [37.55, 0.9, 'snel'], [38.8, 0.9], [39, -0.5], [39.8, 0.5], [40.4, -0.5], [41.2, 0.5], [41.35, -0.6], [41.6, 0], [43.2, 0], [43.35, 0.9, 'snel'], [44.1, 0.9], [44.3, -0.6]]), lookY: (t > 37.5 && t < 41.5) || t > 43.35 ? 0.9 : 0.2, mond: 1, wide: sl(t, [[37.5, 0], [37.65, 0.7, 'snel'], [38.6, 0.5], [39.2, 0], [40.0, 0], [40.2, 0.6, 'snel'], [40.9, 0.2]]), brow: -0.3, blink: T.knipper(t, 37.42, 39.15, 41.25, 42.4, 44.2) },
    };
    if (t < M.neemt && t > 37.35) na = g(V.brief({ naam: 'CLEOPATRA', zaad: 9 }), { x: bx, y: 800, sy: 0.3 }) + inkt(bx + 62, 786, { zij: -1, s: 1.1 });
    else if (t >= M.neemt && t < 39.2) na = inkt(1397 + 260 * smooth(prog(t, M.neemt, 38.95)), 786, { zij: -1, s: 1.1 });
    else if (t > 43.1) na = inkt(sl(t, [[43.1, 1660], [M.palm + 0.05, 1340, 'veer'], [M.trek, 1340], [44.4, 1700]]), 772, { zij: -1, s: 1.1, hand: t < M.munt + 0.05 ? 'open' : 'greep' });
    if (t >= M.munt && t < M.munt + 0.09) na += g(munt(), { x: 1318, y: lerp(726, 765, prog(t, M.munt, M.munt + 0.09)) });
  }
  // de arm steekt achter de voorste stapels vandaan
  const beeld = d.achter + P.aanTafel(P.chasles, Q, S, d.meubel + (t > 34.75 ? g(V.brief({ naam: '', zaad: 4 }), { x: 965, y: 800, sy: 0.16 }) : ''), 774) + na + d.voor, [dx, dy] = T.schok(t, M.vol, 16);
  let c;
  if (t < M.zelfde) c = { z: sl(t, [[33.1, 1.55], [36.4, 0.92]]), cx: 960, cy: sl(t, [[33.1, 535], [36.4, 545]]), naarY: 540, dx, dy };
  else if (t < M.wijd) { const q = smooth(prog(t, 38.9, 40.1)); c = { z: lerp(1.38, 1.4, prog(t, M.zelfde, 38.9)) + 0.12 * q + 0.04 * prog(t, 40.1, M.wijd), cx: lerp(1075, 960, q), cy: lerp(590, 540, q), naarX: lerp(960, 800, q), naarY: lerp(540, 492, q) }; }
  else c = { z: lerp(1.14, 0.97, smooth(prog(t, M.wijd, 44.4))), cx: 1000, cy: lerp(570, 545, prog(t, M.wijd, 44.4)), naarX: 960, naarY: 540 };
  const getal = t < M.teller || t >= M.zelfde ? '' : t < M.vol ? T.stoot(M.teller + 1, T.teller(27000 * easeOut(prog(t, M.teller, M.vol)) ** 1.6), M.teller, 99, { x: 1500, y: 260, maat: 150, r: 0 }) : T.stoot(t, '27,000', M.vol, M.zelfde, { y: 200, maat: 175 });
  return T.camera(beeld, c) + getal;
}

// ---------- Montage ----------
// Harde zwiep opzij: het oude beeld schuift links weg, het nieuwe komt van rechts, met strepen in de rijrichting
function zwiep(t, t0, a, b) {
  const k = smooth(prog(t, t0 - 0.15, t0 + 0.17)), st = Math.sin(k * Math.PI);
  const vak = (svg, x, id) => `<g transform="translate(${x.toFixed(1)} 0)"><clipPath id="${id}"><rect x="0" y="0" width="1921" height="1080"/></clipPath><g clip-path="url(#${id})">${svg.replace(/ clip-path="url\(#rand\d+\)"/g, '')}</g></g>`; // geen geneste maskers: daar loopt resvg op vast
  const strepen = Array.from({ length: 16 }, (_, i) => rect(((i * 577) % 1500) - 300 - k * 500, ((i * 211) % 1060) + 6, 900 + ((i * 131) % 500), 7 + ((i * 5) % 16), ['#ffd98a', '#7a2f55', '#f0b56a', '#2d1530'][i % 4], 0.6 * st)).join('');
  return vak(a, -k * 1920, 'zwA') + vak(b, (1 - k) * 1920, 'zwB') + strepen;
}
function beeld(t) {
  for (const [t0, a, b] of [[M.zwiep1, scene1, alexander], [M.zwiep2, alexander, graf]]) if (t > t0 - 0.15 && t < t0 + 0.17) return zwiep(t, t0, a(t), b(t));
  if (t >= M.chasles && t < M.cleo) return chaslesVooraf(t);
  return t < M.zwiep1 ? scene1(t) : t < M.zwiep2 ? alexander(t) : t < M.dicht ? graf(t) : t < M.veeg ? lazarus(t) : chasles(t);
}
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.veeg(t, M.veeg) + T.hoofdstuktitel(t, 1, H.titel, { y: 304 }) + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
