// Hoofdstuk 8: THE WAITING LIST. Scène 20 = de leningen (0 - 11.9), 21 = het parkje (11.9 - 25.6), 22 = de vakbond (25.6 - eind). De tijd begint op 0.
// De man aan de boom is een slachtoffer: ongedeerd in beeld, en de grap ligt bij de oude dame en haar hondje. De gum is een dreiging, er gebeurt niemand iets.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[7];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = { blaf: 20.5, gum: 46.6 }; // momenten die ook het geluid gebruikt
const S = { baas: 2.95, tel: 5.1, blok: 5.65, lang: 7.35, park: 11.9, zakken: 14.75, boom: 17.6, dame: 20.95, door: 22.75, bond: 25.6, film: 27.5, film2: 30.55, wacht: 33.3, vol: 36.5, idee: 39.95, reus: 41.9, gum: 44.3 };
const SC = 0.8, Y = 1010;
const fase = (afstand, h, s) => afstand / (P.STAP * (h / 430) * s);

// ==================== Scène 20: de leningen ====================
const KIST = 1030;
// Kelly achter de klaptafel; op: 0 zit, 1 staat (en dan blijkt hij de langste van iedereen)
const kelly = (t, q = {}, op = 0) => ({ ...(op > 0.97 ? { houding: 'sta' } : { houding: 'zit', zitH: lerp(290, 490, op) }), adem: Math.sin(t * 2), ...q, kop: { ...P.kauwen(t), blink: T.knippert(t, 4), ...(q.kop ?? {}) } });
function kamer(t, { K, op = 0, achter = '', voor = '', erop = '', lampR = 0, kist = true } = {}) {
  const d = D2.decorL(), plek = { x: 760, y: Y, s: SC };
  return d.achter + achter + (K ? g(P.kelly(K), plek) : '') + d.tafel + (kist ? g(V2.geldkist(), { x: KIST, y: 704, s: 0.8 }) : '') + (K ? g(P.kelly({ ...K, tussen: '', deel: 'voor', rand: (590 - Y) / SC }), plek) : '') + erop + voor + g(V.hanglamp({ L: 210 }), { x: 820, y: -80, r: lampR });
}
const rijtje = (t, q = () => ({})) => [0, 1, 2, 3].map((i) => { const e = q(i), { dx = 0, ...R } = e; return g(Q.klant(i, { draai: -0.45, adem: Math.sin(t * 2 + i), l: [-34, -500], r: [40, -500], handL: 'greep', handR: 'greep', ...R, kop: { look: -0.8, blink: T.knippert(t, i * 3 + 1), ...(R.kop ?? {}) } }), { x: 1510 + i * 215 + dx, y: 1000, s: SC }); }).join('');
function kist(t) { // van de geldkist omhoog naar Kelly
  const pak = smooth(prog(t, 1.2, 1.75)), weg = smooth(prog(t, 1.95, 2.55)), x = lerp(lerp(900, 1004, pak), 800, weg), y = lerp(lerp(650, 592, pak), 676, weg);
  const K = kelly(t, { draai: 0.3, l: [-60, -405], handL: 'plat', r: [(x - 760) / SC, (y - Y) / SC], handR: 'greep', vastR: t > 1.8 ? g(V2.geldstapel(3), { x: 10, y: 20, s: 0.5 }) : '', kop: { look: t < 2.2 ? 0.8 : 0, lookY: 1 } });
  return cam(kamer(t, { K, achter: '', voor: rijtje(t) }), sl(t, [[0, 2.3], [1.3, 2.2], [S.baas, 1.5]]), sl(t, [[0, 1040], [1.3, 1010], [S.baas, 850]]), sl(t, [[0, 600], [1.3, 580], [S.baas, 490]]));
}
function baas(t) { // Jimmy legt een stapel neer; Kelly trekt hem naar zich toe
  const u = t - S.baas, legt = smooth(prog(u, 0.1, 0.55)), los = smooth(prog(u, 0.75, 1.1)), trek = smooth(prog(u, 1.1, 1.65)), sx = lerp(lerp(500, 560, legt), 690, trek), sy = lerp(640, 704, legt);
  const C = P.coonan({ draai: 0.45, adem: Math.sin(t * 2), r: [lerp((sx - 330) / SC, 120, los), lerp((sy - 24 - 1000) / SC, -440, los)], handR: los > 0.5 ? 'rust' : 'plat', voorR: true, kop: { look: 0.9, mond: 0.9, lookY: 0.3 * (1 - los), blink: T.knipper(u, 0.9) } });
  const K = kelly(t, { draai: -0.35, l: [lerp(-60, (sx - 760) / SC - 10, smooth(prog(u, 0.7, 1.05))), lerp(-405, (sy - 50 - Y) / SC, smooth(prog(u, 0.7, 1.05)))], handL: 'plat', r: [90, -405], handR: 'plat', kop: { look: u < 1.2 ? -0.9 : sl(u, [[1.6, -0.3], [1.8, 0.9, 'snel']]), lookY: u > 0.5 && u < 1.7 ? 0.9 : 0, liftR: 0.9 } });
  const st = g(V2.geldstapel(6), { x: sx, y: sy, s: 0.7 });
  return cam(kamer(t, { K, erop: st, voor: g(C, { x: 330, y: 1000, s: SC }) }), 1.45 + u * 0.05, 640 + u * 16, 510);
}
function tellen(t) { // hij telt briefjes uit voor de eerste in de rij
  const u = t - S.tel, n = u * 9, i = Math.floor(n), q = n % 1, hx = lerp(960, 1190, q < 0.5 ? smooth(q * 2) : smooth(2 - q * 2));
  const K = kelly(t, { draai: 0.45, l: [60, -420], handL: 'greep', vastL: g(V2.geldstapel(3), { x: 6, y: 10, s: 0.5 }), r: [(hx - 760) / SC * 0.78, -430], handR: 'greep', vastR: q < 0.5 ? g(V2.biljet(), { x: 24, y: -2, s: 0.45 }) : '', kop: { look: 0.7, lookY: 1 } });
  const bil = Array.from({ length: Math.min(6, i + 1) }, (_, k) => g(V2.biljet({ r: (V.rnd(k * 3) - 0.5) * 16 }), { x: 1215 + k * 7, y: 696 - k * 4, s: 0.5, sy: 0.6 })).join('');
  return cam(kamer(t, { K, erop: bil, voor: rijtje(t, (k) => (k ? {} : { l: [-150, -420], handL: 'open', kop: { lookY: 0.9, mond: 0.3 } })) }), 1.5, 1110, 520);
}
// Tien briefjes, en in zijn boekje twintig streepjes
const turf = (n) => Array.from({ length: 4 }, (_, k) => { const x = -150 + (k % 2) * 170, y = -84 + Math.floor(k / 2) * 150, m = Math.max(0, Math.min(5, n - k * 5)); return Array.from({ length: Math.min(4, Math.ceil(m)) }, (_, i) => { const e = Math.min(1, m - i); return line([[x + i * 30, y - 46], [x + i * 30 - 4, y - 46 + 92 * e]], 11, '#a82434'); }).join('') + (m > 4 ? line([[x - 20, y + 30], [lerp(x - 20, x + 112, m - 4), lerp(y + 30, y - 32, m - 4)]], 11, '#a82434') : ''); }).join('');
function boekje(t) {
  const u = t - S.blok, n = Math.min(20, Math.max(0, (u - 0.38) * 20)), k = Math.min(19, Math.floor(n)), gr = Math.floor(k / 5), i = k % 5, x = 1330 + (-150 + (gr % 2) * 170 + i * 30), y = 520 + (-84 + Math.floor(gr / 2) * 150) + ((n % 1) - 0.5) * 80, weg = easeIn(prog(u, 1.42, 1.7));
  let s = rect(-200, -200, 2320, 1480, '#5d7f6a') + f([[1200, -200], [2120, -200], [2120, 1280], [700, 1280]], '#4a6b58') + [0, 1, 2].map((q) => line([[-200, 160 + q * 380], [2120, 120 + q * 380]], 4, '#466452')).join('');
  s += Array.from({ length: 10 }, (_, q) => { const er = easeOut(prog(u, q * 0.035 - 0.1, q * 0.035 + 0.06)); return g(V2.biljet({ r: -6 + (q % 5) * 3 }), { x: 190 + (q % 5) * 124 - (1 - er) * 700, y: 360 + Math.floor(q / 5) * 300, s: 1.02 }); }).join('');
  s += f([[1110, 250], [1600, 250], [1600, 850], [1110, 850]], INK, 0.35) + p([[1090, 220], [1570, 220], [1570, 820], [1090, 820]], '#f2dc86', 9) + f([[1470, 225], [1565, 225], [1565, 815], [1400, 815]], '#cdb053') + rect(1094, 224, 472, 52, KW.rood) + [0, 1, 2, 3, 4, 5].map((q) => line([[1120, 350 + q * 80], [1540, 350 + q * 80]], 4, '#cdb053')).join('') + g(turf(n), { x: 1330, y: 520 });
  const px = lerp(x, 2200, weg), py = lerp(y, 900, weg);
  s += g(V.potlood({ kleur: 'rood' }), { x: px, y: py, s: 1.3 }) + g(P.losseArm({ wie: 'shannon', van: 40, hand: 'schrijf', lijn: 0.7 }).split(P.STOF.bruin[0]).join(P.STOF.zwart[0]).split(P.STOF.bruin[1]).join(P.STOF.zwart[1]).split(P.HUID.midden[0]).join(P.HUID.licht[0]).split(P.HUID.midden[1]).join(P.HUID.licht[1]), { x: px + 88, y: py - 100, s: 1.7 });
  return cam(s, 1.02 + u * 0.05, 960 + u * 30, 550);
}
function lang(t) { // hij staat op, en blijft opstaan, tot zijn hoofd de lamp raakt. De rij buigt achterover
  const op = sl(t, [[7.75, 0], [8.1, 0.45, 'snel'], [8.4, 0.45], [8.75, 1, 'snel']]), raak = 8.62, lamp = t > raak ? Math.exp(-(t - raak) * 0.55) * Math.sin((t - raak) * 3.6) * -24 : 0, ph = smooth(prog(t, 9.55, 9.9)), eis = hob(t, 10.35, 10.6) + hob(t, 10.65, 10.9);
  const K = kelly(t, { draai: 0.3, l: [-90, lerp(-405, -560, op)], handL: op < 0.5 ? 'plat' : 'rust', r: [lerp(90, 300, ph), lerp(lerp(-405, -560, op), -690 - eis * 24, ph)], handR: op < 0.5 ? 'plat' : ph > 0.4 ? 'open' : 'rust', hrR: ph * -20, kop: { look: sl(t, [[7.5, 0.4], [8.7, 0], [8.85, 0.8, 'snel']]), lookY: sl(t, [[7.6, 0.6], [8.0, 0]]) } }, op);
  const rij = rijtje(t, (i) => { const k = smooth(prog(t, 8.5 + i * 0.09, 8.75 + i * 0.09)); return { leun: k * (7 - i), ky: k * -8, kop: { look: -0.85, lookY: k * -0.9, wide: k > 0.5 && t < 10.2 ? 1 : 0.3 * k, brow: -0.9, open: k > 0.5 && t < 9.8 ? 0.25 : 0 }, ...(i === 0 && t > 10.2 ? { r: [40, -500], l: [lerp(-34, -190, smooth(prog(t, 10.2, 10.6))), lerp(-500, -560, smooth(prog(t, 10.2, 10.6)))], vastL: g(V2.biljet(), { x: -20, y: 0, s: 0.42 }) } : {}) }; });
  return cam(kamer(t, { K, voor: rij, lampR: lamp, kist: true }), sl(t, [[S.lang, 1.32], [8.1, 1.25], [8.8, 1.02], [S.park, 1.08]]), sl(t, [[S.lang, 880], [8.8, 1090], [S.park, 1120]]), sl(t, [[S.lang, 520], [8.8, 520], [S.park, 510]]));
}

