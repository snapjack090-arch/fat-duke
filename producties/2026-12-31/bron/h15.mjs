// Hoofdstuk 15: THE GOVERNOR. Scène 55-58, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import { tweeBazen } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[14];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const uitsnede = (x, y, b, h, inhoud) => `<svg x="${x}" y="${y}" width="${b}" height="${h}" viewBox="${x} ${y} ${b} ${h}">${inhoud}</svg>`;
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Momenten die ook het geluid gebruikt
export const M = {
  deur: 3.32, klop: [4.3, 4.52, 4.74], luik: 5.32, praat: 5.85, vuist: 6.35, lach: 7.45, bloem: 7.75, rinkel: 8.15, dicht: 8.72,
  beteuterd: 9.1, tik: [9.95, 10.2], omlaag: 10.72, omhoog: 11.75, gezicht: 12.35, schraap: 12.92,
  hotel: 13.74, gooi: [14.3, 14.95, 15.6, 16.25, 16.9], spijt: 17.36, hart: 17.8, spoor: 19.42, citaat: 20.25, jongen: 22.5,
  schoenen: 23.86, binnen: 25.45, neer: 26.75, mappen: 27.72, op: 28.15, hand: 29.35, rol: 30.98, zakt: 31.3, wijst: 32.55, raam: 33.86, zakken: 35.3, weg: 35.85,
  ogenR: 37.08, ogenF: 38.0, samen: 38.92, knik: 40.1, trein: 40.55, land: 41.35, zondag: 42.96, duw: 44.24, stop: 46.95, hond: 47.52, prik: 48.5, terug: 49.0, ril: 49.35,
};

