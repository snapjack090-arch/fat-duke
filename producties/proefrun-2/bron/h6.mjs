// Hoofdstuk 6: The witness. Kloppen op de zolderdeur, een lange wandeling naar de getuigenbank, drie onmogelijke bezoekers,
// en een straf die in vervalsingen is uitgerekend. Daarna komt de post binnen.
import fs from 'node:fs';
import { g, p, f, line, ell, rect, kader, lerp, prog, clamp, smooth, easeOut, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[5];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
const REGELS = H.regels, sl = T.sleutels;
const rnd = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };

// ---------- Momenten waar beeld en geluid allebei op lopen ----------
export const M = {
  klop: [0.62, 0.92, 1.22], bekent: 2.4, licht: 3.62, vinger: 4.05, blaas: [4.45, 5.15], hand: 5.85,
  zaal: 6.9, deur: 10.35, loop: [10.75, 13.3], zit: 13.42,
  bank: 13.72, stelling: 15.05, medaille: 16.25, op: 18.0, eed: 18.5, galileo: 21.05, neer: 21.75, kier: 22.0, cleo: 22.35, laz: 23.72, zwaai: 24.0, stil: 24.5,
  hamer: 26.5, vonnis: 27.65, rekening: 29.55, tel: 31.2, telt: [31.55, 31.85, 32.15, 32.45, 32.75], honderd: 33.0, dagen: 35.95, knik: 36.75, hoort: 38.1, breekt: 38.95, brief: 41.2, orde: 42.45, appel: 42.6, einde: 43.85,
};

