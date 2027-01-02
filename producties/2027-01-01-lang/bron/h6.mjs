// Hoofdstuk 6: MAY. Scène 15 het kasboek (0 - 19.6), 16 Queens (19.6 - 29.72), 17 de rechtszaal (29.72 - eind).
// Geen geweld en geen lichaam: alleen een lege stoel en een hoed. Wat niet bewezen is, blijft een schaduw op een muur.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[5];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  stein: 5.42, geld: 8.05, uit: 11.85, aan: 15.3, dossier: 16.6,
  queens: 19.6, paal: 25.4, hoed: 28.3,
  zaal: 29.72, hamer: 33.0, klop: 33.9, deur: 34.3, schaduw: 39.1, tafel: 43.95,
};

// ==================== Scène 15: het kasboek ====================
const arm = (o, x, y, s = 1.5) => g(P.losseArm({ lijn: 0.8, ...o }), { x, y, s });
// Zijn armen van boven, als silhouet; de rechterhand schrijft
const mouw = (sx, sy, hx, hy, k) => { const ex = (sx + hx) / 2 + k * 70, ey = (sy + hy) / 2 - 10, L = [[sx, sy], [ex, ey], [hx, hy]]; return line(L, 96, INK) + line(L, 84, '#1d1526') + ell(hx, hy + 8, 40, 46, '#4a3a44', 6) + line([[hx - 14, hy + 30], [hx - 12, hy + 50]], 5) + line([[hx + 8, hy + 32], [hx + 10, hy + 52]], 5); };
const stapel = (x, y, n = 4, r = 0) => g(V2.geldstapel(n), { x, y, r, s: 1.05 });
function boek(t) {
  const licht = t >= M.uit && t < M.aan ? 0.02 + 0.05 * hob(t, 12.2, 14.9) : 1, man = t < M.uit, zw = t > M.uit ? Math.exp(-Math.max(0, t - M.aan) * 0.9) * Math.sin(t * 2.4) * 16 : 0;
  const naamK = clamp(prog(t, 9.75, 10.75)), d = D2.decorKasboek({ aan: licht, man, k: 0, zwaai: zw });
  let s = d.achter + d.tafel;
  // het boek zonder de vaste armen: die van ons schrijven
  const open = g(V2.kasboek({ naam: 'COONAN', k: t < 9.7 ? 0 : naamK }), { x: 960, y: 640 }), T2 = (q) => V2.tint(q, '#4a4a80', 1 - licht * 0.9);
  s += T2(open + g(ell(0, 0, 54, 54, '#e6ddc8', 6) + ell(0, 0, 36, 36, '#f4ead2', 4) + ell(0, 0, 28, 28, '#4a2a1c') + V.blok(34, -8, 32, 16, '#f4ead2', 5), { x: 1560, y: 420 }));
  if (t >= M.geld && t < M.uit) { // drie handen halen geld op; de laatste neemt twee stapels
    const pak = (a, b, van, doel, weg, o, n) => { const k = easeOut(prog(t, a, a + 0.4)), w = easeIn(prog(t, b, b + 0.45)), x = lerp(lerp(weg[0], doel[0], k), weg[0], w), y = lerp(lerp(weg[1], doel[1], k), weg[1], w); return (w > 0 ? stapel(x, y + 8, n) : stapel(doel[0], doel[1] + 8, n)) + (k > 0 && w < 1 ? arm({ hand: 'greep', van, ...o }, x, y - 4, 1.5) : ''); };
    s += pak(8.35, 8.85, 180, [370, 470], [-260, 470], { wie: 'plakker' }, 3) + pak(8.85, 9.35, 10, [1560, 600], [2240, 620], { wie: 'getuige1' }, 3) + pak(9.85, 10.55, 172, [380, 760], [-280, 790], { wie: 'coonan' }, 7);
  }
  if (man) { const sch = t > 9.6 && t < 10.9, pen = sch ? [1006 + naamK * 236, 838 + Math.sin(t * 24) * 7] : [1060 + ((t * 70) % 200), 470 + Math.floor(t / 1.4) % 5 * 32 + Math.sin(t * 21) * 5], h = [pen[0] + 52, pen[1] - 66]; s += mouw(770, 170, 640, 420 + Math.sin(t * 1.3) * 8, -1) + g(V.potlood({ kleur: sch ? 'rood' : 'bruin' }), { x: pen[0], y: pen[1], s: 0.72 }) + mouw(1160, 170, h[0], h[1], 1); }
  // Het gerechtsdossier gaat dicht over het boek
  if (t > M.dossier) { const k = easeOut(prog(t, M.dossier, M.dossier + 0.75)), weg = easeIn(prog(t, 18.35, 18.95)), x = lerp(2300, 975, k), strik = smooth(prog(t, 17.55, 18.0)); s += g(map(strik), { x, y: 640, r: lerp(7, -1.5, k) }) + arm({ wie: 'pak', van: 12, hand: 'plat' }, x + 400 + weg * 900, 690 + weg * 120 - hob(t, 17.45, 18.1) * 50, 1.8); }
  s += d.voor + (licht < 0.5 ? rect(-400, -400, 2720, 1900, INK, 0.45) : '');
  return cam(s, sl(t, [[0, 1.12], [M.stein, 1.2], [M.geld, 1.0], [9.6, 1.0], [10.5, 1.28], [M.uit, 1.34], [M.aan, 1.44], [M.aan + 0.01, 1.3, 'vast'], [16.5, 1.34], [17.3, 1.06], [M.queens, 1.14]]), sl(t, [[0, 960], [10.1, 960], [10.9, 1060], [M.aan, 1060], [M.aan + 0.01, 960, 'vast']]), sl(t, [[0, 560], [9.6, 540], [10.5, 680], [M.uit, 690], [M.aan, 700], [M.aan + 0.01, 372, 'vast'], [16.5, 380], [17.3, 540], [M.queens, 560]]));
}
const map = (k) => f(V2.q4(-470, -320, 980, 690), INK, 0.4) + p([[-500, -340], [-300, -340], [-270, -392], [-40, -392], [-10, -340], [500, -340], [500, 340], [-500, 340]], '#c49a50', 9) + p(V2.q4(-500, -326, 1000, 666), '#d9b36a', 9) + f([[250, -322], [496, -322], [496, 336], [120, 336]], '#a07a38') + [0, 1, 2].map((i) => line([[-170, -150 + i * 26], [170 - i * 60, -150 + i * 26]], 7, '#8d7a62')).join('') +
  (k > 0.02 ? line([[lerp(0, -496, k), 60], [lerp(0, 496, k), 60]], 22) + line([[lerp(0, -496, k), 60], [lerp(0, 496, k), 60]], 11, KW.rood) + (k > 0.9 ? p([[0, 60], [-70, 20], [-84, 62], [-62, 96]], KW.rood, 6) + p([[0, 60], [70, 20], [84, 62], [62, 96]], KW.roodS, 6) + ell(0, 60, 17, 17, KW.rood, 6) : '') : '');