// ==================== Scène 55: bloemen en geld ====================
const boeket = g(Q.boeket(), { s: 1.05 });
const buidel = (r = 0) => g(Q.geldbuidel(), { y: 26, r });
const fiskP = (t, o = {}) => ({ draai: 0.4, adem: Math.sin(t * 2.4), l: [-225, -400], handL: 'greep', vastL: boeket, r: [205, -330], handR: 'greep', vastR: buidel(), ...o, kop: { blij: 0.9, look: 0.7, blink: T.knippert(t, 4), ...(o.kop ?? {}) } });
function straat(t) { // 's avonds wandelt hij naar het kantoor
  const x = 420, s = 0.72, v = 235, X = -160 + v * t, fase = (v / (380 * s * (226 / 430))) * t, d = D2.decorStraat({ moment: 'nacht', x, t });
  const fig = g(P.fisk(fiskP(t, { houding: 'loop', draai: 0.7, fase, l: [-225, -400 + Math.sin(t * 9) * 12], vastR: buidel(Math.sin(t * 9) * 12), kr: Math.sin(t * 9) * 2, kop: { mond: 1 } })), { x: X, y: 990, s });
  return cam(d.achter + fig, sl(t, [[0, 1.0], [2.2, 1.04], [M.deur, 1.3]]), sl(t, [[0, 960], [2.2, 900], [M.deur, 700]]), sl(t, [[0, 540], [2.2, 555], [M.deur, 620]]));
}
const FX = 830, FY = 1040, FS = 0.9, fp = (X, Y) => [(X - FX) / FS, (Y - FY) / FS];
const kijker = (t, o = {}) => g(Q.ramseyMan(1, { draai: -0.4, ...o, kop: { look: -0.8, lookY: 0.4, brow: 0.6, blink: T.knippert(t, 2), ...(o.kop ?? {}) } }), { x: 14, y: 262, s: 0.95 });
const agentP = (t, o = {}) => ({ draai: 0.4, adem: Math.sin(t * 1.6), ...o, kop: { look: 0.6, lookY: 1, brow: 0.7, mond: -0.7, blink: T.knippert(t, 6), ...(o.kop ?? {}) } });
const AX = 350;
function kloppen(t) {
  const klop = M.klop.reduce((a, m) => a + bult(t, m - 0.09, m + 0.09), 0), inn = sl(t, [[M.deur, -330], [3.95, 0]]), loopt = t < 3.95, op = sl(t, [[3.9, 0], [4.18, 1, 'snel'], [4.85, 1], [5.1, 0]]), luik = sl(t, [[M.luik, 0], [M.luik + 0.14, 1, 'snel']]);
  const d = D2.decorDeur({ luik, gezicht: kijker(t) }), fase = (inn / (380 * FS * (226 / 430)));
  const fig = g(P.fisk(fiskP(t, { ...(loopt ? { houding: 'loop', draai: 0.7, fase } : {}), r: mix([205, -330], fp(1098 + klop * 34, 560), op), vastR: buidel(klop * 14), kr: t > 4.95 ? -3 : 0, kop: { look: 0.8, mond: 1, liftL: t > M.luik ? 1 : 0 } })), { x: FX + inn, y: FY, s: FS });
  return cam(d.achter + fig, sl(t, [[M.deur, 1.06], [M.praat, 1.2]]), sl(t, [[M.deur, 900], [M.praat, 980]]), sl(t, [[M.deur, 560], [M.praat, 510]])) + T.plaatsbord(t, 'ALBANY', 3.5, 5.2, { x: 400, y: 160, maat: 88 });
}
function omkopen(t) { // eerst nog de vuist van zaterdag, dan bedenkt hij zich
  const v = sl(t, [[5.95, 0], [M.vuist, 1, 'snel'], [7.2, 1], [M.lach, 0]]), bl = sl(t, [[M.lach, 0], [M.bloem, 1, 'snel']]), ri = t > M.rinkel ? Math.sin(t * 34) * (1 - prog(t, 8.7, 8.95)) : 0, rk = sl(t, [[7.95, 0], [M.rinkel, 1, 'snel']]);
  const luik = 1 - easeIn(prog(t, M.dicht - 0.1, M.dicht)), schud = v * Math.sin(t * 20);
  const d = D2.decorDeur({ luik, gezicht: kijker(t, { kr: bl * -4, kop: { look: t > M.rinkel ? -0.2 : -0.8, lookY: t > M.lach ? 1 : 0.4, brow: v > 0.5 ? 1 : 0.3, liftL: bl, blink: T.knipper(t, 7.3, 8.55) } }) });
  const fig = g(P.fisk(fiskP(t, { draai: 0.6, r: mix(mix([205, -330], [236, -690 + schud * 24], v), [272, -520 + ri * 14], rk), vastR: buidel(schud * 16 + ri * 12), l: mix([-225, -400], [20, -440], bl), leun: 3 * v, kop: { look: 0.85, brow: v > 0.4 ? 1 : -0.6, knijp: 0.4 * v, blij: v > 0.4 ? 0.2 : 1, mond: v > 0.4 ? -0.8 : 1, open: v > 0.5 ? 0.35 * Math.abs(Math.sin(t * 11)) : 0, blink: T.knipper(t, 7.38) } })), { x: FX, y: FY, s: FS });
  return cam(d.achter + fig, sl(t, [[M.praat, 1.5], [M.lach, 1.6], [M.beteuterd, 1.52]]), sl(t, [[M.praat, 1010], [M.beteuterd, 1000]]), sl(t, [[M.praat, 470], [M.beteuterd, 480]]), stoot(t, M.dicht, 9));
}
const dichteDeur = D2.decorDeur({ luik: 0 }).achter;
const tikker = (t, o = {}) => g(Q.agent(agentP(t, o)), { x: AX, y: 1044, s: FS });
const aP = (X, Y) => [(X - AX) / FS, (Y - 1044) / FS];
function schouder(t) { // iemand tikt op zijn schouder; hij kijkt eerst omlaag
  const tik = M.tik.reduce((a, m) => a + bult(t, m - 0.08, m + 0.09), 0), arm = sl(t, [[9.5, 0], [M.tik[0] - 0.08, 1, 'snel']]), om = t > 10.38, zak = sl(t, [[9.1, 0], [9.5, 1]]);
  const fig = P.fisk(fiskP(t, { draai: om ? -0.6 : 0.5, l: mix([20, -440], [-215, -345], zak), r: mix([272, -520], [210, -330], zak), ky: tik * 5, kr: om ? -7 : 4 * zak, kop: { look: om ? -0.9 : 0.8, lookY: om ? 1 : 0, blij: om ? 0.8 : 0.2, brow: om ? -0.5 : -0.9, mond: om ? 1 : -0.5, blink: T.knipper(t, 9.35, 10.36) } }));
  return cam(dichteDeur + g(fig, { x: FX, y: FY, s: FS }) + (arm > 0.01 ? tikker(t, { r: aP(lerp(420, 662, arm), lerp(600, 478, arm) - 20 + tik * 26), handR: 'wijs', hrR: 20 }) : ''), sl(t, [[M.beteuterd, 1.7], [M.tik[0], 1.62], [M.omlaag, 1.66]]), sl(t, [[M.beteuterd, 860], [9.6, 850], [M.tik[0], 770], [M.omlaag, 730]]), sl(t, [[M.beteuterd, 560], [M.omlaag, 600]]));
}
function agent(t) { // Fisks blik: van de lege plek naar twee enorme schoenen, en dan steeds hoger
  const op = smooth(prog(t, M.omhoog, M.gezicht)), sch = bult(t, M.schraap, 13.5), geef = sl(t, [[13.0, 0], [13.35, 1, 'snel']]);
  const fig = P.fisk(fiskP(t, { draai: -0.6, l: mix([-190, -390], [-196, -640], geef), r: [210, -330], kr: lerp(-8, 6, op), ky: -8 * op, kop: { look: -0.85, lookY: op > 0.4 ? 0 : 1, wide: op > 0.8 ? 0.8 : 0, liftL: op, liftR: op, brow: -0.8, blij: lerp(0.8, geef, op), mond: geef > 0.4 ? 1 : 0.1, blink: T.knipper(t, 11.1, 13.05) } }));
  const teen = t < M.omhoog && t > 11.15 ? Math.abs(Math.sin(t * 13)) * 4 : 0;
  const w = dichteDeur + g(fig, { x: FX, y: FY, s: FS }) + g(tikker(t, { r: [170, -500], handR: 'greep', l: [-170, -480], ky: -sch * 10, leun: 2, kop: { open: 0.28 * sch, brow: 0.7 + 0.3 * sch, blink: T.knipper(t, 12.75) } }), { y: -teen });
  return cam(w, sl(t, [[M.omlaag, 1.7], [M.omhoog, 1.75], [M.gezicht, 1.36], [M.hotel, 1.42]]), sl(t, [[M.omlaag, 540], [M.omhoog, 470], [M.gezicht, 560], [M.hotel, 570]]), sl(t, [[M.omlaag, 850], [M.omhoog, 850], [M.gezicht, 262], [M.hotel, 270]]));
}