// ==================== Scène 21: het parkje ====================
const lopen = (w, h, q, x, y, s, x0 = 0) => g(w({ houding: 'loop', draai: 0.75, fase: fase(x - x0, h, s), ...q }), { x, y, s });
function wandeling(t) { // drie man door het park; die in het midden had liever alleen gelopen
  const u = t - S.park, s = 0.66, x = 420 + u * 270, d = D2.decorPark({ t }), y = 1000, zw = Math.sin(t * 11);
  const praat = hob(t, 12.5, 13.5) + hob(t, 13.6, 14.6);
  const K = lopen(P.kelly, 520, { kop: { ...P.kauwen(t), look: 0.9, blink: T.knippert(t, 4) } }, x - 176, y, s), C = lopen((q) => Q.klant(0, q), 430, { l: [-130 - praat * 40, -470 - praat * 120], r: [130 + praat * 40, -470 - praat * 130 - zw * 8], handL: 'open', handR: 'open', kop: { look: sl(t, [[12.4, 0.5], [12.55, -0.9, 'snel'], [13.5, -0.9], [13.65, 0.9, 'snel']]), lookY: -0.4, brow: -1, wide: 0.3, mond: 0.5, blink: T.knippert(t, 1) } }, x, y + 8, s), Sh = lopen(P.shannon, 460, { vastR: g(P.sleutels(), { r: zw * 10 }), handR: 'greep', r: [150, -500], kop: { look: 0.9, blink: T.knippert(t, 7) } }, x + 184, y, s);
  return cam(d.achter + d.voor + K + Sh + C, 1.22, x + 40, 668);
}
function zakken(t) { // zijn zakken: leeg, en nog een keer leeg
  const u = t - S.zakken, d = D2.decorPark({ t }), y = 1000, s = 0.66, x = 1010, a = smooth(prog(u, 0.3, 0.55)), b = smooth(prog(u, 0.8, 1.05)), schud = hob(u, 1.3, 1.65), blad = smooth(prog(u, 1.55, 1.95));
  const zak = (z, k) => (k > 0.02 ? p([[z * 66, -424], [z * (92 + k * 14), -430], [z * (96 + k * 40), -424 + k * 74], [z * (70 + k * 20), -416 + k * 92]], '#f2ecdd', 5) + line([[z * 84, -412], [z * (92 + k * 18), -412 + k * 62]], 3.5, '#aba593') : '');
  const C = g(Q.klant(0, { draai: -0.1, l: [-146, lerp(-470, -452, a)], r: [146, lerp(-470, -452, b)], handL: a > 0.5 ? 'greep' : 'rust', handR: b > 0.5 ? 'greep' : 'rust', kr: Math.sin(u * 14) * 2 * schud, kop: { look: sl(u, [[0.3, -0.8], [0.7, -0.8], [0.9, 0.8, 'snel'], [1.3, 0.8], [1.5, -0.9, 'snel']]), lookY: -0.5, brow: -1, wide: 0.3, mond: -0.3, blink: T.knipper(u, 0.75, 1.45) } }) + zak(-1, a) + zak(1, b), { x, y: y + 8, s });
  const K = g(P.kelly({ draai: 0.45, l: [-10, -600], r: [70, -640], handL: 'plat', handR: 'greep', voorR: true, tussen: g(p([[-52, -66], [52, -66], [52, 66], [-52, 66]], '#f2dc86', 5) + rect(-50, -64, 100, 16, KW.rood) + [0, 1, 2].map((i) => line([[-36, -26 + i * 26], [34 - i * 9, -26 + i * 26]], 5, '#a82434')).join(''), { x: 30, y: -640, r: 6, s: 1 - blad }), kop: { ...P.kauwen(t), look: 0.8, lookY: blad > 0.5 ? 0 : sl(u, [[0.2, 1], [1.5, 1], [1.7, 0]]), blink: T.knipper(u, 1.1) } }), { x: x - 205, y, s });
  const Sh = g(P.shannon({ draai: -0.45, l: [lerp(-120, -212, blad), lerp(-470, -705, blad)], handL: 'plat', r: [140, -470], handR: 'greep', vastR: g(P.sleutels(), { r: Math.sin(t * 8) * 9 }), voorL: true, kop: { look: sl(u, [[1.2, -0.8], [1.9, -0.95]]), lookY: 0.3, brow: 0.5, blink: T.knipper(u, 0.5, 2.1) } }), { x: x + 205, y, s });
  return cam(d.achter + d.voor + K + C + Sh, 1.36 + u * 0.05, x, 622);
}
// Vast totaalbeeld: dit kader beweegt niet
const BX = D2.BOOM_A, VAST = [1.1, 960, 632];
const aanBoom = (q) => g(Q.klantBoom(q) + Q.touwAanBoom({ b: 168 }), { x: BX.x, y: BX.y, s: 0.62 });
const dame = (x, loopt, q = {}) => g(Q.dametje({ ...(loopt ? { houding: 'loop', draai: 0.7, fase: fase(x, 268, 0.78) } : { draai: 0.4 }), ...q }), { x, y: 988, s: 0.78 });
function boom(t) { // ze lopen weg; van links komt een dame met een hondje. Eén blafje
  const d = D2.decorPark({ t }), x = Math.min(560, -130 + (t - S.boom) * 265), loopt = x < 560, bl = hob(t, M.blaf - 0.02, M.blaf + 0.26), w = (t - S.boom) * 300;
  const weg = t < 20 ? lopen(P.kelly, 520, { kop: { ...P.kauwen(t), look: 0.9 } }, 1480 + w, 880, 0.56) + lopen(P.shannon, 460, { kop: { look: 0.9 } }, 1620 + w, 890, 0.56) : '';
  return cam(d.achter + aanBoom({ adem: Math.sin(t * 2), draai: t > 19 ? -0.3 : 0.3, kop: { look: sl(t, [[18.4, 0.9], [19.0, 0.9], [19.2, -0.9, 'snel']]), lookY: 0.3, brow: -0.8, blink: T.knipper(t, 18.9, 20.2) } }) + weg + d.voor + dame(x, loopt, { kop: { look: t > 20.35 ? 0.9 : 0.3, lookY: loopt ? 0.2 : -0.1, blink: T.knipper(t, 20.3) }, hondP: { blaf: bl, kijk: loopt ? 0 : 0.5, staart: t * 14 } }), ...VAST);
}
function dichtbij(t) { // ze kijkt, ze zet haar bril recht, ze kijkt naar het hondje. Het hondje gaat zitten
  const u = t - S.dame, d = D2.decorPark({ t }), bril = sl(u, [[0.25, 0], [0.5, 1, 'snel'], [0.85, 1], [1.1, 0]]), zit = smooth(prog(u, 1.15, 1.4));
  const m = P.maat(Q.dametje, { leun: 5, draai: 0.4 });
  return cam(d.achter + d.voor + dame(560, false, { l: [lerp(-96, m.x - 62, bril), lerp(-300, m.oog + 28, bril)], handL: bril > 0.3 ? 'greep' : 'rust', voorL: bril > 0.3, ky: bril * -3, kop: { look: sl(u, [[1.05, 0.9], [1.2, 0.5, 'snel'], [1.55, 0.5], [1.65, 0.9, 'snel']]), lookY: sl(u, [[1.05, 0], [1.2, 1, 'snel'], [1.55, 1], [1.65, 0, 'snel']]), liftL: bril * 0.8, liftR: bril * 0.8, mond: 0.2, blink: T.knipper(u, 0.2, 1.1) }, hondP: { kijk: sl(u, [[0.9, 0.5], [1.1, 1.3], [1.5, 0.3]]), zit, staart: u * 12 } }), 1.5 + u * 0.05, 690, 727 - u * 2);
}
function door(t) { // en ze loopt door. Het hondje kijkt nog één keer om
  const u = t - S.door, d = D2.decorPark({ t }), x = 800 + u * 265, om = hob(u, 1.5, 2.3);
  return cam(d.achter + aanBoom({ adem: Math.sin(t * 2), draai: lerp(-0.3, 0.4, smooth(prog(u, 0.9, 1.9))), kop: { look: sl(u, [[0.6, -0.9], [1.9, 0.9]]), lookY: 0.5, brow: -0.9, mond: -0.5, blink: T.knipper(u, 0.5, 2.5) } }) + d.voor + dame(x, true, { kop: { look: sl(u, [[1.0, 0.5], [1.15, 0.9, 'snel']]), mond: 0.3, blink: T.knipper(u, 1.1) }, hondP: { kijk: om * 1.2, staart: t * 14 } }), ...VAST);
}

