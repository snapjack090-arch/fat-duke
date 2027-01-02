// Hoofdstuk 14: TWO WITNESSES. Scène 39 de tekenaar (0 - 11.4), 40 het prikbord (11.4 - 18.15), 41 de verhoorkamer (18.15 - eind).
// De droge humor gaat over het bewijs en de tevreden rechercheur, nooit over Holly. De tekening is een vermomming zonder gezicht en wordt nergens naast Featherstone gehouden.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[13];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  kijk: 3.45, teken: 5.5, buiten: 8.4, potlood: 10.25, bord: 11.4, tevreden: 16.9,
  kamer: 18.15, map1: 20.75, praat: 21.0, map2: 22.3, map3: 23.55, tussen: 24.5, jij: 28.3, eind: 31.15,
};

// ==================== Scène 39: twee getuigen en een tekening ====================
const WA = (i) => (q) => P.getuige(i, q); // voor de houdingen van Q.H
const maten = [{ bouw: 'dik', w: 66 }, { bouw: 'vrouw', w: 55 }];
// De straat erachter, zachter van kleur zodat de mensen vooraan duidelijk zijn
const straat = (t, z = 1.7, cx = 620, cy = 660) => V2.tint(cam(D.decorA({ t }).achter, z, cx, cy), '#b9c0e0', 0.45);
const ezel = (k, x, y, s, r = 0) => g(p([[-226, -286], [226, -286], [226, 300], [-226, 300]], '#8a5436', 8) + f([[150, -282], [222, -282], [222, 296], [90, 296]], '#4f2a20') + V2.politietekening({ k }), { x, y, s, r });
const G0 = (t, e) => g(WA(0)({ ...e }), { x: 480, y: 1130, s: 0.95 }), G1 = (t, e) => g(WA(1)({ ...e }), { x: 900, y: 1130, s: 0.95 });
const tek = (t, e = {}) => g(Q.tekenaar({ rug: true, benen: false, handR: 'schrijf', ...e }), { x: 1560, y: 1790, s: 1.62 });
function getuigen(t) { // Hij wijst een kleine hoed aan, zij een veel grotere
  const k0 = sl(t, [[1.7, 0], [2.15, 1, 'veer'], [3.45, 1]]), k1 = sl(t, [[2.3, 0], [2.75, 1, 'veer'], [3.45, 1]]), kr = Math.sin(t * 9) * 12;
  const h0 = Q.H.hoed(maten[0], {}, k0), h1 = Q.H.hoed(maten[1], {}, k1); h1.l = [h1.l[0] - 84 * k1, h1.l[1] + 62 * k1]; h1.r = [h1.r[0] + 84 * k1, h1.r[1] + 62 * k1];
  const a = G0(t, { ...h0, draai: 0.3, kop: { look: t > 2.8 ? 0.95 : 0.4, liftR: t > 2.8 ? 1 : 0, blink: T.knipper(t, 1.0, 2.7) } }), b = G1(t, { ...h1, handL: 'open', handR: 'open', draai: -0.05, kop: { look: t < 2.35 ? -0.9 : 0.7, liftL: t < 2.35 ? 1 : 0, mond: 0.4, blink: T.knipper(t, 1.3, 2.3) } });
  return cam(straat(t) + a + b + tek(t, { l: [-130, -560], r: [-150 + kr * 0.4, -700 + Math.abs(kr) * 0.5], kr: Math.sin(t * 2) * 2 }) + ezel([0, 0, 0, 0], 1236, 770, 0.52, -3), sl(t, [[0, 1.04], [M.kijk, 1.1]]), sl(t, [[0, 960], [M.kijk, 930]]), 560);
}
function loerend(t) { // Wat hebben ze nu echt gezien? Hij poetst zijn bril, zij knijpt haar ogen dicht
  const u = t - M.kijk, m = P.maat(WA(0), {}), af = sl(t, [[3.45, 1], [3.75, 1], [4.65, 1], [4.95, 0]]), veeg = af > 0.9 ? Math.sin(t * 15) * 12 : 0, L = [-64, -560], by = lerp(-750, -566, af);
  const bril = af > 0.03 ? g([-1, 1].map((z) => p(V.veelhoek(z * 27, 0, 21, 10), '#cfe0e6', 6)).join('') + line([[-7, -3], [7, -3]], 6), { x: 480 + lerp(0, -10, af) * 0.95, y: 1130 + by * 0.95, r: veeg * 0.5 }) : '';
  const a = G0(t, { draai: 0.1, bril: af < 0.03, l: [lerp(-120, L[0], af), lerp(-430, L[1], af)], r: [lerp(120, 46 + veeg, af), lerp(-430, L[1] - 4, af)], handL: af > 0.3 ? 'greep' : 'rust', handR: af > 0.3 ? 'greep' : 'rust', leun: 2, kop: { knijp: af > 0.2 ? 1 : 0, lookY: af * 0.9, look: 0.3, brow: 0.5, blink: T.knipper(t, 4.9) } });
  const b = G1(t, { draai: 0.35, leun: 6 * smooth(prog(u, 0.2, 0.9)), l: [-110, -440], r: [70, -560], handR: 'plat', kop: { look: 0.9, knijp: 1, brow: 0.8, mond: -0.4, blink: T.knipper(t, 4.4) } });
  return cam(straat(t) + a + bril + b, 1.62 + u * 0.05, 740, 460);
}
// De tekening: elk onderdeel op zijn eigen woord. Waar het gezicht hoort, blijft het papier leeg
function papier(t) {
  const k = [prog(t, 5.8, 6.25), prog(t, 6.4, 6.85), prog(t, 6.95, 7.4), prog(t, 7.6, 7.95)], X = 900, Y = 500, s = 1.55, tr = Math.sin(t * 31) * 8;
  const zwaai = k.some((v) => v > 0 && v < 1), punt = sl(t, [[5.5, [260, -330]], [5.8, [-166, -98]], [6.25, [96, -150]], [6.4, [-94, -100]], [6.62, [-112, 130]], [6.66, [94, -100]], [6.85, [112, 130]], [6.95, [-76, -40]], [7.4, [76, -40]], [7.6, [-52, 86]], [7.95, [52, 86]], [8.4, [200, 210]]]);
  const x = X + punt[0] * s + (zwaai ? tr : 0), y = Y + punt[1] * s + (zwaai ? tr * 0.6 : 0);
  return cam(rect(-300, -300, 2600, 1700, '#6b5a78') + f([[1300, -300], [2300, -300], [2300, 1400], [900, 1400]], '#4a3c58') + ezel(k, X, Y, s) + hand(x, y), sl(t, [[M.teken, 1.04], [M.buiten, 1.12]]), sl(t, [[M.teken, 960], [M.buiten, 930]]), sl(t, [[M.teken, 540], [M.buiten, 520]]));
}
const hand = (x, y) => g(V.potlood({ kleur: 'bruin' }), { x, y, s: 1.25 }) + g(P.losseArm({ wie: 'getuige1', van: 28, hand: 'schrijf', lijn: 0.5 }).split(P.STOF.paars[0]).join(P.STOF.roest[0]).split(P.STOF.paars[1]).join(P.STOF.roest[1]).split(P.STOF.paars[2]).join(P.STOF.roest[2]), { x: x + 66, y: y - 96, s: 2.2 });
// De rechercheur kijkt van de tekening naar de stoep: iedereen daar voldoet eraan
const lijkt = (i, x0, v, u) => { const h = [430, 440, 460, 490, 440, 360][i], s = 0.62, x = x0 + v * u; return g(P.buurt(i, { houding: 'loop', draai: v > 0 ? 0.8 : -0.8, fase: Math.abs(v * u) / (P.STAP * (h / 430) * s) + i * 0.3, hoed: 'vilt', zonnebril: 1, snor: 'potlood' }), { x, y: 1010, s }); };
function buiten(t) {
  const u = t - M.buiten, kijkt = sl(t, [[8.4, 0], [8.75, 0], [8.95, 1, 'snel'], [9.7, 1], [9.85, 0, 'snel']]), bx = 1150, by = 560;
  const r = g(Q.rechercheurBuiten({ draai: lerp(-0.25, -0.6, kijkt), l: [-214, -520], r: [-60, -560], handL: 'greep', handR: 'greep', voorR: true, kop: { look: lerp(-0.5, -0.95, kijkt), lookY: lerp(0.9, 0, kijkt), liftL: kijkt, mond: t > 9.8 ? 1 : 0, blink: T.knipper(t, 8.85, 9.75) } }), { x: 1420, y: 1215, s: 1.05 });
  return cam(straat(t, 1.5, 700, 700) + lijkt(3, -60, 300, u) + lijkt(1, 1130, -230, u) + lijkt(2, -420, 300, u) + r + g(V2.politietekening({}), { x: bx, y: by + 120, s: 0.5, r: -5 }), 1.06 + u * 0.03, 920, 560);
}
function krabbel(t) { // Ze zet er trots een krul onder (het potlood uit de geluidstabel)
  const X = 900, Y = 400, s = 1.75, k = prog(t, M.potlood, M.potlood + 0.6), L = Array.from({ length: 31 }, (_, i) => [lerp(20, 176, i / 30), 232 - Math.sin(i * 0.9) * lerp(17, 5, i / 30)]), n = Math.max(1, Math.round(k * 30)), pt = k > 0 ? L[n] : [lerp(90, 20, smooth(prog(t, 9.95, M.potlood))), lerp(150, 232, smooth(prog(t, 9.95, M.potlood)))], weg = easeIn(prog(t, 10.95, 11.35));
  return cam(rect(-300, -300, 2600, 1700, '#6b5a78') + f([[1300, -300], [2300, -300], [2300, 1400], [900, 1400]], '#4a3c58') + ezel([1, 1, 1, 1], X, Y, s) + (k > 0 ? g(line(L.slice(0, n + 1), 7, '#3a3444'), { x: X, y: Y, s }) : '') + hand(X + pt[0] * s + weg * 300, Y + pt[1] * s + weg * 360), 1.02 + (t - 9.95) * 0.03, 960, 500);
}