// Ruby Stein: alleen een silhouet achter zijn tafel
function stein(t) {
  const u = t - M.stein, tel = u * 3.2, i = Math.floor(tel), k = smooth(tel % 1), d = D2.decorH({ t, stoelen: [960] });
  const lam = g(V.hanglamp({ L: 230, aan: 1 }), { x: 960, y: -165 }) + D.gloed(960, 150, 560, 'warm', 0.5);
  const hx = lerp(-112, 118, k), fig = Q.schim(Q.geldschieter({ houding: 'zit', zitH: 290, l: [-150, -400], r: [hx, -410 - Math.sin(k * Math.PI) * 44], handL: 'plat', handR: 'plat', kr: Math.sin(tel * Math.PI) * 1.5, ky: 6 }), { rand: '#a8765a' });
  const geld = (x, n) => g(V2.geldstapel(n), { x, y: 708, s: 0.8 });
  return cam(V2.tint(d.achter, '#6a5a78', 0.7) + lam + g(fig, { x: 960, y: 1010, s: 0.92 }) + d.tafel + geld(810, Math.max(1, 9 - i)) + geld(1110, 1 + i) + g(V2.kasboek({ k: 0 }), { x: 480, y: 696, s: 0.42, sy: 0.16 }) + (k < 0.95 ? g(V2.biljet(), { x: 960 + hx * 0.92 + 8, y: 640 - Math.sin(k * Math.PI) * 40, s: 0.66, r: lerp(-8, 8, k) }) : ''), 1.28 + u * 0.05, 960, 500);
}