// ==================== Scène 22: de vakbond ====================
const bond = (t, { lijst, midden = '', voor = '', baasP, dx = 620, dy = Y, s = 0.86, staat = false } = {}) => {
  const d = D2.decorL({ soort: 'vakbond', lijst }), fig = baasP ? { benen: false, adem: Math.sin(t * 1.8), ...(staat ? {} : { houding: 'zit', zitH: 290 }), ...baasP } : null;
  return d.achter + midden + (fig ? g(Q.vakbondsbaas(fig), { x: dx, y: dy, s }) : '') + d.tafel + (fig && !staat ? g(Q.vakbondsbaas({ ...fig, tussen: '', deel: 'voor', rand: (590 - dy) / s }), { x: dx, y: dy, s }) : '') + voor;
};
function bondA(t) { // van de filmposter naar de baas, die tevreden op zijn tafel trommelt
  const u = t - S.bond, tr = (z) => Math.max(0, Math.sin(t * 13 + z)) * -12;
  return cam(bond(t, { lijst: V2.ledenlijst({ L: 800, vol: false }), baasP: { l: [-90, -412 + tr(0)], r: [90, -412 + tr(3)], handL: 'plat', handR: 'plat', hrL: -38, hrR: 38, kr: Math.sin(t * 6) * 2, kop: { mond: 1, look: 0.5, lid: 0.3, blink: T.knipper(u, 1.1) } } }), sl(u, [[0, 2.5], [0.35, 2.4], [1.5, 1.5]]), sl(u, [[0, 830], [0.35, 820], [1.5, 690]]), sl(u, [[0, 300], [0.35, 300], [1.5, 480]]));
}
// Filmset op straat: vrachtwagen, lamp, camera, en vier man voor één klapstoel
const wagen = () => [180, 720].map((x) => ell(x, 0, 58, 58, '#1d1a26', 7) + ell(x, 0, 26, 26, KW.staal, 5)).join('') + p([[0, -420], [610, -420], [610, -40], [0, -40]], '#35618a', 8) + f([[440, -416], [606, -416], [606, -44], [380, -44]], '#1c3552') + [90, 190, 290, 390, 490].map((x) => line([[x, -412], [x, -48]], 4, '#24466a')).join('') + p([[610, -300], [760, -300], [820, -180], [840, -40], [610, -40]], '#d9b36a', 8) + p([[640, -272], [744, -272], [788, -180], [640, -180]], '#a9c8d0', 6) + f([[770, -176], [816, -176], [834, -44], [750, -44]], '#a07a38');
const filmlamp = (aan) => line([[0, -330], [-70, 0]], 15) + line([[0, -330], [70, 0]], 15) + line([[0, -330], [0, -10]], 15) + line([[0, -330], [-70, 0]], 6, KW.staal) + line([[0, -330], [70, 0]], 6, KW.staalS) + g(p([[-64, -58], [40, -58], [40, 58], [-64, 58]], '#2b2836', 7) + p([[-64, -62], [-96, -84], [-96, 84], [-64, 62]], aan ? '#fff6cf' : '#6b6878', 6) + line([[-30, -40], [-30, 40]], 4, '#4a4658') + line([[0, -40], [0, 40]], 4, '#4a4658'), { y: -370, r: -24 });
const filmcamera = () => line([[0, -260], [-60, 0]], 14) + line([[0, -260], [60, 0]], 14) + line([[0, -260], [-60, 0]], 6, KW.hout) + line([[0, -260], [60, 0]], 6, KW.houtS) + p([[-60, -350], [70, -350], [70, -250], [-60, -250]], '#3b3744', 7) + f([[20, -346], [66, -346], [66, -254], [10, -254]], '#1d1a26') + p([[-60, -330], [-104, -344], [-104, -262], [-60, -274]], '#4a5268', 6) + [-26, 42].map((x) => ell(x, -386, 38, 38, '#3b3744', 7) + ell(x, -386, 12, 12, KW.staal, 4)).join('');
const SJOUWER = [{ haar: 'bruin', kapsel: 'mat', snor: 'hang', huid: 'licht', hoed: 'klep' }, { haar: 'zwart', kapsel: 'kort', huid: 'midden', stoppels: true }, { haar: 'rood', kapsel: 'krullen', huid: 'roze' }, { haar: 'grijs', kapsel: 'kaal', huid: 'donker', snor: 'borstel' }];
const sjouwer = (i, q) => P.figuur({ bouw: 'gewoon', dracht: 'windjack', jas: 'petrol', streep: P.STOF.mosterd, onder: 'wit', broek: 'spijker', w: 63, kin: 40, ...SJOUWER[i], ...q });
const PLEKKEN = [[-272, 0], [-150, -26], [150, -26], [272, 0]];
function set(t, mx, op, { loopt, aan = false, klaar = 0 }) {
  const d = D.decorA({ licht: 'middag', t, klok: [10, 10] }), s = 0.56, y = 1000, stoelY = lerp(y - 4, y - 118, op), wip = loopt ? Math.abs(Math.sin(fase(mx, 430, s) * Math.PI * 2)) * -7 : 0;
  const man = ([dx, dy], i) => { const z = dx < 0 ? 1 : -1, hx = (dx < 0 ? -52 : 52) - dx, hy = stoelY - 130 + wip, r1 = [(hx / s) * 0.9, (hy - y - dy) / s], r2 = [r1[0] - z * 50, r1[1] + 34], veeg = klaar > 0 && i % 2 === 0 ? smooth(prog(klaar, 0.1 + i * 0.1, 0.45 + i * 0.1)) : 0, m = -690 - 110;
    const vrij = klaar > 0 ? { l: [-118, -450], r: [lerp(118, 46, veeg), lerp(-450, m, veeg)], handR: veeg > 0.3 ? 'plat' : 'rust', voorR: veeg > 0.3, draai: z * 0.3 } : { l: z > 0 ? r2 : r1, r: z > 0 ? r1 : r2, handL: 'greep', handR: 'greep', draai: 0.7 };
    return g(sjouwer(i, { ...(loopt ? { houding: 'loop', fase: fase(mx, 430, s) } : {}), ...vrij, kop: { look: klaar > 0 ? z * 0.6 : 0.7, lookY: klaar > 0 ? 0.6 : 0, brow: klaar > 0 ? -0.1 : 0.5, mond: klaar > 0.3 ? 0.9 : -0.4, blink: T.knippert(t, i * 2) } }), { x: mx + dx, y: y + dy, s }); };
  const stoel = g(V2.klapstoel(), { x: mx, y: stoelY + wip, s: 0.62 });
  const kegel = aan ? f([[1515, 760], [1535, 850], [1300, 1010], [960, 1010]], '#fff2b8', 0.6) + ell(1120, 1002, 215, 24, '#fff2b8') : '';
  return d.achter + g(wagen(), { x: -120, y: 925, s: 0.95 }) + kegel + [1, 2].map((i) => man(PLEKKEN[i], i)).join('') + stoel + [0, 3].map((i) => man(PLEKKEN[i], i)).join('') + g(filmlamp(aan), { x: 1590, y: 1010, s: 0.72 }) + g(filmcamera(), { x: 1800, y: 1020, s: 0.72 }) + d.voor;
}
function film(t) { const u = t - S.film, x = 420 + u * 200; return cam(set(t, x, 1, { loopt: true }), sl(u, [[0, 1.12], [3, 1.3]]), sl(u, [[0, 800], [3, 1020]]), sl(u, [[0, 640], [3, 680]])); }
function film2(t) { // met z'n vieren neergezet. Zweet van het voorhoofd, lamp erop
  const u = t - S.film2, op = 1 - smooth(prog(u, 0.1, 0.5)), aan = u > 1.35;
  return cam(set(t, 1120, op, { loopt: false, aan, klaar: Math.max(0, u - 0.6) }), 1.42 + u * 0.05, 1215, 735);
}
// De aspirant: dezelfde stoel, steeds later
function wachten(t) {
  const u = t - S.wacht, i = Math.min(2, Math.floor(u / 1.06)), v = u - i * 1.06, kn = hob(v, 0.55, 0.85), blad = ['#fbf4e2', '#efe0b4', '#d9bd7e'][i];
  const wie = [{ haar: 'bruin', kapsel: 'kort', mond: 0.6 }, { haar: 'bruin', kapsel: 'mat', snor: 'hang', stoppels: true, mond: -0.2, lid: 0.3 }, { haar: 'grijs', kapsel: 'sliert', snor: 'hang', bril: true, lijnen: true, stoppels: true, mond: -0.5, lid: 0.5 }][i];
  const form = p([[-46, -58], [46, -58], [46, 58], [-46, 58]], blad, 5) + [0, 1, 2, 3].map((q) => line([[-30, -34 + q * 22], [30 - (q % 2) * 14, -34 + q * 22]], 4, '#8d7a62')).join('');
  const man = P.figuur({ bouw: 'gewoon', dracht: 'overhemd', jas: 'mosterd', broek: 'bruin', huid: 'licht', w: 58, kin: 34, neus: 1.1, ...wie, houding: 'zit', zitH: 205, draai: -0.2, adem: Math.sin(t * 2), l: [-56, -370], r: [50, -370], handL: 'greep', handR: 'greep', tussen: '', ky: i === 2 ? 14 + kn * 8 : 0, kr: i === 2 ? 6 : 0, kop: { look: [-0.8, sl(v, [[0.3, -0.7], [0.45, 0.6, 'snel']]), -0.5][i], lookY: i === 2 ? 0.6 : 0, blink: i === 2 ? (v > 0.5 ? 1 : 0) : T.knipper(v, 0.3, 0.7) } });
  const plant = i ? g(V2.plantje(), { x: 1760, y: 370, s: [0.8, 1, 1.25][i] }) : '';
  const web = i === 2 ? g(V2.spinnenweb({ R: 150 }), { x: 1632, y: 372, sx: -1 }) : '';
  const svg = bond(t, { lijst: V2.ledenlijst({ L: 800, vol: false }), midden: plant + web + g(V2.stoel(), { x: 1480, y: 985, s: 0.86 }) + g(man, { x: 1480, y: 1000, s: 0.86 }) + g(form, { x: 1478, y: 664, r: i * 4, s: 0.9 }) });
  return cam(svg + (i ? rect(-500, -500, 3000, 2200, i === 1 ? '#c98a3c' : '#2a3a78', i === 1 ? 0.1 : 0.2) : '') + (v < 0.08 && i ? rect(-500, -500, 3000, 2200, '#fff4dc', 0.55) : ''), 1.38 + v * 0.05, 1470, 505);
}
const stok = (x1, y1, x2, y2) => line([[x1, y1], [x2, y2]], 15) + line([[x1, y1], [x2, y2]], 7, KW.hout);
function vol(t) { // de baas tikt op FULL. Jimmy's blik gaat langs de hele lijst, tot op de vloer
  const u = t - S.vol, op = smooth(prog(u, 1.5, 1.95)), tik = hob(u, 2.3, 2.5) + hob(u, 2.6, 2.8), bx = 845, hx = lerp(960, 975, op), hy = lerp(560, 390, op);
  const ein = [lerp(1020, 1030 + tik * 14, op), lerp(360, 158, op)];
  const B = { draai: 0.35, r: [(hx - bx) / 0.86, (hy - 985) / 0.86], handR: 'greep', voorR: true, l: [-70, -440], handL: 'plat', kop: { look: u < 2 ? 0.9 : sl(u, [[2.9, 0.5], [3.05, 0.95, 'snel']]), lookY: u > 1.9 && u < 2.9 ? -0.8 : 0, mond: 0.9, lid: 0.25, blink: T.knipper(u, 0.7, 2.95) } };
  const C = g(P.coonan({ draai: -0.45, adem: Math.sin(t * 2), kop: { look: -0.9, lookY: sl(u, [[1.6, 0], [1.9, -1, 'snel'], [2.45, -1], [3.1, 1]]), mond: sl(u, [[2.3, 0.9], [2.7, -0.2]]), blink: T.knipper(u, 1.0, 3.15) }, ky: sl(u, [[2.5, 0], [3.1, 14]]) }), { x: 1500, y: 1000, s: 0.86 });
  return cam(bond(t, { baasP: B, staat: true, dx: bx, dy: 985, voor: stok(hx + 4, hy + 30, ...ein) + C }), 1.2 + u * 0.03, 1150, 520);
}
// Potlood met gum, vastgehouden in het midden. r 0 = gum onder, 180 = gum boven
const pot = (r) => g(g(V2.potloodgum(), { x: -74, y: 119 }), { r });
function idee(t) { // een idee: het potlood komt omhoog en draait om
  const u = t - S.idee, op = smooth(prog(u, 0.15, 0.55)), om = sl(u, [[0.85, 180], [1.25, 0, 'snel']]), lach = smooth(prog(u, 1.15, 1.45));
  const q = { draai: -0.25, adem: Math.sin(t * 2), r: [lerp(130, 176, op), lerp(-420, -640, op)], handR: 'greep', voorR: true, vastR: pot(om), kop: { look: sl(u, [[0.3, -0.9], [0.5, 0.7, 'snel'], [1.25, 0.7], [1.4, -0.9, 'snel']]), lookY: u > 0.4 && u < 1.3 ? 0.2 : 0, mond: lerp(-0.2, 1, lach), liftL: lach * 0.7, blink: T.knipper(u, 0.35, 1.3) } };
  return cam(bond(t, { voor: g(P.coonan(q), { x: 1500, y: 1000, s: 0.86 }) }), 1.95 + u * 0.06, 1530, 430);
}
function reus(t) { // de uitvoerder schuift achter hem het beeld in. De baas krimpt
  const u = t - S.reus, k = smooth(prog(u, 0.15, 1.15)), x = lerp(2240, 1725, k), kr = smooth(prog(u, 0.9, 1.5));
  const mc = k < 1 ? { houding: 'loop', draai: -0.75, fase: fase(2240 - x, 474, 0.8) } : { draai: -0.4, ...Q.H.over(Q.mcelroy, { draai: -0.4 }) };
  const reusSvg = g(Q.mcelroy({ ...mc, kop: { look: -0.9, lookY: 0.3, brow: 0.9, blink: T.knipper(u, 1.5) } }), { x, y: 1000, s: 0.8 });
  const B = { draai: 0.3, ky: kr * 26, leun: kr * -4, l: [-60, -430], handL: 'plat', r: [110, lerp(-430, -560, kr)], handR: kr > 0.4 ? 'greep' : 'plat', kop: { look: sl(u, [[0.5, 0.9], [1.5, 0.95]]), lookY: sl(u, [[0.5, 0], [0.9, -0.9, 'snel'], [1.6, -0.9], [1.75, 0, 'snel']]), wide: kr, lid: 0, brow: -0.9 * kr, mond: lerp(0.5, -0.8, kr), open: kr * 0.2, blink: T.knipper(u, 0.5, 1.7) } };
  const C = g(P.coonan({ draai: -0.4, r: [150, -610], handR: 'greep', voorR: true, vastR: pot(Math.sin(t * 5) * 7), kop: { look: -0.9, mond: 1, blink: T.knipper(u, 0.8) } }), { x: 1440, y: 1000, s: 0.86 });
  return cam(bond(t, { baasP: B, staat: true, dx: 845, dy: 985 + kr * 26, midden: reusSvg, voor: C }), 1.14 + u * 0.05, 1230, 520);
}
function gum(t) { // de gum boven de eerste naam. Een halve naam weg, en dan hangt hij al boven de volgende
  const u = t - S.gum, L = D2.LIJST_L, komt = smooth(prog(u, 0.25, 0.95)), weg = smooth(prog(t, M.gum, M.gum + 0.72)), wrijf = t > M.gum && t < M.gum + 0.74 ? Math.sin((t - M.gum) * Math.PI * 2 / 0.17) * 9 : 0, door2 = smooth(prog(t, 47.42, 47.75)), zweef = t < M.gum - 0.12 ? Math.sin(t * 3) * 3 - 24 : lerp(-24, 0, smooth(prog(t, M.gum - 0.12, M.gum)));
  const gx = lerp(lerp(1420, L.x - 96, komt), L.x - 24, weg * 1) + wrijf - door2 * 66, gy = lerp(330, L.y + 118 + zweef, komt) + door2 * 12 + hob(t, 47.35, 47.75) * -26;
  const B = { draai: 0.45, ky: 26 + hob(t, 47.5, 47.85) * 8, leun: -2, l: [-60, -430], r: [100, -430], kop: { look: 0.95, lookY: sl(t, [[44.4, 0], [45.1, 0.1]]), wide: 1, lid: 0, brow: -0.9, mond: -0.8, open: t > M.gum ? 0.3 : 0.1, blink: T.knipper(t, 45.6, 47.4) } };
  const hand = [gx + 74, gy - 119];
  const erop = g(V2.potloodgum(), { x: gx, y: gy }) + g(P.losseArm({ wie: 'coonan', van: 14, hand: 'greep', lijn: 0.9 }), { x: hand[0] + 6, y: hand[1] + 6, s: 1.05 });
  const k = 2.0 + u * 0.05;
  return cam(bond(t, { lijst: V2.ledenlijst({ L: 800, gum: weg * 0.55 }), baasP: B, staat: true, dx: 800, dy: 1011, voor: erop }), k, 1060, 330);
}

const SHOTS = [[S.baas, kist], [S.tel, baas], [S.blok, tellen], [S.lang, boekje], [S.park, lang], [S.zakken, wandeling], [S.boom, zakken], [S.dame, boom], [S.door, dichtbij], [S.bond, door], [S.film, bondA], [S.film2, film], [S.wacht, film2], [S.vol, wachten], [S.idee, vol], [S.reus, idee], [S.gum, reus], [Infinity, gum]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