// ==================== Scène 56: de lange brief ====================
const HO = D2.decorHotel({ licht: 'dag', deur: 1 }), BS = 0.85, BY = 1040;
const LIGT = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [lerp(560, 1590, u) + (rnd(i * 3) - 0.5) * 120, lerp(1040, 850, u ** 1.1) + (rnd(i * 5) - 0.5) * 60 * (1 - u), lerp(1.0, 0.5, u), (rnd(i * 7) - 0.5) * 60]; });
const vloer = (n) => LIGT.slice(0, n).map(([x, y, s, r], i) => g(g(V2.velTekst({ zaad: i }), { r }), { x, y, s, sy: s * 0.42 })).join('');
const vliegend = (t) => M.gooi.map((m, i) => { const u = (t - m) / 0.7; if (u <= 0 || u >= 1) return ''; const [x, y, s] = LIGT[(i * 5 + 4) % 22]; return g(V2.velTekst({ zaad: i + 3 }), { x: lerp(1240, x, u), y: lerp(640, y, u * u) - 90 * Math.sin(u * Math.PI), s: lerp(0.8, s, u), r: u * 300 * (i % 2 ? 1 : -1), sy: lerp(0.8, s * 0.5, u) }); }).join('');
function schrijft(t) {
  const m = M.gooi.find((q) => t > q - 0.22 && t < q + 0.16), gooi = m ? bult(t, m - 0.22, m + 0.16) : 0, px = 985 + ((t * 1.9) % 1) * 85, n = 12 + M.gooi.filter((q) => t > q + 0.7).length * 2;
  const naar = (X, Y) => [(X - 960) / BS, (Y - BY) / BS];
  const q = { l: mix(naar(890, 720), naar(1090, 640), gooi), handL: gooi > 0.3 ? 'open' : 'plat', r: naar(px, 712 + Math.sin(t * 40) * 5), handR: 'schrijf', vastR: g(V2.pen(), { s: 0.75, r: 12 }), adem: Math.sin(t * 5), kr: 5 + Math.sin(t * 6) * 2, kop: { lookY: 1, look: 0.3 + 0.2 * Math.sin(t * 12), blij: 0.7, brow: 0.6, open: 0.2 * gooi, blink: T.knipper(t, 14.7, 16.6) } };
  const spul = HO.meubel + g(V2.inktpot(), { x: 1190, y: 742, s: 0.7 }) + g(V.stapel(56, { b: 130, zaad: 5 }), { x: 760, y: 742 }) + g(V2.velTekst({ zaad: 2 }), { x: 1000, y: 730, s: 1, sy: 0.18 });
  const w = HO.achter + P.aanTafel(Q.fiskBadjas, q, { x: 960, y: BY, s: BS }, spul, 736) + vloer(n) + vliegend(t);
  return cam(w, sl(t, [[M.hotel, 1.42], [M.spijt, 1.14]]), sl(t, [[M.hotel, 980], [M.spijt, 1060]]), sl(t, [[M.hotel, 560], [M.spijt, 590]])) + T.plaatsbord(t, 'THAT MORNING', 13.9, 15.7, { x: 400, y: 150, maat: 80 });
}
function spijt(t) { // hand op het hart, diepe buiging, en dan één oog open
  const k = sl(t, [[17.45, 0], [M.hart, 1, 'snel']]), bu = sl(t, [[18.0, 0], [18.4, 1], [18.95, 1], [19.25, 0]]);
  const fig = Q.fiskBadjas({ r: mix([190, -330], [-30, -440], k), handR: 'plat', buigR: -1, l: mix([-190, -340], [-285, -600], k), handL: 'greep', vastL: g(V2.velTekst({ zaad: 4 }), { y: -66 }), leun: 0, kr: 9 * bu, ky: 24 * bu, adem: Math.sin(t * 2), kop: { brow: -1, blij: 0.2, mond: bu > 0.5 ? 0.4 : -0.3, look: 0, blink: bu > 0.6 && t < 18.72 ? 1 : 0, liftR: t > 18.72 ? 1 : 0 } });
  return cam(HO.achter + g(fig, { x: 960, y: 1050, s: 0.95 }), sl(t, [[M.spijt, 1.5], [M.spoor, 1.66]]), 940, sl(t, [[M.spijt, 510], [M.spoor, 500]]));
}
function papier(t) { // mee met de vellen over de vloer, de gang in
  const los = [0, 1, 2, 3, 4].map((i) => { const u = (t - M.spoor - 0.1 - i * 0.62) / 1.15; if (u <= 0 || u >= 1) return ''; const q = easeOut(u); return g(g(V2.velTekst({ zaad: i + 7 }), { r: q * 160 - 40 }), { x: lerp(430, 1530, q), y: lerp(1010, 862, q) - 26 * Math.sin(u * Math.PI * 3) ** 2, s: lerp(1.0, 0.5, q), sy: lerp(0.5, 0.25, q) }); }).join('');
  const inn = sl(t, [[M.jongen - 0.55, 0], [M.jongen, 1]]), leest = t > M.jongen, op = sl(t, [[M.jongen, 0], [M.jongen + 0.25, 1, 'snel']]);
  const jong = inn > 0 ? uitsnede(1500, 214, 180, 760, g(Q.jongen(leest ? { draai: -0.4, l: mix([-70, -190], [-64, -390], op), handL: 'greep', vastL: g(V2.velTekst({ zaad: 9 }), { y: -40, s: 0.8 }), r: [70, -250], kop: { look: t > 23.3 ? 0 : -0.6, lookY: t > 23.3 ? 0 : 1, wide: t > 23.3 ? 0.9 : 0, liftL: 1, blink: T.knipper(t, 23.28) } } : { houding: 'loop', draai: -0.8, fase: inn * 1.2, kop: { look: -0.6, lookY: 1 } }), { x: lerp(1760, 1600, inn), y: 858, s: 0.62 })) : '';
  const beeld = cam(HO.achter + jong + vloer(30) + los, sl(t, [[M.spoor, 1.45], [21.6, 1.5], [M.schoenen, 1.7]]), sl(t, [[M.spoor, 700], [21.9, 1330], [M.schoenen, 1420]]), sl(t, [[M.spoor, 790], [21.9, 690], [M.schoenen, 640]]));
  const k = sl(t, [[M.citaat - 0.1, 0], [M.citaat + 0.1, 1, 'snel']]);
  const citaat = k > 0 ? g(p([[-520, -170], [520, -170], [540, 160], [-540, 160]], '#1c1220', 7) + p([[-498, -150], [498, -150], [516, 140], [-516, 140]], '#7a2230', 4) + g(V2.citaat({ regels: ['"QUICK, SHARP WORK', 'ON A STAMPING GROUND', 'NEW TO ME."'], maat: 78 }), { y: 22 }), { x: 590, y: lerp(-220, 235, k), r: -1.5 }) : '';
  return beeld + citaat;
}