// ==================== Scène 40: het prikbord ====================
const W = { auto: [380, 420], bord: [960, 620], man: [1540, 420] };
const portret = V2.foto({ kruis: true, erin: g(P.featherstone({ benen: false, kop: { lid: 0.3 } }), { y: 980 * 0.42 - 170, s: 0.42 }) });
const wand = (k) => D2.decorWand({ extra: g(V2.foto({ erin: V2.autobeeld(), r: -4, kruis: true }), { x: W.auto[0], y: W.auto[1], s: 1.6 }) + g(V2.foto({ erin: V2.truckbord(), r: 3, kruis: true }), { x: W.bord[0], y: W.bord[1], s: 1.6 }) + g(portret, { x: W.man[0], y: W.man[1], s: 1.6 }), draad: [[[380, 260], [960, 460], [1540, 260]], k] }).achter;
const DRAAD = (t) => sl(t, [[12.75, 0], [14.5, 0.5], [15.5, 0.5], [16.45, 1]]);
function bord(t) { // Mee met het draadje. De hand van de rechercheur trekt het strak
  const k = DRAAD(t), a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1), x = b > 0 ? lerp(960, 1540, b) : lerp(380, 960, a), y = (b > 0 ? lerp(460, 260, b) + Math.sin(b * Math.PI) * 14 : lerp(260, 460, a) + Math.sin(a * Math.PI) * 14);
  const in_ = 1 - easeOut(prog(t, 12.2, 12.75)), cx = sl(t, [[M.bord, 400], [12.7, 420], [14.5, 940], [15.4, 960], [16.45, 1500], [M.tevreden, 1530]]), cy = sl(t, [[M.bord, 400], [12.7, 400], [14.5, 560], [15.4, 560], [16.45, 400], [M.tevreden, 405]]);
  const arm = t > 12.2 ? g(P.losseArm({ wie: 'pak', van: 288, hand: 'greep', lijn: 0.6 }).split(P.STOF.marine[0]).join(P.STOF.wit[0]).split(P.STOF.marine[1]).join(P.STOF.wit[1]), { x: x + 4 + in_ * 90, y: y - 14 - in_ * 520, s: 1.25 }) : '';
  return cam(wand(k) + arm, sl(t, [[M.bord, 1.9], [12.7, 1.8], [14.5, 1.75], [15.4, 1.8], [M.tevreden, 2.0]]), cx, cy);
}
function tevreden(t) { // Hij wiegt op zijn hielen. Zaak opgelost
  const u = t - M.tevreden, wieg = Math.sin(u * 5.5);
  return cam(wand(1) + g(Q.rechercheur({ l: [-112, -520], r: [112, -520], handL: 'greep', handR: 'greep', ky: -Math.abs(wieg) * 5, leun: wieg * 1.6, kr: -3, kop: { mond: 1, lid: 0.55, look: sl(u, [[0, 0.9], [0.45, 0.9], [0.6, 0, 'snel']]), lookY: 0, liftL: u > 0.6 ? 1 : 0, liftR: u > 0.6 ? 1 : 0, blink: T.knipper(t, 17.45) } }), { x: 1010, y: 1300, s: 1.15 }), 1.12 + u * 0.05, 1060, 540);
}

