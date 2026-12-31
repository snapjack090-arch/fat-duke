// Hoofdstuk 9: A DAY OFF. Scène 32-35, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import { tweeBazen } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[8];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const uitsnede = (x, y, b, h, inhoud) => `<svg x="${x}" y="${y}" width="${b}" height="${h}" viewBox="${x} ${y} ${b} ${h}">${inhoud}</svg>`;
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// Momenten die ook het geluid gebruikt
export const M = {
  fluit: [[0.25, 0.95], [3.12, 0.62], [7.9, 0.4]], straat: 3.05, ster: 4.45, pak: 5.35, loop: 5.75, lamp: 8.4, open: 9.55, knip: [10.05, 10.4], vrij: 10.85, tik: 11.15, weg: 11.65, vinger: 12.3,
  kantoor: 13.13, kier: 14.22, hand: 14.9, los: 16.9, speel: 18.6, waaier: 20.45, dicht: 21.35, leg: 21.75, pot: 22.3, land: 23.2, klop: [24.1, 24.3, 24.5], stil: 25.05, duw: 25.95, slok: 26.35, grijp: 27.0, til: 27.5,
  ruzie: 28.22, bel: 28.95, zak: 29.55, kal: 30.8, scheur: 31.75, spiek: 32.6, tikop: 33.2, leeg: 33.9, deur: 35.95, tijd: 36.95, vlieg: 39.3, zit: 40.0, brood: 40.75, neem: 41.4, hap: 41.75,
  sheriff: 42.2, glans: 43.75, speld: 44.2, stapel: 44.65, kijk: 45.35, klok: 45.75, tikt: 46.45,
};

// ==================== Kantoor A ====================
const A = (t, o = {}) => { const d = D.decorA({ boeken: 0, bord: false, hoed: true, klok: [9, 40], ...o }); return { ...d, achter: d.achter + g(tweeBazen({ zak: 7, a: Math.sin(t * 1.4) * 0.7, b: Math.sin(t * 1.4 + 1) * 0.7 }), D.BORD_A) }; };
const VX = 690, VY = 1228, S = 0.85, FX = 1190, FY = 1085;
const paneel = p([[494, 892], [1426, 892], [1426, 990], [494, 990]], '#432314', 6);
const kopje = (t, r = 0) => g(V2.kop({ t, schotel: false }), { x: -62, y: 30, s: 1.3, r });
const vp = (X, Y) => [(X - VX) / S, (Y - VY) / S], fp = (X, Y) => [(X - FX) / S, (Y - FY) / S];
const LINKS = vp(565, 778);
const vvP = (t, fig = {}) => ({ l: LINKS, handL: 'plat', adem: Math.sin(t * 2), ...fig, kop: { mond: -0.4, blink: T.knippert(t, 3), ...(fig.kop ?? {}) } });
const fiP = (t, fig = {}) => ({ draai: -0.3, adem: Math.sin(t * 2.4), ...fig, kop: { blij: 0.9, blink: T.knippert(t, 4), ...(fig.kop ?? {}) } });
// Twee mensen achter één tafel, handen op het blad. spul = extra svg op tafel
const aanTafel = (t, v, w, spul = '') => {
  const a = { benen: false, ...vvP(t, v) }, b = w && { benen: false, ...fiP(t, w) }, va = { x: VX, y: VY, s: S }, vb = { x: FX, y: FY, s: S };
  return g(Q.valkenburgX(a), va) + (w ? g(P.fisk(b), vb) : '') + paneel + V2.tafelBuig({ buig: 0 }) + spul + g(Q.valkenburgX({ ...a, deel: 'voor', rand: (774 - VY) / S }), va) + (w ? g(P.fisk({ ...b, deel: 'voor', rand: (690 - FY) / S }), vb) : '');
};