// ==================== Scène 57: de gouverneur ====================
const HX = 760, HY = 1150, HS = 0.85, hp = (X, Y) => [(X - HX) / HS, (Y - HY) / HS];
const mars = (t) => g(V2.bajonetten({ n: 40, t }), { x: 1180 - 260 * (t - 33.0), y: 30 });
const roldoek = (t) => g(V2.roldoek({ k: sl(t, [[M.zakt, 0], [M.zakt + 0.35, 1, 'snel']]), cirkel: sl(t, [[31.95, 0], [32.5, 1]]) }), { x: 990, y: 30, s: 1.25 });
const hoed = g(Q.strandhoed(), { x: 1130, y: 700, s: 0.85 });
const map = (kleur, o = {}) => g(V2.map({ kleur }), { s: 0.9, ...o });
// h: hoe hoog de mappen, 0..1. kop en q: extra per persoon (0 Ramsey, 1 Van Valkenburg, 2 Fisk, 3 Gould)
function partijen(t, { h = 0, kop = {}, q = {} } = {}) {
  const tril = h > 0.9 ? Math.sin(t * 15) * 5 : 0, l = (a, b) => mix(a, b, h);
  const k = (n, z) => ({ look: z * 0.8, blink: T.knippert(t, n), ...(kop[n] ?? {}) });
  return g(Q.valkenburgX({ draai: 0.4, l: [-90, -470], handL: 'plat', adem: Math.sin(t * 2 + 1), ...(q[1] ?? {}), kop: k(1, 1) }), { x: 130, y: 1000, s: 0.76 })
    + g(Q.ramseyX({ draai: 0.5, l: [-110, -500], r: l([120, -520], [215, -960 + tril]), handR: 'greep', vastR: map('groen', { x: 40, y: -20 }), adem: Math.sin(t * 2), ...(q[0] ?? {}), kop: { grijs: GRIJS, ...k(0, 1) } }), { x: 350, y: 1040, s: 0.78 })
    + g(Q.gouldX({ draai: -0.5, l: [-60, -350], r: [60, -350], handL: 'greep', handR: 'greep', adem: Math.sin(t * 2 + 2), ...(q[3] ?? {}), kop: k(3, -1) }), { x: 1810, y: 1010, s: 0.8 })
    + g(Q.fiskX({ draai: -0.5, r: [195, -330], l: l([-150, -380], [-270, -760 - tril]), handL: 'greep', vastL: map('rood', { x: -40, y: -20 }), adem: Math.sin(t * 2.4), ...(q[2] ?? {}), kop: { blij: 0.6, ...k(2, -1) } }), { x: 1560, y: 1040, s: 0.86 });
}
const zandspoor = (x0, x1, y) => { let s = ''; for (let x = x0, i = 0; x > x1; x -= 74, i++) s += g(V2.zand(), { x, y: y + (i % 2) * 14, s: 0.62 }); return s; };
const HV = 380, HL = 0.82, hoffX = (t) => 1960 - HV * (t - M.schoenen), GROEN = ['#4a7a5a', '#2a4a3a'];
const hoffLoop = (t) => Q.hoffman({ zand: true, houding: 'loop', draai: -0.8, fase: (HV / (380 * HL * (380 / 430))) * (t - M.schoenen), l: [-165, -330], r: [165, -330], handL: 'greep', handR: 'greep', vastL: g(Q.koffer(), { r: Math.sin(t * 8) * 4 }), vastR: g(Q.koffer({ kleur: GROEN }), { r: -Math.sin(t * 8) * 4 }), kop: { look: -0.6, brow: 0.3, blink: T.knippert(t, 5) } });
const D57 = D2.decorI({ koffers: false });
function schoenen(t) { // eerst alleen de schoenen, met het strand er nog aan
  const x = hoffX(t), korrels = [0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 1.7 + i / 6) % 1; return f([[0, 0], [9, 3], [4, 9], [-4, 7]].map(([a, b]) => [x + 60 + i * 22 + u * 60 + a, 1000 + u * 46 + b]), '#e8cf8a'); }).join('');
  return cam(D57.achter + zandspoor(2050, x + 60, 1050) + g(hoffLoop(t), { x, y: 1045, s: HL }) + korrels, 2.05, Math.min(x, 1640), sl(t, [[M.schoenen, 850], [24.5, 840], [25.3, 445]]));
}
function binnen(t) { // iedereen wacht al; hij zet de koffers neer
  const st = 26.6, na = t - M.neer, x = hoffX(Math.min(t, st)), loopt = t < st, neer = prog(t, st, M.neer), los = na > 0, kx = 160 * HL, zucht = sl(t, [[26.85, 0], [27.1, 1]]);
  const koffers = los ? g(Q.koffer(), { x: x - kx, y: 1045 - 116, s: HL }) + g(Q.koffer({ kleur: GROEN }), { x: x + kx, y: 1045 - 116, s: HL }) : '';
  const hf = loopt ? hoffLoop(t) : Q.hoffman({ zand: true, l: los ? [-160, -290] : [-160, lerp(-330, -160, neer)], r: los ? mix([160, -290], [104, -800], zucht) : [160, lerp(-330, -160, neer)], handL: los ? 'rust' : 'greep', handR: 'greep', vastL: los ? '' : Q.koffer(), vastR: los ? '' : Q.koffer({ kleur: GROEN }), ky: neer && !los ? 12 : 0, kop: { look: t > 27.2 ? 0.8 : -0.8, brow: 0.5, mond: -0.6, blink: T.knipper(t, 27.15) } });
  const w = D57.achter + partijen(t, { kop: { 0: { look: clamp((x - 350) / 500, 0.3, 0.9) }, 2: { look: clamp((x - 1560) / 300, -0.9, 0.9) }, 3: { look: clamp((x - 1810) / 300, -0.9, 0.9) } } }) + D57.meubel + zandspoor(2050, x + 90, 1056) + g(hf, { x, y: 1045, s: HL }) + koffers;
  return cam(w, sl(t, [[M.binnen, 1.0], [M.mappen, 1.08]]), 960, sl(t, [[M.binnen, 560], [M.mappen, 565]]), stoot(t, M.neer, 8));
}
const hoffTafel = (t, o, decor, spul = '') => P.aanTafel(Q.hoffman, { hoed: false, adem: Math.sin(t * 2), ...o, kop: { mond: -0.5, brow: 0.2, blink: T.knippert(t, 5), ...(o.kop ?? {}) } }, { x: HX, y: HY, s: HS }, decor.meubel + spul, 700);
const PLATL = [-150, -520], PLATR = [150, -520];
function mappen(t) { // twee mappen tegelijk omhoog, één hand omhoog
  const h = sl(t, [[M.op, 0], [M.op + 0.18, 1, 'veer']]), st = sl(t, [[M.hand - 0.2, 0], [M.hand, 1, 'snel']]);
  const w = D57.achter + hoffTafel(t, { l: PLATL, handL: 'plat', r: mix(PLATR, [175, -905], st), handR: st > 0.4 ? 'open' : 'plat', kop: { look: st > 0.5 ? 0 : sl(t, [[28.4, 0], [28.55, -0.9, 'snel'], [28.85, -0.9], [29.0, 0.9, 'snel']]), lid: 0.4 * st, blink: T.knipper(t, 29.5, 30.4) } }, D57, hoed) + partijen(t, { h, kop: { 2: { open: h > 0.5 && t < 29.4 ? 0.4 * Math.abs(Math.sin(t * 10)) : 0, brow: t > 29.4 ? -0.9 : 0.4 }, 0: { brow: t > 29.4 ? -0.6 : 0.5, open: h > 0.5 && t < 29.4 ? 0.3 * Math.abs(Math.sin(t * 9 + 1)) : 0 } } });
  return cam(w, sl(t, [[M.mappen, 1.05], [M.hand, 1.1], [M.rol, 1.3]]), sl(t, [[M.hand, 945], [M.rol, 880]]), sl(t, [[M.mappen, 560], [M.rol, 520]]), stoot(t, M.hand, 5));
}
function rolkaart(t) { // de kaart zakt achter hem, met een rode kring
  const w = sl(t, [[32.2, 0], [M.wijst, 1, 'snel']]), tik = t > M.wijst ? Math.max(0, Math.sin((t - M.wijst) * 9)) * 12 : 0, neer = sl(t, [[31.0, 0], [31.25, 1]]);
  const s = D57.achter + roldoek(t) + hoffTafel(t, { l: PLATL, handL: 'plat', r: mix(mix([175, -905], PLATR, neer), hp(948 - tik, 440), w), handR: w > 0.4 ? 'wijs' : 'plat', draai: 0.2 * w, kop: { look: w > 0.5 ? sl(t, [[32.9, 0.7], [33.05, 0, 'snel']]) : 0, brow: 0.8, open: 0.2 * Math.abs(Math.sin(t * 8)) * w, blink: T.knipper(t, 31.4, 33.0) } }, D57, hoed) + partijen(t, { h: 1, kop: { 0: { wide: 0.5, brow: -0.6 }, 2: { wide: 0.5, brow: -0.8 } } });
  return cam(s, sl(t, [[M.rol, 1.42], [M.raam, 1.6]]), sl(t, [[M.rol, 880], [M.raam, 890]]), sl(t, [[M.rol, 440], [M.raam, 430]]), stoot(t, M.zakt + 0.3, 8));
}
const I57 = (t) => D2.decorI({ koffers: false, buiten: mars(t), klok: [12, 0] });
function raam(t) { // buiten marcheren ze al
  const d = I57(t), dreun = Math.abs(Math.sin(t * 6)) * 3, om = t > 34.35;
  const gz = g(Q.gouldX({ draai: 0.3, adem: Math.sin(t * 2), kop: { look: om ? -0.9 : 0.5, lookY: 0, wide: om ? 0.7 : 0, blink: T.knipper(t, 34.3) } }), { x: 1650, y: 1010, s: 0.86 }), fi = g(Q.fiskX({ draai: om ? 0.1 : -0.4, l: [-240, -560], handL: 'greep', vastL: map('rood', { x: -20, y: -30 }), kop: { look: om ? 0.2 : -0.8, wide: om ? 0.8 : 0, brow: -0.8, blij: 0, mond: -1, open: om ? 0.2 : 0, blink: T.knipper(t, 34.4) } }), { x: 1210, y: 1130, s: 0.9 });
  return cam(d.achter + fi + gz, sl(t, [[M.raam, 1.75], [M.zakken, 1.5]]), sl(t, [[M.raam, 1400], [M.zakken, 1390]]), sl(t, [[M.raam, 400], [M.zakken, 480]]), { dy: dreun });
}
function zakken(t) {
  const h = 1 - sl(t, [[M.weg - 0.3, 0], [M.weg + 0.35, 1]]), d = I57(t);
  const w = d.achter + roldoek(t) + hoffTafel(t, { l: [40, -548], r: [-30, -556], handL: 'plat', handR: 'plat', kop: { look: sl(t, [[35.9, -0.8], [36.1, 0.8, 'snel'], [36.6, 0.8], [36.7, 0, 'snel']]), lid: 0.4, mond: 0.2, blink: T.knipper(t, 36.05, 36.8) } }, d, hoed) + partijen(t, { h, kop: { 0: { look: h > 0.5 ? 0.9 : 0.4, lookY: h > 0.5 ? 0 : 1, brow: -0.7, blink: T.knipper(t, 36.0) }, 2: { look: h > 0.5 ? -0.9 : -0.3, lookY: h > 0.5 ? 0 : 1, brow: -1, blij: 0, mond: -0.7, blink: T.knipper(t, 36.15) } }, q: { 2: { kr: 6 * (1 - h) } } });
  return cam(w, sl(t, [[M.zakken, 1.02], [M.ogenR, 1.16]]), 950, sl(t, [[M.zakken, 560], [M.ogenR, 575]]));
}