// ---------- Scène 19: kloppen ----------
const VB = { x: 740, y: 1330, s: 1.02 };
const UNIFORM = { jas: ['#26366a', '#121b3a'], huid: ['#d8d2c2', '#8f8a80'] };
function zolder(t) {
  const laat = t >= M.licht, geklopt = t >= M.klop[0], laatste = M.klop.filter((k) => t >= k).at(-1) ?? -9;
  const sch = T.schok(t, laatste, 7), licht = laat ? sl(t, [[M.licht, 0.5], [4.1, 1]]) * (0.9 + 0.1 * Math.sin(t * 8)) : 0.55 * prog(t, 0.3, 0.6);
  const d = D.decorB({ t, deurlicht: licht });
  // schaduw van twee laarzen in het licht onder de deur
  const schoen = licht > 0.1 ? [1606, 1700].map((x) => f([[x - 20, 815], [x + 20, 815], [x + 34 - (1655 - x) * 0.5, 960], [x - 34 - (1655 - x) * 0.5, 960]], '#1a0f14', 0.75)).join('') : '';
  const slag = t < M.licht && t - laatste < 0.2 ? [-40, 0, 40].map((a) => { const r = (a * Math.PI) / 180, k = 1 + (t - laatste) * 2; return line([[1500 - Math.cos(r) * 26 * k, 560 + Math.sin(r) * 40 * k], [1500 - Math.cos(r) * 78 * k, 560 + Math.sin(r) * 110 * k]], 11, '#ffd24a'); }).join('') : '';
  const [hx, hy] = T.schrijfhand(t, geklopt ? 0 : 1), blaast = t > M.blaas[0] && t < M.blaas[1];
  let Q;
  if (!laat) Q = {
    l: [-60, -510], handL: 'plat', r: geklopt ? sl(t, [[M.klop[0], [130, -530]], [M.klop[0] + 0.12, [140, -575], 'snel']]) : [130 + hx, -530 + hy], handR: 'schrijf', vastR: g(V.ganzenveer(), { r: 25 }), veer: false, adem: Math.sin(t * 2),
    kr: sl(t, [[0.7, 0], [0.85, -4, 'snel'], [1.5, -4], [1.8, 2]]),
    kop: { draai: sl(t, [[0.62, 0], [0.78, 0.5, 'snel']]), look: sl(t, [[0.62, 0.3], [0.7, 1, 'snel'], [1.75, 1], [1.95, 0]]), lookY: geklopt ? 0.05 : 1, wide: sl(t, [[0.62, 0], [0.7, 0.8, 'snel'], [1.6, 0.2]]), blink: T.knipper(t, 1.7), mond: 0 },
  };
  else {
    const kijkt = t > M.hand + 0.12;
    Q = {
      veer: false,
      l: sl(t, [[M.licht, [-110, -560]], [4.1, [-110, -625]], [5.35, [-110, -625]], [5.7, [-110, -612]]]), handL: 'greep', vastL: g(V.brief({ zaad: 4, vol: 0.5 }), { x: 74, y: -34, r: 3 + (blaast ? Math.sin(t * 40) * 1.6 : 0) }),
      r: sl(t, [[M.licht, [150, -560]], [M.vinger, [205, -870], 'veer'], [5.2, [205, -870]], [5.6, [170, -560]]]), handR: t < 5.4 ? 'wijs' : 'rust',
      leun: sl(t, [[M.licht, 0], [4.4, -3], [M.blaas[0], 3], [M.blaas[1], 3], [5.5, 0], [M.hand, 0], [M.hand + 0.1, 5, 'snel'], [M.hand + 0.4, 2]]), kr: sl(t, [[4.1, 0], [4.4, -5], [4.55, 7], [5.15, 7], [5.4, 0], [6.35, 0], [6.6, 4]]), adem: Math.sin(t * 2),
      kop: { draai: kijkt ? 0.35 : t < 4.3 ? 0.4 : 0, look: t < 4.25 ? 1 : kijkt ? sl(t, [[6.0, 1], [6.35, 1], [6.5, 0]]) : 0, lookY: t > 4.35 && t < 5.4 ? 1 : kijkt && t < 6.35 ? 0.6 : 0.1, open: blaast ? 0.5 : 0, mond: t > 5.3 ? 1 : 0, blink: T.knipper(t, 4.28, 5.3, 6.1), brow: -0.3 },
    };
  }
  const vel = laat ? '' : g(V.brief({ vol: 0.12 + 0.38 * prog(t, 0, 0.6), zaad: 4 }), { x: 850, y: 802, sy: 0.2 });
  let s = d.achter + schoen + slag + D.waslijn({ x0: 60, x1: 640, y0: 170, y1: 150, zak: 30, s: 0.8, t, brieven: [{ naam: 'GALILEO', kaartje: true, k: 0.3 }, { naam: 'LAZARUS', kaartje: true, k: 0.76 }] }) +
    P.aanTafel(P.vrain, Q, VB, d.meubel + vel + g(V.kaars(t), { x: 1100, y: 806 }) + g(V.inktpot(), { x: 1010, y: 806 }) + (laat ? g(V.ganzenveer(), { x: 1012, y: 762, r: 12 }) : ''), 784);
  // adem over de natte inkt
  if (blaast) s += [0, 1, 2].map((i) => { const k = ((t - M.blaas[0]) * 3 + i / 3) % 1; return line([[722 + i * 16, 560 + k * 44], [710 + i * 26, 584 + k * 44]], 5, '#cfdcf0'); }).join('');
  // de wet legt een hand op zijn schouder
  if (t > M.hand - 0.25) s += g(P.andereArm({ ...UNIFORM, hoek: -12, lang: 1000, hand: 'open' }), { x: sl(t, [[M.hand - 0.22, 1500], [M.hand, 826, 'snel']]), y: sl(t, [[M.hand - 0.22, 430], [M.hand, 548, 'snel']]), s: 0.95 });
  const h2 = T.schok(t, M.hand, 8);
  return T.camera(s, !laat ? { z: lerp(1.0, 1.05, prog(t, 0, 2.4)), cx: 1100, cy: 480, naarX: 1040, naarY: 460, dx: sch[0], dy: sch[1] } : { z: lerp(1.12, 1.26, smooth(prog(t, M.licht, 6.6))), cx: lerp(1060, 930, smooth(prog(t, 4.3, 5.4))), cy: 500, naarX: 960, naarY: 470, dx: h2[0], dy: h2[1] });
}
// Chasles noemt de naam; een beambte schrijft het op
function bekent(t) {
  const d = D.decorC({ hoogte: 0.9 }), k = prog(t, 2.55, 3.5), [hx, hy] = T.schrijfhand(t * 1.4, 1);
  const ch = P.aanTafel(P.chasles, { l: [-120, -480], r: [90, -480], handL: 'plat', handR: 'plat', kr: sl(t, [[2.4, 0], [3.1, 6]]), adem: Math.sin(t * 2), kop: { draai: 0.35, look: sl(t, [[2.4, 0.9], [2.95, 0.9], [3.1, 0]]), lookY: sl(t, [[2.95, 0], [3.15, 1]]), brow: -0.8, mond: -0.8, open: t > 2.62 && t < 3.05 ? 0.45 : 0, blink: T.knipper(t, 3.05) } }, { x: 760, y: 1310, s: 1.05 }, d.meubel, 784);
  const boek = g(P.andereArm({ ...UNIFORM, hoek: 38, lang: 900, hand: 'greep' }), { x: 1440, y: 640, s: 1.2 }) + g(V.brief({ naam: 'SUPPLIER', vol: k, zaad: 6 }), { x: 1330, y: 560, s: 1.75, r: -4 }) + g(P.andereArm({ ...UNIFORM, hoek: 8, lang: 900, hand: 'schrijf', vast: g(V.ganzenveer(), { r: 30, s: 0.9 }) }), { x: 1350 + hx * 1.6, y: lerp(425, 545, k) + hy, s: 1.1 });
  return T.camera(d.achter + ch + g(V.stapel(330, { zaad: 41 }), { x: 520, y: 806 }) + boek, { z: lerp(1.04, 1.12, prog(t, M.bekent, M.licht)), cx: 960, cy: 500, naarX: 960, naarY: 480 });
}