// ==================== Scène 41: de verhoorkamer ====================
const MS = 0.95, MY = 704; // stapel: top op MY - 78 * n * MS; bij drie mappen zijn kin
const stapel = (t) => { const n = t < M.map1 ? 0 : t < M.map2 ? 1 : t < M.map3 ? 2 : 3, na = [M.map1, M.map2, M.map3].reduce((s, a) => s + (t >= a ? Math.exp(-(t - a) * 11) * Math.sin((t - a) * 40) * 4 : 0), 0); return n ? g(V2.mappenstapel(n), { x: 960, y: MY, s: MS, sy: 1 + na * 0.01 }) : ''; };
// Map die door een hand wordt neergelegd: komt van rechtsboven en landt precies op tijd
function inHand(t, a, i) { const k = prog(t, a - 0.42, a); return k <= 0 || t >= a ? null : { x: lerp(1190, 960 + [0, 12, -9][i] * MS, smooth(k)), y: lerp(350, MY - i * 78 * MS, easeIn(k)), r: lerp(10, 0, k), i }; }
const rech = (t, e = {}) => { // rechts van de tafel; zijn linkerhand in beeld legt de mappen neer
  const q = [M.map1, M.map2, M.map3].map((a, i) => inHand(t, a, i)).find(Boolean), na = [M.map1, M.map2, M.map3].find((a) => t >= a && t < a + 0.3), X = 1470, s = 0.88, nr = na === M.map1 ? 0 : na === M.map2 ? 1 : 2;
  const top = (i) => MY - (i + 0.5) * 78 * MS, hx = q ? q.x + 175 : na ? 1135 : 1380, hy = q ? q.y - 36 : na ? top(nr) : 640, terug = na ? smooth(prog(t, na + 0.1, na + 0.3)) : 0;
  return { fig: Q.rechercheur({ draai: -0.4, leun: q || na ? -5 : 0, l: [(lerp(hx, 1380, terug) - X) / s, (lerp(hy, 640, terug) - 1000) / s], handL: q || na ? 'plat' : 'rust', r: [118, -430], ...e }), X, s, map: q };
};
const kaal = (i) => g(p([[-190, -76], [190, -76], [190, 0], [-190, 0]], ['#d9b36a', '#cfa458', '#e0bd78'][i], 7) + f([[120, -72], [186, -72], [186, -4], [70, -4]], '#a07a38') + rect(-183, -12, 366, 7, '#f2e6c8') + V2.mappenstapel(1).replace(/^<g [^>]*>/, '<g>'), {});
const zit = { houding: 'zit', zitH: 290 };
function kamer(t, F, R, { z = 1, cx = 960, cy = 540, zwaai = 0, boven = '' } = {}) {
  const d = D2.decorVerhoor({ zwaai }), r = rech(t, R), m = r.map;
  const fig = g(Q.featherstoneVerhoor({ ...zit, ...F }), { x: 960, y: 1010, s: 0.8 });
  return cam(d.achter + fig + d.tafel + g(Q.featherstoneVerhoor({ ...zit, ...F, deel: 'voor', rand: -440 }), { x: 960, y: 1010, s: 0.8 }) + stapel(t) + (m ? g(kaal(m.i), { x: m.x, y: m.y, s: MS, r: m.r }) : '') + g(r.fig, { x: r.X, y: 1000, s: r.s }) + boven + d.lamp, z, cx, cy);
}
const praat = (t) => ({ l: [-205 + Math.sin(t * 6.1) * 26, -520 + Math.sin(t * 7.3) * 46], r: [205 + Math.sin(t * 5.3 + 1) * 26, -520 + Math.sin(t * 6.7 + 2) * 46], handL: 'open', handR: 'open', leun: Math.sin(t * 3.1) * 2.5, kr: Math.sin(t * 4.7) * 3 });
function kamerA(t) { // Hij legt het uit met twee handen. De rechercheur knikt beleefd en pakt de eerste map
  const u = t - M.kamer;
  return kamer(t, { ...praat(t), kop: { look: 0.8, brow: -0.8, lid: 0.1, blink: T.knippert(t, 3) } }, { kop: { look: -0.8, mond: 0.5, lid: 0.4, blink: T.knippert(t, 6) }, ky: hob(t, 19.2, 19.5) * 8 }, { z: sl(t, [[M.kamer, 1.06], [M.praat, 1.17]]), cx: sl(t, [[M.kamer, 1000], [M.praat, 1060]]), cy: 530, zwaai: Math.sin(u * 1.6) * 2.5 * Math.exp(-u * 0.5) });
}
function kamerB(t) { // Hand op het hart, hoofdschudden. De stapel groeit gewoon door en hij praat eroverheen
  const hart = smooth(prog(t, 21.1, 21.4)) * (1 - smooth(prog(t, 22.35, 22.6))), nee = t < 22.2 ? Math.sin(t * 10) * 0.4 : 0, q = praat(t), klap = hob(t, M.map3, M.map3 + 0.3), rek = smooth(prog(t, M.map3 + 0.15, M.map3 + 0.6));
  const F = { ...q, r: [lerp(q.r[0], 30, hart), lerp(q.r[1], -560, hart)], handR: hart > 0.5 ? 'plat' : 'open', draai: nee, ky: klap * 10 - rek * 14, kop: { look: t > M.map3 ? 0.6 : 0.8, lookY: t > M.map2 && t < M.map2 + 0.5 ? 0.9 : t > M.map3 ? 0.7 : 0, wide: klap > 0.1 ? 1 : 0, lid: 0, brow: -0.9, mond: -0.5, blink: T.knipper(t, 21.7, 22.9) } };
  return kamer(t, F, { kop: { look: -0.9, lookY: 0.4, mond: 0.7, lid: 0.5, blink: T.knippert(t, 6) } }, { z: sl(t, [[M.praat, 1.3], [M.tussen, 1.37]]), cx: 1090, cy: sl(t, [[M.praat, 490], [M.tussen, 475]]) });
}
// Van de onderste map omhoog, drie keer hetzelfde, tot bij zijn ogen
function tussen(t) {
  const u = t - M.tussen, op = smooth(prog(t, 25.2, 27.5));
  const F = { l: [-262, -412], r: [262, -412], handL: 'plat', handR: 'plat', ky: -14, kop: { look: sl(t, [[26.9, 0], [27.1, -0.9, 'snel'], [27.55, -0.9], [27.7, 0, 'snel']]), lookY: sl(t, [[26.2, 1], [26.9, 0.9], [27.1, 0, 'snel']]), lid: 0.2, brow: -0.9, blink: T.knipper(t, 26.95, 27.9) } };
  return kamer(t, F, { l: [-60, -430], handL: 'rust', kop: { look: -0.6, mond: 0.9, lid: 0.5 } }, { z: lerp(3.0, 2.0, op) + u * 0.02, cx: 960, cy: lerp(655, 515, op) });
}
function jij(t) { // De rechercheur richt zich tot ons: wat had jij gedaan?
  const wijs = sl(t, [[28.6, 0], [28.95, 1, 'veer'], [29.7, 1], [30.05, 0]]), haal = sl(t, [[30.0, 0], [30.35, 1, 'snel'], [31.15, 1]]);
  const F = { l: [-262, -412], r: [262, -412], handL: 'plat', handR: 'plat', ky: -14, kop: { look: 0.9, lid: 0.3, brow: -0.6, mond: -0.7, blink: T.knipper(t, 29.2, 30.6) } };
  const R = { draai: 0.1, leun: 0, l: [lerp(lerp(-330, -330, wijs), -230, haal), lerp(-560, -560, haal)], handL: haal > 0.4 ? 'open' : 'plat', r: [lerp(lerp(120, 96, wijs), 232, haal), lerp(lerp(-430, -640, wijs), -560, haal)], handR: haal > 0.4 ? 'open' : wijs > 0.4 ? 'wijs' : 'rust', ky: -10 * haal, kop: { look: -0.1, mond: 0.9, lid: 0.3, liftL: 1, liftR: haal, blink: T.knipper(t, 28.5, 30.1) } };
  return kamer(t, F, R, { z: 1.43 + (t - M.jij) * 0.025, cx: 1240, cy: 462 });
}
function eind(t) { // Featherstone kijkt naar ons en zakt langzaam achter zijn eigen verleden
  const u = t - M.eind, zak = smooth(prog(t, 32.0, 33.6)), F = { l: [-262, -412], r: [262, -412], handL: 'plat', handR: 'plat', ky: lerp(-14, 128, zak), kop: { look: 0, lid: lerp(0.25, 0.1, zak), brow: -0.9, mond: -0.6, blink: T.knipper(t, 31.6, 33.75) } };
  return kamer(t, F, { draai: -0.2, l: [-330, -552], handL: 'plat', r: [112, -520], handR: 'greep', kop: { look: t < 32.9 ? 0 : -0.9, lookY: t < 32.9 ? 0 : 0.5, mond: 1, lid: 0.5, blink: T.knipper(t, 32.8) } }, { z: 1.3 + u * 0.05, cx: 1060, cy: 490 });
}

const SHOTS = [[M.kijk, getuigen], [M.teken, loerend], [M.buiten, papier], [9.95, buiten], [M.bord, krabbel], [M.tevreden, bord], [M.kamer, tevreden], [M.praat, kamerA], [M.tussen, kamerB], [M.jij, tussen], [M.eind, jij], [Infinity, eind]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