// ==================== Scène 16: Queens ====================
const HOEDMAN = { hoed: 'vilt' };
// Het raam van huis 1 met zijn gezin; dicht 0..1: de gordijnen
const ruit = (wuif, dicht) => `<svg x="462" y="530" width="140" height="150" viewBox="0 0 140 150">${g(P.silhouet(P.figuur({ bouw: 'vrouw', dracht: 'jurk', kapsel: 'golf', benen: false, r: [140, -720 + wuif], handR: 'open' }), '#4a2436'), { x: 48, y: 290, s: 0.24 })}${g(P.silhouet(P.kind(3, { hoed: undefined, benen: false, l: [-100, -420 - wuif], handL: 'open' }), '#4a2436'), { x: 104, y: 222, s: 0.24 })}${dicht > 0 ? rect(0, 0, 70 * dicht, 150, '#d98a5a') + rect(140 - 70 * dicht, 0, 70, 150, '#c9774c') + line([[70 * dicht, 0], [70 * dicht, 150]], 3) + line([[140 - 70 * dicht, 0], [140 - 70 * dicht, 150]], 3) : ''}</svg>` + line([[532, 530], [532, 680]], 5) + line([[462, 605], [602, 605]], 5) + line([[462, 530], [602, 530], [602, 680], [462, 680], [462, 530]], 5);
function queens(t) { // Hij neemt afscheid bij het raam, kijkt om zich heen en loopt naar zijn auto, het beeld uit
  const u = t - M.queens, d = D2.decorWijk({ t }), s = 0.44, a = 22.0, loopt = t > a, fase = Math.max(0, t - a) * 1.25, x = 730 + P.STAP * (490 / 430) * s * fase;
  const zwaai = sl(t, [[19.9, 0], [20.2, 1, 'snel'], [21.2, 1], [21.5, 0]]), kijk = sl(t, [[20.9, -0.8], [21.3, -0.8], [21.55, 0.9, 'snel'], [22.1, 0.9]]);
  // het raam van huis 1: x 462-602, y 530-680. Twee hoofden zwaaien terug
  const wuif = Math.sin(t * 9) * 12 * (t < 22.6 ? 1 : 0), dicht = smooth(prog(t, 22.9, 23.6));
  const man = loopt ? g(P.spillane({ ...HOEDMAN, houding: 'loop', draai: 0.8, fase, kop: { look: 0.8, blink: T.knipper(t, 23.4) } }), { x, y: 922, s }) : g(P.spillane({ ...HOEDMAN, draai: sl(t, [[21.3, -0.5], [21.55, 0.5, 'snel'], [22.1, 0.5]]), l: [lerp(-120, -165, zwaai), lerp(-450, -850 + Math.sin(t * 9) * 16 * zwaai, zwaai)], handL: zwaai > 0.3 ? 'open' : 'rust', r: t > 21.6 ? [60, -600] : [122, -450], handR: t > 21.6 ? 'plat' : 'rust', kop: { look: kijk, mond: t < 21.4 ? 0.9 : -0.2, brow: t > 21.5 ? 0.3 : 0, blink: T.knipper(t, 20.7, 22.15) } }), { x: 730, y: 922, s });
  const auto = V2.tint(g(V.auto({ kleur: 'blauw' }), { x: 1760, y: 1010, s: 1.05 }), '#8a7ab4', 0.72);
  return cam(d.achter + ruit(wuif, dicht) + man + auto + d.voor, sl(t, [[M.queens, 1.95], [21.8, 2.0], [22.9, 1.4], [M.paal, 1.38]]), sl(t, [[M.queens, 620], [21.8, 640], [22.9, 850], [M.paal, 880]]), sl(t, [[M.queens, 690], [21.8, 690], [22.9, 620], [M.paal, 610]]));
}
function paal(t) { // Stilstaand. Het licht flakkert; daarna rolt alleen de hoed het beeld in
  const fl = t < 26.7 ? 1 : t < 26.82 ? 0.2 : t < 27.0 ? 1 : t < 27.06 ? 0.3 : t < 27.5 ? 0.9 : t < 27.62 ? 0.1 : t < 27.74 ? 0.7 : t < 28.0 ? 0.15 : 0.75, d = D2.decorWijk({ t, lamp: fl });
  const k = prog(t, M.hoed, 29.3), x = lerp(1560, 1010, easeOut(k) * 0.6 + k * 0.4), plat = sl(t, [[29.2, 0], [29.42, 0.72], [29.54, 0.62], [29.64, 0.7]]), sc = 0.36, rol = -((1560 - x) / (110 * sc)) * 57.3;
  const hoed = t >= M.hoed ? ell(x, 924, 44, 7, INK).replace('/>', ' fill-opacity="0.4"/>') + g(V2.rolhoed({ rol, plat }), { x, y: 925, s: sc }) : '';
  return cam(d.achter + ruit(0, 1) + hoed + d.voor, 1.46, 1050, 612);
}