// ---------- De rechtszaal ----------
const HOK = 1130, UNI = 0.74;
// donkere rand met publiek op de voorgrond; hier staan de ondertitels op
const publiek = (dx = 0, xs = [], { y = 925, s = 0.8 } = {}) => xs.map((x, i) => g(P.academielid((i * 3 + 1) % 4, { rand: '#8a6a3a', kleur: '#0d0f12' }), { x: x + dx, y: y + 12, s: s * (0.94 + ((i * 37) % 10) / 90) })).join('') + rect(-50, y, 2020, 300, '#14110f') + rect(-50, y, 2020, 12, '#8a5f38') + line([[-50, y - 2], [1970, y - 2]], 6);
const zaalE = ({ deur = 0, hamer = 1, kantel = 0, vr, ch = '', tussen = '', op = '' }) => {
  const d = D.decorE({ deur });
  return d.achter + g(P.rechter({ hamer, kantel, ogen: true }), { x: 1610, y: 474, s: 0.8 }) + op + d.balie + D.getuigenbank(330, 580) + ch + g(P.vrain(vr), { x: HOK, y: 1010, s: UNI }) + g(D.getuigenhok(), { x: HOK, y: 1030 }) + tussen;
};
const opRand = { l: [-104, -522], r: [104, -522], handL: 'plat', handR: 'plat' };

// ---------- Scène 20 ----------
const LX = [165, 600], FASEN = (LX[1] - LX[0]) / (P.STAP * (420 / 430) * 0.72), LOOPT = M.loop[1] - M.loop[0]; // van deur naar bank
export const STAPPEN = Array.from({ length: Math.floor(FASEN * 2) }, (_, i) => M.loop[0] + ((i * 0.5 + 0.02) * LOOPT) / FASEN);
function rechtszaal(t) {
  const loopt = t > M.loop[0] && t < M.loop[1], u = prog(t, ...M.loop), x = lerp(...LX, u), zit = t >= M.zit, kruist = t > 11.9 && t < 12.95;
  const ch = t < M.deur ? '' : g(P.chasles(zit
    ? { houding: 'zit', zitH: sl(t, [[M.zit, 370], [M.zit + 0.2, 300, 'snel']]), kop: { lookY: 0.8, brow: -0.6, mond: -0.6 } }
    : { houding: loopt ? 'loop' : 'sta', fase: u * FASEN, draai: t < M.loop[1] ? 0.75 : 0.2, kr: loopt ? 3 + Math.sin(t * 9) : 2, kop: { draai: t > 12.4 ? 0.8 : 0.6, look: kruist ? 1 : 0.3, lookY: kruist ? 0 : 0.8, brow: -0.7, mond: -0.7, blink: T.knipper(t, 11.75, 13.0) } }), { x, y: lerp(985, 1020, prog(t, M.loop[0], M.loop[0] + 0.5)), s: 0.72 });
  const vr = { ...opRand, adem: Math.sin(t * 1.8), kr: sl(t, [[8.7, 0], [8.9, 7], [9.3, 0], [12.35, 0], [12.6, 8], [12.95, 0]]), kop: { draai: t < 10.4 ? 0.4 : -0.55, look: t < 10.45 ? 0.9 : -1, lookY: t > 12.4 && t < 12.9 ? 0.6 : 0, mond: t < 10.6 || t > 12.3 ? 0.8 : 0, blink: T.knipper(t, 8.6, 10.4, 12.6) } };
  const s = zaalE({ deur: sl(t, [[M.deur, 0], [M.deur + 0.5, 0.9, 'snel']]), kantel: sl(t, [[8.2, 0], [8.6, -5], [10.4, -5], [10.8, -9]]), vr, ch });
  const k = smooth(prog(t, M.zaal, M.deur + 0.4)), k2 = smooth(prog(t, M.loop[0], 13.6));
  return t < M.deur - 0.1 ? T.camera(s, { z: 1.05, cx: lerp(1330, 960, k), cy: 1020, naarX: 960, naarY: 1010 }) + publiek(lerp(-260, 200, k), [-60, 210, 520, 800, 1120, 1390, 1690, 1960])
    : T.camera(s, { z: lerp(0.93, 0.95, k2), cx: lerp(850, 940, k2), cy: 1020, naarX: 960, naarY: 902 }) + publiek();
}