// ==================== Scène 32: de kleine nepagent ====================
function zonderEpauletten(svg) { // net als aan het eind van hoofdstuk 8: die liggen nog onderaan de trap
  for (const z of [-1, 1]) {
    const eerste = p([[z * -34 - 6, 0], [z * -34 + 8, 0], [z * -34 + 7 + z * 3, 42], [z * -34 - 5 + z * 3, 42]], V.K.goud, 3.5), a = svg.indexOf(eerste); if (a < 0) throw new Error('epaulet niet gevonden');
    let i = svg.lastIndexOf('<g ', a), n = 0, j = i; const van = i;
    do { const o = svg.indexOf('<g ', j), c = svg.indexOf('</g>', j); if (o >= 0 && o < c) { n++; j = o + 3; } else { n--; j = c + 4; } } while (n);
    svg = svg.slice(0, van) + svg.slice(j);
  }
  return svg;
}
const kaal = (fig) => zonderEpauletten(P.fisk(fig));
const blaast = (t) => M.fluit.some(([a, d]) => t >= a && t < a + d);
const tril = (t) => (blaast(t) ? Math.sin(t * 70) : 0);
const golven = (t, x, y, s = 1) => (blaast(t) ? [0, 1, 2].map((i) => { const a = -0.5 + i * 0.45, r = 34 + ((t * 130 + i * 14) % 34), q = [[x + Math.cos(a) * r * s, y + Math.sin(a) * r * s], [x + Math.cos(a) * (r + 34) * s, y + Math.sin(a) * (r + 34) * s]]; return line(q, 10 * s) + line(q, 5 * s, '#ffd24a'); }).join('') : '');
function trap(t) { // onderaan de trap, precies waar hoofdstuk 8 stopte
  const d = D2.decorTrap({ deur: 0 }), q = tril(t), stamp = t > 1.3 && t < 2.6 ? Math.abs(Math.sin(t * 9)) * 9 : 0;
  const ligt = g(zonderEpauletten(Q.fiskGevallen({ dir: -1, l: [-120, -860], handL: 'plat', kop: { blij: 0.9 + q * 0.2, mond: 1, look: -0.9, wide: blaast(t) ? 0.6 : 0, liftR: 1, blink: T.knipper(t, 1.35, 2.5) } })), { x: 470, y: 1000, s: 0.62 });
  const w = d.achter + d.voor + g(V2.uniformstuk('epaulet'), { x: 905, y: 1040, s: 0.62, r: 14 }) + g(V2.uniformstuk('steek'), { x: 790, y: 1000, s: 0.75, r: 12 }) + ligt
    + g(Q.nepagent({ fluit: true, draai: 0.4, r: sl(t, [[1.2, [80, -120]], [1.45, [178, -268], 'snel'], [2.6, [178, -268]]]), handR: t > 1.3 ? 'wijs' : 'rust', kop: { brow: 1, look: 0.7 } }), { x: 118 + q * 2, y: 1012 - stamp, s: 0.66 }) + golven(t, 150, 838, 0.8);
  return cam(w, sl(t, [[0, 2.0], [M.straat, 2.2]]), sl(t, [[0, 420], [M.straat, 370]]), 815, { dx: q * 5 });
}
const SX = 1010, SS = 0.95;
function noisy(t) { // buiten: eerst alleen het mannetje, dan omhoog naar wie hij aanhoudt
  const q = tril(t), st = sl(t, [[4.3, 0], [M.ster, 1, 'snel'], [5.05, 1], [M.pak, 0]]), pak = sl(t, [[5.0, 0], [M.pak, 1, 'snel']]);
  const hand = [856, 700], naar = (x) => [(hand[0] - x) / SS, (hand[1] - 985) / SS], d = D2.decorStraat({ x: 0, t });
  const nep = Q.nepagent({ fluit: t < 4.2, draai: lerp(0.1, -0.4, pak), r: mix([84, -118], [30, -212], st), handR: st > 0.5 ? 'plat' : 'rust', l: mix([-86, -120], naar(SX), pak), handL: pak > 0.6 ? 'greep' : 'rust', ky: -st * 6, kop: { brow: 0.8, look: st > 0.3 ? 0 : -0.5, mond: st > 0.4 ? 0.8 : -0.4, blink: T.knipper(t, 4.25, 5.1) } });
  const fisk = kaal(fiP(t, { draai: 0.4, r: mix([150, -330], naar(700), sl(t, [[4.8, 0], [5.15, 1]])), handR: t > 4.95 ? 'wijs' : 'rust', kr: 4, kop: { look: 0.8, lookY: 1, blij: 1, liftL: t > 4.6 ? 1 : 0 } }));
  return cam(d.achter + g(fisk, { x: 700, y: 985, s: SS }) + g(nep, { x: SX + q * 3, y: 985 - st * 10, s: SS }) + golven(t, SX + 42, 742), sl(t, [[M.straat, 2.05], [4.3, 2.0], [5.2, 1.2]]), sl(t, [[M.straat, 1010], [4.3, 1010], [5.2, 850]]), sl(t, [[M.straat, 745], [4.3, 745], [5.2, 598]]), { dx: q * 7 });
}
const WX0 = 1333, WV = 316, WS = 0.72;
const VOLK = [[2030, 0, 'bruin', 'rood'], [2510, 1, 'grijs', 'paars'], [2860, 2, 'blauw', 'oker'], [3640, 3, 'petrol', 'bruin']];
const NEPX = 1100, FISKX = 786;
function wandelaar(t, [wx, i, jas, vest], x, leider) { // neemt zijn hoed af als de stoet langskomt
  const X = wx - x, u = clamp((leider + 330 - X) / 210), op = smooth(prog(u, 0.1, 0.45)), af = u > 0.45, kijk = clamp((leider - X) / 400, -1, 1), ver = smooth(prog(u, 0.45, 1)), hoog = [104, -905], borst = [120, -520];
  return g(Q.man({ bouw: ['gewoon', 'breed', 'smal', 'gewoon'][i], jas, vest, broek: 'zwart', hoed: af ? 'haar' : 'hoog', haar: ['grijs', 'bruin', 'zwart', 'rood'][i], snor: ['bak', 'hang', 'streep', 'borstel'][i], huid: ['licht', 'donker', 'midden', 'licht'][i], draai: kijk * 0.4, r: af ? mix(hoog, borst, ver) : mix([110, -430], hoog, op), handR: u > 0.05 ? 'greep' : 'rust', vastR: af ? g(Q.hogeHoed(), { y: 10, s: 0.82, r: 12 * ver }) : '', kr: ver * 5, kop: { look: kijk, liftL: 1, wide: 0.3, blink: T.knippert(t, i) } }), { x: X, y: 938, s: 0.66 });
}
function stoet(t) { // meelopend door de straat
  const u = t - M.loop, x = WX0 + WV * u, s = WS, fF = (WV / (380 * s * (226 / 430))) * u, fN = (WV / (761 * s * (118 / 430))) * u, d = D2.decorStraat({ x, t }), my = 772, groet = bult(t, 6.35, 7.5);
  const hx = 988 + Math.sin(u * 13) * 5, naar = (X, Y) => [(hx - X) / s, (my - Y) / s];
  const w = d.achter + VOLK.map((q) => wandelaar(t, q, x, NEPX)).join('')
    + g(kaal({ houding: 'loop', draai: 0.7, fase: fF, r: naar(FISKX, 1000), handR: 'wijs', l: mix([-215, -330], [-262, -760 + Math.sin(t * 16) * 26], groet), handL: groet > 0.3 ? 'open' : 'rust', kop: { blij: 1, look: groet > 0.3 ? -0.3 : 0.8, lookY: groet > 0.3 ? 0 : 0.8, blink: T.knipper(t, 6.3, 7.6) } }), { x: FISKX, y: 1000, s })
    + g(Q.nepagent({ houding: 'ren', draai: 0.8, fase: fN, fluit: true, l: naar(NEPX, 1000), handL: 'greep', buigL: -0.5, armAchterL: false, kop: { brow: 1, look: 0.7 } }), { x: NEPX + tril(t) * 2, y: 1000, s }) + golven(t, NEPX + 40, 812, 0.8);
  return cam(w, sl(t, [[M.loop, 1.34], [M.lamp, 1.2]]), 960, sl(t, [[M.loop, 660], [M.lamp, 625]]), { dy: Math.abs(Math.sin(u * 13)) * 3 });
}
const PX = 2170, LX = 1068; // politielantaarn in beeld op (886, 618), tussen Fisk en het mannetje
const straatP = (t) => D2.decorStraat({ x: PX, t }).achter + g(Q.man({ bouw: 'gewoon', jas: 'petrol', vest: 'bruin', broek: 'zwart', hoed: 'haar', haar: 'rood', snor: 'borstel', huid: 'licht', draai: -0.4, r: [120, -520], handR: 'greep', vastR: g(Q.hogeHoed(), { y: 10, s: 0.82, r: 12 }), kop: { look: -0.8, liftL: 1, wide: t > M.open ? 0.8 : 0.2, blink: T.knippert(t, 3) } }), { x: 1470, y: 938, s: 0.66 });
function lantaarn(t) { // de jas klapt open
  const op = t >= M.open, k = op ? backOut(prog(t, M.open, M.open + 0.16)) : 0, bots = bult(t, M.lamp, 8.75), vinger = sl(t, [[8.8, 0], [9.0, 1, 'snel'], [9.35, 1], [M.open, 0]]);
  const klik = M.knip.reduce((a, m) => a + bult(t, m, m + 0.16), 0), s = 0.9, kijkt = sl(t, [[9.7, 0], [9.95, 1, 'snel']]);
  const nep = op ? Q.nepagent({ open: true, l: [lerp(-60, -104, k), -196 - klik * 6], r: [lerp(60, 104, k), -196 - klik * 6], ky: -klik * 7, kop: { mond: 1, brow: -0.6, look: klik ? -0.6 : 0.2, liftL: 1, blink: T.knipper(t, 10.65) } }) : Q.nepagent({ draai: -0.2, l: mix([-86, -122], [-40, -150], prog(t, 9.3, M.open)), r: mix([86, -122], [96, -392], vinger), handR: vinger > 0.4 ? 'wijs' : 'rust', adem: Math.sin(t * 14) * 1.6, kop: { open: vinger < 0.3 ? 0.35 : 0, look: -0.6, brow: 0.3, blink: T.knipper(t, 8.95) } });
  const fisk = kaal(fiP(t, { draai: 0.5, r: [230, -400], handR: 'wijs', l: [-200, -320], handL: 'rust', kop: { look: 0.8, lookY: 1, blij: op ? 1 - 0.7 * bult(t, 9.65, 10.4) : 0.8, wide: 0.8 * bult(t, M.open, 10.3), liftL: kijkt, open: 0.3 * bult(t, M.open + 0.05, 10.2) } }));
  return cam(straatP(t) + g(fisk, { x: 690 + bots * 18, y: 1000, s }) + g(nep, { x: LX, y: 1000 - (op ? 26 * bult(t, M.open - 0.06, M.open + 0.16) : 0), s }), sl(t, [[M.lamp, 1.22], [9.45, 1.28], [9.95, 2.15, 'snel'], [M.vrij, 2.25]]), sl(t, [[M.lamp, 900], [9.45, 930], [9.95, 1040, 'snel'], [M.vrij, 1046]]), sl(t, [[M.lamp, 622], [9.45, 630], [9.95, 800, 'snel'], [M.vrij, 800]]), stoot(t, M.open, 8));
}
function vrij(t) { // hij tikt aan zijn pet en wandelt weg; Fisk blijft achter met zijn vinger
  const s = 0.9, u = Math.max(0, t - M.weg), fN = u * 2.9, x = LX + 380 * s * (118 / 430) * fN, tikt = t > 11.02 && t < M.weg;
  const nep = Q.nepagent(u > 0 ? { houding: 'loop', draai: 0.8, fase: fN, kop: { mond: 0.8, look: 0.6 } } : { draai: -0.3, ...(tikt ? { opHoed: 'r' } : {}), l: [-86, -122], kr: -6 * bult(t, 11.05, 11.5), kop: { mond: 1, look: -0.6, blink: T.knipper(t, 11.3) } });
  const wijst = sl(t, [[11.9, 0], [M.vinger, 1, 'snel']]), wiebel = t > M.vinger ? Math.sin(t * 17) * 9 * (1 - prog(t, 12.8, 13.1)) : 0, zwaai = bult(t, 11.75, 12.4);
  const fisk = kaal(fiP(t, { draai: lerp(0.5, 0.05, wijst), r: mix([230, -400], [178, -640], wijst), handR: 'wijs', hrR: lerp(0, -70, wijst) + wiebel, l: mix([-200, -320], [-292, -520], zwaai), handL: zwaai > 0.3 ? 'open' : 'rust', kr: 5 * wijst, kop: { look: sl(t, [[11.7, 0.8], [11.9, 0], [12.25, 0.7]]), lookY: wijst > 0.5 ? 1 : 0, blij: lerp(0.4, 1, wijst), liftL: 1, blink: T.knipper(t, 11.8, 12.75) } }));
  return cam(straatP(t) + g(fisk, { x: 690, y: 1000, s }) + g(nep, { x, y: 1000, s }), sl(t, [[M.vrij, 1.2], [M.weg, 1.24], [M.kantoor, 1.36]]), sl(t, [[M.vrij, 930], [M.weg, 930], [M.kantoor, 850]]), sl(t, [[M.vrij, 625], [M.kantoor, 610]]));
}

