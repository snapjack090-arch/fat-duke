// Hoofdstuk 8: RAID NUMBER TWENTY-SIX. Scène 29-31, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
// Nooit te zien wie Fisk van de trap gooit: alleen schaduwen, stof en rondvliegende onderdelen.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, easeIn, easeOut, backOut, silhouet, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import { tweeBazen } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[7];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const uitsnede = (x, y, b, h, inhoud) => `<svg x="${x}" y="${y}" width="${b}" height="${h}" viewBox="${x} ${y} ${b} ${h}">${inhoud}</svg>`;

// Momenten die ook het geluid gebruikt
export const M = {
  slok1: 2.75, neer1: 4.45, bord: 4.95, tik: 5.7, stap: [5.75, 6.25, 6.75, 7.2],
  deur: 7.36, zit: 9.95, laag: 10.45, geld: 12.55, mannen: 13.85, raam: 14.85, glij: 10.9, kop: 15.75, pak: 16.35,
  bezet: 17.0, wijs: 17.45, krijt: 19.6, streep: [20.15, 21.0], trots: 21.35, dicht: 22.55, slok2: 25.35, samen: 26.4,
  stil: 27.72, oogF: 28.85, jong: 29.95, los: 30.95, beveel: 31.25, storm: 32.35, klap: 33.9,
  trilt: 35.42, open: 36.1, trap: 36.55, plof: 37.12, fisk: 37.32, knoop: [38.35, 39.75], breed: 39.88, hoed: 40.6, kapstok: 41.5, hang: 42.15,
  laars: 42.98, stapjes: [43.1, 43.4, 43.7, 44.0], oog: 44.95, fluit: 45.75,
};

// ==================== Kantoor A ====================
// Stand uit hoofdstuk 7: twee plankjes aan één haak, met het bord uit h7.mjs. r2 = uitslag van RECEIVER NO. 2
const A = (t, { r2 = 0, ...o } = {}) => { const d = D.decorA({ boeken: 0, klok: [8, 5], bord: false, ...o }); return { ...d, achter: d.achter + g(tweeBazen({ zak: 7, a: Math.sin(t * 1.4) * 0.8 - r2 * 0.25, b: Math.sin(t * 1.4 + 1) * 0.7 + r2 }), D.BORD_A) }; };
const VX = 690, VY = 1228, VS = 0.85, FX = 1300, FS = 0.8;
const paneel = p([[494, 892], [1426, 892], [1426, 990], [494, 990]], '#432314', 6);
const tafelY = (x, b) => V2.TAFEL_Y(x, b, FX);
const buiging = (t) => (t < M.zit ? 0 : 1 + 0.35 * Math.exp(-(t - M.zit) * 3.5) * Math.sin((t - M.zit) * 17)) * prog(t, M.zit, M.zit + 0.09);
const kopje = (t, x, b, r = 0) => g(V2.kop({ t }), { x, y: tafelY(x, b) + 14, s: 1.05, r });
const inHand = (t, r = 0) => g(V2.kop({ t, schotel: false }), { x: -62, y: 30, s: 1.3, r });
const vvPunt = (X, Y) => [(X - VX) / VS, (Y - VY) / VS];
const RUST = (b) => vvPunt(VX - 125, tafelY(VX - 125, b) + 2);
// Van Valkenburg achter de tafel. b = doorbuiging, spul = extra svg op tafel
const valk = (t, fig, b, spul = '') => P.aanTafel(Q.valkenburgX, { l: RUST(b), handL: 'plat', adem: Math.sin(t * 2), ...fig }, { x: VX, y: VY, s: VS }, paneel + V2.tafelBuig({ buig: b, diep: FX }) + spul, 774);
const fiskZit = (t, fig = {}) => g(P.fisk({ steek: true, houding: 'zit', zitH: 240, draai: -0.6, adem: Math.sin(t * 2.4), ...fig, kop: { blij: 0.8, look: -0.7, blink: T.knippert(t, 4), ...(fig.kop ?? {}) } }), { x: FX, y: tafelY(FX, buiging(t)) + 262 * FS, s: FS });
const STAND = [[0, 1700, 925, 0.64], [3, 1840, 935, 0.64], [2, 1530, 905, 0.6]];
const ploeg = (t) => STAND.map(([i, x, y, s], n) => g(Q.erieMan(i, { stok: n < 2, draai: -0.5, adem: Math.sin(t * 2 + n), kop: { look: -0.7, brow: 0.5, blink: T.knippert(t, n * 2 + 1) } }), { x, y, s })).join('');
const advocaat = (t, x = 1615, y = 960, extra = {}) => g(Q.jongeAdvocaat({ draai: -0.4, r: [60, -420], handR: 'greep', vastR: g(V2.map({ kleur: 'rood' }), { y: 20, s: 0.62, r: -8 }), adem: Math.sin(t * 3), ...extra, kop: { look: -0.6, brow: -0.6, blink: T.knippert(t, 7), ...(extra.kop ?? {}) } }), { x, y, s: 0.66 });