// ==================== Scène 17: de rechtszaal ====================
const rechter = (t, e = {}) => P.figuur({ bouw: 'vrouw', dracht: 'toga', jas: 'zwart', onder: 'wit', huid: 'midden', haar: 'grijs', kapsel: 'rol', bril: 'half', w: 56, kin: 31, lippen: true, benen: false, kop: { look: 0.5, blink: T.knippert(t, 5) }, ...e });
function zaal(t) { // Hij wacht op de uitspraak. De teller staat nog op 1
  const u = t - M.zaal, d = D.decorD({ teller: 1 }), slik = hob(t, 31.9, 32.3), das = sl(t, [[30.6, 0], [30.95, 1], [31.7, 1], [32.0, 0]]), blad = Math.sin(t * 3) * 6;
  const r = g(rechter(t, { l: [-90, -470], r: [90, -470 + blad], handL: 'greep', handR: 'greep', tussen: p([[-76, -540 + blad * 0.3], [76, -546 + blad], [84, -430 + blad], [-82, -424]], KW.creme, 5) + [0, 1, 2].map((i) => line([[-54, -512 + i * 24], [50 - i * 14, -514 + i * 24 + blad * 0.6]], 4, '#8d7a62')).join(''), kop: { look: t > 32.2 ? 0.9 : 0, lookY: t > 32.2 ? 0.2 : 1, blink: T.knipper(t, 31.2, 32.15) } }), { x: 660, y: 830, s: 0.66 });
  const man = g(Q.featherstonePak({ draai: -0.35, r: [lerp(128, 40, das), lerp(-450, -705, das)], handR: das > 0.5 ? 'greep' : 'rust', kr: das * -3, ky: slik * 8, kop: { look: -0.7, lookY: 0.1, brow: -0.7, blink: T.knipper(t, 30.4, 31.5, 32.6) } }), { x: 1215, y: 1000, s: 0.8 });
  return cam(d.achter + r + d.balie + man, sl(u, [[0, 1.05], [3.28, 1.22]]), sl(u, [[0, 1000], [3.28, 1080]]), sl(u, [[0, 540], [3.28, 490]]));
}
const hamer = () => p([[-12, 0], [12, 0], [14, 330], [-14, 330]], KW.hout, 8) + f([[3, 4], [9, 4], [11, 326], [3, 326]], KW.houtS) + p([[-130, -72], [130, -72], [130, 72], [-130, 72]], '#8a5436', 9) + f([[-126, 22], [126, 22], [126, 68], [-126, 68]], '#4f2a20') + [-1, 1].map((z) => p([[z * 130, -84], [z * 92, -84], [z * 92, 84], [z * 130, 84]], KW.goud, 7)).join('');
const TOGA = (svg) => svg.split(P.STOF.marine[0]).join(P.STOF.zwart[0]).split(P.STOF.marine[1]).join(P.STOF.zwart[1]);
function klap(t) {
  const na = t > M.klop ? Math.exp(-(t - M.klop) * 9) * 9 : 0, r = sl(t, [[M.hamer, -6], [33.35, -8], [33.72, 30], [M.klop, -2], [34.0, 5], [34.15, 2]]), rr = t > 33.72 && t < M.klop ? lerp(30, -2, easeIn(prog(t, 33.72, M.klop))) : r, [dx, dy] = T.schok(t, M.klop, 9);
  const d = D.decorD({}), hnd = [1290, 560];
  let s = T.camera(d.achter, { z: 1.9, cx: 760, cy: 380, naarX: 960, naarY: 330 }) + rect(-100, 730, 2120, 500, '#b4713f') + line([[-100, 730], [2020, 730]], 9) + rect(-100, 735, 2120, 24, '#d99a5c') + f([[1400, 760], [2020, 760], [2020, 1230], [1200, 1230]], '#7c4528') + f(V.veelhoek(770, 838, 250, 18, 0, 46), INK, 0.35) + p([[560, 790], [960, 790], [990, 850], [530, 850]], '#8a5436', 9) + f([[820, 794], [956, 794], [984, 846], [850, 846]], '#4f2a20');
  s += g(g(hamer(), { r: -90, y: 0, x: -520 }) + TOGA(g(P.losseArm({ lijn: 0.6, wie: 'pak', van: 20, hand: 'greep' }), { x: -215, y: 0, s: 2.1 })), { x: hnd[0], y: hnd[1] + 150 - na, r: rr });
  return cam(s, 1.02 + (t - M.hamer) * 0.03, 960, 540, { dx, dy });
}
// Hij loopt door de deur NOT GUILTY en de teller springt naar 2. Zelfde kader als in hoofdstuk 5, maar nu loopt hij
function deur(t) {
  const u = t - M.deur, open = easeOut(prog(t, 34.45, 35.0)), rol = smooth(prog(t, 36.95, 37.25)), dichtK = smooth(prog(t, 37.5, 38.3)), d = D.decorD({ teller: 2, tellerVorig: 1, rol, deur: open * (1 - dichtK) });
  const a = 34.75, f0 = Math.max(0, Math.min(t, 36.35) - a) * 1.25, s = 0.4, x = 1160 + P.STAP * (450 / 430) * s * f0, y = lerp(900, 868, prog(t, a, 36.3)), kijkom = t > 36.3 && t < 36.8;
  let man = '';
  if (t < 36.95) {
    const loopt = t > a && t < 36.35, fig = Q.featherstonePak({ houding: loopt ? 'loop' : 'sta', draai: kijkom ? -0.4 : 0.6, fase: f0, kop: { look: kijkom ? -0.9 : 0.8, lookY: 0, brow: -0.5, mond: kijkom ? -0.1 : 0, blink: T.knipper(t, 34.6, 36.62) } }), weg = easeIn(prog(t, 36.75, 36.95));
    const q = g(fig, { x: x + weg * 40, y, s: s * (1 - weg * 0.1) }); man = t > 36.35 ? `<svg x="1387" y="380" width="220" height="520" viewBox="1387 380 220 520">${q}</svg>` : q;
  }
  const blad = t > 36.35 ? g(deurblad(open * (1 - dichtK)), {}) : '';
  const wacht = g(Q.zaalwacht({ draai: -0.3, kop: { look: sl(t, [[35.0, -0.9], [36.3, 0.8], [37.2, 0.8]]), lookY: t > 37.2 ? -0.9 : 0, liftL: t > 37.3 ? 1 : 0, blink: T.knipper(t, 35.9, 37.2) } }), { x: 1735, y: 892, s: 0.4 });
  return cam(d.achter + man + blad + wacht, sl(t, [[M.deur, 1.5], [35.9, 1.58], [36.9, 1.85], [M.schaduw, 2.0]]), sl(t, [[M.deur, 1330], [35.9, 1420], [36.9, 1500], [M.schaduw, 1510]]), sl(t, [[M.deur, 550], [35.9, 540], [36.9, 455], [M.schaduw, 440]]));
}
// Alleen het deurblad, zodat de man erachter verdwijnt. Zelfde rekenwerk als deurNG()
function deurblad(k) {
  const { x, y } = D.DEUR_D, w = 110, h = 430, X = lerp(w, -w * 0.72, k), dy = 34 * k, pt = (u, v) => [x + lerp(-w, X, u), y + lerp(-h, 0, v) + lerp(0, lerp(-dy * 0.5, dy, v), u)], pan = (a, b, c, e, kl) => p([pt(a, b), pt(c, b), pt(c, e), pt(a, e)], kl, 5);
  return p([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], '#8a4f32', 7) + f([pt(0.72, 0.01), pt(0.98, 0.01), pt(0.98, 0.99), pt(0.6, 0.99)], '#55301f') + pan(0.14, 0.07, 0.86, 0.4, '#dfe9df') + pan(0.14, 0.5, 0.86, 0.92, '#55301f') + ell(...pt(0.9, 0.53), 11 * (1 - k * 0.5), 11, KW.goud, 4);
}
// Het verhaal dat later verteld werd: een schaduw op de muur, zonder man die erbij hoort
function gerucht(t) {
  const d = D.decorD({ licht: 'donker' }), er = smooth(prog(t, 39.25, 39.9)) * (1 - smooth(prog(t, 42.25, 43.1))), tr = Math.sin(t * 5) * 3 + Math.sin(t * 11) * 2, om = sl(t, [[41.9, 0], [42.2, 1, 'snel']]);
  const knik = hob(t, 40.5, 40.9) + hob(t, 41.0, 41.35), muur = f(V.veelhoek(1130, 470, 640, 26, 0.5, 480), '#7c5040') + f(V.veelhoek(1130, 470, 500, 26, 0.5, 385), '#9c6a4c');
  const fig = P.figuur({ bouw: 'groot', dracht: 'regenjas', kapsel: 'achterover', haar: 'zwart', draai: -0.5, w: 64, kin: 46, l: [-150, -450], r: [140, -450], kr: -2 - knik * 5, ky: knik * 10 });
  const sch = er > 0.02 ? D.schaduwOp(fig, { x: 1310 + tr, y: 862, s: 0.7, scheef: -4 + tr * 0.3, kleur: '#2a1620', op: Math.max(0.03, er * 0.92) }) : '';
  const C = g(Q.coonanPak({ kaartje: false, benen: false, draai: lerp(-0.25, 0.55, om), kop: { look: lerp(-0.4, 0.95, om), lookY: 0, mond: 1, blink: T.knipper(t, 40.3, 42.9) } }), { x: 640, y: 1600, s: 1.45 });
  return cam(d.achter + muur + sch + C, 1.06 + (t - M.schaduw) * 0.018, 960, 540);
}
// De volgende afspraak staat al gedekt
function gedekt(t) {
  const u = t - M.tafel, d = D2.decorH({ t }), recht = sl(t, [[44.75, 0], [45.2, 1]]), weg = easeIn(prog(t, 45.45, 46.0)), komt = easeOut(prog(t, 44.1, 44.6)), sx = lerp(530, 480, smooth(prog(t, 44.75, 45.25)));
  const servet = (x) => g(p([[-52, 2], [-44, -26], [44, -26], [52, 2]], '#f4ead2', 6) + f([[14, -23], [41, -23], [48, -1], [18, -1]], '#cfc6b4') + p([[-48, -12], [-44, -26], [44, -26], [48, -12]], '#a82434', 4), { x, y: 706 });
  const hx = lerp(lerp(620, sx + 60, komt), 700, weg), hy = lerp(lerp(1180, 676, komt), 1260, weg);
  return cam(d.achter + d.tafel + d.dek + servet(120) + g(servet(0), { x: sx, r: 0, y: lerp(-14, 0, recht) }) + servet(960) + (t < 46 ? arm({ wie: 'pak', van: 78, hand: 'greep' }, hx, hy, 1.35) : '') + d.voor, sl(u, [[0, 1.65], [1.4, 1.55], [3.13, 1.18]]), sl(u, [[0, 520], [1.2, 560], [3.13, 1010]]), sl(u, [[0, 590], [1.4, 580], [3.13, 540]]));
}

const SHOTS = [[M.stein, boek], [M.geld, stein], [M.queens, boek], [M.paal, queens], [M.zaal, paal], [M.hamer, zaal], [M.deur, klap], [M.schaduw, deur], [M.tafel, gerucht], [Infinity, gedekt]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