// ==================== Scène 58: het tweede dat ze eens zijn ====================
const D58 = D2.decorI({ koffers: false, klok: [12, 4] }); D58.achter += roldoek(40); // de klok loopt door en de kaart blijft hangen
const balken = (k) => rect(-10, -10, 1940, 10 + 235 * k, '#05040a') + rect(-10, 1080 - 235 * k, 1940, 300, '#05040a');
function ogenRamsey(t) {
  const u = t - M.ogenR, w = D58.achter + partijen(t, { kop: { 0: { look: 0.85, knijp: sl(u, [[0, 0], [0.4, 0.5]]), trek: sl(u, [[0.4, 0], [0.55, 1, 'snel']]), blink: 0 } } });
  return cam(w, 2.5 + u * 0.15, 370, 262) + balken(easeOut(prog(u, 0, 0.18)));
}
function ogenFisk(t) {
  const u = t - M.ogenF, w = D58.achter + partijen(t, { kop: { 2: { look: -0.85, knijp: sl(u, [[0, 0.5], [0.45, 0]]), blij: sl(u, [[0.4, 0], [0.6, 0.9, 'snel']]), liftL: u > 0.45 ? 1 : 0, blink: 0 } } });
  return cam(w, 2.5 + u * 0.15, 1545, 450) + balken(1 - easeIn(prog(u, 0.8, 0.92)));
}
function samen(t) { // vooraan tegenover elkaar; de rest kijkt mee. Dan knikken ze, precies tegelijk
  const na = bult(t, M.knik, M.knik + 0.3), kijk = t > 39.55, by = 1050, schrap = sl(t, [[39.0, 0], [39.25, 1]]);
  const hf = hoffTafel(t, { l: PLATL, r: PLATR, handL: 'plat', handR: 'plat', kop: { look: Math.sin(t * 4) > 0 ? 0.8 : -0.8, liftL: 1, blink: T.knipper(t, 39.3) } }, D58);
  const w = D58.achter + g(hf, { x: 200 }) + g(Q.valkenburgX({ draai: 0.4, ...Q.pose('kruis', 'valkenburg'), kop: { look: 0.8, liftR: kijk ? 1 : 0, blink: T.knipper(t, 39.7) } }), { x: 270, y: 1010, s: 0.78 }) + g(Q.gouldX({ draai: -0.4, l: [-20, -400], handL: 'plat', r: [60, -350], kop: { look: -0.8, lookY: kijk ? 0 : 1, blink: T.knipper(t, 39.8) } }), { x: 1690, y: 1010, s: 0.84 })
    + g(Q.ramseyX({ draai: 0.6, l: [-130, -480], r: mix([110, -500], [30, -640], schrap), handR: 'greep', ky: na * 20, kr: na * 4, adem: Math.sin(t * 2), kop: { grijs: GRIJS, look: 0.8, lookY: 0.5, trek: kijk ? 1 : 0, brow: 0.2, blink: Math.max(T.knipper(t, 39.45), na > 0.7 ? 1 : 0) } }), { x: 640, y: by, s: 0.8 })
    + g(Q.fiskX({ draai: -0.6, l: [-120, -400], r: [190, -330], handL: 'plat', ky: na * 20, kr: -na * 4, adem: Math.sin(t * 2.4), kop: { look: -0.85, blij: kijk ? 0.9 : 0.1, liftL: 1, blink: Math.max(T.knipper(t, 39.5), na > 0.7 ? 1 : 0) } }), { x: 1290, y: by, s: 0.9 });
  return cam(w, sl(t, [[M.samen, 1.08], [M.trein, 1.24]]), 960, sl(t, [[M.samen, 560], [M.trein, 530]]));
}
// Groot bureaublad van dichtbij, zelfde kleuren als bureauI
const BLAD = p([[-400, 690], [2320, 690], [2320, 862], [-400, 862]], '#8a4a30', 9) + p([[-400, 716], [2320, 716], [2320, 790], [-400, 790]], '#1f4a3f', 5) + f([[-400, 812], [2320, 812], [2320, 858], [-400, 858]], '#532a1e') + line([[-400, 806], [2320, 806]], 6, '#d9a23c') + rect(-400, 866, 2720, 500, '#3a1c18');
const WAND = g(D58.achter, { x: 960 - 1.35 * 1000, y: -150, s: 1.35 });
const trein = (x, y, r = 0, rol = 0) => g(V.houtentrein({ kleur: 'groen', rol }), { x, y, s: 2, r });
const duwarm = (wie, x, y, van, hand = 'plat', o = {}) => g(P.losseArm({ wie, van, hand, ...o }), { x, y, s: 1.4 });
function neerzetten(t) { // twee mouwen, één treintje
  const k = sl(t, [[M.trein, 0], [M.land, 1]]), y = lerp(430, 766, k ** 1.6), na = t - M.land, bons = na > 0 ? Math.exp(-na * 8) * Math.sin(na * 38) : 0, los = sl(t, [[M.land + 0.25, 0], [42.0, 1]]), aai = t > 42.0 ? Math.sin((t - 42) * 9) * 14 : 0;
  const w = WAND + BLAD + trein(960, y + bons * 4, (1 - k) * -5 + bons * 2, bons * 20) + duwarm('ramsey', lerp(770, 560, los), y - 130 + los * 118, 196, los > 0.6 ? 'plat' : 'greep', { knik: -1 }) + duwarm('fisk', lerp(1130, 1330, los) + aai, y - 150 + los * 134, -16, los > 0.6 ? 'plat' : 'greep');
  return cam(w, sl(t, [[M.trein, 1.42], [M.zondag, 1.58]]), 960, sl(t, [[M.trein, 575], [M.land, 630], [M.zondag, 640]]), stoot(t, M.land, 9));
}
// De zondag uit hoofdstuk 9: zelfde kamer, mannen, stoelen en halve boterham
const EX = 1150, RX = 1600, ZY = 1010, ZS = 0.62;
function zondag(t) {
  const u = t - M.zondag, k = sl(u, [[0, 0.3], [0.35, 1, 'snel']]), brood = g(Q.boterham(), { s: 1.45 }), kauw = Math.abs(Math.sin(t * 15)) * 0.14, naar = (X) => [(1375 - X) / ZS, (690 - ZY) / ZS];
  const d = D.decorA({ boeken: 0, bord: false, hoed: true, klok: [17, 10], licht: 'avond' });
  const w = d.achter + g(tweeBazen({ zak: 7, a: Math.sin(t) * 0.7, b: -Math.sin(t) * 0.7 }), D.BORD_A) + g(D.stoel({ dir: 1 }), { x: EX, y: ZY, s: ZS }) + g(D.stoel({ dir: -1 }), { x: RX, y: ZY, s: ZS })
    + g(Q.erieMan(1, { houding: 'zijzit', draai: 0.7, zitH: 270, r: mix([150, -470], naar(EX), k), handR: 'greep', vastR: brood, l: [30, -530], handL: 'greep', vastL: brood, kop: { look: 0.85, mond: 0.8, liftL: 1, open: kauw } }), { x: EX, y: ZY, s: ZS })
    + g(Q.ramseyMan(0, { houding: 'zijzit', draai: -0.7, zitH: 270, l: mix([-150, -380], naar(RX), k), handL: 'open', r: [-60, -350], kop: { look: -0.85, mond: 0.8, wide: 0.4 * (1 - k), blink: T.knipper(u, 0.7) } }), { x: RX, y: ZY, s: ZS });
  return cam(w, 1.62 + u * 0.08, 1375, 648) + (u < 0.16 ? rect(-20, -20, 1960, 1120, '#fff3c8', 1 - u / 0.16) : '') + (t > M.duw - 0.12 ? rect(-20, -20, 1960, 1120, '#fff3c8', prog(t, M.duw - 0.12, M.duw)) : '');
}
const GX = 1470, GY = 1450, GS = 1.25, gp = (X, Y) => [(X - GX) / GS, (Y - GY) / GS];
const gouvP = (t, o) => ({ hoed: false, benen: false, draai: -0.4, adem: Math.sin(t * 2), ...o, kop: { look: -0.8, mond: -0.7, blink: T.knippert(t, 5), ...(o.kop ?? {}) } });
const gouv = (t, o) => g(Q.hoffman(gouvP(t, o)), { x: GX, y: GY, s: GS }), gouvHanden = (t, o) => g(Q.hoffman({ ...gouvP(t, o), deel: 'voor', rand: (684 - GY) / GS }), { x: GX, y: GY, s: GS });
const BUIG = -1; // elleboog op het blad
const TX = (t) => sl(t, [[M.duw, 330], [45.1, 560], [45.3, 560], [46.1, 790], [46.3, 790], [M.stop, 985]]);
function duwen(t) { // samen, in drie rukken, tot vlak voor zijn neus
  const x = TX(t), los = sl(t, [[M.stop + 0.1, 0], [M.hond, 1]]), a = { l: gp(sl(t, [[45.1, 1330], [45.5, 1245]]), 775), buigL: BUIG, handL: 'plat', r: gp(1690, 775), handR: 'plat', leun: 3 * prog(t, 46, 47), kop: { lookY: 1, look: lerp(-0.9, -0.6, prog(t, 45, 47)), liftL: t > 45.4 ? 1 : 0, brow: -0.2, blink: T.knipper(t, 45.2, 46.7) } };
  const w = WAND + gouv(t, a) + BLAD + gouvHanden(t, a) + trein(x, 768, 0, x * 1.7) + duwarm('ramsey', x - 268 - los * 160, 690 - los * 40, 196, 'plat', { knik: -1 }) + duwarm('fisk', x - 246 - los * 210, 748, 170, 'plat', { knik: -1 });
  return cam(w, sl(t, [[M.duw, 1.42], [45.6, 1.4], [M.hond, 1.18]]), sl(t, [[M.duw, 560], [M.stop, 1080], [M.hond, 1120]]), sl(t, [[M.duw, 640], [M.stop, 560], [M.hond, 530]]));
}
function nattehond(t) { // één vinger, een klein duwtje, en het komt gewoon weer terug
  const w0 = sl(t, [[47.7, 0], [48.0, 1]]), prik = sl(t, [[48.2, 0], [M.prik, 1, 'snel'], [48.72, 1], [49.05, 0]]), x = sl(t, [[M.prik - 0.06, 985], [48.72, 925, 'snel'], [M.terug, 985], [49.35, 1000]]), kijker2 = t > 49.7, ril = Math.sin(t * 55) * bult(t, M.ril, M.ril + 0.4); // het schudt zich uit
  const l = mix(gp(1245, 775), mix(gp(1235, 640), gp(1152, 665), prik), Math.max(w0 * (1 - prog(t, 49.05, 49.35)), prik));
  const a = { l, buigL: BUIG, handL: w0 > 0.5 && t < 49.2 ? 'wijs' : 'plat', r: mix(gp(1690, 775), gp(1625, 700), prog(t, 49.2, 49.5)), handR: 'plat', leun: 5, kr: kijker2 ? 0 : 5, kx: 10 * w0, kop: { look: kijker2 ? 0 : -0.75, lookY: kijker2 ? 0 : 1, brow: kijker2 ? -0.8 : 0.4, knijp: kijker2 || t > 49.35 ? 0 : 0.35 * w0, mond: -1, liftL: kijker2 ? 1 : 0, liftR: kijker2 ? 1 : 0, blink: T.knipper(t, 47.95, 49.5, 50.12) } };
  const s = WAND + gouv(t, a) + BLAD + gouvHanden(t, a) + trein(x, 768, ril * 2.5, x * 1.7 + ril * 25);
  return cam(s, sl(t, [[M.hond, 1.32], [DUUR, 1.52]]), sl(t, [[M.hond, 1230], [DUUR, 1275]]), sl(t, [[M.hond, 500], [DUUR, 480]]));
}

const SHOTS = [[M.deur, straat], [M.praat, kloppen], [M.beteuterd, omkopen], [M.omlaag, schouder], [M.hotel, agent], [M.spijt, schrijft], [M.spoor, spijt], [M.schoenen, papier], [M.binnen, schoenen], [M.mappen, binnen], [M.rol, mappen], [M.raam, rolkaart], [M.zakken, raam], [M.ogenR, zakken], [M.ogenF, ogenRamsey], [M.samen, ogenFisk], [M.trein, samen], [M.zondag, neerzetten], [M.duw, zondag], [M.hond, duwen], [Infinity, nattehond]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 15, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