// ---------- Scène 21: stel het je voor ----------
const SB = 0.72;
// een stelling die even boven hem oplicht: cirkel, raaklijnen, snijpunten
function stelling(k, op) {
  const c = '#ffe9a8', R = 118, boog = Array.from({ length: Math.max(2, Math.round(41 * clamp(k * 1.6))) }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI * 2; return [Math.cos(a) * R, Math.sin(a) * R]; });
  const l = (a, b, q) => (q <= 0 ? '' : line([a, [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]], 5, c)), q = clamp(k * 2 - 0.9);
  return g(line(boog, 5, c) + l([-250, 118], [250, 118], q) + l([-222, 150], [30, -224], q) + l([222, 150], [-30, -224], q) + l([0, -186], [0, 118], clamp(k * 3 - 2)) + (k > 0.9 ? [[0, 118], [0, -180], [-201, 118], [201, 118], [-98, -34], [98, -34]].map(([x, y]) => ell(x, y, 10, 10, V.GOUD, 4)).join('') : ''), { op });
}
function bank(t0) {
  const t = Math.min(t0, M.stil); // na regel 72 staat alles twee seconden stil
  const d = D.decorE({ licht: 0 });
  // elke nieuwe bezoeker duwt de rest een stukje op
  const xc = sl(t, [[M.galileo + 0.32, 770], [M.galileo + 0.5, 790, 'snel'], [M.cleo + 0.34, 790], [M.cleo + 0.52, 762, 'snel'], [M.laz + 0.42, 762], [M.laz + 0.6, 742, 'snel']]);
  const xg = sl(t, [[M.galileo - 0.2, -140], [M.galileo + 0.45, 458, 'snel'], [M.cleo + 0.36, 458], [M.cleo + 0.55, 440, 'snel'], [M.laz + 0.44, 440], [M.laz + 0.62, 424, 'snel']]);
  const xk = sl(t, [[M.cleo - 0.2, 1700], [M.cleo + 0.45, 1000, 'snel'], [M.laz + 0.4, 1000], [M.laz + 0.58, 984, 'snel']]), xl = sl(t, [[M.laz - 0.2, 1800], [M.laz + 0.5, 1206, 'snel']]);
  const staat = t >= M.op + 0.16 && t < M.neer, zitH = t < M.op + 0.2 ? sl(t, [[M.op, 300], [M.op + 0.16, 380]]) : sl(t, [[M.neer, 380], [M.neer + 0.25, 300, 'snel']]);
  const kijkt = t > M.laz + 0.55 ? [0, 0.1] : t > M.cleo + 0.3 ? [0.95, 0.2] : t > M.galileo + 0.2 ? [-0.95, 0.2] : null;
  const handen = t > M.eed - 0.1 && t < M.neer ? { r: sl(t, [[M.eed - 0.1, [170, -420]], [M.eed + 0.25, [214, -900], 'veer'], [M.galileo + 0.1, [214, -900]], [M.neer, [190, -640]]]), handR: 'open' }
    : t > M.medaille && t < 17.35 ? { r: sl(t, [[M.medaille, [110, -400]], [M.medaille + 0.3, [54, -470]], [17.1, [54, -470]], [17.35, [104, -350]]]), handR: 'greep' } : {};
  const ch = P.chasles({
    ...(staat ? { houding: 'sta' } : { houding: 'zit', zitH }), ...handen, adem: 0.7 * Math.sin(t * 1.6),
    leun: sl(t, [[M.op - 0.25, 0], [M.op, 4], [M.op + 0.3, 0], [M.galileo + 0.3, 0], [M.galileo + 0.45, 4, 'snel'], [M.galileo + 0.8, 0], [M.cleo + 0.34, 0], [M.cleo + 0.48, -5, 'snel'], [M.cleo + 0.9, 0], [M.laz + 0.42, 0], [M.laz + 0.52, -3, 'snel'], [M.stil, 0]]),
    kr: sl(t, [[13.8, 5], [15.1, 5], [15.4, -3], [16.2, -3], [16.5, 3], [17.4, 3], [18.2, 0]]),
    kop: { draai: kijkt ? kijkt[0] * 0.5 : 0, look: kijkt ? kijkt[0] : 0, lookY: kijkt ? kijkt[1] : sl(t, [[14.6, 1], [15.1, 0], [16.2, 0], [16.45, 1], [17.4, 1], [17.9, 0.1]]), brow: -0.7, mond: sl(t, [[15.0, -0.7], [15.3, 0.5], [17.2, 0.5], [17.7, -0.7]]), open: t > 19.2 && t < 20.9 ? 0.4 * Math.abs(Math.sin((t - 19.2) * 3.7)) : 0, blink: T.knipper(t, 14.5, 16.05, 17.7, 21.0, M.neer + 0.1, 23.55) },
  });
  const gal = P.galileoZit({ vingers: sl(t, [[M.kier, 0], [M.kier + 0.14, 1, 'veer']]), kr: sl(t, [[M.galileo, 8], [M.galileo + 0.5, 0]]), kop: { look: sl(t, [[22.1, 1], [23.3, 1], [23.45, 0, 'snel']]) } });
  const cleo = P.cleopatra({ houding: 'zit', zitH: 300, draai: -0.15, l: [-62, -400], r: [66, -400], handL: 'greep', handR: 'greep', leun: sl(t, [[M.cleo, -6], [M.cleo + 0.5, 3], [M.cleo + 0.8, 0]]), kop: { look: sl(t, [[23.0, -0.9], [23.9, -0.9], [24.1, 0]]), blink: T.knipper(t, 23.2) } }) + g(V.woordenboek(), { y: -330, x: 2, s: 0.68 }) + [-1, 1].map((s) => g(ell(0, 0, 13, 17, s < 0 ? '#c98a58' : '#7f4a30', 5), { x: s * 74, y: -392 })).join('');
  const zw = t > M.zwaai ? Math.sin((t - M.zwaai) * 14) * 26 * (1 - prog(t, 24.35, M.stil)) : 0;
  const laz = P.lazarus({ houding: 'zit', zitH: 300, draai: -0.15, r: sl(t, [[M.zwaai - 0.1, [110, -350]], [M.zwaai + 0.12, [190, -760], 'veer']]).map((v, i) => v + (i ? 0 : zw)), handR: 'open', kr: -4 * prog(t, 24.0, 24.2), kop: { look: sl(t, [[24.1, -0.9], [24.25, 0]]) } });
  const zet = (q, x) => g(q, { x, y: 1020, s: SB });
  // harde lichtbundel uit het hoge raam; wordt breder als er bezoek komt
  const w = sl(t, [[M.galileo - 0.1, 0], [M.galileo + 0.5, 0.66], [M.cleo, 0.66], [M.cleo + 0.5, 0.85], [M.laz, 0.85], [M.laz + 0.5, 1]]), a = [lerp(690, 560, w), lerp(905, 1060, w)], b = [lerp(470, 20, w), lerp(1140, 1660, w)];
  const kegel = [[a[0], -400], [a[1], -400], [b[1], 1400], [b[0], 1400]].map(([x, y]) => `${x.toFixed(1)},${y}`);
  const licht = `<path d="M-600,-400 L2600,-400 L2600,1400 L-600,1400 Z M${kegel.join(' L')} Z" fill="#050807" fill-opacity="0.8" fill-rule="evenodd"/><polygon points="${kegel.join(' ')}" fill="#ffe9a8" fill-opacity="0.1"/>`;
  const glim = t > M.medaille + 0.25 && t < 17.0 ? g(p([[0, -46], [8, -8], [46, 0], [8, 8], [0, 46], [-8, 8], [-46, 0], [-8, -8]], '#fff6d8', 3), { x: xc - 16, y: 656, s: Math.sin(prog(t, M.medaille + 0.25, 17.0) * Math.PI), r: t * 60 }) : '';
  const st = t > M.stelling && t < 17.4 ? g(stelling(prog(t, M.stelling, 15.85), 0.9 * (1 - prog(t, 16.9, 17.4))), { x: xc, y: 258, s: 0.72 }) : '';
  const z = lerp(1.12, 1.47, smooth(prog(t, M.bank, M.stil)));
  return T.camera(d.achter + D.getuigenbank(-300, 2300) + (t > M.laz - 0.2 ? zet(laz, xl) : '') + (t > M.cleo - 0.2 ? zet(cleo, xk) : '') + (t > M.galileo - 0.2 ? zet(gal, xg) : '') + zet(ch, xc) + licht + st + glim, { z, cx: lerp(770, 812, smooth(prog(t, 20.8, M.stil))), cy: lerp(490, 590, smooth(prog(t, 16.9, M.stil))), naarX: 960, naarY: 500 });
}