// ==================== Scène 29 ====================
function koffie(t) {
  const op = sl(t, [[2.2, 0], [M.slok1, 1], [3.75, 1], [M.neer1 - 0.3, 0]]), tikt = t > 1 && t < 2.3 ? Math.max(0, Math.sin(t * 13)) * 8 : 0;
  const tafel = vvPunt(900, 760), r = [lerp(tafel[0], 78, op), lerp(tafel[1], -815, op)], l = RUST(0);
  l[1] -= tikt;
  const w = A(t).achter + valk(t, { l, r, handR: 'greep', vastR: inHand(t, -14 * bult(t, M.slok1, 3.8)), voorR: true, kop: { look: sl(t, [[3.9, 0], [4.3, 0.8, 'snel']]), lookY: op * 0.5, blink: Math.max(T.knipper(t, 3.2, 4.15), 0.8 * bult(t, M.slok1 + 0.1, 3.6)), mond: -0.2 } }, 0);
  return cam(w, sl(t, [[0, 1.02], [2.3, 1.1], [M.bord, 1.42]]), sl(t, [[0, 960], [2.3, 900], [M.bord, 800]]), sl(t, [[0, 545], [2.3, 540], [M.bord, 535]]));
}
function bordje(t) { // zijn hand zet het plankje van zijn eigen baas recht; achter het matglas komt iets breeds aan
  const u = t - M.tik, zwaai = t < M.tik ? 7 * prog(t, M.bord, M.tik) : 7 * Math.exp(-u * 5) * Math.cos(u * 14);
  const nadert = sl(t, [[6.1, 330], [7.2, 0]]), dreun = M.stap.reduce((a, m) => a + (t > m ? Math.exp(-(t - m) * 14) : 0), 0);
  const glas = g(P.fisk({ steek: true, houding: 'loop', draai: -0.5, fase: t }), { x: nadert, y: -110 + dreun * 5, s: 0.5 });
  const hx = sl(t, [[M.bord, 600], [5.4, 14, 'snel'], [M.tik, 14], [6.15, 14], [6.5, 700]]), hy = sl(t, [[5.4, -14], [M.tik, 14, 'snel'], [6.15, 14], [6.5, 260]]);
  const w = A(t, { r2: zwaai, glas }).achter + g(P.losseArm({ wie: 'valkenburg', van: 128, hand: 'greep' }), { x: 840 - hx * 0.9, y: 402 + hy + hx * 0.7, s: 0.95 });
  return cam(w, sl(t, [[M.bord, 1.9], [6.1, 2.0], [6.7, 1.6], [M.deur, 1.72]]), sl(t, [[M.bord, 1010], [6.1, 1010], [6.7, 1420], [M.deur, 1540]]), sl(t, [[M.bord, 330], [6.1, 330], [6.7, 450], [M.deur, 460]]), { dy: dreun * 7 });
}
function binnen(t) {
  const u = t - M.deur, b = buiging(t), loopt = clamp(u - 0.55, 0, 1.75), fase = loopt * 1.35, spring = prog(t, 9.62, M.zit), x0 = 1600 - 380 * (226 / 430) * 0.76 * fase, klaar = t >= M.zit;
  let men = '';
  [2, 0, 3].forEach((i, n) => { // de mannen volgen, om en om uit de deur
    const [, x, y, s] = STAND.find(([q]) => q === i), k = prog(t, 8.15 + n * 0.45, 8.9 + n * 0.45);
    if (k > 0) men += g(Q.erieMan(i, k < 1 ? { houding: 'loop', draai: x < 1640 ? -0.8 : 0.8, fase: k * 1.2, stok: n > 0 } : { draai: -0.5, stok: n > 0, adem: Math.sin(t * 2 + n), kop: { look: -0.7, brow: 0.5 } }), { x: lerp(1640, x, k), y: lerp(885, y, k), s: lerp(0.56, s, k) });
  });
  const ak = prog(t, 9.2, 9.9); if (ak > 0) men += advocaat(t, lerp(1650, 1615, ak), lerp(900, 960, ak), ak < 1 ? { houding: 'loop', draai: -0.8, fase: ak } : {});
  const schrik = u < 0.9;
  const fisk = klaar ? fiskZit(t, { l: [-250, -262], r: [250, -262], handL: 'plat', handR: 'plat', kop: { blij: 1, open: 0.3 * bult(t, M.zit, M.zit + 0.5) } })
    : g(P.fisk({ steek: true, houding: spring > 0 ? 'zit' : loopt > 0 ? 'loop' : 'sta', zitH: lerp(226, 240, spring), fase, draai: -0.7 * prog(u, 0.45, 0.6), adem: Math.sin(t * 5), ...(schrik ? { l: [lerp(-190, -300, easeOut(prog(u, 0, 0.12))), -640], r: [300, -640], handL: 'open', handR: 'open' } : {}), kop: { blij: 1, open: schrik ? 0.6 : 0, look: -0.6 } }), { x: lerp(x0, FX, spring), y: lerp(950 + 40 * prog(u, 0.55, 2), tafelY(FX, 0) + 262 * FS, spring) - 90 * Math.sin(spring * Math.PI), s: lerp(0.72, FS, prog(u, 0.55, 2.2)) });
  const kx = 900, w = A(t, { deur: easeOut(prog(u, 0, 0.12)) }).achter + men + valk(t, { r: vvPunt(kx + 50, tafelY(kx, b) - 22), handR: 'greep', kop: { look: 0.8, liftR: t > M.zit ? 1 : 0, blink: T.knipper(t, 7.95, 9.3), mond: -0.4 } }, b, kopje(t, kx, b, 4 * b)) + fisk;
  return cam(w, sl(t, [[M.deur, 1.5], [7.9, 1.34], [9.4, 1.12], [M.laag, 1.16]]), sl(t, [[M.deur, 1560], [7.9, 1480], [9.4, 1110], [M.laag, 1090]]), sl(t, [[M.deur, 590], [9.4, 575]]), stoot(t, t < 9 ? M.deur + 0.1 : M.zit, t < 9 ? 14 : 20));
}
const KX = (t) => sl(t, [[M.glij, 900], [M.kop, 930], [M.pak, 968]]) + (t > M.glij && t < M.pak ? Math.sin(t * 24) * 1.5 : 0);
const biljet = (r = 0) => g(p([[-46, -22], [46, -22], [46, 22], [-46, 22]], '#7fae7a', 5) + f([[14, -19], [43, -19], [43, 19], [-4, 19]], '#4d7a55') + ell(0, 0, 13, 13, '#d8e6bc', 4), { r });
function western(t) { // laag vanaf de tafelrand, tegenover elkaar
  const b = buiging(t), geld = t > M.geld, uit = easeOut(prog(t, M.geld, M.geld + 0.22)), wijst = bult(t, 10.9, 12.3);
  const fig = geld ? { l: [lerp(-120, -285, uit), lerp(-420, -690, uit)], r: [lerp(120, 285, uit), lerp(-420, -690, uit)], handL: 'open', handR: 'open', draai: -0.3, kop: { open: 0.6, blij: 1, look: -0.2 } }
    : { l: [lerp(-250, -110, wijst), lerp(-262, -470, wijst)], handL: wijst > 0.4 ? 'wijs' : 'plat', r: [250, -262], handR: 'plat', kr: wijst * 4, kop: { open: t < 12.2 ? 0.35 * Math.max(0, Math.sin(t * 9)) : 0, blij: 0.9 } };
  let regen = '';
  if (geld) for (let i = 0; i < 26; i++) { const u = t - M.geld - (i % 9) * 0.05, z = i % 2 ? 1 : -1; if (u > 0) regen += g(biljet(i * 47 + u * 210 * z), { x: FX + z * 170 + (((i * 83) % 700) - 350) * easeOut(prog(u, 0, 0.9)) * 1.3, y: 480 - 900 * u * (0.6 + (i % 5) * 0.1) + 900 * u * u, sx: Math.cos(u * 8 + i), s: 0.8 }); }
  const x = KX(t), w = A(t, { deur: 0.95 }).achter + ploeg(t) + advocaat(t) + valk(t, { r: vvPunt(VX + 110, tafelY(VX + 110, b)), handR: 'plat', draai: 0.3, kop: { look: 0.8, blink: T.knipper(t, 11.4, 13.1), knijp: 0.3, mond: -0.5 } }, b, kopje(t, x, b, 6)) + fiskZit(t, fig) + regen;
  return cam(w, sl(t, [[M.laag, 1.42], [M.geld, 1.5], [M.mannen, 1.36]]), sl(t, [[M.laag, 985], [M.geld, 1010], [M.mannen, 1030]]), sl(t, [[M.laag, 585], [M.mannen, 560]]), { r: sl(t, [[M.laag, -2.5], [M.mannen, 0]]), ...stoot(t, M.geld, 8) });
}
function onbeperkt(t) { // steeds meer hoofden in de deur, en dan ook nog in het raam op de tweede verdieping
  const pop = (t0) => backOut(prog(t, t0, t0 + 0.16));
  if (t < M.raam) {
    const rij = [[0, 1600, 1130, 0], [4, 1690, 1080, 0.18], [1, 1560, 960, 0.34], [5, 1660, 905, 0.48], [6, 1580, 800, 0.62], [3, 1690, 745, 0.75]];
    const vol = [...rij].reverse().map(([i, x, y, d]) => { const k = pop(M.mannen + d); return k > 0 ? g(Q.erieMan(i, { adem: Math.sin(t * 4 + i), kr: (i % 2 ? -1 : 1) * 7, kop: { brow: 0.4, look: -0.5, blink: T.knippert(t, i) } }), { x, y: y + 260 * (1 - k), s: 0.56 }) : ''; }).join('');
    const w = A(t, { deur: 0.95 }).achter + uitsnede(1504, 254, 252, 1000, vol) + advocaat(t, 1450, 985, { kr: -5, kop: { look: 0.9, wide: 0.8, brow: -1 } });
    return cam(w, sl(t, [[M.mannen, 1.6], [M.raam, 1.75]]), 1570, 570);
  }
  const vol = [[2, 392, 830, 0.42, 0.22], [6, 240, 815, 0.42, 0.08], [0, 318, 890, 0.46, 0.4]].map(([i, x, y, s, d]) => { const k = pop(M.raam + d); return k > 0 ? g(Q.erieMan(i, { kr: 5 - i * 2, adem: Math.sin(t * 5 + i), kop: { look: 0.7, brow: 0.3, blink: T.knippert(t, i + 3) } }), { x, y: y + 230 * (1 - k), s }) : ''; }).join('');
  const la = backOut(prog(t, M.raam + 0.5, M.raam + 0.66)), kast = la > 0 ? uitsnede(563, 344, 144, 186, g(Q.erieMan(5, { kop: { look: -0.5, wide: 0.4 }, kr: 6 }), { x: 635, y: 880 + 200 * (1 - la), s: 0.5 })) : '';
  return cam(A(t, { raam: 1 }).achter + uitsnede(180, 372, 270, 196, vol) + kast, sl(t, [[M.raam, 1.75], [M.kop, 1.6]]), sl(t, [[M.raam, 700], [M.raam + 0.16, 420, 'snel'], [M.kop, 450]]), 470);
}
function vangt(t) { // de hand zakt zonder dat hij kijkt, precies op het kopje
  const b = 1, x = KX(t), y = tafelY(x, b) - 22, gepakt = t >= M.pak, plek = vvPunt(x + 50, y), r = gepakt ? plek : sl(t, [[M.kop, vvPunt(VX + 110, tafelY(VX + 110, b))], [16.08, vvPunt(985, 690)], [M.pak, plek, 'snel']]);
  const w = A(t, { deur: 0.95 }).achter + valk(t, { r, handR: gepakt ? 'greep' : t > 15.95 ? 'open' : 'plat', draai: 0.25, kop: { look: 0.75, lookY: 0, knijp: 0.3, mond: -0.5, liftR: gepakt ? 1 : 0, blink: T.knipper(t, 16.75) } }, b, kopje(t, x, b, 7)) + fiskZit(t, { l: [-250, -262], r: [250, -262], handL: 'plat', handR: 'plat', kop: { lookY: gepakt ? 1 : 0, look: -0.9, brow: gepakt ? 0.6 : -0.3, blij: gepakt ? 0.4 : 0.9 } });
  return cam(w, sl(t, [[M.kop, 1.55], [M.bezet, 1.68]]), 960, 590, stoot(t, M.pak, 5));
}