// ==================== Scène 33: complimenten en kaarten ====================
function kier(t) { // dreigende schaduw in het matglas, en dan een stralend gezicht om de deur
  const op = sl(t, [[M.kier, 0], [M.kier + 0.2, 0.52, 'snel']]), schud = t < M.kier ? Math.sin(t * 24) * 7 : 0;
  const glas = g(P.fisk({ r: [158, -745 + schud * 4], handR: 'greep', l: [-158, -745 - schud * 4], handL: 'greep' }), { x: -6 + schud, y: -110, s: 0.5 });
  const hoofd = op > 0.05 ? uitsnede(1503, 250, 256, 632, g(P.fisk(fiP(t, { draai: -0.6, kr: -9 + 4 * bult(t, 14.5, 14.9), l: [-90, -590], handL: 'plat', kop: { look: -0.8, blij: 1, mond: 1, wide: 0.3, blink: T.knipper(t, 14.62) } })), { x: sl(t, [[M.kier + 0.08, 1700], [14.55, 1592, 'veer']]), y: 1000, s: 0.74 })) : '';
  // het deurblad (scharnier rechts) hoort vóór Fisk: dat stuk van het decor komt er nog eens overheen
  const d = A(t, { deur: op, glas: op > 0.02 ? '' : glas }), blad = op > 0.05 ? uitsnede(Math.round(1760 - 260 * (1 - op * 0.8)), 180, 330, 740, d.achter) : '', slurp = bult(t, 13.1, 14.6);
  const w = d.achter + hoofd + blad + aanTafel(t, { r: [lerp(100, 84, slurp), lerp(-590, -780, slurp)], handR: 'greep', vastR: kopje(t, -14 * slurp), voorR: true, draai: 0.2, kop: { look: 0.85, liftR: t > 14.45 ? 1 : 0, knijp: t < M.kier ? 0.3 : 0 } });
  return cam(w, sl(t, [[M.kantoor, 1.2], [M.kier, 1.3], [14.6, 1.62, 'snel'], [M.hand, 1.66]]), sl(t, [[M.kantoor, 1120], [M.kier, 1180], [14.6, 1520, 'snel'], [M.hand, 1530]]), sl(t, [[M.kantoor, 560], [M.hand, 520]]), { dx: t < M.kier ? schud * 0.3 : 0 });
}
function handdruk(t) { // Fisk schudt; de hand doet niet mee, de rest van Van Valkenburg ook niet
  const s = 0.88, vx = 720, fx = 1190, y = 1050, u = t - M.hand - 0.15, pomp = u > 0 ? Math.sin(u * 17) * 46 : 0, hx = 958, hy = 610 + pomp;
  if (t <= M.los) {
    const v = Q.valkenburgX({ draai: 0.3, r: [(hx - vx) / s, (hy - y) / s], handR: 'open', l: [-60, -575 + pomp * 0.12], handL: 'greep', vastL: g(V2.kop({ t, schotel: false }), { x: 62, y: 30, s: 1.25, r: pomp * 0.16 }), ky: pomp * 0.13, kr: pomp * 0.05, kop: { look: 0.7, lookY: t > 16.0 ? 1 : 0, mond: -0.8, liftL: t > 15.6 ? 1 : 0, lid: 0.25, blink: T.knipper(t, 15.5, 16.55) } });
    const fi = P.fisk({ draai: -0.6, l: [(hx - fx) / s, (hy - y) / s], handL: 'greep', r: t > 16.0 ? [150, -470] : [190, -330], handR: t > 16.0 ? 'plat' : 'rust', kr: -4 + pomp * 0.05, kop: { look: -0.8, blij: 1, mond: 1, open: 0.45 * Math.abs(Math.sin(t * 8)), brow: -0.7, blink: T.knipper(t, 16.2) } });
    const drup = u > 0.1 ? [0, 1, 2].map((i) => { const q = (u * 1.4 + i / 3) % 1; return ell(700 - 60 * q - i * 14, 520 - 190 * q + 420 * q * q, 7, 10, '#4a2a1c', 3); }).join('') : '';
    return cam(A(t, { deur: 0.95 }).achter + g(v, { x: vx, y, s }) + g(fi, { x: fx, y, s }) + drup, sl(t, [[M.hand, 1.16], [M.los, 1.26]]), 950, sl(t, [[M.hand, 580], [M.los, 555]]));
  }
  // vol bewondering nadoen hoe hij eruit gewerkt is
  const zw = Math.sin((t - M.los) * 9), v = Q.valkenburgX({ draai: 0.2, r: [110, -500 + Math.sin(t * 13) * 26], handR: 'plat', l: [-60, -575], handL: 'greep', vastL: g(V2.kop({ t, schotel: false }), { x: 62, y: 30, s: 1.25 }), kop: { look: 0.8, mond: -0.6, liftR: t > 17.7 ? 1 : 0, blink: T.knipper(t, 17.6) } });
  const fi = P.fisk({ draai: -0.2, l: [-250 + zw * 40, -650 + zw * 110], handL: 'greep', r: [250 + zw * 40, -650 - zw * 110], handR: 'greep', kr: zw * 5, kx: zw * 8, kop: { look: -0.6, blij: 1, open: 0.6, wide: 0.4, brow: -0.5, blink: T.knipper(t, 18.0) } });
  return cam(A(t, { deur: 0.95 }).achter + g(v, { x: vx - 20, y, s }) + g(fi, { x: fx, y, s }), sl(t, [[M.los, 1.3], [M.speel, 1.36]]), sl(t, [[M.los, 960], [M.speel, 975]]), 530);
}
const POT = (n = 1) => g(V2.munten({ n: 2 }), { x: 905, y: 792 }) + g(V2.munten({ n: 2 }), { x: 975, y: 794 }) + (n ? g(V.houtentrein({ kleur: 'groen' }), { x: 965, y: 768, s: 0.62 }) : '');
function schudden(t) {
  const Lh = [-150, -470], Rh = [130, -470], arc = t < M.waaier, op = sl(t, [[M.waaier, 0], [M.waaier + 0.28, 1, 'veer'], [M.dicht, 1], [M.leg - 0.12, 0]]), weg = t >= M.leg;
  let l = Lh, r = Rh, kaarten = '';
  if (arc) {
    const u = t - M.speel, heen = Math.floor(u / 0.62) % 2, c = (u % 0.62) / 0.62, b = Math.sin(c * Math.PI); l = [Lh[0] - 26 * b, Lh[1] + 14 * b]; r = [Rh[0] + 26 * b, Rh[1] - 14 * b];
    for (let i = 0; i < 15; i++) { let q = clamp(c * 1.75 - i * 0.05); if (heen) q = 1 - q; kaarten += g(V2.kaart({ rug: true }), { x: lerp(l[0], r[0], q), y: lerp(l[1], r[1], q) - 170 * Math.sin(q * Math.PI) - 30, r: lerp(-30, 30, q), s: 0.56 }); }
  } else if (!weg) { l = [-60, -395]; r = [50, -395]; kaarten = g(V2.kaartwaaier({ n: 13, open: 0.86 * op }), { x: -4, y: -372, s: 0.8 }); }
  else { const k = prog(t, M.leg, M.leg + 0.3); l = mix([-60, -395], fp(1100, 770), Math.min(1, k * 1.6)); r = mix([50, -395], [250, -560], easeOut(k)); }
  const bewonder = t > M.waaier && t < M.dicht;
  const f0 = { l, r, handL: weg ? 'plat' : 'greep', handR: weg ? 'open' : 'greep', draai: -0.25, kr: bewonder ? 5 : 0, kop: { look: arc ? 0 : -0.7, blij: 1, mond: 1, liftL: bewonder ? 1 : 0, open: weg ? 0.5 * Math.abs(Math.sin(t * 7)) : 0, blink: T.knipper(t, 19.4, 21.2) } };
  const v0 = { r: vp(810, 776), handR: 'plat', draai: 0.2, kop: { look: arc ? 0.6 + 0.25 * Math.sin((t - M.speel) * 5) : 0.8, liftR: bewonder ? 1 : 0, blink: T.knipper(t, 19.9, 21.0) } };
  const w = A(t).achter + aanTafel(t, v0, f0, POT(0) + (weg ? g(V2.kaartspel(), { x: 1100, y: 794, s: 0.8 }) : '')) + (kaarten ? g(kaarten, { x: FX, y: FY, s: S }) : '');
  return cam(w, sl(t, [[M.speel, 1.18], [M.waaier, 1.32], [M.waaier + 0.4, 1.52, 'snel'], [M.dicht, 1.55], [M.pot, 1.34]]), sl(t, [[M.speel, 900], [M.waaier, 1000], [M.waaier + 0.4, 1080, 'snel'], [M.dicht, 1085], [M.pot, 990]]), sl(t, [[M.speel, 570], [M.pot, 580]]));
}
const MUUR = rect(-300, -300, 2520, 1700, '#6b2f3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, INK, 0.1)).join('') + f([[100, -200], [900, -200], [1700, 1300], [700, 1300]], '#ffe2a6', 0.13);
const BLAD = p([[-200, 660], [2120, 660], [2120, 860], [-200, 860]], '#b5703e', 9) + f([[-200, 800], [2120, 800], [2120, 856], [-200, 856]], '#6d3d22') + rect(-200, 862, 2320, 400, '#432314') + line([[100, 700], [600, 700]], 5, '#6d3d22') + line([[1300, 782], [1800, 782]], 5, '#6d3d22');
const STAPELS = [[600, 3], [745, 3], [890, 3], [1050, 3], [1190, 3]];
const fiches = (sch = 0) => STAPELS.map(([x, n], i) => g(V2.munten({ n }), { x: x + Math.sin(i * 7 + sch * 40) * 6 * sch, y: 762, s: 1.95 })).join('');
const TREIN = [985, 676, 2.5];
function pot(t) { // de spoorlijn gaat in de pot
  const k = sl(t, [[M.pot, 0], [M.land, 1]]), uit = sl(t, [[M.land + 0.12, 0], [23.75, 1], [M.klop[0] - 0.05, 2]]), tik = M.klop.reduce((a, m) => a + bult(t, m - 0.06, m + 0.1), 0);
  const bons = t > M.land ? Math.exp(-(t - M.land) * 9) * Math.sin((t - M.land) * 40) : 0, tx = lerp(1290, TREIN[0], smooth(k)), ty = lerp(500, TREIN[1], k ** 2) - 50 * Math.sin(k * Math.PI);
  const h0 = [tx - 40, ty - 262], h1 = [1420, 420], h2 = [1560, 548 - tik * 34], h = uit <= 0 ? h0 : uit < 1 ? mix(h0, h1, uit) : mix(h1, h2, uit - 1);
  const w = MUUR + BLAD + fiches(Math.abs(bons)) + g(V2.kaartspel(), { x: 1530, y: 800, s: 2.5 }) + g(V.houtentrein({ kleur: 'groen', rol: bons * 20 }), { x: tx + (t > M.land ? 12 * bons : 0), y: ty, s: TREIN[2], r: (1 - k) * -7 }) + g(P.losseArm({ wie: 'fisk', van: uit > 0.6 ? 322 : 312, hand: uit > 1.2 ? 'wijs' : 'greep', hr: uit > 1.2 ? -20 : 0 }), { x: h[0], y: h[1], s: 1.35 });
  return cam(w, sl(t, [[M.pot, 1.0], [M.land, 1.06], [M.stil, 1.12]]), sl(t, [[M.pot, 960], [M.stil, 1060]]), 560, stoot(t, M.land, 10));
}
function niemand(t) { // stilte: Fisk schuift het spel naar de overkant; de overkant drinkt koffie
  const dx = sl(t, [[M.duw, 1100], [M.duw + 0.3, 1050, 'snel'], [M.duw + 0.45, 1050], [M.duw + 0.7, 850, 'snel']]), kop = sl(t, [[26.1, 0], [M.slok + 0.1, 1]]), kijk = t > 25.6 && t < M.duw + 0.8;
  const v0 = { r: mix([112, -572], [84, -800], kop), handR: 'greep', vastR: kopje(t, -16 * kop), voorR: true, kop: { look: kijk || kop > 0.5 ? 0.85 : 0.5, lookY: kijk ? 0 : 1, blink: Math.max(T.knipper(t, 25.4), kop > 0.95 ? 1 : 0) } };
  const f0 = { l: fp(dx + 66, 752), handL: 'wijs', r: fp(1330, 778), handR: 'plat', draai: -0.4, kr: t > 26.5 ? -5 : 0, kop: { look: -0.8, lookY: t > 25.3 && t < M.duw ? 0 : 1, blij: t > 26.5 ? 0.5 : 0.9, liftL: t > 26.3 ? 1 : 0, liftR: t > 26.3 ? 1 : 0, blink: T.knipper(t, 25.75, 26.6) } };
  return cam(A(t).achter + aanTafel(t, v0, f0, POT() + g(V2.kaartspel(), { x: dx, y: 796, s: 0.8 })), sl(t, [[M.stil, 1.2], [M.grijp, 1.34]]), 940, sl(t, [[M.stil, 570], [M.grijp, 585]]));
}
function terug(t) { // en dan haalt een hand als een schop de spoorlijn weer uit de pot
  const inn = sl(t, [[M.grijp, 0], [M.grijp + 0.36, 1, 'snel']]), mee = easeIn(prog(t, M.til, 28.12)), op = smooth(prog(t, M.til - 0.05, M.til + 0.25)), hx = lerp(-60, 700, inn) - 1300 * mee, hy = 500 - op * 110;
  const w = MUUR + BLAD + fiches(0.6 * bult(t, M.til - 0.05, M.til + 0.2)) + g(V2.kaartspel(), { x: 330, y: 800, s: 2.5 }) + g(V.houtentrein({ kleur: 'groen', rol: op * 60 * Math.sin(t * 9) }), { x: TREIN[0] - 1300 * mee, y: TREIN[1] - op * 110, s: TREIN[2], r: op * 5 }) + g(P.losseArm({ wie: 'valkenburg', van: 205, hand: 'greep' }), { x: hx, y: hy, s: 1.45 });
  return cam(w, sl(t, [[M.grijp, 1.12], [M.ruzie, 1.02]]), 940, 545);
}

// ==================== Scène 34: zondag ====================
function ruzie(t) { // midden in het geschreeuw luidt de kerkklok
  const k = sl(t, [[M.zak, 1], [30.0, 0]]), schreeuw = t < M.bel, luister = !schreeuw && t < 30.0, z = Math.sin(t * 14);
  const E = [[0, 235, 985, 'breed'], [1, 480, 1000, 'gewoon'], [3, 690, 985, 'gewoon']], R = [[3, 1230, 985, 'gewoon'], [0, 1440, 1000, 'gewoon'], [1, 1685, 985, 'breed']];
  const kop = (dir, n) => (schreeuw ? { open: 0.5 + 0.4 * Math.abs(Math.sin(t * 9 + n)), brow: 1, look: dir * 0.8 } : luister ? { look: 0, wide: 0.8 * k, brow: -0.5, liftL: 1, blink: T.knipper(t, 29.3 + n * 0.1) } : { look: dir * 0.8, mond: 0.8, brow: -0.6, blink: T.knippert(t, n) });
  const man = (maak, dir, [i, x, y, bouw], n) => g(maak(i, { ...Q.pose(['roep', 'vuist', 'wijs', 'wijs', 'vuist', 'roep'][n], bouw, { k: Math.max(0.02, k), t: schreeuw ? t + n : 2, zij: n === 1 || n === 4 ? -dir : dir }), draai: dir * 0.5, adem: schreeuw ? z * 2 : Math.sin(t * 2.4 + n), kop: kop(dir, n) }), { x: x + (schreeuw ? dir * 10 * z : -dir * 24 * (1 - k)), y, s: 0.72 });
  const w = A(t, { deur: 0.3 }).achter + E.map((q, n) => man(Q.erieMan, 1, q, n)).join('') + R.map((q, n) => man(Q.ramseyMan, -1, q, n + 3)).join('');
  return cam(w, sl(t, [[M.ruzie, 1.1], [M.bel, 1.16], [M.kal, 1.08]]), 960, sl(t, [[M.ruzie, 575], [M.kal, 590]]), schreeuw ? { dx: z * 3 } : {});
}
const dagblad = (dag) => V2.kalender({ boven: '', groot: dag });
// Helft van het afgescheurde blad, vliegt weg in een hand
const helft = (z, x, y, s, r) => g(p(z < 0 ? [[-150, -90], [6, -90], [-16, -40], [12, 10], [-14, 70], [8, 160], [-150, 166]] : [[6, -90], [150, -90], [150, 166], [8, 160], [-14, 70], [12, 10], [-16, -40]], '#f4ead2', 6) + (z > 0 ? f([[100, -86], [146, -86], [146, 162], [70, 162]], '#c8b890') : ''), { x, y, s, r });
function kalender(t) { // samen trekken ze het blad eraf; eentje wil alvast onder zondag kijken
  const X = 960, Y = 430, s = 2.05, sch = t >= M.scheur, los = Math.max(0, t - M.scheur), inn = sl(t, [[M.kal, 0], [31.3, 1, 'snel']]), ruk = sl(t, [[31.4, 0], [M.scheur - 0.12, -14], [M.scheur, 30, 'snel']]);
  const spiek = sl(t, [[32.35, 0], [M.spiek, 0.02], [33.0, 1], [M.tikop, 1], [M.tikop + 0.08, 0, 'snel']]), sy = 1 - spiek * 0.45, mee = easeOut(clamp(los * 1.2)), terugL = sl(t, [[32.2, 0], [M.spiek, 1, 'snel']]), au = easeOut(prog(t, M.tikop, M.tikop + 0.2));
  let w = MUUR + g(dagblad(sch ? 'MONDAY' : 'SUNDAY'), { x: X, y: Y, s });
  // het zondagblad scharniert aan de bovenrand en krimpt als het wordt opgetild
  if (sch) w += (spiek > 0.02 ? f([[X - 306, Y + 340 * s / 2 * (2 * sy - 1)], [X + 306, Y + 340 * s / 2 * (2 * sy - 1)], [X + 306, Y + 340 * s / 2 * (2 * sy - 1) + 40], [X - 306, Y + 340 * s / 2 * (2 * sy - 1) + 40]], INK, 0.3) : '') + g(dagblad('SUNDAY'), { x: X, y: Y - 170 * s * (1 - sy), s, sy }) + (spiek > 0.02 ? uitsnede(X - 330, Y - 380, 660, 186, g(dagblad('SUNDAY'), { x: X, y: Y, s })) : '');
  if (!sch) w += g(dagblad('SATURDAY'), { x: X, y: Y + Math.max(0, ruk * 0.2), s, sy: 1 + ruk * 0.0012 });
  else if (los < 1.1) w += [-1, 1].map((z) => helft(z, X + z * 900 * mee, Y - 120 * bult(los, 0, 0.8) + 40 * los, s, z * los * 26)).join('');
  // rode mouw links, groene rechts
  const hand0 = Y + 240, rand = Y + 170 * s * (2 * sy - 1) - 10;
  const lx = !sch ? lerp(-60, X - 262, inn) : lerp(X - 262 - 900 * mee, X - 190, terugL) - au * 760, ly = !sch ? hand0 + ruk : lerp(hand0 + los * 40, rand, terugL);
  const gx = !sch ? lerp(1980, X + 262, inn) : sl(t, [[M.scheur, X + 262], [32.3, 1980, 'snel'], [32.95, 1980], [M.tikop, X - 60, 'snel'], [33.38, X + 40], [33.65, 1980]]), gy = !sch ? hand0 + ruk : sl(t, [[32.9, hand0], [33.05, Y - 60], [M.tikop, Y + 150, 'snel'], [33.65, Y + 230]]);
  w += g(P.losseArm({ wie: 'erie', van: 168, hand: 'greep', knik: -1 }), { x: lx, y: ly, s: 1.45 }) + g(P.losseArm({ wie: 'groen', van: 12, hand: sch && t > 32.6 ? 'plat' : 'greep' }), { x: gx, y: gy, s: 1.45 });
  return cam(w, sl(t, [[M.kal, 1], [M.scheur, 1.06], [M.leeg, 1.1]]), 960, 520, t < M.tikop ? stoot(t, M.scheur, 10) : stoot(t, M.tikop, 12));
}

const EX = 1150, RX = 1600, ZY = 1010, ZS = 0.62;
const stoelen = g(D.stoel({ dir: 1 }), { x: EX, y: ZY, s: ZS }) + g(D.stoel({ dir: -1 }), { x: RX, y: ZY, s: ZS });
const zitE = (o = {}) => g(Q.erieMan(1, { houding: 'zijzit', draai: 0.7, zitH: 270, ...o }), { x: EX, y: ZY, s: ZS }), zitR = (o = {}) => g(Q.ramseyMan(0, { houding: 'zijzit', draai: -0.7, zitH: 270, ...o }), { x: RX, y: ZY, s: ZS });
const ZKAL = g(dagblad('SUNDAY'), { x: 1905, y: 400, s: 0.5 });
// Zonlicht dat over de vloer kruipt, k 0 = ochtend, 1 = avond
const zon = (k) => { const x = lerp(350, 1500, k), sch = lerp(330, -120, k), c = k > 0.7 ? '#ff9a52' : '#ffe2a6'; return f([[x, 884], [x + 330, 884], [x + 330 + sch, 1200], [x + sch - 60, 1200]], c, 0.34) + f([[x + 160, 884], [x + 172, 884], [x + 160 + sch, 1200], [x + 130 + sch, 1200]], '#4d2a1c', 0.5); };
const KADER = [1.06, 1180, 590]; // het ene stilstaande totaalbeeld
function leeg(t) { // iedereen naar huis, één man per partij blijft
  const u = t - M.leeg, dicht = easeIn(prog(t, M.deur - 0.15, M.deur)), s = 0.62;
  const gaat = [['e', 0, 640], ['r', 1, 900], ['e', 3, 1130], ['r', 3, 1350]].map(([kant, i, x0]) => { const x = x0 + 565 * u; return x < 1860 ? g((kant === 'e' ? Q.erieMan : Q.ramseyMan)(i, { houding: 'loop', draai: 0.8, fase: (565 / (380 * s)) * u + i * 0.3, kop: { look: 0.7, mond: 0.8, blink: T.knippert(t, i) } }), { x, y: 925, s }) : ''; }).join('');
  const hupE = bult(t, 34.86, 35.16) * 12, hupR = bult(t, 35.16, 35.46) * 12;
  const E1 = t >= 35.0 ? zitE({ kop: { look: t < 36.35 ? 0.2 : 0.9, blink: T.knipper(t, 35.9, 36.6) }, ky: hupE }) : g(Q.erieMan(1, { draai: 0.3, r: [150, -720 + Math.sin(t * 15) * 26], handR: 'open', adem: Math.sin(t * 2), kop: { look: 0.6, blink: T.knippert(t, 1) } }), { x: EX - 20, y: ZY, s: ZS });
  const R1 = t >= 35.3 ? zitR({ kop: { look: t < 36.35 ? -0.2 : -0.9, blink: T.knipper(t, 35.8, 36.75) }, ky: hupR }) : g(Q.ramseyMan(0, { draai: -0.3, l: [-110, -470], adem: Math.sin(t * 2 + 1), kop: { look: t < 34.7 ? 0.7 : -0.5, blink: T.knippert(t, 2) } }), { x: RX + 34, y: ZY, s: ZS });
  // de rij loopt achter de deurstijl (x 1697) langs naar buiten
  return cam(A(t, { deur: 0.95 * (1 - dicht), klok: [9, 5] }).achter + ZKAL + zon(0) + uitsnede(-300, -120, 1997, 1320, gaat) + stoelen + E1 + R1, ...KADER, stoot(t, M.deur, 5));
}
// Zittende houdingen door de dag heen: [linker, rechter]
const DAG = [
  [{ kop: { look: 0.8 } }, { kop: { look: -0.8 } }],
  [{ l: [40, -470], r: [70, -480], kop: { look: 0.2, lookY: 1 } }, { l: [-120, -520], handL: 'greep', r: [30, -470], kop: { look: 0.6, lid: 0.4 } }],
  [{ kr: -12, ky: 4, l: [30, -330], r: [70, -330], kop: { blink: 1, open: 0.6 } }, { l: [-150, -340], r: [-90, -340], kop: { look: -0.9, liftL: 1 } }],
  [{ l: [60, -690], handL: 'plat', r: [120, -350], kop: { look: 0.7, lid: 0.5 } }, { kr: 13, ky: 4, kop: { blink: 1, open: 0.5 } }],
  [{ r: [190, -640], handR: 'wijs', kop: { look: 0.8, open: 0.4, mond: 0.6 } }, { l: [-190, -560], handL: 'open', kop: { look: -0.8, mond: 0.9 } }],
];
function tijd(t) { // de dag in versnelling: licht, klok en houdingen; het kader staat stil
  const k = prog(t, M.tijd, M.vlieg), n = Math.min(DAG.length - 1, Math.floor(k * DAG.length)), [e, r] = DAG[n], u = 9.2 + k * 7.3, plop = Math.max(0, 1 - ((k * DAG.length) % 1) * 5) * 6;
  const w = A(t, { klok: [Math.floor(u), (u % 1) * 60], licht: k > 0.86 ? 'avond' : 'dag' }).achter + ZKAL + zon(k * 0.9) + stoelen + zitE({ adem: Math.sin(t * 9), ...e, ky: (e.ky ?? 0) + plop }) + zitR({ adem: Math.sin(t * 9 + 1), ...r, ky: (r.ky ?? 0) + plop });
  return cam(w, ...KADER);
}
const HOED = [1318, 330];
const vliegplek = (t) => { const a = sl(t, [[M.vlieg, 0], [M.zit, 1]]), weg = prog(t, 40.6, 40.95); return t < M.zit ? [HOED[0] + (1 - a) * 330 * Math.cos(a * 9), HOED[1] - (1 - a) * 110 * Math.sin(a * 12) + (1 - a) * 60] : [HOED[0] - 700 * weg, HOED[1] - 260 * weg]; };
function vlieg(t) { // twee paar ogen volgen één vlieg
  const [x, y] = vliegplek(t), zit = t >= M.zit && t < 40.6, oog = (X) => clamp((x - X) / 170, -1, 1), hoog = { lookY: 0, wide: 0.35 };
  const w = A(t, { klok: [16, 40], licht: 'avond' }).achter + stoelen + zitE({ draai: 0.6, kr: -4 + oog(EX) * 5, r: [90, -330], kop: { ...hoog, look: oog(EX), blink: T.knipper(t, 40.3) } }) + zitR({ draai: -0.6, kr: 4 + oog(RX) * 5, kop: { ...hoog, look: oog(RX), blink: T.knipper(t, 40.35) } }) + g(V2.vlieg({ t, zit }), { x, y: y - 6, s: zit ? 1.15 : 1.25, r: zit ? Math.sin(t * 5) * 8 : Math.sin(t * 13) * 20 });
  return cam(w, sl(t, [[M.vlieg, 1.9], [M.brood, 2.1]]), 1340, sl(t, [[M.vlieg, 470], [M.brood, 480]]));
}
function boterham(t) { // de halve boterham steekt over
  const k = sl(t, [[M.brood, 0], [41.05, 1, 'snel']]), mee = t >= M.neem, naar = sl(t, [[M.neem, 0], [M.hap, 1]]), ter = sl(t, [[M.neem, 0], [41.8, 1]]), brood = g(Q.boterham(), { s: 1.45 });
  const ontmoet = (X) => [(1375 - X) / ZS, (690 - ZY) / ZS], kauw = t > M.hap + 0.1 ? Math.abs(Math.sin(t * 15)) * 0.14 : 0;
  const e = zitE({ r: mix(mix([150, -470], ontmoet(EX), k), [70, -500], ter), handR: mee ? 'open' : 'greep', vastR: mee ? '' : brood, l: [30, -470 - 60 * ter], handL: 'greep', vastL: brood, kop: { look: 0.85, mond: 0.8, liftL: 1, blink: T.knipper(t, 41.6) } });
  const r = zitR({ l: mee ? mix(ontmoet(RX), [-58, -640], naar) : sl(t, [[41.0, [-150, -380]], [M.neem, ontmoet(RX), 'snel']]), handL: mee ? 'greep' : 'open', vastL: mee ? g(brood, { x: -10 }) : '', r: [-60, -350], kop: { look: naar > 0.7 ? 0 : -0.85, liftR: t < 41.3 ? 1 : 0, wide: t < 41.2 ? 0.5 : 0, mond: 0.8, open: naar > 0.8 && t < M.hap + 0.08 ? 0.6 : kauw, blink: T.knipper(t, 41.25) } });
  return cam(A(t, { klok: [17, 10], licht: 'avond' }).achter + stoelen + e + r, sl(t, [[M.brood, 1.6], [M.sheriff, 1.72]]), 1375, sl(t, [[M.brood, 650], [M.sheriff, 640]]));
}

// ==================== Scène 35: de sheriff ====================
const KIST = p([[560, 846], [1000, 846], [1000, 1300], [560, 1300]], '#a8794e', 8) + f([[880, 850], [996, 850], [996, 1300], [850, 1300]], '#5f3f28') + p([[540, 822], [1020, 822], [1020, 862], [540, 862]], '#c08d5c', 7) + [930, 1010].map((y) => line([[564, y], [996, y]], 6)).join('');
function sheriff(t) {
  const X = 1290, Y = 1420, speldt = sl(t, [[M.glans + 0.2, 0], [M.speld, 1]]), gespeld = t >= M.speld, wrijf = t < M.glans - 0.1 ? Math.sin(t * 17) : 0, adem = bult(t, 42.25, 42.6), gl = bult(t, M.glans - 0.1, M.glans + 0.35);
  const recht = sl(t, [[M.speld + 0.05, 0], [M.stapel, 1, 'snel']]), klop = bult(t, M.stapel, M.stapel + 0.16) + bult(t, 44.95, 45.1), kijk = sl(t, [[M.kijk - 0.15, 0], [M.kijk + 0.1, 1]]);
  const plek = [-60, -600], borst = [-60, -690], stX = 780, scheef = 1 - prog(t, M.stapel, M.stapel + 0.12) * 0.6 - prog(t, 44.95, 45.05) * 0.4;
  const l = gespeld ? mix(borst, [stX + 112 - X, 760 + klop * 6 - Y], recht) : mix(plek, borst, speldt), r = gespeld ? mix([80, -560], [150, -480], recht) : mix([20 + wrijf * 34, -625 + wrijf * 14], [80, -560], speldt);
  const fig = Q.sheriff({ ster: gespeld, draai: lerp(-0.1, -0.5, recht), l, handL: gespeld && recht > 0.6 ? 'plat' : 'greep', vastL: gespeld ? '' : g(Q.ster(56), { y: -44 }), r, handR: 'greep', vastR: g(V2.poetsdoek(), { x: -10, y: -20, s: 0.72, r: wrijf * 14 }), kr: kijk * -4, adem: Math.sin(t * 2), kop: { look: lerp(gespeld ? -0.7 * recht : -0.3, -0.9, kijk), lookY: kijk > 0.5 ? 0 : 1, open: adem * 0.4, brow: 0.3, liftL: kijk, blink: T.knipper(t, 43.0, 44.25, 45.2) } });
  const st = g(g(V.stapel(60, { b: 210, zaad: 3 }), { x: scheef * 16 }) + g(V.stapel(60, { b: 210, zaad: 8 }), { x: -scheef * 26, y: -60, r: scheef * 4 }), { x: stX, y: 832 - klop * 5 });
  const d = D.decorF({ moment: 'dag', t });
  const glans = gl > 0.02 ? g(f([[0, -90], [12, -12], [90, 0], [12, 12], [0, 90], [-12, 12], [-90, 0], [-12, -12]], '#fffbe6'), { x: X + plek[0] - 18, y: Y - 668, s: gl, r: 20 * gl }) : '';
  return cam(d.achter + d.spoor + d.voor + KIST + st + g(fig, { x: X, y: Y }) + glans, sl(t, [[M.sheriff, 1.12], [M.kijk, 1.02], [M.klok, 1.06]]), sl(t, [[M.sheriff, 1120], [44.3, 1060], [M.klok, 1000]]), sl(t, [[M.sheriff, 580], [M.klok, 535]])) + T.plaatsbord(t, 'MONDAY', 42.35, 44.4, { x: 360, y: 200 });
}
const GEVEL = rect(-300, -300, 2520, 1700, '#8fc0c8') + p([[380, 1400], [380, 420], [960, -80], [1540, 420], [1540, 1400]], '#d9b77c', 10) + f([[1230, 160], [1532, 424], [1532, 1400], [1080, 1400]], '#93703f') + [560, 680, 800, 920].map((y) => line([[388, y], [1532, y]], 5, '#7a5a30')).join('') + p([[250, 470], [960, -140], [1670, 470], [1670, 380], [960, -240], [250, 380]], '#33283a', 10);
function klok(t) { // vijf voor twee; de hoed van de sheriff schuift onder in beeld
  const u = t - M.tikt, min = u < 0 ? 54 : 55 + 0.5 * Math.exp(-u * 12) * Math.cos(u * 60), hoed = sl(t, [[46.65, 0], [46.95, 1, 'veer']]), tik = u > 0 ? Math.exp(-u * 10) : 0;
  const kop = hoed > 0 ? g(Q.sheriff({ draai: -0.3, l: [-240, -690], handL: 'greep', vastL: g(Q.bevelen(6), { y: -14, r: -10 }), kop: { look: -0.3, brow: 0.6, mond: 0.6, blink: T.knipper(t, 47.05) } }), { x: 1330, y: 1910 - 480 * hoed, s: 0.95 }) : '';
  return cam(GEVEL + g(V.wandklok({ uur: 13, minuut: min, r: 250 }), { x: 900, y: 440 }) + kop, sl(t, [[M.klok, 1.0], [DUUR, 1.14]]), sl(t, [[M.klok, 940], [DUUR, 960]]), sl(t, [[M.klok, 480], [DUUR, 500]]), { dy: tik * 7 });
}

const SHOTS = [[M.straat, trap], [M.loop, noisy], [M.lamp, stoet], [M.vrij, lantaarn], [M.kantoor, vrij], [M.hand, kier], [M.speel, handdruk], [M.pot, schudden], [M.stil, pot], [M.grijp, niemand], [M.ruzie, terug], [M.kal, ruzie], [M.leeg, kalender], [M.tijd, leeg], [M.vlieg, tijd], [M.brood, vlieg], [M.sheriff, boterham], [M.klok, sheriff], [Infinity, klok]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 9, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