// ---------- Scène 22: de rekening ----------
// Hangt recht boven Vrain-Lucas; Chasles blijft buiten beeld, zodat niemand denkt dat de boete voor hem is
function rekening(t) {
  if (t < M.rekening) return '';
  const val = sl(t, [[M.rekening, -560], [M.rekening + 0.22, 0, 'snel']]), r = 5 * Math.exp(-(t - M.rekening) * 2.4) * Math.cos((t - M.rekening) * 9);
  const pop = (a) => 1 + 0.5 * (1 - easeOut(prog(t, a, a + 0.14))), W = 318;
  const rg = (a, s, y, m, c) => (t < a ? '' : g(text(s, 0, 0, m, { sw: 0, fill: c, ls: 2 }), { y, s: pop(a) }));
  return g(line([[-230, -500], [-230, 0]], 8) + line([[230, -500], [230, 0]], 8) + p([[-W, 0], [W, 0], [W, 384], [212, 366], [106, 384], [0, 366], [-106, 384], [-212, 366], [-W, 384]], V.PAPIER, 7) + f([[W - 40, 4], [W - 4, 4], [W - 4, 378], [W - 60, 370]], V.PAPIER_S) + rect(-W + 4, 4, W * 2 - 8, 24, V.ROOD_S) +
    rg(M.rekening + 0.12, '500 FR.', 128, 98, '#2a1a20') + rg(M.honderd, '= 100 FORGERIES', 234, 82, '#2a1a20') + rg(M.dagen, '= 11 DAYS', 342, 98, V.ROOD), { x: HOK, y: -100 + val, r, s: 0.8 });
}
// ---------- De lawine ----------
const LAAG = 1040, profiel = (x) => (x < 330 ? 400 : x < 900 ? lerp(400, 270, (x - 330) / 570) : lerp(270, 150, (x - 900) / 480)) + 26 * Math.sin(x * 0.013);
const NAMEN = ['GALILEO', 'PASCAL', 'NEWTON', 'CLEOPATRA', 'LAZARUS', 'BOYLE'];
const kaal = (i) => { const q = 12 * rnd(i + 5); return p([[-70, -88 + q * 0.4], [66, -92], [72, 84], [-68, 90 - q]], i % 3 ? V.PAPIER : '#e2cf9f', 5) + f([[34, -89], [65, -89], [70, 82], [20, 84]], V.PAPIER_S) + [-52, -26, 0, 26].map((y) => line([[-46, y], [i % 2 ? 24 : 10, y]], 4, V.KRAS)).join(''); };
const VEL = Array.from({ length: 250 }, (_, i) => {
  const u = i / 250, x = -120 + 1480 * rnd(i) ** (1.25 - 0.45 * u), aan = M.breekt + 0.02 + u * 3.15 + 0.0004 * Math.max(0, x), y = LAAG - profiel(x) * clamp(0.12 + u * 0.9) + 30 * rnd(i + 900);
  return { i, x, y, aan, duur: 0.35 + 0.5 * clamp(x / 1300) + 0.15 * rnd(i + 77), r: (rnd(i + 300) - 0.5) * 110, svg: i % 7 === 3 ? V.brief({ naam: NAMEN[i % 6], zaad: i }) : kaal(i), top: 180 + 260 * rnd(i + 40) };
});
const baan = (v, u) => [lerp(165, v.x, u), lerp(560 + 120 * rnd(v.i + 8), v.y, u) - v.top * 4 * u * (1 - u) * (0.4 + 0.6 * clamp(v.x / 700))];
// brieven die langs het hoofd van Chasles komen, vliegen achter hem langs: zijn gezicht blijft vrij
for (const v of VEL) v.langs = Array.from({ length: 21 }, (_, i) => baan(v, i / 20)).some(([x, y]) => Math.abs(x - LX[1]) < 170 && y < 620);
function lawine(t) {
  if (t < M.breekt) return ['', ''];
  const k = prog(t, M.breekt + 0.1, M.breekt + 3.7), front = lerp(60, 1420, easeOut(prog(t, M.breekt, M.breekt + 1.7)));
  const xs = Array.from({ length: 24 }, (_, i) => -200 + i * 70).filter((x) => x < front);
  const berg = xs.length > 1 ? f([[-200, 1300], ...xs.map((x) => [x, LAAG + 20 - (profiel(x) - 20) * k * clamp((front - x) / 200)]), [front, LAAG + 20], [front, 1300]], '#a88c5c') : '';
  const ligt = [], vliegt = [], achter = [];
  for (const v of VEL) {
    if (t < v.aan) continue;
    const u = prog(t, v.aan, v.aan + v.duur);
    if (u >= 1) ligt.push(g(v.svg, { x: v.x, y: v.y, r: v.r, s: 0.62 }));
    else (v.langs ? achter : vliegt).push(g(v.svg, { x: baan(v, u)[0], y: baan(v, u)[1], r: v.r + (1 - u) * 420 * (v.i % 2 ? 1 : -1), s: 0.62, sy: 0.35 + 0.65 * Math.abs(Math.cos((1 - u) * 6 + v.i)) }));
  }
  return [achter.join(''), berg + ligt.join('') + vliegt.join('')];
}
function vonnis(t) {
  const na = t >= M.breekt, telt = M.telt.filter((q) => t >= q), n = telt.length, tellend = t >= M.tel && t < M.honderd + 0.1, dag = t > 34.75 && t < M.dagen + 0.2, telhand = tellend || dag;
  const tik = dag ? Math.max(0, Math.sin((t - 34.75) * 15)) : n ? Math.exp(-(t - telt[n - 1]) * 14) : 0;
  const rust = (s) => [s * 104, -522];
  const tel = (s, hand) => sl(t, [[M.tel - 0.3, rust(s)], [M.tel, hand, 'veer'], [M.honderd, hand], [M.honderd + 0.35, rust(s)], [34.5, rust(s)], [34.75, hand, 'veer'], [M.dagen + 0.1, hand], [M.dagen + 0.4, rust(s)]]);
  const schrik = (s) => sl(t, [[M.breekt, rust(s)], [M.breekt + 0.18, [s * 190, -800], 'veer'], [40.3, [s * 190, -780]], [40.8, [s * 150, -620]]]);
  const vr = {
    adem: Math.sin(t * 1.8), handL: telhand || na ? 'open' : 'plat', handR: telhand ? 'wijs' : na ? 'open' : 'plat',
    l: na ? schrik(-1) : tel(-1, [-35, -640]),
    r: na ? schrik(1) : tel(1, [84, -640]).map((v, i) => v - (telhand ? (i ? 12 * (n % 3) : 26 * tik) : 0)),
    leun: na ? sl(t, [[M.breekt, 0], [M.breekt + 0.15, 7, 'snel'], [40.5, 2]]) : 0,
    kr: sl(t, [[28.6, 0], [28.8, 6], [29.2, 0], [33.5, 0], [33.7, 7], [34.0, 0], [M.knik, 0], [M.knik + 0.18, 9], [M.knik + 0.4, 0], [M.knik + 0.58, 8], [M.knik + 0.85, 0]]),
    kop: {
      draai: t > M.hoort ? sl(t, [[M.hoort, 0], [M.hoort + 0.15, -0.5, 'snel']]) : t < 29.55 ? 0.35 : 0,
      look: na ? sl(t, [[41.9, -1], [42.2, -1], [42.9, -0.4]]) : t > M.hoort ? -1 : t < 29.55 ? 0.9 : telhand ? -0.4 : 0, lookY: telhand ? 0.9 : t > M.knik && t < M.hoort ? 0.2 : 0,
      liftR: t > 32.9 && t < 34.4 ? 1.4 : 0, wide: na ? sl(t, [[M.breekt, 0.4], [M.breekt + 0.1, 1, 'snel'], [40.6, 0.3]]) : t > M.hoort ? 0.35 : t > M.rekening && t < 30.3 ? 0.6 : 0, mond: t > M.knik - 0.3 && t < M.hoort ? 1 : na ? -0.4 : 0.2, open: na && t < 39.9 ? 0.5 : 0, brow: na ? -0.7 : 0, blink: T.knipper(t, 28.3, 31.0, 34.4, M.knik + 0.5, 40.9, 42.0),
    },
  };
  // de rechter: hamerslag bij het vonnis, en nog één om orde te vragen
  const hamer = t < 28.4 ? sl(t, [[M.hamer, 1], [26.75, 0.86], [26.9, 1]]) : t < M.breekt ? 1 : sl(t, [[41.75, 1], [42.15, 0], [M.orde - 0.07, 0], [M.orde, 1]]);
  const val = prog(t, 40.2, M.brief);
  const hoed = t > 40.2 ? g(g(V.prijskaartje({ zwaai: t > M.brief ? 22 * Math.exp(-(t - M.brief) * 2) * Math.cos((t - M.brief) * 11) : 20 * Math.sin(t * 9), touw: 24 }), { x: 60, y: 26, s: 0.95 }) + g(V.brief({ naam: 'NEWTON', zaad: 9 }), { sy: lerp(0.9, 0.4, prog(t, 40.8, M.brief)) }), { x: 1600 + Math.sin(val * 8) * 90 * (1 - val), y: lerp(-150, 56, val), s: 0.85, r: lerp(-24, 5, val) }) : '';
  const vast = na && t > 40.1;
  const ch = g(P.chasles({ houding: 'zit', zitH: 300, ...(vast ? { l: [-80, -520], r: [70, -520], handL: 'greep', handR: 'greep' } : {}), leun: sl(t, [[39.3, 0], [39.5, 5, 'snel'], [40.2, 0]]), kop: { draai: na && t < 41 ? -0.5 : 0, look: na && t < 41 ? -1 : 0, lookY: t < M.breekt ? sl(t, [[33.1, 0.9], [33.4, 0.1], [34.6, 0.1], [34.9, 0.9]]) : t > 41 && t < 42.7 ? 0.9 : 0.1, wide: na && t < 40.6 ? 0.9 : 0, brow: -0.9, mond: -0.8, blink: T.knipper(t, 28.0, 30.6, 34.0, 36.1, 40.8, 42.75) } }), { x: LX[1], y: 1020, s: 0.72 });
  const deur = na ? easeOut(prog(t, M.breekt, M.breekt + 0.14)) : t > M.hoort ? 0.03 + 0.03 * Math.abs(Math.sin((t - M.hoort) * 22)) : 0;
  const [achter, voor] = lawine(t), dichtbij = (t >= M.tel - 0.05 && t < 32.9) || t >= M.knik - 0.25; // de rekening hangt in de close-ups buiten beeld
  const s = zaalE({ deur, hamer, kantel: na ? sl(t, [[M.breekt, 0], [39.2, -10, 'snel'], [M.brief, -6], [M.brief + 0.08, 3, 'snel']]) : t < 27.7 ? -6 : -8, vr, ch: achter + ch, op: hoed, tussen: voor }) + (na || dichtbij ? '' : rekening(t));
  if (na) {
    const u = easeOut(prog(t, M.breekt, M.breekt + 0.45)), a = T.schok(t, M.breekt, 26), b = T.schok(t, M.orde, 14), dril = t < M.orde ? 4 * Math.sin(t * 47) * prog(t, 39.2, 39.6) : 0;
    // de appel rolt over de rand het beeld in en blijft liggen
    const ax = lerp(-90, 1010, 1 - (1 - prog(t, M.appel, M.einde)) ** 2.2), ap = t > M.appel ? g(V.appel({ lint: true }), { x: ax, y: 868, r: ((ax - 1010) / 58) * 57.3, s: 1.3 }) : '';
    return T.camera(s, { z: lerp(2.15, 0.9, u), cx: lerp(1200, 960, u), cy: lerp(430, 1020, u), naarX: 960, naarY: lerp(470, 932, u), dx: a[0] + b[0], dy: a[1] + b[1] + dril }) + publiek() + ap;
  }
  const sch = T.schok(t, M.hamer, 20);
  const c = t < M.vonnis ? [lerp(1.62, 1.7, prog(t, M.hamer, M.vonnis)), 1500, 340, 480]
    : t < M.tel - 0.05 ? sl(t, [[M.vonnis, [1.85, 1235, 430, 480]], [M.rekening - 0.15, [1.92, 1225, 430, 480]], [M.rekening + 0.5, [1.25, 1480, 256, 480]], [M.tel, [1.26, 1478, 254, 480]]])
    : t < 32.9 ? [lerp(2.1, 2.22, prog(t, M.tel, 32.9)), 1200, 415, 480]
    : t < M.knik - 0.25 ? [lerp(1.26, 1.32, smooth(prog(t, 32.9, 36.4))), lerp(1478, 1455, prog(t, 32.9, 36.4)), lerp(252, 240, prog(t, 32.9, 36.4)), 480]
    : [lerp(2.15, 2.28, prog(t, M.knik - 0.25, M.breekt)), 1200, 425, 470];
  return T.camera(s, { z: c[0], cx: c[1], cy: c[2], naarX: 960, naarY: c[3], dx: sch[0], dy: sch[1] });
}

// ---------- Montage ----------
const SCENES = [[0, zolder], [M.bekent, bekent], [M.licht, zolder], [M.zaal, rechtszaal], [M.bank, bank], [M.hamer, vonnis]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.veeg(t, M.zaal) + T.plaats(t, 'FEBRUARY 1870', 7.35, 10.0, { x: 385, maat: 100 }) + T.hoofdstuktitel(t, 6, H.titel, { y: 760 }) + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