// ==================== Scène 30: schot en tegenschot ====================
function bezet(t) {
  const k = sl(t, [[M.bezet, 0], [M.wijs, 1, 'snel'], [18.95, 1], [19.3, 0]]), tik = t > M.wijs && t < 18.6 ? Math.max(0, Math.sin((t - M.wijs) * 9)) : 0, b = 1;
  const w = A(t, { deur: 0.95, r2: tik * 2 }).achter + valk(t, { r: [lerp(140, 215, k), lerp(-520, -835 - tik * 20, k)], handR: k > 0.5 ? 'wijs' : 'plat', draai: 0.15, kop: { look: 0.6, brow: 0.5, mond: -0.6, open: t > 17.1 && t < 19.2 ? 0.25 * Math.max(0, Math.sin(t * 8)) : 0, blink: T.knipper(t, 18.7) } }, b, kopje(t, 968, b, 7)) + fiskZit(t, { l: [-250, -262], r: [250, -262], handL: 'plat', handR: 'plat', kr: 4 * prog(t, 18, 18.4), kop: { lookY: 0 } });
  return cam(w, sl(t, [[M.bezet, 1.5], [M.krijt, 1.72]]), sl(t, [[M.bezet, 900], [M.krijt, 880]]), 490);
}
const MUUR = rect(-300, -300, 2520, 1700, '#6b2f3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, INK, 0.1)).join('') + f([[100, -200], [900, -200], [1700, 1300], [700, 1300]], '#ffe2a6', 0.13) + rect(-300, 890, 2520, 600, '#7a4629') + rect(-300, 896, 2520, 18, '#4d2a1c') + line([[-300, 890], [2220, 890]], 7);
function krijt(t) {
  const k = prog(t, M.streep[0], M.streep[1]), S = 1.45, tx = 400, ty = 330, X = tx + 300 * S, y0 = ty + 120 * S, py = y0 + 84 * S * k, klaar = t > M.trots, fx = 1290, fy = 1290, fs = 1.2;
  const naar = (x, y) => [(x - fx) / fs, (y - fy) / fs], l = sl(t, [[M.krijt, naar(X + 60, y0 - 60)], [M.streep[0], naar(X, y0)], [M.streep[1], naar(X, y0 + 84 * S)], [M.trots, naar(X + 40, y0 + 150)], [M.trots + 0.3, naar(980, 500), 'snel']]);
  if (t > M.streep[0] && t < M.streep[1]) l[1] = naar(0, py)[1];
  const w = MUUR + g(V2.turf({ n: k > 0 ? 26 : 25, nieuw: k > 0 ? k : 1 }), { x: tx, y: ty, s: S }) + g(P.fisk({ steek: true, draai: klaar ? -0.2 : -0.7, l, handL: klaar ? 'open' : 'greep', vastL: klaar ? '' : g(V2.krijt(), { x: -4, y: -8, r: 10 }), r: klaar ? [185, -300] : [215, -330], handR: 'rust', adem: Math.sin(t * 2.5) + (klaar ? 2 * bult(t, M.trots, M.trots + 0.5) : 0), kr: klaar ? 5 : -3, kop: { blij: klaar ? 1 : 0.5, look: klaar ? 0 : -0.9, lookY: klaar ? 0 : 0.5, knijp: klaar ? 0 : 0.2, brow: klaar ? -0.8 : 0.3, blink: T.knipper(t, 19.9, 21.95) } }), { x: fx, y: fy, s: fs });
  let stof = ''; if (k > 0) for (let i = 0; i < 9; i++) { const u = t - M.streep[0] - i * 0.09; if (u > 0 && u < 0.9) stof += ell(X + ((i * 37) % 40) - 20, y0 + 84 * S * prog(t - u, ...M.streep) + 200 * u * u + 10, 5, 5, '#f4ead2'); }
  return cam(w + stof, sl(t, [[M.krijt, 1.02], [M.dicht, 1.16]]), sl(t, [[M.krijt, 940], [M.dicht, 1010]]), sl(t, [[M.krijt, 545], [M.dicht, 520]]));
}
// Van Valkenburg van dichtbij, met of zonder kopje aan de lippen
const vvDichtbij = (t, op, kop = {}) => A(t, { deur: 0.95 }).achter + valk(t, { r: [lerp(170, 84, op), lerp(-600, -812, op)], handR: 'greep', vastR: inHand(t, -16 * op), voorR: true, kop: { look: 0.6, mond: -0.3, ...kop } }, 1);
function slok(t) {
  const op = sl(t, [[24.75, 0], [M.slok2, 1], [M.samen, 1]]), lift = t > 23.6 && t < 25 ? 1 : 0;
  return cam(vvDichtbij(t, op, { liftR: lift, blink: Math.max(T.knipper(t, 23.2, 24.6), op > 0.9 ? 1 : 0), open: t > 22.7 && t < 24.7 ? 0.2 * Math.max(0, Math.sin(t * 8)) : 0, mond: lift ? 0.4 : -0.3 }), sl(t, [[M.dicht, 2.0], [M.samen, 2.45]]), sl(t, [[M.dicht, 790], [M.samen, 735]]), sl(t, [[M.dicht, 470], [M.samen, 490]]));
}
function samen(t) {
  const b = 1, neer = sl(t, [[M.samen, 0], [27.0, 1]]), a = [84, -812], c = vvPunt(957, tafelY(910, b) - 22);
  const w = A(t, { deur: 0.95 }).achter + ploeg(t) + advocaat(t) + valk(t, { r: [lerp(a[0], c[0], neer), lerp(a[1], c[1], neer)], handR: 'greep', vastR: inHand(t), voorR: true, kop: { look: 0.8, mond: -0.5, blink: T.knipper(t, 27.3) } }, b) + fiskZit(t, { l: sl(t, [[26.7, [-250, -262]], [27.0, [-60, -400]]]), handL: t > 26.85 ? 'rust' : 'plat', r: sl(t, [[26.7, [250, -262]], [27.0, [60, -420]]]), handR: t > 26.85 ? 'rust' : 'plat', kop: { blij: 0.6, brow: 0.2 } });
  return cam(w, sl(t, [[M.samen, 1.1], [M.stil, 1.22]]), 1040, 560);
}
// Volledige stilte: steeds smallere western-kaders
const balken = (k) => rect(-10, -10, 1940, 10 + 285 * k, '#05040a') + rect(-10, 1080 - 285 * k, 1940, 300, '#05040a');
function ogenV(t) {
  const u = t - M.stil; return cam(vvDichtbij(t, 0, { look: 0.8, knijp: sl(u, [[0, 0.1], [0.5, 0.65]]), brow: 0.6, blink: 0 }), 2.6 + u * 0.14, 692, 432) + balken(easeOut(prog(u, 0, 0.18)));
}
function ogenF(t) {
  const u = t - M.oogF, tr = u > 0.35 && u < 0.75 ? Math.sin(u * 60) * 0.35 : 0;
  return cam(A(t, { deur: 0.95 }).achter + fiskZit(t, { adem: 0, kop: { look: -0.85, knijp: sl(u, [[0, 0], [0.4, 0.5]]), blij: 0.6 + tr, liftR: u > 0.35 ? 1 : 0, blink: 0 } }), 2.75 + u * 0.14, FX - 8, 392) + balken(1);
}
function ogenJ(t) { // de jonge advocaat kijkt van de een naar de ander en slikt
  const u = t - M.jong, look = sl(u, [[0, -0.95], [0.28, -0.95], [0.38, 0.95], [0.66, 0.95], [0.76, 0]]), slik = bult(u, 0.76, 0.95);
  const w = MUUR + g(Q.erieMan(0, { draai: 0.2, kop: { look: 0.3, brow: 0.6 } }), { x: 520, y: 1900, s: 1.55 }) + g(Q.erieMan(3, { draai: -0.2, kop: { look: -0.3, brow: 0.6 } }), { x: 1400, y: 1900, s: 1.55 }) + g(Q.jongeAdvocaat({ ky: -slik * 8, kop: { look, wide: 0.5, brow: -1, open: 0.2 * slik, mond: -0.8 } }), { x: 960, y: 1760, s: 1.62 });
  return cam(w, 1.0 + u * 0.05, 960, 520) + balken(1);
}

// ==================== Scène 31 ====================
function beveel(t) {
  const k = easeOut(prog(t, M.beveel, M.beveel + 0.14)), terug = bult(t, M.los, M.beveel), ren = t > 31.6;
  const men = STAND.map(([i, x, y, s], n) => { const v = 761 * s * 1.5, u = Math.max(0, t - 31.6 - n * 0.1); return g(Q.erieMan(i, u > 0 ? { houding: 'ren', draai: -0.8, fase: u * 1.5, stok: n < 2, kop: { open: 0.6, brow: 1, look: -0.6 } } : { stok: n < 2, draai: -0.5, adem: Math.sin(t * 9 + n) * 2, kop: { brow: 1, look: -0.8 } }), { x: x - v * u, y: y + 10, s }); }).join('');
  const w = A(t, { deur: 0.95 }).achter + advocaat(t, 1640, 960, { opHoed: 'l', kop: { wide: 0.7 } }) + men + valk(t, { r: vvPunt(957, tafelY(910, 1) - 22), handR: 'greep', vastR: inHand(t), voorR: true, kop: { look: ren ? 0.8 : 0.6, liftL: ren ? 1 : 0, blink: T.knipper(t, 31.9) } }, 1)
    + fiskZit(t, { l: [lerp(-120, -440, k) + 40 * terug, lerp(-440, -600, k)], handL: 'wijs', r: [190, -330], handR: 'rust', leun: -3 * k + 3 * terug, kop: { open: 0.75 * k, brow: 0.7, blij: 0.8 } });
  return cam(w, sl(t, [[M.los, 1.3], [M.beveel, 1.42, 'snel'], [M.storm, 1.36]]), sl(t, [[M.los, 1200], [M.storm, 1130]]), 555, stoot(t, M.beveel + 0.1, 8));
}
// Hoekige stofwolk van bollen
const BOLLEN = [[-190, 30, 110], [180, 40, 120], [-90, -80, 120], [90, -95, 125], [0, 60, 150], [-250, 90, 80], [250, 95, 84]];
const wolk = (x, y, s, t) => { // eerst alle omtrekken, dan alle vlakken: samen één wolk
  const V9 = BOLLEN.map(([a, b, r], i) => { const q = r * (1 + 0.08 * Math.sin(t * 17 + i * 2)); return [a, b, q, Array.from({ length: 9 }, (_, j) => { const h = (j / 9) * Math.PI * 2 + t * (i % 2 ? 2 : -2); return [a + Math.cos(h) * q, b + Math.sin(h) * q]; })]; });
  return g(V9.map(([, , , v]) => p(v, '#e6d8b8', 13)).join('') + V9.map(([, , , v]) => f(v, '#e6d8b8')).join('') + V9.map(([a, b, q]) => line([[a - q * 0.1, b + q * 0.62], [a + q * 0.38, b + q * 0.5], [a + q * 0.62, b + q * 0.12]], 15, '#c2ac84')).join(''), { x, y, s });
};
function storm(t) { // twee stoeten rennen op elkaar af, dan valt de deur dicht
  const u = t - M.storm, d = 1.16, k = Math.min(u, d), v = 520, na = Math.max(0, u - d), stof = prog(u, d - 0.1, d + 0.4);
  let w = A(t).achter + valk(t, { handR: 'greep', r: vvPunt(957, tafelY(910, 1) - 22), vastR: inHand(t), voorR: true, kop: { look: Math.sin(t * 6), brow: 0.3 } }, 1) + fiskZit(t, { l: [-300, -640], r: [300, -640], handL: 'open', handR: 'open', kop: { open: 0.6, blij: 1 } });
  for (let i = 2; i >= 0; i--) w += g(Q.ramseyMan([1, 0, 3][i], { houding: 'ren', draai: 0.8, fase: t * 1.5 + i * 0.3, kop: { open: 0.5, brow: 1, look: 0.7 } }), { x: 190 - i * 210 + v * k + na * 60, y: 985 - (i % 2) * 24, s: 0.68 }) + g(Q.erieMan([0, 3, 2][i], { houding: 'ren', draai: -0.8, fase: t * 1.5 + i * 0.4, stok: i < 2, kop: { open: 0.5, brow: 1, look: -0.7 } }), { x: 1730 + i * 210 - v * k - na * 60, y: 985 - (i % 2) * 24, s: 0.68 });
  if (stof > 0) w += wolk(960, 760, 1.5 * easeOut(stof), t);
  return cam(w, sl(u, [[0, 1.0], [d, 1.24], [d + 0.4, 1.4]]), 960, 600, stoot(t, M.storm + d, 16));
}
// De deur naar de trap, van heel dichtbij en vanaf de overloop. open 0..1 (naar de camera toe, scharnier rechts)
const DX = 600, DB = 720, DY = 20, DH = 1010;
const MATGLAS = [DX + 95, 85, DB - 190, 500];
function deurGroot(open, schaduwen, inhoud = '', bons = 0) {
  const wand = rect(-300, -300, 2520, 1700, '#8a4a3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, '#5f2f28', 0.4)).join('') + rect(-300, 1030, 2520, 400, '#6d3d28') + line([[-300, 1030], [2220, 1030]], 7);
  const lijst = p([[DX - 56, DY - 56], [DX + DB + 56, DY - 56], [DX + DB + 56, 1030], [DX - 56, 1030]], '#9a5a34', 8) + f([[DX + DB, DY], [DX + DB + 52, DY - 52], [DX + DB + 52, 1026], [DX + DB, 1026]], '#5a2f1c');
  const w = DB * (1 - open * 0.8), sk = open * 90, X = (u) => DX + DB - u * w, Y = (u, v) => DY + v * DH + u * sk * (v < 0.5 ? -1 : 1) * 0.6, q = (a, b, c, d) => [[X(a), Y(a, b)], [X(c), Y(c, b)], [X(c), Y(c, d)], [X(a), Y(a, d)]];
  const [gx, gy, gb, gh] = MATGLAS, dicht = open < 0.02;
  const blad = p(q(0, 0, 1, 1), '#8a5030', 8) + f(q(0, 0, 0.09, 1), '#5a2f1c') + (dicht ? p([[gx - 14, gy - 14], [gx + gb + 14, gy - 14], [gx + gb + 14, gy + gh + 14], [gx - 14, gy + gh + 14]], '#5a2f1c', 6) + uitsnede(gx, gy, gb, gh, rect(gx, gy, gb, gh, '#e6dcae') + schaduwen + f([[gx + 40, gy + gh], [gx + 190, gy + gh], [gx + 400, gy], [gx + 250, gy]], '#ffffff', 0.2)) + line([[gx, gy], [gx + gb, gy], [gx + gb, gy + gh], [gx, gy + gh], [gx, gy]], 7) : p(q(0.13, 0.07, 0.87, 0.56), '#cfd9c8', 6)) + p(q(0.13, 0.64, 0.46, 0.94), '#5a2f1c', 6) + p(q(0.54, 0.64, 0.87, 0.94), '#5a2f1c', 6) + ell(X(0.935), Y(0.935, 0.6), 24, 24, V.K.goud, 6);
  return wand + lijst + (dicht ? '' : uitsnede(DX, DY, DB, DH, rect(DX, DY, DB, DH, '#3a1f2a') + inhoud)) + g(blad, { x: bons });
}
export const BONZEN = [34.12, 34.38, 34.72, 34.98, 35.24];
const SCH = '#4a4460';
function schimmen(t) { // een kluwen schaduwen: niet te zien wie wie is
  const s = (fig, x, y) => g(silhouet(fig, SCH), { x, y, s: 1.05 }), z = Math.sin(t * 11), q = Math.sin(t * 8 + 1);
  return s(Q.ramseyMan(1, { l: [-230, -900 + 160 * z], r: [240, -760 - 150 * q], leun: 7 * z }), 850 + 60 * q, 1340) + s(Q.erieMan(0, { l: [-260, -760 + 140 * q], r: [200, -930 - 120 * z], leun: -8 * q }), 1090 + 70 * z, 1360) + s(Q.erieMan(3, { l: [-150, -930], r: [250, -900 + 130 * z], leun: 10 * q }), 970 - 110 * z, 1430)
    + g(silhouet(V2.uniformstuk('steek'), SCH), { x: 960 + 170 * Math.sin(t * 5), y: 190 + 60 * Math.cos(t * 9), r: t * 260, s: 1.1 }) + (t > 34.75 ? g(silhouet(V.strohoed(), SCH), { x: lerp(760, 1200, prog(t, 34.75, 35.35)), y: 300 - 150 * bult(t, 34.75, 35.35), r: t * 420, s: 0.9 }) : '');
}
function deurDicht(t) {
  const open = 1 - easeIn(prog(t, M.klap - 0.14, M.klap)), bons = BONZEN.reduce((a, m) => a + (t > m ? Math.exp(-(t - m) * 16) * Math.sin((t - m) * 70) * 12 : 0), 0);
  return cam(deurGroot(open, schimmen(t), rect(DX, DY, DB, DH, '#8d3a4a') + wolk(960, 640, 1.5, t), bons), sl(t, [[M.klap, 1], [M.trilt, 1.1]]), 960, sl(t, [[M.klap, 540], [M.trilt, 500]]), stoot(t, M.klap, 22));
}
function kopTrilt(t) {
  const u = t - M.trilt, a = Math.max(...[0.02, 0.22, 0.44].map((m) => (u > m ? Math.exp(-(u - m) * 7) : 0))), tr = Math.sin(t * 80) * 7 * a, hop = Math.abs(Math.sin(t * 40)) * 16 * a;
  const blad = p([[-200, 690], [2120, 690], [2120, 850], [-200, 850]], '#b5703e', 9) + f([[-200, 790], [2120, 790], [2120, 846], [-200, 846]], '#6d3d22') + rect(-200, 852, 2320, 400, '#432314') + line([[100, 730], [800, 730]], 5, '#6d3d22') + line([[1100, 752], [1700, 752]], 5, '#6d3d22');
  const druppels = [0, 1, 2, 3].map((i) => { const v = u - 0.06 - (i % 2) * 0.2; return v > 0 && v < 0.45 ? ell(960 + (i - 1.5) * 210 * v * 1.6, 440 - 420 * v + 1300 * v * v, 11, 15, '#4a2a1c', 4) : ''; }).join('');
  return cam(MUUR + blad + g(V2.kop({ t, damp: false }), { x: 960 + tr, y: 742 - hop, s: 4.2, r: tr * 0.5 }) + druppels, 1.0 + u * 0.12, 960, 560, { dx: tr * 0.4, dy: hop * 0.4 });
}
const RESTEN = [['epaulet', -0.9, 1], ['medaille', -0.35, 1.2], ['steek', 0.25, 1.3], ['epaulet', 0.8, 1], ['knoop', -0.6, 1.5], ['medaille', 0.55, 1.1], ['knoop', 0.1, 1.7]];
function vliegt(t) { // de deur slaat open: stof, en alleen onderdelen
  const u = t - M.open, open = easeOut(prog(u, 0, 0.1)), hv = Math.max(0, u - 0.1);
  const spul = RESTEN.map(([w, a, s], i) => { const v = Math.max(0, u - 0.03 - i * 0.022), k = v / 0.42; return v ? g(V2.uniformstuk(w), { x: 960 + a * 1500 * k, y: 560 - 700 * v * (1 - (i % 3) * 0.4) + 1500 * v * v, r: v * 700 * (i % 2 ? 1 : -1), s: s * (0.7 + 3 * k) }) : ''; }).join('');
  return cam(deurGroot(Math.max(0.03, open), '', wolk(960, 600, 1.9, t)) + wolk(960, 720, 0.6 + 2 * easeOut(prog(u, 0, 0.45)), t) + spul + (hv ? g(V.strohoed(), { x: 900 - 500 * hv, y: 430 - 500 * hv + 700 * hv * hv, r: -hv * 500, s: 1.1 + 2.4 * hv }) : ''), 1, 960, 540, stoot(t, M.open, 26));
}
const HOEDPLEK = [1262, 330], LX = 470, LY = 1000, LS = 0.62;
// Fisk onderaan de trap, hoofd naar links, voeten nog naar de trap
function zonderEpauletten(svg) {
  for (const z of [-1, 1]) {
    const eerste = p([[z * -34 - 6, 0], [z * -34 + 8, 0], [z * -34 + 7 + z * 3, 42], [z * -34 - 5 + z * 3, 42]], V.K.goud, 3.5), a = svg.indexOf(eerste); if (a < 0) throw new Error('epaulet niet gevonden');
    let i = svg.lastIndexOf('<g ', a), n = 0, j = i; const van = i;
    do { const o = svg.indexOf('<g ', j), c = svg.indexOf('</g>', j); if (o >= 0 && o < c) { n++; j = o + 3; } else { n--; j = c + 4; } } while (n);
    svg = svg.slice(0, van) + svg.slice(j);
  }
  return svg;
}
const ligt = (P0 = {}) => g(zonderEpauletten(Q.fiskGevallen({ dir: -1, ...P0 })), { x: LX, y: LY, s: LS });
function omlaag(t) { // de trap af, mee met de onderdelen
  const u = t - M.trap, k = prog(u, 0, M.plof - M.trap), d = D2.decorTrap({ deur: 0.95 });
  const spul = RESTEN.map(([w, , s], i) => { const q = clamp(k * 1.12 - i * 0.03), [x, y] = D2.treeXY(q); return g(V2.uniformstuk(w), { x: x - 20 + ((i * 53) % 150) - 75 - 90 * q, y: y - 80 - 125 * Math.abs(Math.sin(q * 11 + i * 1.7)) * (1 - q * 0.5), r: q * 900 * (i % 2 ? 1 : -1), s: s * 0.62 }); }).join('');
  const hk = prog(u, 0, 0.5), hoed = g(V.strohoed(), { x: lerp(1400, HOEDPLEK[0], hk), y: lerp(200, HOEDPLEK[1] - 5, hk) - 90 * Math.sin(hk * Math.PI), r: -360 * hk, s: 0.55 });
  const [cx, cy] = D2.treeXY(k), stof = t > M.plof - 0.05 ? wolk(470, 880, 1.15 * easeOut(prog(t, M.plof - 0.05, M.plof + 0.15)), t) : '';
  return cam(d.achter + d.voor + hoed + wolk(cx - 20, cy - 80, 0.5, t) + spul + stof, 1.6, sl(k, [[0, 1160], [1, 640]]), sl(k, [[0, 330], [1, 735]]), { r: Math.sin(t * 40) * 1.2, ...stoot(t, M.plof, 30) });
}
const onderdelen = (los = 1) => g(V2.uniformstuk('epaulet'), { x: 905, y: 1040, s: 0.62, r: 14 }) + g(V2.uniformstuk('epaulet'), { x: 150, y: 1016, s: 0.62, r: -8 }) + g(V2.uniformstuk('steek'), { x: 790, y: 1000, s: 0.75, r: 12 }) + (los ? g(V2.uniformstuk('medaille'), { x: 700, y: 1030, s: 0.6, r: 80 }) : '');
function fiskLigt(t) {
  const u = t - M.fisk, d = D2.decorTrap({ deur: 0.95 }), k = easeOut(prog(u, 0, 0.9)), zwaait = t > 38.45 ? Math.sin((t - 38.45) * 9) * 34 * Math.exp(-(t - 38.45) * 0.8) : 0;
  const kn = prog(t, ...M.knoop), rolt = easeOut(kn), kx = lerp(735, 262, rolt), tol = kn > 0.7 ? Math.abs(Math.cos((kn - 0.7) * 40)) : 1;
  const med = prog(t, 37.55, 37.85), stofK = 1 - easeOut(prog(u, 0.05, 0.75));
  const w = d.achter + d.voor + onderdelen(0) + ligt({ l: [-330, -640 + zwaait], kop: { blij: 0.8 + 0.2 * bult(t, 38.3, 38.8), mond: 1, wide: 0.5 * (1 - prog(u, 0.7, 1)), look: sl(t, [[38.35, 0], [38.7, 0.5], [39.75, -0.7]]), blink: T.knipper(t, 37.95, 38.15, 39.3) } })
    + g(V2.uniformstuk('medaille'), { x: 610, y: lerp(560, 722, easeIn(med)) - 26 * bult(t, 37.85, 38.05), r: 260 * med + 60, s: 0.6 }) + (kn > 0 ? g(V2.uniformstuk('knoop'), { x: kx, y: 1040 - 26 * Math.abs(Math.sin(rolt * 9)) * (1 - rolt), r: -rolt * 1500, s: 1.1, sy: kn >= 1 ? 0.35 : lerp(0.35, 1, tol) }) : '')
    + (stofK > 0.02 ? wolk(470, 880, 1.15 * stofK, t) + wolk(470 - 420 * k, 950, 0.5 * stofK, t) + wolk(470 + 420 * k, 950, 0.5 * stofK, t) : '');
  return cam(w, sl(t, [[M.fisk, 1.75], [M.breed, 1.95]]), sl(t, [[M.fisk, 500], [M.breed, 450]]), sl(t, [[M.fisk, 800], [M.breed, 830]]));
}
function breed(t) { // Fisk beneden, de strohoed boven; een mouw haalt de hoed binnen
  const pak = t >= M.hoed, ax = sl(t, [[40.05, 1600], [M.hoed, HOEDPLEK[0] + 62, 'snel'], [40.78, HOEDPLEK[0] + 62], [41.2, 1660]]), ay = 318 - 40 * bult(t, M.hoed, 41.2);
  const arm = ax < 1590 ? g(P.losseArm({ wie: 'valkenburg', van: 352, hand: 'greep' }), { x: ax, y: ay, s: 0.5 }) : '';
  const hx = pak ? ax - 62 : HOEDPLEK[0], hy = pak ? ay + 7 : HOEDPLEK[1] - 5, hoed = hx < 1540 ? g(V.strohoed(), { x: hx, y: hy, s: 0.55, r: pak ? 10 * bult(t, M.hoed, 41.2) : 0 }) : '';
  const d = D2.decorTrap({ deur: 0.95 }), voelt = t > 40.1;
  const jong = g(Q.jongeAdvocaat({ hoed: false, draai: 0.6, kr: -4, l: [-40, -900], handL: voelt ? 'plat' : 'open', r: [90, -330], handR: 'rust', adem: Math.sin(t * 5), kop: { look: 0.7, lookY: 0, wide: 0.7, brow: -1, mond: -0.7 } }), { x: 128, y: 960, s: 0.58 });
  // de mouw komt uit de deuropening (x 1330-1560) en verdwijnt daar ook weer in
  const w = d.achter + uitsnede(-300, -200, 1856, 900, arm + hoed) + d.voor + jong + onderdelen(1) + ligt({ kop: { blij: 0.9, look: 0.5, blink: T.knipper(t, 40.4) } });
  return cam(w, sl(t, [[M.breed, 1.04], [M.kapstok, 1.1]]), sl(t, [[M.breed, 900], [M.kapstok, 880]]), sl(t, [[M.breed, 580], [M.kapstok, 560]]));
}
function kapstok(t) {
  const hangt = t >= M.hang, s = 0.8, X = 1585, Y = 990, haak = [1330, 384], bij = (dy) => [(haak[0] - X + 42) / s, (haak[1] - Y + dy) / s], l = sl(t, [[M.kapstok, [-190, -640]], [M.hang, bij(-4)], [42.35, bij(-20)], [42.75, [-180, -330]]]);
  const hoed = hangt ? '' : g(V.strohoed(), { x: -42 / s, y: 5, s: 0.62 / s, r: -14 * prog(t, 41.9, M.hang) }), op = sl(t, [[42.4, 0], [42.8, 1]]);
  const fig = Q.valkenburgX({ draai: -0.4, r: [lerp(190, 84, op), lerp(-560, -790, op)], handR: 'greep', vastR: inHand(t, -10 * op), voorR: true, l, handL: t > 42.4 ? 'rust' : 'greep', vastL: hoed, adem: Math.sin(t * 2), kop: { look: t > 42.45 ? 0.3 : -0.8, lookY: 0, mond: -0.2, liftL: t > 42.45 ? 1 : 0, blink: T.knipper(t, 42.4) } });
  return cam(A(t, { deur: 0.95, hoed: hangt, klok: [8, 20] }).achter + g(fig, { x: X, y: Y, s }), sl(t, [[M.kapstok, 1.35], [M.laars, 1.5]]), sl(t, [[M.kapstok, 1330], [M.laars, 1390]]), sl(t, [[M.kapstok, 510], [M.laars, 470]]));
}
const VLOER = rect(-300, -300, 2520, 1700, '#8a4a3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 260, -300, 90, 1700, '#5f2f28', 0.4)).join('') + rect(-300, 640, 2520, 900, '#6d3d28') + line([[-300, 640], [2220, 640]], 8) + Array.from({ length: 12 }, (_, i) => line([[960 + (i * 200 - 1100) * 0.7, 640], [i * 330 - 900, 1300]], 5, '#4a281c')).join('');
function laarzen(t) { // piepkleine laarzen naast een epaulet die groter is; het hoofd blijft buiten beeld voor hoofdstuk 9
  const n = M.stapjes.filter((m) => t >= m).length, k = n ? n - 1 + prog(t, M.stapjes[n - 1], M.stapjes[n - 1] + 0.2) : 0, x = 190 + 112 * k, stil = t > 44.25, tik = stil ? Math.max(0, Math.sin((t - 44.25) * 14)) : 0;
  const man = Q.nepagent({ houding: stil ? 'sta' : 'loop', draai: 0.8, fase: 0.05 + k * 0.5 });
  const w = VLOER + g(V2.uniformstuk('epaulet'), { x: 1225, y: 805, s: 3.8, r: 3 }) + g(V2.uniformstuk('knoop'), { x: 930, y: 872, s: 2.5, sy: 0.4 }) + ell(x + 20, 872, 230, 16, INK) + g(man, { x, y: 868 - tik * 8, s: 3.9 });
  return cam(w, sl(t, [[M.laars, 1.42], [M.oog, 1.52]]), 800, 690, { dy: M.stapjes.reduce((a, m) => a + (t > m ? 5 * Math.exp(-(t - m) * 18) : 0), 0) });
}
function kijktOp(t) { // Fisk zoekt eerst de verkeerde kant op; een klein schaduwtje valt over de muur
  const u = t - M.oog, fl = t > M.fluit, tr = fl ? Math.sin(t * 60) * Math.exp(-(t - M.fluit) * 2.4) : 0, d = D2.decorTrap({ deur: 0 }), sch = sl(t, [[M.oog, 0], [45.4, 1]]);
  const w = d.achter + d.voor + onderdelen(1) + g(silhouet(Q.nepagent({ fluit: true, l: [-60, -330], r: [40, -350 - (fl ? 10 : 0)] }), '#2a1420'), { x: lerp(-90, 118, sch), y: 1012, s: 0.62, op: 0.55 })
    + ligt({ r: [186, -836 + tr * 8], l: sl(t, [[46.3, [-330, -640]], [46.65, [-120, -860], 'snel']]), handL: t > 46.5 ? 'plat' : 'open', kr: 14 + tr * 3, kop: { blij: 0.8 + tr * 0.5 + 0.2 * prog(t, 46.3, 46.6), mond: 1, look: sl(t, [[M.oog, 0.4], [45.25, 0.9, 'snel'], [45.5, -0.9]]), wide: fl ? 0.8 * Math.exp(-(t - M.fluit) * 1.5) : 0, liftR: u > 0.6 ? 1 : 0, blink: T.knipper(t, 45.2, 46.45) } });
  return cam(w, sl(t, [[M.oog, 1.9], [DUUR, 2.25]]), sl(t, [[M.oog, 430], [DUUR, 380]]), sl(t, [[M.oog, 820], [DUUR, 830]]), { dx: tr * 6 });
}

const SHOTS = [[M.bord, koffie], [M.deur, bordje], [M.laag, binnen], [M.mannen, western], [M.kop, onbeperkt], [M.bezet, vangt], [M.krijt, bezet], [M.dicht, krijt], [M.samen, slok], [M.stil, samen], [M.oogF, ogenV], [M.jong, ogenF], [M.los, ogenJ], [M.storm, beveel], [M.klap - 0.14, storm], [M.trilt, deurDicht], [M.open, kopTrilt], [M.trap, vliegt], [M.fisk, omlaag], [M.breed, fiskLigt], [M.kapstok, breed], [M.laars, kapstok], [M.oog, laarzen], [Infinity, kijktOp]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 8, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
