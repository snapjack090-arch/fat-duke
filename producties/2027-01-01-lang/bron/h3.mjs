// Hoofdstuk 3: THE GENTLEMAN. Scène 6 = de bar (0 - 17.0), scène 7 = de kamer van de familie Coonan (17.0 - eind). De tijd begint op 0.
import fs from 'node:fs';
import { p, f, o, g, kader, rect, line, ell, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[2];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
export const M = { bar: 0.15, deur: 17.4 }; // momenten die ook het geluid gebruikt
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const S = { geld: 4.25, foto: 7.1, fooi: 9.6, gang: 12.2, groet: 14.3, thuis: 17.0, hoed: 20.75, deuk: 24.1, zoon: 26.0, op: 28.55, vuist: 30.85, weg: 34.05 };

// ==================== Scène 6: de bar ====================
const kn = (k) => ({ ky: k * 15, kr: k * 2 });
// Gast op een kruk; knik 0..1, proost 0..1 (glas omhoog)
const gast = (i, x, t, { knik = 0, look = 0, proost = 0, draai = 0, ...extra } = {}) => g(Q.sixties(i, { houding: 'zit', zitH: 370, draai, adem: Math.sin(t * 2 + i), l: [-92, -420], r: [lerp(118, 150, proost), lerp(-560, -800, proost)], handR: 'greep', vastR: g(V2.glas({ vol: 0.55, soort: i % 2 ? 'laag' : 'bier' }), { y: 30 }), ...kn(knik), kop: { look, lookY: knik, mond: 0.3, blink: knik > 0.6 ? 1 : T.knippert(t, i) }, ...extra }), { x, y: 950, s: 0.8 });
const barman = (x, t, { knik = 0, look = 0 } = {}) => { const a = Math.sin(t * 6) * 16; return g(Q.barman({ l: [-70, -560], r: [30 + a, -566 + Math.cos(t * 6) * 6], handL: 'greep', handR: 'greep', vastL: g(V2.glas({ vol: 0 }), { y: 34 }), vastR: p([[-24, -14], [22, -18], [30, 40], [4, 56], [-28, 36]], '#e6e2d4', 5), ...kn(knik), kop: { look, lookY: 0.5 + knik * 0.5, blink: T.knippert(t, 9) } }), { x, y: 900, s: 0.76 }); };

// Achter zijn schouder: de gasten knikken één voor één
function inloop(t) {
  const d = D2.decorB(), cx = sl(t, [[0, 560], [S.geld, 1120]]), langs = (x) => hob(t, 1.1 + (x - 520) / 330, 1.65 + (x - 520) / 330), look = (x) => clamp((cx - 260 - x) / 300, -1, 1);
  const svg = d.achter + barman(960, t, { knik: langs(960), look: look(960) }) + d.toog + d.krukken + [[1, 520], [2, 740], [3, 1180], [0, 1400]].map(([i, x]) => gast(i, x, t, { knik: langs(x), look: look(x), draai: look(x) * 0.4 })).join('');
  const fase = t * 0.95;
  return cam(svg, 1.34, cx, 470) + g(P.spillane({ rug: true, benen: false, houding: 'loop', draai: 0.25, fase, kr: sl(t, [[1.2, 0], [1.6, 5], [2.3, 0], [2.9, 6], [3.5, 2]]), kx: sl(t, [[1.2, 0], [1.6, 8], [2.3, 0], [2.9, 10], [3.5, 4]]) }), { x: 400, y: 2080 + Math.abs(Math.sin(fase * Math.PI * 2)) * 10, s: 1.62 });
}
// Eén biljet heen, een hele stapel terug
const steen = (x, y, n, r) => g(V.blok(-26, -52, 52, 52, '#f4ead2', 5) + f([[12, -49], [23, -49], [23, -3], [12, -3]], '#cbb88e') + (n === 2 ? [[-12, -38], [8, -14]] : [[-12, -38], [8, -38], [-2, -26], [-12, -14], [8, -14]]).map(([a, b]) => ell(a, b, 4.5, 4.5, INK)).join(''), { x, y, r, s: 1.5 });
function geld(t) {
  const u = t - S.geld, heen = easeOut(prog(u, 0.1, 0.6)), pak = prog(u, 0.68, 0.9), mee = easeIn(prog(u, 0.95, 1.3)), terug = easeOut(prog(u, 1.5, 2.0)), los = easeIn(prog(u, 2.1, 2.45)), klop = hob(u, 2.2, 2.42) + hob(u, 2.44, 2.64);
  const bx = lerp(1500, 860, heen) - mee * 1500, sx = lerp(-420, 900, terug);
  const spil = [lerp(1690, 1060, heen) + easeIn(prog(u, 0.65, 1.1)) * 330 - easeOut(prog(u, 1.75, 2.15)) * 395, 700 + (u > 1.6 ? -150 * smooth(prog(u, 1.7, 2.1)) + klop * 16 : 0)];
  const lener = u < 1.45 ? [lerp(-500, 660, easeOut(pak)) - mee * 1500, 705] : [sx - 235 - los * 1100, 690];
  const s = D2.decorToog() + [0, 1].map((i) => g(V.blok(-66, -92, 132, 184, '#f4ead2', 5) + V.blok(-54, -80, 108, 160, '#a82434', 4) + line([[-54, -80], [54, 80]], 4, '#f4ead2') + line([[54, -80], [-54, 80]], 4, '#f4ead2'), { x: 320 + i * 100, y: 462 + i * 10, sy: 0.6, r: -12 + i * 9 })).join('') + g(V2.speelkaart(), { x: 540, y: 492, s: 0.9, sy: 0.55, r: 8 }) + steen(1560, 500, 5, 8) + steen(1665, 540, 2, -11) + g(V2.glas({ vol: 0.5, soort: 'laag' }), { x: 1330, y: 440, s: 3 }) +
    (mee < 1 ? g(V2.biljet(), { x: bx, y: 720, s: 1.75, sy: 0.56 }) : '') + (u > 1.4 ? g(V2.geldstapel(13), { x: sx, y: 775, s: 2 }) : '') +
    (u > 0.6 ? g(P.losseArm({ wie: 'getuige0', van: 168, knik: -1, hand: 'plat', lijn: 0.6 }), { x: lener[0], y: lener[1], s: 2 }) : '') + g(P.losseArm({ wie: 'pak', van: 14, hand: 'plat', lijn: 0.6 }), { x: spil[0], y: spil[1], s: 2 });
  return cam(s, 1.02 + u * 0.03, 960, 560);
}
// Trouwfoto aan de muur: eerst het paar, dan de schoonvader die overal tussen staat
const roset = () => ell(0, 0, 20, 20, KWR, 4) + ell(0, 0, 9, 9, '#f2ecdd', 3) + p([[-12, 14], [-2, 16], [-8, 48], [-18, 42]], KWR, 4) + p([[2, 16], [12, 14], [18, 42], [8, 48]], KWR, 4);
const KWR = '#35618a';
// Vier vingers over een schouder
const vingers = (x, y, r) => g([0, 1, 2, 3].map((i) => p([[-30 + i * 15, -12], [-16 + i * 15, -12], [-16 + i * 15, 22 + (i % 3 ? 6 : 0)], [-23 + i * 15, 28 + (i % 3 ? 6 : 0)], [-30 + i * 15, 22 + (i % 3 ? 6 : 0)]], i > 2 ? '#a8604f' : '#eeb298', 4)).join(''), { x, y, r });
function trouwfoto(t) {
  const u = t - S.foto, recht = sl(u, [[0, -5], [1.75, -5], [2.05, 0.6, 'snel'], [2.2, 0]]), komt = easeOut(prog(u, 1.3, 1.7)), weg = easeIn(prog(u, 2.2, 2.5));
  const sch = { bouw: 'groot', dracht: 'pak', jas: 'zwart', vest: 'grijs', das: 'mosterd', onder: 'wit', broek: 'zwart', huid: 'roze', haar: 'grijs', kapsel: 'vol', snor: 'borstel', w: 72, kin: 52, rond: 1, mond: 1, benen: false, kop: { blink: T.knipper(u, 1.15), brow: -0.3 } };
  const bruid = P.figuur({ bouw: 'vrouw', dracht: 'jurk', jas: 'wit', onder: 'wit', huid: 'licht', haar: 'bruin', kapsel: 'bob', lippen: true, w: 54, kin: 28, mond: 0.7, benen: false, l: [-20, -560], r: [22, -560], handL: 'greep', handR: 'greep', vastR: g(V2.bloemen({ n: 7 }), { y: 20, s: 0.8 }), kop: { look: 0.3 } }) + line([[-74, -900], [-118, -560]], 9, '#e6e2d4') + p([[-70, -925], [0, -972], [70, -925], [62, -902], [0, -934], [-62, -902]], '#f2ecdd', 5);
  const erin = rect(-400, -700, 800, 700, '#b9a07a') + f([[-400, -700], [-250, -700], [-290, 0], [-400, 0]], '#7c2636') + f([[400, -700], [250, -700], [290, 0], [400, 0]], '#5c1a2a') +
    g(P.figuur({ ...sch, l: [-262, -590], r: [292, -610], handL: 'rust', handR: 'rust' }) + g(roset(), { x: -62, y: -690 }), { x: 0, y: 330, s: 0.84 }) + g(bruid, { x: -185, y: 330, s: 0.68 }) + g(P.spillane({ benen: false, haar: 'zwart', kapsel: 'scheiding', lijnen: false, kop: { mond: 0.6, look: -0.2 } }), { x: 195, y: 350, s: 0.66 }) + vingers(-236, -172, -18) + vingers(262, -196, 18);
  const wand = rect(-400, -400, 2720, 1900, '#27463f') + Array.from({ length: 15 }, (_, i) => f([[-380 + i * 190, -400], [-300 + i * 190, -400], [-300 + i * 190, 1500], [-380 + i * 190, 1500]], '#2e5249')).join('') + D.gloed(960, 200, 1000, 'warm', 0.6);
  const s = wand + V2.foto({ b: 780, h: 640, r: 0, kruis: true, erin }).replace(/^<g transform="[^"]*"/, `<g transform="translate(960 500) rotate(${recht.toFixed(2)})"`) + (komt > 0 ? g(P.losseArm({ wie: 'pak', van: 20, hand: 'greep', lijn: 0.6 }), { x: lerp(2250, 1395, komt) + weg * 900, y: 800 + (recht + 5) * -6, s: 2 }) : '');
  return cam(s, sl(u, [[0, 2.0], [0.55, 2.0], [1.3, 1.02], [2.5, 1.05]]), 960, sl(u, [[0, 640], [0.55, 640], [1.3, 555]]));
}
// Fooi op de toog, manchet recht, en de hele bar groet tegelijk
function fooi(t) {
  const d = D2.decorB(), u = t - S.fooi, leg = sl(u, [[0, 0], [0.5, 1], [0.75, 1], [1.05, 0]]), man = smooth(prog(u, 1.05, 1.35)) * (1 - smooth(prog(u, 2.25, 2.6))), trek = man > 0.9 ? Math.sin(u * 13) * 7 : 0, pr = backOut(prog(u, 1.15, 1.5)) * (1 - prog(u, 2.3, 2.6)), kk = hob(u, 1.5, 1.85);
  const r = man > 0 ? [lerp(112, 8, man), lerp(-470, -600, man) + trek] : [lerp(112, 225, leg), lerp(-470, -566, leg)], l = [lerp(-112, -56, man), lerp(-470, -566, man)];
  const svg = d.achter + barman(1228, t, { knik: kk, look: -0.8 }) + d.toog + d.krukken + [[1, 520], [2, 740]].map(([i, x]) => gast(i, x, t, { look: 0.9, draai: 0.4, proost: pr, knik: kk })).join('') + gast(3, 1400, t, { look: -0.9, draai: -0.4, proost: pr, knik: kk }) + (u > 0.5 ? g(V2.biljet(), { x: 1232, y: 530, s: 0.55, sy: 0.5 }) : '') +
    g(P.spillane({ adem: Math.sin(t * 2), draai: sl(u, [[0, 0.5], [0.75, 0.5], [1.1, 0]]), l, r, handL: man > 0.5 ? 'rust' : 'rust', handR: 'greep', vastR: u < 0.55 ? g(V2.biljet(), { s: 0.55, r: -14 }) : '', voorR: false, kr: man * -3, kop: { look: sl(u, [[0.7, 0.7], [1.1, 0], [2.2, 0], [2.4, 0.9]]), lookY: man * 0.8, mond: 0.7, blink: T.knipper(u, 0.85, 2.15) } }), { x: 1050, y: 1000, s: 0.84 });
  return cam(svg, 1.28 + u * 0.05, 1000, 452);
}
// De achterkamer. Hij is ongedeerd en vooral beledigd
function achterkamer(t) {
  const schrik = prog(t, 12.95, 13.1), nk = hob(t, 15.55, 16.0), boos = prog(t, 16.15, 16.3);
  return g(V2.stoel(), { y: -30, s: 0.56 }) + g(Q.gijzelaar({ zitH: 250, draai: -0.35 * schrik, leun: Math.sin(t * 9) * 1.3 * (1 - schrik), ky: nk * 18, kr: nk * 3, adem: Math.sin(t * 3), kop: { look: lerp(0.5, -0.9, schrik), lookY: nk, blink: T.knipper(t, 13.5, 14.8, 16.1), liftL: lerp(0.3, 1, schrik) * (1 - boos), liftR: schrik * (1 - boos), brow: lerp(-0.2, 1, boos), mond: boos ? -1 : -0.2 } }), { y: -20, s: 0.56 });
}
function gang(t) {
  const d = D2.decorB({ achterkamer: achterkamer(t) }), x0 = 1010, st = P.STAP * (490 / 430) * 0.8, fase = Math.min(1.3, (t - S.gang) * 0.8), stil = (t - S.gang) * 0.8 >= 1.3, x = x0 + st * fase;
  return cam(d.achter + d.toog + d.krukken + g(P.spillane(stil ? { draai: 0.55, kop: { look: 0.9, mond: 0.6 } } : { houding: 'loop', draai: 0.8, fase, kop: { look: 0.6, mond: 0.5, blink: T.knippert(t, 3) } }), { x, y: 1000, s: 0.8 }), sl(t, [[S.gang, 1.3], [S.groet, 1.45]]), sl(t, [[S.gang, 1290], [S.groet, 1480]]), 480);
}
function groet(t) {
  const d = D2.decorB({ achterkamer: achterkamer(t) }), u = t - S.groet, b = sl(u, [[0.15, 0], [0.55, 1], [1.05, 1], [1.4, 0]]), man = smooth(prog(u, 1.7, 2.0)), trek = man > 0.9 ? Math.sin(u * 13) * 6 : 0;
  return cam(d.achter + d.toog + g(P.spillane({ draai: sl(u, [[1.5, 0.6], [1.9, 0.15]]), leun: b * 9, ky: b * 12, kr: b * 4, l: [lerp(-112, -50, man), lerp(-470, -640, man)], r: [lerp(lerp(112, 22, b), 12, man), lerp(lerp(-470, -700, b), -668, man) + trek], handR: b > 0.4 ? 'plat' : 'greep', voorR: false, kop: { look: sl(u, [[1.5, 0.9], [1.9, 0.2]]), lookY: b * 0.5 + man * 0.7, mond: 0.9, blink: b > 0.85 && u < 0.9 ? 1 : T.knipper(u, 2.0) } }), { x: 1470, y: 1000, s: 0.8 }), 1.9 + u * 0.05, 1625, 395);
}

// ==================== Scène 7: thuis bij de familie Coonan ====================
// De gedeukte hoed los, (0,0) midden onder de rand. k 1 = ingedeukt, 0 = weer recht
const hoed = (k = 1) => { const [c, s, b] = ['#8a6a48', '#523a26', '#33241a'], w = 64, X = (a, q) => [lerp(a[0], q[0], k), lerp(a[1], q[1], k)]; return p([[-w - 8, 0], X([-w - 2, -74], [-w + 2, -66]), [-w * 0.5, -102], X([0, -88], [-8, -84]), [w * 0.42, -102], X([w * 0.82, -88], [w * 0.52, -70]), X([w + 2, -74], [w - 2, -66]), [w + 8, 0]], c) + f([[w * 0.15, -86], [w * 0.4, -97], X([w * 0.8, -84], [w * 0.5, -66]), X([w - 2, -70], [w - 5, -62]), [w + 4, -3], [w * 0.3, -3]], s) + (k > 0.2 ? line([[-8, -84], [w * 0.1, lerp(-80, -52, k)], [w * 0.52, -72]], 5, b) + line([[-w * 0.5, -70], [-w * 0.2, lerp(-66, -46, k)]], 4, b) : '') + p([[-w - 9, -24], [w + 9, -24], [w + 10, 0], [-w - 10, 0]], b, 4) + p([[-w - 50, 10], [-w - 8, -8], [w + 8, -8], [w + 46, -10], [w + 24, 16], [-w - 22, 22]], c) + f([[w * 0.35, -5], [w + 8, -5], [w + 38, -6], [w + 22, 12], [w * 0.4, 14]], s); };
// Bokshandschoenen aan een spijker
const handschoenen = (r = 0) => ell(0, -4, 6, 6, '#8d97aa', 4) + g(line([[0, 0], [-16, 52]], 5, '#f2ecdd') + line([[0, 0], [20, 60]], 5, '#f2ecdd') + [[-20, 52, 8], [26, 60, -8]].map(([x, y, q]) => g(V.blok(-20, 0, 40, 24, '#f2ecdd', 5) + p([[-22, 22], [22, 22], [34, 54], [28, 92], [-6, 102], [-32, 84], [-32, 46]], '#a82434', 6) + f([[8, 25], [20, 25], [31, 54], [25, 89], [2, 97]], '#641226') + p([[-24, 34], [-44, 52], [-36, 74], [-22, 68]], '#a82434', 5), { x, y, r: q, s: 0.9 })).join(''), { r });
// Groeistreepjes op de muur: er zit nauwelijks verschil in
const streepjes = () => line([[0, 0], [0, 250]], 5, '#3c241f') + [0, 7, 13, 22, 60, 118].map((y, i) => line([[0, y], [i % 2 ? 24 : 34, y]], 4, '#f2ecdd')).join('');
const ZT = { houding: 'zit', zitH: 290 };
const TAF = (700 - 1010) / 0.8;
function kamer(t, { deur = 0, zoon, vader, bij = '', stoel = 0, glas = true } = {}) {
  const d = D2.decorKamer({ deur }), zit = (Z) => g(Q.coonanJong({ benen: false, ...Z }), { x: 1260, y: 1010, s: 0.8 }), voor = (Z) => g(Q.coonanJong({ ...Z, deel: 'voor', rand: (668 - 90 - 1010) / 0.8 }), { x: 1260, y: 1010, s: 0.8 });
  return d.achter + g(streepjes(), { x: 1030, y: 322 }) + g(handschoenen(Math.sin(t * 1.3) * 1.5), { x: 1500, y: 330 }) + d.deurblad + g(V2.stoel(), { x: 1260 + stoel * 1.5, y: 985, s: 0.86, r: stoel }) + (zoon ? zit(zoon) : '') + d.tafel + bij + (zoon && zoon.voor !== false ? voor(zoon) : '') + (vader ?? '') + d.lamp;
}
const pennen = (x = 46, y = -610) => [0, 11, 22].map((q, i) => line([[x + q, y], [x + q, y - 24 - i * 4]], 7, INK) + line([[x + q, y], [x + q, y - 24 - i * 4]], 3.5, ['#35618a', '#a82434', '#e0a93c'][i])).join('');
const VADER = (t, Z = {}) => Q.coonanVader({ tussen: pennen(), adem: Math.sin(t * 1.6), ...Z });
const HANDEN = { l: [-62, TAF - 6], r: [62, TAF - 6], handL: 'plat', handR: 'plat', hrL: -30, hrR: 30 };

// Hij komt binnen, de deur valt achter hem dicht, de zoon kijkt op van zijn bord
function thuis(t) {
  const u = t - S.thuis, deur = 1 - easeOut(prog(t, 17.02, 17.5)), st = P.STAP * (410 / 430) * 0.7, fase = clamp(t - 18.75, 0, 1.35) * 0.85, loopt = t > 18.75 && t < 20.1, k = fase / (1.35 * 0.85), x = lerp(520, 520 + st * 1.35 * 0.85 * 1.0, k);
  const op = smooth(prog(t, 17.85, 18.2)), eet = (1 - op) * Math.max(0, Math.sin(t * 5)) * 60;
  return cam(kamer(t, { deur,
    zoon: { ...ZT, draai: -0.5 * op, adem: Math.sin(t * 2), ...HANDEN, r: [78, TAF - 14 - eet], handR: 'greep', vastR: g(V2.vork(), { y: -18, r: op > 0.5 ? 62 : -30 }), ky: (1 - op) * 12, kop: { lookY: 1 - op, look: -0.9 * op, liftL: prog(t, 18.3, 18.5) * 0.8, liftR: prog(t, 18.3, 18.5) * 0.8, brow: lerp(0.5, -0.4, prog(t, 18.3, 18.5)), mond: -0.3, blink: T.knipper(t, 18.0, 19.6) } },
    vader: g(VADER(t, loopt ? { houding: 'loop', draai: 0.7, fase, r: [96 + Math.sin(fase * 6.28) * 20, -480] } : { draai: sl(t, [[18.3, 0], [18.7, 0.5]]), kr: t < 18.3 ? 4 : 0, ky: t < 18.4 ? 10 : 4, kop: { lookY: t < 18.3 ? 1 : 0.3, look: 0.5, blink: T.knipper(t, 17.7, 20.3) } }), { x, y: lerp(915, 955, k), s: lerp(0.68, 0.74, k) }) }),
  sl(t, [[S.thuis, 1.03], [18.7, 1.08], [S.hoed, 1.22]]), sl(t, [[S.thuis, 900], [18.7, 900], [S.hoed, 930]]), 530);
}
const VX = 520 + P.STAP * (410 / 430) * 0.7 * 1.35 * 0.85;
// De boekhouder zet zijn gedeukte hoed op tafel
function hoedaf(t) {
  const u = t - S.hoed, hand = sl(u, [[0.2, [105, -470]], [0.75, [74, -900]], [0.95, [74, -900]], [1.35, [150, -760]], [1.95, [262, -372]], [2.25, [262, -372]], [2.7, [112, -470]]]), af = u > 0.9, neer = u > 2.1;
  return cam(kamer(t, { zoon: { ...ZT, draai: -0.55, adem: Math.sin(t * 2), ...HANDEN, kop: { look: -0.9, lookY: sl(u, [[0.9, 0], [1.9, 0.9], [2.5, 0.4]]), brow: -0.5, mond: -0.5, blink: T.knipper(u, 0.5, 2.6) } },
    bij: neer ? g(hoed(1), { x: VX + 262 * 0.74, y: 696, s: 0.74 }) : '',
    vader: g(VADER(t, { draai: 0.35, hoed: af ? undefined : 'deuk', r: hand, handR: u > 0.5 && !neer ? 'greep' : 'rust', voorR: u < 1.2, vastR: af && !neer ? g(hoed(1), { x: -62, y: 0, r: lerp(0, 0, 0) }) : '', ky: 6, kop: { look: 0.6, lookY: sl(u, [[1.2, 0.2], [1.9, 1], [2.9, 0.2]]), blink: T.knipper(u, 1.1, 2.9) } }), { x: VX, y: 955, s: 0.74 }) }),
  1.62 + u * 0.05, 1010, 440);
}
// Dichtbij: hij duwt de deuk eruit, de deuk komt terug
function deuk(t) {
  const u = t - S.deuk, duw = smooth(prog(u, 0.35, 0.75)), k = u < 1.15 ? 1 - duw : sl(u, [[1.15, 0], [1.3, 1, 'veer']]), hx = sl(u, [[0, 1700], [0.35, 1120], [0.75, 1085], [1.0, 1085], [1.3, 1190], [1.9, 1210]]), hy = sl(u, [[0, 560], [0.35, 455], [0.75, 480], [1.0, 480], [1.3, 420], [1.9, 440]]);
  const s = rect(-100, -100, 2120, 760, '#5a3038') + D.gloed(1100, 60, 1000, 'warm', 0.8) + Array.from({ length: 9 }, (_, i) => rect(40 + i * 250, -100, 34, 760, '#4a2630')).join('') + rect(-100, 620, 2120, 560, '#c98a52') + line([[-100, 620], [2020, 620]], 9) + Array.from({ length: 9 }, (_, i) => line([[V.rnd(i * 3) * 1500, 680 + i * 44], [V.rnd(i * 3) * 1500 + 360, 684 + i * 44]], 5, '#a8643a')).join('') +
    f(V.veelhoek(980, 800, 470, 18, 0, 44), '#64341f', 0.55) + g(P.dun(hoed(k), 0.55), { x: 940, y: 770, s: 3.7, r: u > 1.15 ? Math.sin(u * 40) * Math.exp(-(u - 1.15) * 9) * 2 : 0 }) + g(P.losseArm({ wie: 'plakker', van: -22, knik: -1, hand: 'plat', lijn: 0.6 }), { x: hx, y: hy, s: 2.1 });
  return cam(s, 1.02 + u * 0.05, 960, 560);
}
// Jimmy: van de arm in de doek naar het gezicht van zijn vader, en dan verandert er iets
function zoon(t) {
  const u = t - S.zoon, k = smooth(prog(u, 1.15, 1.7));
  return cam(kamer(t, { bij: g(hoed(1), { x: VX + 194, y: 696, s: 0.74 }), zoon: { ...ZT, draai: lerp(-0.5, -0.15, k), ...HANDEN, adem: Math.sin(t * 2.4), ky: lerp(0, 9, k), kop: { look: lerp(-0.9, -0.2, k), lookY: sl(u, [[0, 0.8], [0.55, 0.8], [0.8, 0], [1.2, 0], [1.6, 0.5]]), brow: lerp(-0.7, 1, k), knijp: k * 0.5, mond: lerp(-0.3, -1, k), blink: T.knipper(u, 0.5, 1.3) } } }), 2.02 + u * 0.1, 1240, 440);
}
// Hij staat op, en wordt er niet langer van
function op(t) {
  const u = t - S.op, k = sl(u, [[0.2, 0], [0.45, -0.6], [0.85, 1, 'veer']]), sta = u > 0.5, gd = smooth(prog(u, 1.35, 1.6)), j = gd > 0.9 ? Math.sin(u * 15) * 12 : 0;
  const houd = { adem: Math.sin(t * 2.4) };
  const jim = sta ? { houding: 'sta', ...houd, leun: lerp(8, 0, clamp(k)), draai: -0.2, l: [lerp(-100, -66, gd), lerp(TAF - 6, -600, gd) + j], r: [lerp(100, 74, gd), lerp(TAF - 6, -574, gd) - j], handL: gd > 0.3 ? 'greep' : 'plat', handR: gd > 0.3 ? 'greep' : 'plat', voorL: gd > 0.5, voorR: gd > 0.5, voor: gd < 0.05 } : { ...ZT, ...houd, draai: -0.2, leun: 6 * prog(u, 0.2, 0.45), ky: 16 * prog(u, 0.2, 0.45), ...HANDEN };
  const neer = smooth(prog(u, 0.9, 1.15));
  return cam(kamer(t, { bij: g(hoed(1), { x: VX + 194, y: 696, s: 0.74 }), stoel: sta ? 4 : 0, zoon: { ...jim, kop: { look: -0.5, lookY: -0.2, brow: 1, knijp: 0.3, mond: -0.9, blink: T.knipper(u, 1.1) } },
    vader: g(VADER(t, { hoed: undefined, draai: 0.55, ky: 4 + neer * 8, kr: neer * 5, kop: { look: 0.8, lookY: lerp(-0.2, 1, neer), liftR: neer * 0.8, blink: T.knipper(u, 0.75, 1.9) } }), { x: VX, y: 955, s: 0.74 }) }), 1.5 + u * 0.04, 1090, 455);
}
// De hand op tafel, van voren. k 0 = plat, 1 = vuist
function hand(k) {
  const [c, s] = P.HUID.roze, [m, ms, ml] = P.kl('wijn'), vin = (i) => smooth(clamp(k * 1.5 - (3 - i) * 0.16)), duim = smooth(clamp(k * 1.4 - 0.4));
  let u = p([[-190, -760], [150, -760], [128, -250], [-150, -250]], m, 9) + f([[40, -756], [145, -756], [123, -254], [30, -254]], ms) + p([[-168, -286], [146, -286], [150, -226], [-166, -226]], ml, 9) + f([[50, -281], [141, -281], [145, -231], [52, -231]], m);
  u += p([[-132, -228], [122, -228], [196, -20], [190, 52], [-206, 52], [-212, -20]], c, 10) + f([[60, -223], [117, -223], [190, -20], [185, 47], [90, 47], [116, -60]], s);
  u += [0, 1, 2, 3].map((i) => { const q = vin(i), x = -206 + i * 100, L = [150, 196, 186, 130][i], y = lerp(L, 104, q) + 40, b = lerp(88, 97, q), d = lerp((i - 1.5) * 20, 0, q), pol = [[x, 20], [x + b, 20], [x + b + d, y - 16], [x + b - 16 + d, y], [x + 16 + d, y], [x + d, y - 16]];
    return p(pol, c, 9) + f([[x + b * 0.62, 24], [x + b - 4, 24], [x + b - 5 + d, y - 18], [x + b - 18 + d, y - 5], [x + b * 0.56 + d, y - 5]], s) + (q < 0.45 ? p([[x + 24 + d, y - 50], [x + b - 26 + d, y - 50], [x + b - 28 + d, y - 14], [x + 26 + d, y - 14]], '#f7d3c0', 4) : '') + (q > 0.55 ? line([[x + 10, 96], [x + b - 10, 96]], 6, s) : line([[x + 20 + d * 0.5, 74], [x + b - 22 + d * 0.5, 74]], 5, s)); }).join('');
  u += [0, 1, 2, 3].map((i) => line([[-188 + i * 100, 6 - k * 8], [-160 + i * 100, -10 - k * 14], [-130 + i * 100, 6 - k * 8]], 7, k > 0.8 ? '#f7d3c0' : s)).join('');
  const X = (a, b) => [lerp(a[0], b[0], duim), lerp(a[1], b[1], duim)];
  return u + p([X([-150, -130], [-196, -40]), X([-250, -70], [-250, 60]), X([-330, 50], [-190, 176]), X([-310, 100], [20, 190]), X([-262, 92], [34, 130]), X([-196, 20], [-150, 96])], c, 9) + f([X([-250, 30], [-190, 130]), X([-310, 92], [14, 178]), X([-266, 86], [24, 136]), X([-206, 24], [-150, 104])], s);
}
function vuist(t) {
  const u = t - S.vuist, k = sl(u, [[0.25, 0], [1.0, 0.45], [1.35, 0.45], [2.35, 1]]), tril = k > 0.97 ? Math.sin(u * 46) * 2.4 : 0;
  const s = rect(-200, -200, 2320, 1500, '#b87446') + rect(-200, -200, 2320, 330, '#4a2630') + D.gloed(1300, -60, 800, 'warm', 0.7) + line([[-200, 130], [2120, 130]], 9) + Array.from({ length: 14 }, (_, i) => line([[V.rnd(i * 5) * 1900 - 100, 190 + i * 64], [V.rnd(i * 5) * 1900 + 260, 194 + i * 64]], 6, '#94552f')).join('') +
    ell(270, 560, 250, 92, '#f4ead2', 9) + ell(270, 552, 176, 58, '#cbb88e') + g(V2.vork(), { x: 500, y: 540, s: 2.1, r: 74 }) + g(V2.glas({ soort: 'laag', vol: 0.4 }), { x: 1530 + tril, y: 560, s: 5 }) +
    f(V.veelhoek(1000, 768, 380, 16, 0, 60), '#64341f', 0.5) + g(hand(k), { x: 980 + tril, y: 610, s: 1.15 });
  return cam(s, 1 + 0.42 * smooth(prog(u, 0.3, 3.0)), sl(u, [[0, 960], [3, 970]]), sl(u, [[0, 540], [3, 600]]));
}
// Zijn stoel wiebelt nog, de deur staat open
function weg(t) {
  const u = t - S.weg, st = 9 * Math.exp(-u * 1.5) * Math.cos(u * 11), kijk = smooth(prog(u, 0.35, 0.65));
  return cam(kamer(t, { deur: 1 - 0.05 * Math.sin(u * 4) * Math.exp(-u), stoel: st, bij: g(hoed(1), { x: VX + 194, y: 696, s: 0.74 }),
    vader: g(VADER(t, { hoed: undefined, draai: lerp(0.5, -0.5, kijk), kr: kijk * -3, kop: { look: lerp(0.8, -0.9, kijk), lookY: 0.1, liftL: kijk, liftR: kijk, brow: -1, blink: T.knipper(u, 0.4, 1.2) } }), { x: VX, y: 955, s: 0.74 }) }), 1.16 - u * 0.06, 860, 530);
}

const SHOTS = [[S.geld, inloop], [S.foto, geld], [S.fooi, trouwfoto], [S.gang, fooi], [S.groet, gang], [S.thuis, groet], [S.hoed, thuis], [S.deuk, hoedaf], [S.zoon, deuk], [S.op, zoon], [S.vuist, op], [S.weg, vuist], [Infinity, weg]];
export const SNEDEN = Object.values(S);
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
