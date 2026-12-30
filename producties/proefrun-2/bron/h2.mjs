// Hoofdstuk 2: Nine a day. De hand met inktvingers uit hoofdstuk 1 brengt zijn munt thuis; we volgen hem omhoog naar het gezicht.
// Daarna: de jongen met de gans (waar de veer achter het oor vandaan komt), de eerste verkoop, de som, de werkdag en de kaartjes.
import fs from 'node:fs';
import { g, kader, rect, p, f, line, ell, text, silhouet, clamp, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';
import * as L from '../../../assets/vrain-platteland.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[1];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
const REGELS = H.regels, sl = T.sleutels, veer = (r = 25) => g(V.ganzenveer(), { r });

// Momenten waar beeld en geluid allebei op lopen
export const M = {
  munt: 0.62, knik: 1.75, land: 2.75, pluk: 3.42, oor: 4.42, klerk: 5.54, blaas: 6.45, lijn: 7.1, hang: 8.05, pak: 9.2,
  studeer: 10, geef: 10.95, betaal: 12.72, bord: 13.35, wis: [14.5, 14.95, 15.35, 15.75], schrijf: 16.3, r1: [16.5, 17.55], r2: [18.02, 18.85], r3: [19.25, 20.1], streep: 20.25,
  dagen: [20.62, 20.8, 20.97, 21.15, 21.32], kerst: 21.5, cadeau: 22.5, gal: 23.8, brood: 25.12, hap: 25.32, cleo: 25.58, dicht: 27.02,
  rekening: 27.98, tags: [28.5, 29.2, 29.9, 30.6], stempels: 31.35, stamp: [31.75, 32.1, 32.45, 32.8, 33.15], koopje: 33.72, idee: 35.1, deal: 35.65, goed: 36.55, bijna: 38.2, vergeet: 39.55, stapel: 40.05,
};

const munt = () => p([[-16, -14], [0, -20], [16, -14], [16, 14], [0, 20], [-16, 14]], V.GOUD, 4) + f([[2, -17], [14, -12], [14, 12], [2, 17]], V.GOUD_S);
const muntPlat = (x, y, n = 1) => Array.from({ length: n }, (_, i) => p([[-24, 0], [-14, -8], [14, -8], [24, 0], [14, 8], [-14, 8]], i % 2 ? '#c9973a' : V.GOUD, 4)).map((q, i) => g(q, { x: x + (i % 2) * 3, y: y - i * 9 })).join('');
const boeg = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI); // 0 naar 1 en terug
const kaartje = (t, t0, o = {}, s = 0.7) => (t < t0 ? '' : g(V.prijskaartje({ touw: 22, zwaai: 34 * Math.exp(-(t - t0) * 2.6) * Math.cos((t - t0) * 11), ...o }), { s: s * backOut(prog(t, t0 - 0.01, t0 + 0.14)) }));
const plat = (vol, naam = '', zaad = 3) => g(V.brief({ vol, naam, zaad }), { x: 850, y: 802, sy: 0.2 });

// ---------- Scène 4: van de hand naar het gezicht ----------
const BX = 740, BS = 1.02;
const zolder = (t, Q, opTafel, { y = 1330, lijn = '', o = {}, na = '', rand } = {}) => { const d = D.decorB({ t, ...o }); return d.achter + lijn + P.aanTafel(P.vrain, { adem: Math.sin(t * 2.4), ...Q }, { x: BX, y, s: BS }, d.meubel + opTafel, rand) + na; };
const spullen = (t, x = 1010) => g(V.inktpot(), { x, y: 806 }) + g(V.kaars(t), { x: x + 110, y: 806 });
const klein = [{ naam: 'GALILEO', k: 0.08 }, { naam: 'PASCAL', k: 0.27 }];
function hand(t) {
  const r = sl(t, [[0, [330, -585]], [0.4, [150, -560], 'snel'], [M.munt + 0.12, [150, -560]], [0.95, [262, -590]], [1.15, [262, -590]], [1.45, [130, -530], 'snel']]), los = t > M.munt, veert = t > 1.08;
  const Q = {
    l: [-60, -510], handL: 'plat', r, handR: los ? (veert ? 'schrijf' : 'open') : 'greep', vastR: los ? (veert ? veer() : '') : g(munt(), { x: -2, y: 26 }),
    kr: sl(t, [[M.knik, 0], [M.knik + 0.2, 7], [M.knik + 0.55, 0, 'veer']]), ky: 16 * boeg(t, M.knik, M.knik + 0.5), leun: 4 * boeg(t, M.knik, M.knik + 0.6),
    kop: { look: sl(t, [[1.2, 0.8], [1.5, 0, 'snel']]), lookY: sl(t, [[1.2, 1], [1.55, 0.2, 'snel']]), mond: sl(t, [[1.7, 0], [1.95, 1]]), blink: T.knipper(t, M.knik + 0.16, 2.6), liftR: sl(t, [[2.2, 0], [2.35, 1, 'snel']]) },
  };
  const val = prog(t, M.munt, M.munt + 0.1), stuk = los ? (val < 1 ? g(munt(), { x: 892, y: lerp(775, 795, val) }) : muntPlat(892, 797, 1)) : '';
  const k = smooth(prog(t, 0.88, 1.5)), uit = smooth(prog(t, 2.2, 2.75));
  return T.camera(zolder(t, Q, plat(0.4) + spullen(t) + muntPlat(948, 800, 5) + (veert ? '' : g(veer(12), { x: 1006, y: 742 })) + stuk, { lijn: D.waslijn({ t, y0: 270, y1: 250, zak: 40, brieven: klein }) }),
    { z: lerp(lerp(2.35, 1.85, k), 1.6, uit), cx: lerp(930, 760, k), cy: lerp(760, 395, k), naarX: 960, naarY: lerp(680, lerp(645, 540, uit), k) });
}
function land(t) {
  const X = 900, Y = 1000, S = 0.95, rel = (x, y) => [(x - X) / S, (y - Y) / S];
  const vx = 330 + (t - 2.75) * 34, vader = g(silhouet(P.vrain({ hoed: true, veer: false, houding: 'loop', fase: (vx - 330) / (380 * 0.42), draai: 0.7, r: [120, -600], handR: 'greep', vastR: g(L.zeis(), { r: 126, s: 1.35 }) }), '#4a2a34'), { x: vx, y: 850, s: 0.42 });
  const d = L.decorLand({ t, vader }), ruk = prog(t, M.pluk, M.pluk + 0.12), weg = t - M.pluk - 0.35, heeft = t >= M.pluk;
  const oor = [86, -528], r = sl(t, [[2.95, rel(1010, 830)], [3.0, rel(1010, 830)], [M.pluk - 0.12, rel(1024, 806), 'snel'], [M.pluk, rel(1024, 806)], [M.pluk + 0.16, [150, -420], 'snel'], [4.0, [150, -420]], [M.oor, oor, 'veer'], [M.oor + 0.22, oor], [M.oor + 0.5, [104, -205]]]);
  const gx = 1200 + (weg > 0 ? 900 * easeIn(prog(weg, 0, 1.1)) + 120 * prog(weg, 0, 1.1) : 0), hup = heeft ? Math.abs(Math.sin((t - M.pluk) * 11)) * 60 * Math.exp(-Math.max(0, t - 4.4)) : 0;
  const gans = g(L.gans({ gak: heeft ? 0.6 + 0.4 * Math.sin(t * 24) : 0, vleugel: heeft ? 0.5 + 0.5 * Math.sin(t * 34) : 0, blink: T.knipper(t, 3.05) }), { x: gx, y: 1000 - hup, sx: -1, s: 1.02, r: heeft ? 6 * Math.sin(t * 20) : 0 });
  const donsjes = heeft && t < 4.6 ? [0, 1, 2, 3].map((i) => { const u = t - M.pluk; return g(p([[-9, 0], [0, -8], [16, -4], [4, 6]], '#fbf6ea', 3), { x: 1050 + i * 26 + Math.sin(u * 6 + i) * 24, y: 790 - (i % 2) * 40 - 130 * Math.min(u, 0.35) + u * 70, r: u * 150 + i * 60, s: 1.2 * (1 - prog(u, 0.8, 1.15)) + 0.05 }); }).join('') : '';
  const jong = g(P.jongeVrain({
    veer: t >= M.oor + 0.05, l: [-100, -215], r, handR: heeft && t < M.oor + 0.1 ? 'greep' : t > 3 && t < M.pluk + 0.1 ? 'greep' : 'rust', vastR: heeft && t < M.oor + 0.05 ? g(V.ganzenveer({ inkt: false }), { r: sl(t, [[4.0, 10], [M.oor, 52]]), s: 0.8 }) : '',
    draai: sl(t, [[2.9, 0], [3.1, 0.6, 'snel'], [3.5, 0.6], [3.75, 0.2], [4.6, 0.2], [4.8, 0]]), leun: sl(t, [[3, 0], [3.25, 5], [M.pluk, 6], [M.pluk + 0.12, -7, 'snel'], [3.9, 0]]), kr: sl(t, [[4.0, 0], [M.oor, -6], [4.9, 0]]), adem: Math.sin(t * 3),
    kop: { look: sl(t, [[2.9, 0], [3.0, 1, 'snel'], [3.75, 1], [3.95, 0.7], [4.55, 0.7], [4.7, 0, 'snel']]), lookY: sl(t, [[3, 0.4], [3.1, 1], [3.6, 1], [3.8, 0.1]]), blink: T.knipper(t, 3.72, 4.95), wide: 0.6 * boeg(t, M.pluk, 3.9), mond: sl(t, [[4.4, 0], [4.65, 1]]), liftR: sl(t, [[4.95, 0], [5.1, 1, 'snel']]) },
  }), { x: X, y: Y, s: S });
  const k = smooth(prog(t, 4.25, 5.1));
  return T.camera(d.achter + gans + jong + donsjes + d.voor, { z: lerp(lerp(1.02, 1.1, prog(t, 2.75, 4.2)), 1.9, k), cx: lerp(960, 905, k), cy: lerp(560, 520, k), naarX: 960, naarY: lerp(540, 500, k) });
}
function klerk(t) {
  const u = t - M.klerk, schrijft = t < 6.2 ? 1 : 0, [hx, hy] = T.schrijfhand(t * 1.7, schrijft), bl = t > M.blaas && t < 7.0;
  const op = sl(t, [[6.2, 0], [6.42, 1, 'veer']]), brf = g(V.brief({ zaad: 3 }), { x: 66, y: -20, r: -6 + (bl ? Math.sin(t * 40) * 3 : 0) });
  const Q = {
    l: [lerp(-60, -120, op), lerp(-510, -640, op)], handL: op > 0 ? 'greep' : 'plat', vastL: op > 0 ? brf : '', r: [130 + hx, -530 + hy], handR: 'schrijf', vastR: veer(25 + Math.sin(t * 26) * 4 * schrijft),
    draai: sl(t, [[6.2, 0], [6.42, -0.35]]), kr: sl(t, [[M.klerk + 0.3, 0], [M.klerk + 0.5, 4], [6.2, 4], [6.42, -5]]),
    kop: { look: sl(t, [[M.klerk + 0.2, 0], [M.klerk + 0.35, 0.5, 'snel'], [6.2, 0.4], [6.35, -0.7]]), lookY: sl(t, [[M.klerk + 0.2, 0.2], [M.klerk + 0.35, 1, 'snel'], [6.9, 1]]), open: bl ? 0.35 : 0, mond: 0, blink: T.knipper(t, M.klerk + 0.22, 6.24), brow: bl ? 0.5 : 0 },
  };
  const k = smooth(prog(u, 0.04, 0.5));
  return T.camera(zolder(t, Q, (op > 0 ? '' : plat(clamp(u / 0.75))) + spullen(t) + g(V.stapel(60, { b: 150, zaad: 4 }), { x: 420, y: 806 }), { lijn: D.waslijn({ t, y0: 270, y1: 250, zak: 40, brieven: klein }) }), { z: lerp(1.556, 1.3, k), cx: 740 + 30 * k, cy: lerp(390, 540, k), naarX: 960, naarY: lerp(500, 540, k) });
}
function ophangen(t) {
  const y = sl(t, [[7.1, 1310], [7.45, 1250, 'veer']]), rel = (x, Y) => [(x - BX) / BS, (Y - y) / BS], hangt = t >= M.hang, weg = t >= M.pak;
  const kr = (x) => 270 - 20 * ((x - 60) / 1420) + Math.sin(((x - 60) / 1420) * Math.PI) * 40;
  const NX = 955, PX = 530, kN = (NX - 60) / 1420, kP = (PX - 60) / 1420;
  const lijn = D.waslijn({ t, y0: 270, y1: 250, zak: 40, brieven: [{ naam: 'GALILEO', k: 0.08 }, ...(weg ? [] : [{ naam: 'PASCAL', k: kP }]), ...(hangt ? [{ naam: 'LAZARUS', k: kN }] : [])] });
  const brf = (naam, zaad, o) => g(V.brief({ naam, zaad }), { y: 96, s: 0.9, ...o });
  const Q = {
    r: sl(t, [[7.15, rel(900, 640)], [7.75, rel(NX, kr(NX) + 14), 'veer'], [M.hang + 0.18, rel(NX, kr(NX) + 14)], [M.hang + 0.3, rel(NX + 36, kr(NX) + 8), 'snel'], [8.45, rel(NX + 36, kr(NX) + 8)], [8.8, [110, -530]]]),
    handR: t < 8.5 ? 'greep' : 'plat', vastR: hangt ? '' : brf('LAZARUS', 4, { r: 4 * Math.sin(t * 9) }),
    l: sl(t, [[8.6, [-70, -510]], [9.0, rel(PX, kr(PX) + 16), 'veer'], [M.pak, rel(PX, kr(PX) + 16)], [9.6, [-120, -690]]]), handL: t > 8.8 ? 'greep' : 'plat', vastL: weg ? brf('PASCAL', 3, { x: 10, r: 10 * Math.sin((t - M.pak) * 9) * Math.exp(-(t - M.pak) * 3) }) : '',
    draai: sl(t, [[7.3, 0.2], [7.6, 0.5], [8.4, 0.5], [8.85, -0.5], [9.4, -0.5], [9.65, 0]]), leun: sl(t, [[7.3, 0], [7.7, 3], [8.5, 2], [8.9, -3], [9.5, 0]]),
    kop: { look: sl(t, [[7.2, 0.4], [7.4, 0.9], [8.5, 0.9], [8.7, -0.9, 'snel'], [9.4, -0.9], [9.6, 0, 'snel']]), lookY: sl(t, [[7.3, 0.6], [7.6, 0], [9.4, 0], [9.55, 0.3]]), mond: sl(t, [[8.2, 0], [8.4, 1]]), liftR: sl(t, [[9.6, 0], [9.72, 1.2, 'snel']]), blink: T.knipper(t, 8.6, 9.5) },
  };
  return T.camera(zolder(t, Q, spullen(t) + g(V.stapel(60, { b: 150, zaad: 4 }), { x: 420, y: 806 }) + plat(0, '', 6), { y, lijn }), { z: lerp(1.04, 1.13, smooth(prog(t, 7.1, 10))), cx: lerp(920, 880, prog(t, 8.4, 9.4)), cy: 560, naarX: 960, naarY: 540 }) + T.plaats(t, 'PARIS, 1861', 7.3, 9.7, { x: 1420, y: 200 });
}
// Eerste verkoop. In 1861 heeft Chasles nog geen Copley Medal en geen stapels
function verkoop(t) {
  const d = D.decorC({ hoogte: 0 }), S = { x: 1130, y: 1310, s: 1.05 }, Z = { x: 560, y: 1380, s: 1.06 }, C = (x, y) => [(x - S.x) / S.s, (y - S.y) / S.s], R = (x, y) => [(x - Z.x) / Z.s, (y - Z.y) / Z.s];
  const los = t >= M.geef, brf = V.brief({ naam: 'PASCAL', zaad: 3 }), bij = t >= 11.35, betaald = t >= M.betaal;
  const ch = P.aanTafel(P.chasles, {
    medaille: false, l: sl(t, [[10.35, [-70, -480]], [10.8, C(842, 640), 'veer'], [M.geef + 0.05, C(842, 640)], [11.35, [-40, -640]], [12.1, [-40, -640]], [12.3, [-60, -540]], [12.58, C(842, 676), 'snel'], [12.85, C(842, 676)], [13.2, [-70, -500]]]),
    r: sl(t, [[10.95, [90, -480]], [11.35, [110, -640]]]), handL: t < 10.6 ? 'plat' : t > 12.76 ? 'open' : 'greep', handR: t > 11.1 ? 'greep' : 'plat',
    vastL: los && !bij ? g(brf, { x: lerp(-30, 75, prog(t, 11, 11.35)), y: lerp(60, 0, prog(t, 11, 11.35)) }) : t > 12.3 && !betaald ? g(munt(), { x: 0, y: 26 }) : '', vastR: bij ? g(brf, { x: -75 }) : '',
    draai: sl(t, [[10, -0.3], [10.9, -0.5], [11.4, 0], [12.25, 0], [12.5, -0.5]]), adem: Math.sin(t * 2.2), kr: sl(t, [[11.3, 0], [11.6, 5], [12.2, -3], [12.6, 2]]),
    kop: { look: sl(t, [[10.4, -0.9], [11.2, -0.8], [11.4, -0.5], [11.75, 0.5], [12.1, -0.4], [12.3, -0.9, 'snel']]), lookY: sl(t, [[10.5, 0.2], [10.7, 0.8], [11.4, 1], [12.2, 1], [12.35, 0.4], [13, 0.4]]), mond: 1, brow: -0.3, wide: sl(t, [[11.35, 0], [11.55, 0.8, 'snel'], [12.2, 0.3], [12.5, 0]]), blink: T.knipper(t, 10.3, 11.3, 12.26, 13.05) },
  }, S, d.meubel, 774);
  const dichtbij = t > 11.25 && t < 12.25, vr = dichtbij ? '' : g(P.vrain({
    hoed: false, draai: sl(t, [[12.9, 0.75], [13.1, 0.15]]), leun: sl(t, [[10.1, 0], [10.45, 9], [10.8, 3], [12.9, 2], [13.1, 0]]), kr: sl(t, [[10.1, 0], [10.45, 8], [10.8, 0]]), adem: Math.sin(t * 2.5),
    l: [-60, -480], r: sl(t, [[10.1, R(740, 690)], [10.7, R(822, 625), 'veer'], [M.geef + 0.05, R(822, 625)], [11.3, R(700, 780)], [12.25, R(700, 780)], [12.5, R(826, 742), 'veer'], [12.92, R(826, 742)], [13.15, R(700, 690), 'snel']]),
    handR: t < 11.1 ? 'greep' : t > 12.3 && t < 12.9 ? 'open' : t >= 12.9 ? 'greep' : 'rust', duimR: 1, vastR: los ? (t > 13.0 ? g(munt(), { y: -30 }) : '') : g(brf, { x: 26, y: 72, r: 4 * Math.sin(t * 8) }),
    kop: { look: sl(t, [[12.95, 0.9], [13.1, 0, 'snel']]), lookY: 0.3, mond: 1, blink: T.knipper(t, 10.5, 11.7), liftR: sl(t, [[13.05, 0], [13.16, 1.3, 'snel']]) },
  }), Z);
  const val = betaald && t < 13.0 ? g(munt(), { x: lerp(842, 838, prog(t, M.betaal, M.betaal + 0.09)), y: lerp(703, 728, prog(t, M.betaal, M.betaal + 0.09)) }) : '';
  const c = dichtbij ? { z: lerp(1.55, 1.65, prog(t, 11.25, 12.25)), cx: 1130, cy: 500, naarX: 960, naarY: 485 } : { z: lerp(1.08, 1.16, prog(t, 10, 13.3)), cx: 900, cy: 560, naarX: 960, naarY: 540 };
  return T.camera(d.achter + ch + vr + val, c);
}

// ---------- Scène 5: de som en de werkdag ----------
// Meetkundige tekening van Chasles op het bord, in losse streepjes zodat de spons ze kan wegvegen
const FIG = (() => {
  const s = [], C = [1180, 440], R = 140, br = (a, b, c, n = 9) => { for (let i = 0; i < n; i++) s.push([[lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)], c]); }, q = (h, r = R) => [C[0] + Math.cos(h) * r, C[1] + Math.sin(h) * r];
  for (let i = 0; i < 40; i++) s.push([q((i * Math.PI) / 20), q(((i + 1) * Math.PI) / 20), '#f1efe4']);
  const h = [0.3, 1.5, 2.7, 3.9, 5.2].map((a) => q(a)); h.forEach((a, i) => { br(a, h[(i + 1) % 5], '#ffd24a'); br(a, h[(i + 2) % 5], '#9fc3b4'); });
  return s;
})();
const wisX = [1010, 1350], wisY = [350, 440, 540];
const sponsPos = (t) => sl(t, [[M.wis[0], [wisX[0], wisY[0]]], [M.wis[1] - 0.06, [wisX[1], wisY[0]]], [M.wis[1], [wisX[1], wisY[1]]], [M.wis[2] - 0.06, [wisX[0], wisY[1]]], [M.wis[2], [wisX[0], wisY[2]]], [M.wis[3], [wisX[1], wisY[2]]]]);
function bordWissen(t) {
  const d = D.decorB({ t }), wist = t > M.wis[0] - 0.02 && t < M.wis[3], [ax, ay] = sponsPos(t);
  const over = FIG.filter(([a, b]) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = y < 395 ? 0 : y < 490 ? 1 : 2; if (t < M.wis[r]) return true; if (t >= M.wis[r + 1]) return false; return r === 1 ? ax > x : ax < x; }).map(([a, b, c]) => line([a, b], 6, c)).join('');
  const X = sl(t, [[13.35, 760], [13.9, 800], [14.1, 800], [M.wis[0], 800], [M.wis[1], 1120], [M.wis[2], 800], [M.wis[3], 1120], [16.1, 860]]), S = 0.82, Y = 1040, rel = (x, y) => [(x - X) / S, (y - Y) / S];
  const loopt = t < 13.9 || (t > M.wis[0] && t < 16.1), spons = p([[-34, -20], [30, -24], [36, 18], [-30, 24]], '#d9b25a', 5) + f([[6, -20], [28, -22], [34, 16], [8, 20]], '#8f6c2c');
  const klaar = t > M.wis[3] + 0.1;
  const Q = {
    houding: loopt ? 'loop' : 'sta', fase: X / (380 * S * 1.02), draai: klaar ? 0.35 : loopt || t > 14 ? 0.7 : 0.15, richting: 1, l: [-104, -470],
    r: wist ? rel(ax, ay) : sl(t, [[13.35, [150, -560]], [14.1, [150, -560]], [M.wis[0] - 0.03, rel(...sponsPos(M.wis[0])), 'veer'], [M.wis[3], rel(...sponsPos(M.wis[3]))], [16.05, [150, -600]]]), handR: 'greep', vastR: g(spons, { x: 6 }),
    kr: sl(t, [[13.6, 0], [13.85, 5], [14.2, 5], [14.4, 0]]), leun: wist ? 5 : 0,
    kop: { look: sl(t, [[13.5, 0], [13.65, 1, 'snel'], [14.0, 1], [14.12, 0, 'snel'], [14.32, 0], [14.42, 1, 'snel'], [15.8, 1], [15.95, 0, 'snel']]), lookY: 0.2, liftR: sl(t, [[14.02, 0], [14.16, 1.5, 'snel'], [14.35, 1.5], [14.45, 0]]), mond: klaar ? 0.6 : -0.2, blink: T.knipper(t, 13.6, 14.3, 15.9) },
  };
  const stof = wist ? [0, 1, 2, 3].map((i) => ell(ax - 20 + i * 14, ay + 40 + ((t * 260 + i * 47) % 120), 4 + (i % 2) * 2, 4, '#f1efe4')).join('') : '';
  const wolk = t > M.wis[0] ? f([[1010, 330], [1330, 320], [1350, 560], [1000, 570]], '#8fae9f', 0.16 * prog(t, M.wis[0], M.wis[3])) : '';
  return T.camera(d.achter + d.meubel + g(V.kaars(t), { x: 520, y: 806 }) + g(V.stapel(90, { b: 150, zaad: 4 }), { x: 340, y: 806 }) + g(V.krijtbord({ regels: [], b: 780, h: 500 }), { x: 1290, y: 440 }) + wolk + over + stof + g(P.vrain(Q), { x: X, y: Y, s: S }), { z: lerp(1.18, 1.24, prog(t, 13.35, 16.3)), cx: 1130, cy: 560, naarX: 960, naarY: 540 });
}
// Het bord van dichtbij. Breedte na elk teken, gemeten in Anton maat 190
const SOM = [['27,000', [0, 92, 189, 240, 341, 441, 541], M.r1], ['/ 8 YEARS', [0, 74, 74, 223, 223, 368, 449, 548, 644, 738], M.r2], ['= 9 A DAY', [0, 53, 53, 207, 207, 355, 355, 502, 604, 692], M.r3]];
function som(t) {
  const x0 = 440, y0 = 268, dy = 232; let s = '', h = [x0 - 10, y0 - 60];
  SOM.forEach(([q, b, [a, e]], i) => {
    const k = prog(t, a, e) * q.length, n = Math.floor(k), y = y0 + i * dy;
    if (n > 0) s += text(q.slice(0, n), x0, y, 190, { sw: 0, ls: 6, anchor: 'start', fill: i === 2 ? '#ffd24a' : '#f1efe4' });
    if (t >= a) { const z = k >= q.length ? b[q.length] : lerp(b[n], b[n + 1], k - n); h = [x0 + z + 12, y - 80 + (k < q.length ? Math.sin(t * 34) * 62 : 0)]; }
    const vorige = SOM[i - 1]; if (vorige && t > vorige[2][1] && t < a) { const m = smooth(prog(t, vorige[2][1] + 0.05, a)); h = [lerp(x0 + vorige[1].at(-1) + 12, x0, m), lerp(y - dy - 80, y - 80, m)]; }
  });
  const st = [0, 1].map((i) => prog(t, M.streep + i * 0.16, M.streep + 0.12 + i * 0.16)), ye = y0 + 2 * dy;
  st.forEach((k, i) => { if (k > 0) s += line([[x0 + 200, ye + 26 + i * 20], [x0 + 200 + 490 * k, ye + 22 + i * 20]], 9, '#ffd24a'); if (k > 0) h = [x0 + 200 + 490 * k, ye + 10 + i * 20]; });
  if (t < M.r1[0]) { const m = easeOut(prog(t, 16.3, M.r1[0])); h = [lerp(1300, x0, m), lerp(500, y0 - 80, m)]; }
  const krijt = p([[-9, -34], [9, -34], [8, 26], [-8, 26]], '#f1efe4', 4), stof = [0, 1, 2].map((i) => { const u = (t * 2.2 + i / 3) % 1; return ell(h[0] - 14 + i * 13, h[1] + 20 + u * 110, 4 * (1 - u) + 1, 4 * (1 - u) + 1, '#f1efe4'); }).join('');
  const bezig = SOM.some(([, , [a, e]]) => t >= a && t < e);
  const inn = g(V.krijtbord({ regels: [], b: 1560, h: 780, poten: false }), { x: 960, y: 452 }) + s + (bezig ? stof : '') + g(P.vrainArm({ hand: 'schrijf', vast: g(krijt, { y: 22, r: 18 }), hoek: 21, lang: 1300 }), { x: h[0] + 14, y: h[1] - 22, s: 1.9 });
  return T.camera(rect(-400, -300, 2720, 1700, '#1c1420') + inn, { z: lerp(1, 1.05, smooth(prog(t, 16.3, 20.6))), cx: 940, cy: 520, naarX: 950, naarY: 520 });
}
const kalender = (dag, rood = false) => p([[-112, -120], [112, -120], [112, 128], [-112, 128]], V.PAPIER, 7) + f([[70, -117], [109, -117], [109, 125], [84, 125]], '#c9b07c') + p([[-112, -120], [112, -120], [112, -56], [-112, -56]], rood ? V.ROOD : V.BLAUW, 7) + [-60, 60].map((x) => ell(x, -120, 9, 9, V.GOUD, 5)).join('') + (rood ? text('DEC', 0, -70, 40, { sw: 0, ls: 3 }) : f([[-60, -92], [60, -92], [60, -80], [-60, -80]], V.GOUD)) + text(dag, 0, 72, dag.length > 2 ? 98 : 132, { sw: 0, fill: rood ? V.ROOD : '#2a1c20' });
const klok = (uur) => ell(0, 0, 118, 118, '#6b4228', 8) + ell(0, 0, 96, 96, V.WIT, 6) + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return line([[Math.cos(a) * 82, Math.sin(a) * 82], [Math.cos(a) * (i % 3 ? 74 : 64), Math.sin(a) * (i % 3 ? 74 : 64)]], 6); }).join('') + g(p([[-6, 10], [6, 10], [3, -48], [-3, -48]], '#14101c', 2), { r: uur * 30 }) + g(p([[-5, 12], [5, 12], [2, -76], [-2, -76]], '#14101c', 2), { r: (uur % 1) * 360 }) + ell(0, 0, 8, 8, V.GOUD, 4);
const kerstmuts = () => p([[-72, -178], [-60, -236], [-6, -290], [70, -276], [128, -206], [112, -186], [66, -226], [72, -178]], V.ROOD, 6) + f([[20, -284], [70, -276], [128, -206], [112, -186], [66, -226], [70, -182], [30, -182]], V.ROOD_S) + p([[-84, -170], [-80, -200], [82, -204], [86, -172]], V.WIT, 6) + f([[30, -201], [80, -202], [84, -174], [34, -172]], '#b3aba4') + p([[102, -204], [128, -216], [146, -196], [136, -170], [110, -172]], V.WIT, 5);
const pakje = () => p([[-120, 0], [-120, -150], [120, -150], [120, 0]], '#3f6330', 6) + f([[50, -147], [117, -147], [117, -3], [50, -3]], '#22402a') + p([[-14, 0], [-14, -150], [14, -150], [14, 0]], V.ROOD, 4) + p([[0, -150], [-56, -196], [-70, -160]], V.ROOD, 5) + p([[0, -150], [56, -196], [70, -160]], V.ROOD_S, 5) + g(p([[-98, -44], [98, -44], [98, 44], [-98, 44]], V.WIT, 5) + text('TO: DENIS', 0, -6, 36, { sw: 0, fill: '#2a1c20' }) + text('FROM: DENIS', 0, 34, 36, { sw: 0, fill: '#2a1c20' }), { y: -72, r: -3 });
const sneeuw = (t) => Array.from({ length: 26 }, (_, i) => { const x = 885 + ((i * 97) % 250) + Math.sin(t * 2 + i) * 10, y = 200 + ((i * 61 + t * 90) % 270); return Math.hypot(x - 1010, y - 330) < 124 && Math.abs(x - 1010) > 10 && Math.abs(y - 330) > 10 ? ell(x, y, 4 + (i % 3), 4 + (i % 3), '#f4ead2') : ''; }).join('');
const DAG = ['MON', 'TUE', 'WED', 'THU', 'FRI'], DPOSE = [{ kr: 4, draai: 0.1 }, { kr: -8, draai: -0.4 }, { kr: 9, draai: 0.4 }, { kr: -3, draai: 0 }, { kr: 13, draai: 0.2 }];
const naarHoofd = (svg, kr, draai, ky = 0) => g(svg, { x: BX + draai * 8 * BS, y: 1330 - 810 * BS + ky, r: kr, s: BS });
function dagen(t) {
  const i = M.dagen.filter((x) => t >= x).length - 1, o = DPOSE[i], [hx, hy] = T.schrijfhand(t * 2.4 + i, 1);
  const moe = i === 4, Q = { l: moe ? [-30, -660] : [-60, -510], handL: moe ? 'greep' : 'plat', vastL: moe ? g(p([[-26, -34], [26, -34], [22, 26], [-22, 26]], '#d8ccb0', 5) + f([[6, -32], [24, -32], [20, 24], [6, 24]], '#8f8468'), { y: -4 }) : '', r: [130 + hx, -530 + hy], handR: 'schrijf', vastR: veer(25), ...o, kop: { lookY: 1, look: 0.4, lid: i * 0.14, mond: -0.3 } };
  const w = prog(t, M.dagen[i], M.dagen[i] + 0.14), blad = i > 0 ? g(p([[-112, -56], [112, -56], [112, 128], [-112, 128]], V.PAPIER, 6) + text(DAG[i - 1], 0, 72, 98, { sw: 0, fill: '#2a1c20' }), { x: 1355 + w * 90, y: 340 + w * w * 420, r: w * 50 }) : '';
  return T.camera(zolder(t, Q, plat(0.2 + i * 0.17, '', i + 2) + spullen(t) + g(V.stapel(34 + i * 34, { b: 160, zaad: 4 }), { x: 400, y: 806 }), { na: g(kalender(DAG[i]), { x: 1355, y: 340 }) + (w < 1 ? blad : '') }), { z: 1.22 + (1 - w) * 0.03, cx: 860, cy: 555, naarX: 960, naarY: 540 });
}
function kerst(t) {
  const schrijft = t < M.cadeau - 0.1 || t > 23.42 ? 1 : 0, [hx, hy] = T.schrijfhand(t * 1.7, schrijft), klap = backOut(prog(t, M.kerst - 0.01, M.kerst + 0.18));
  const kr = sl(t, [[M.cadeau - 0.1, 4], [M.cadeau + 0.12, -6, 'snel'], [23.3, -6], [23.5, 4, 'snel']]), draai = sl(t, [[M.cadeau - 0.1, 0.1], [M.cadeau + 0.12, -0.5, 'snel'], [23.05, -0.5], [23.2, 0, 'snel']]);
  const Q = {
    l: sl(t, [[22.62, [-60, -510]], [22.85, [-150, -528]], [23.3, [-150, -528]], [23.5, [-60, -510]]]), handL: 'plat', r: [130 + hx, -530 + hy], handR: 'schrijf', vastR: veer(25), kr, draai,
    kop: { look: sl(t, [[M.cadeau - 0.12, 0.4], [M.cadeau, -1, 'snel'], [23.0, -1], [23.12, 0, 'snel'], [23.35, 0], [23.45, 0.4]]), lookY: sl(t, [[M.cadeau - 0.1, 1], [M.cadeau, 0.8], [23.0, 0.8], [23.12, 0.2, 'snel'], [23.35, 0.2], [23.45, 1]]), mond: sl(t, [[22.6, -0.3], [22.75, 1, 'snel'], [23.35, 1], [23.45, -0.3]]), liftR: sl(t, [[22.55, 0], [22.7, 1.2, 'snel'], [23.3, 0.6], [23.45, 0]]), liftL: sl(t, [[22.55, 0], [22.7, 1, 'snel'], [23.3, 0]]), blink: T.knipper(t, 22.42, 23.25) },
  };
  const hulst = g([-1, 1].map((s) => p([[0, 0], [s * 14, -14], [s * 26, -8], [s * 44, -16], [s * 38, 0], [s * 26, 10], [s * 12, 8]], '#3f6330', 4)).join('') + ell(0, 0, 8, 8, V.ROOD, 4), { x: 1120, y: 786 });
  const bel = [0, 1, 2, 3, 4].map((i) => g(p([[-14, 10], [-10, -12], [10, -12], [14, 10]], V.GOUD, 4) + ell(0, 13, 5, 5, V.GOUD_S, 3), { x: 200 + i * 300, y: 158 + (i % 2) * 14, r: Math.sin(t * 16 + i) * 18 * Math.exp(-(t - M.kerst) * 1.1), s: 1.3 })).join('') + line([[-100, 122], [200, 142], [350, 128], [500, 156], [650, 128], [800, 142], [950, 128], [1100, 156], [1250, 128], [1400, 142], [1700, 122]], 5, '#3f6330');
  const zoom = smooth(prog(t, 22.5, 22.95)) * (1 - smooth(prog(t, 23.3, 23.7)));
  return T.camera(zolder(t, Q, plat(0.5 + (t - 21.4) * 0.12, '', 8) + spullen(t) + hulst + g(pakje(), { x: 430, y: 806, s: klap }), { na: sneeuw(t) + bel + g(kalender('25', true), { x: 1355, y: 340, s: lerp(1.25, 1, klap) }) + naarHoofd(kerstmuts(), kr, draai, -Math.sin(t * 2.4) * 3) }), { z: 1.22 + 0.16 * zoom, cx: lerp(860, 730, zoom), cy: 555, naarX: 960, naarY: 540 });
}
const kijker = () => g(p([[-120, -16], [-20, -20], [-20, 20], [-120, 16]], V.GOUD, 5) + p([[-24, -26], [90, -34], [90, 34], [-24, 26]], '#8d4a34', 5) + f([[-24, 4], [90, 6], [90, 32], [-24, 24]], '#4d2520') + p([[86, -42], [108, -42], [108, 42], [86, 42]], V.GOUD, 5), { r: -16 });
function galileo(t) {
  const [hx, hy] = T.schrijfhand(t * 1.7, t > 24.35 ? 1 : 0), op = backOut(prog(t, M.gal, M.gal + 0.16));
  const kr = sl(t, [[24.05, 0], [24.4, 5]]), Q = {
    baard: true, l: sl(t, [[M.gal, [-24, -770]], [24.15, [-24, -770]], [24.45, [-60, -510]]]), handL: t < 24.3 ? 'greep' : 'plat', r: [130 + hx, -530 + hy], handR: 'schrijf', vastR: veer(25), kr, ky: (1 - op) * 20,
    kop: { look: sl(t, [[24.2, 0], [24.35, 0.5, 'snel']]), lookY: sl(t, [[24.2, 0.1], [24.35, 1, 'snel']]), brow: sl(t, [[24.2, 0.9], [24.5, 0.2]]), liftR: t < 24.2 ? 0.8 : 0, blink: T.knipper(t, 24.12, 24.8) },
  };
  return T.camera(zolder(t, Q, plat(clamp((t - 24.1) / 1), 'GALILEO', 4) + spullen(t) + g(kijker(), { x: 440, y: 762 }), { na: g(klok(9 + (t - 23.7) * 1.6), { x: 1355, y: 340 }) }), { z: lerp(1.42, 1.34, op), cx: lerp(800, 850, op), cy: 570, naarX: 960, naarY: 540 });
}
function boterham(t) {
  const beet = t >= M.hap, na = t - M.hap, Q = {
    l: [-60, -510], handL: 'plat', r: sl(t, [[M.brood, [84, -700]], [M.hap - 0.03, [58, -795], 'snel'], [M.hap + 0.05, [58, -795]], [M.hap + 0.18, [110, -700], 'snel']]), handR: 'greep',
    vastR: g(p([[beet ? -46 : -100, -30], [-30, -48], [34, -36], [38, -12], [beet ? -58 : -104, -8]], '#e0b06a', 5) + p([[beet ? -58 : -108, -8], [40, -12], [36, 2], [beet ? -44 : -104, 6]], '#c9584a', 4) + p([[beet ? -44 : -104, 6], [38, 2], [32, 24], [beet ? -54 : -96, 28]], '#b5803a', 5), { r: 4 }), kr: beet ? 0 : 5,
    kop: { look: beet ? 0 : 0.4, lookY: beet ? 0.2 : 1, open: beet ? 0 : 0.9, bol: beet ? 0.8 + 0.3 * Math.sin(na * 40) : 0 },
  };
  return T.camera(zolder(t, Q, plat(1, 'GALILEO', 4) + spullen(t) + g(kijker(), { x: 440, y: 762 }), { na: g(klok(12), { x: 1355, y: 340 }) }), { z: 1.44, cx: 790, cy: 560, naarX: 960, naarY: 540 });
}
function cleopatra(t) {
  const [hx, hy] = T.schrijfhand(t * 1.7, t < 26.75 ? 1 : 0), op = backOut(prog(t, M.cleo, M.cleo + 0.16)), dicht = t >= M.dicht;
  const Q = {
    pruik: true, l: sl(t, [[26.6, [-60, -510]], [26.95, [-232, -590]], [27.4, [-232, -590]], [27.55, [-240, -560]]]), handL: t > 26.7 ? 'wijs' : 'plat', r: [130 + hx, -530 + hy], handR: 'schrijf', vastR: veer(25), ky: (1 - op) * 20,
    draai: sl(t, [[26.6, 0], [26.85, -0.4], [27.4, -0.4], [27.6, 0]]), kr: sl(t, [[25.9, 3], [26.6, 3], [26.9, -4], [27.4, -4], [27.65, 3]]),
    // aan het eind precies de verveelde blik van Cleopatra uit hoofdstuk 1
    kop: { look: sl(t, [[26.05, 0], [26.15, 0.4, 'snel'], [26.6, 0.4], [26.75, -1, 'snel'], [27.4, -1], [27.52, 0, 'snel']]), lookY: sl(t, [[26.05, 0.15], [26.15, 1, 'snel'], [27.4, 1], [27.52, 0.15, 'snel']]), lid: sl(t, [[27.4, 0.2], [27.6, 0.42]]), mond: -0.25, liftR: sl(t, [[27.5, 0], [27.64, 1.2, 'snel']]), blink: T.knipper(t, 25.95, 27.42) },
  };
  const c = dicht ? { z: lerp(1.72, 1.8, prog(t, M.dicht, 28)), cx: 680, cy: 505, naarX: 960, naarY: 540 } : { z: lerp(1.42, 1.34, op), cx: lerp(800, 830, op), cy: 570, naarX: 960, naarY: 540 };
  return T.camera(zolder(t, Q, plat(clamp((t - 25.7) / 1.1), 'CLEOPATRA', 7) + spullen(t) + g(V.woordenboek({ open: 1 }), { x: 480, y: 806, s: 0.72 }), { rand: t > 26.7 ? 600 : 784, na: g(klok(13 + (t - 25.6) * 0.7), { x: 1355, y: 340 }) }), c);
}

// ---------- Scène 6: de rekening ----------
const LIJN = ['GALILEO', 'PASCAL', 'ALEXANDER', 'LAZARUS', 'NEWTON', 'BOYLE', 'CLEOPATRA'];
function rekening(t) {
  const tg = M.tags, lx = (i) => 180 + 270 * i, d = D.decorB({ t });
  const X = sl(t, [[27.98, 150], [tg[0] - 0.12, lx(1) - 175], [tg[0] + 0.12, lx(1) - 175], [tg[1] - 0.12, lx(2) - 175], [tg[1] + 0.12, lx(2) - 175], [tg[2] - 0.12, lx(3) - 175], [tg[2] + 0.12, lx(3) - 175], [tg[3] - 0.12, lx(4) - 175], [tg[3] + 0.12, lx(4) - 175], [31.4, lx(4) - 125]]), S = 0.95, Y = 1350, rel = (x, y) => [(x - X) / S, (y - Y) / S];
  const lijn = D.waslijn({ x0: -100, x1: 2020, y0: 190, y1: 190, zak: 30, t, s: 0.85, brieven: LIJN.map((naam, i) => { const t0 = i === 0 ? 0 : tg[i - 1] ?? 99, u = t - t0; return { naam, k: (lx(i) + 100) / 2120, kaartje: u > 0 ? Math.max(0.05, backOut(prog(u, 0, 0.14))) : false, zwaai: i && u > 0 ? 30 * Math.exp(-u * 2.6) * Math.cos(u * 11) : 0 }; }) });
  const j = Math.max(0, tg.findIndex((q) => t < q + 0.16)), klaar = t > tg[3] + 0.16, doel = rel(lx(j + 1) - 26, 440), rust = [150, -560], q0 = tg[j];
  const r = klaar ? sl(t, [[tg[3] + 0.16, rel(lx(4) - 26, 440)], [31, rust]]) : sl(t, [[q0 - 0.4, rust], [q0 - 0.12, doel, 'veer'], [q0 + 0.05, doel]]);
  const bos = [-16, 0, 15].map((a) => g(V.prijskaartje({ touw: 14 }), { r: a, s: 0.62 })).join('');
  const Q = { houding: 'loop', fase: X / (380 * S * 1.02), draai: 0.7, l: [-40, -560], handL: 'greep', vastL: bos, r, handR: 'greep', vastR: !klaar && t > q0 - 0.4 && t < q0 ? g(V.prijskaartje({ touw: 14 }), { s: 0.62 }) : '', leun: 2, kop: { look: sl(t, [[30.75, 0.9], [30.95, 0, 'snel']]), lookY: 0, mond: 1, blink: T.knipper(t, 28.75, 29.45, 30.9) } };
  const n = 140000 * easeOut(prog(t, 28.3, 30.75)), cx = lerp(640, 1290, smooth(prog(t, 28.2, 31.2)));
  return T.camera(d.achter + lijn + g(P.vrain(Q), { x: X, y: Y, s: S }), { z: 1.2, cx, cy: 600, naarX: 960, naarY: 540 }) + (t < 30.75 ? T.stoot(28.4 + Math.min(0.2, t - 28.3), T.teller(n) + ' FR.', 28.3, 99, { x: 1440, y: 800, maat: 130, r: 0 }) : T.stoot(t, '140,000 FR.', 30.75, 99, { x: 1420, y: 800, maat: 125 }));
}
function stempelen(t) {
  const x = (i) => 250 + i * 355, i = M.stamp.findIndex((q) => t < q + 0.1), j = i < 0 ? 4 : i, t0 = M.stamp[j], Y = 430;
  let hout = rect(-300, -300, 2600, 1700, '#8a5530'); for (let q = 0; q < 6; q++) hout += rect(-300, -60 + q * 210, 2600, 96, '#7d4a2a') + line([[-300, -60 + q * 210], [2300, -60 + q * 210]], 5, '#4a2a1c') + line([[200 + ((q * 733) % 1500), 40 + q * 210], [420 + ((q * 733) % 1500), 46 + q * 210]], 5, '#5e3a24');
  hout += f([[1560, -40], [1720, -70], [1800, 20], [1700, 90], [1590, 60]], '#1d2350') + f([[60, 800], [150, 770], [190, 850], [90, 880]], '#1d2350') + [[180, 130], [250, 190], [1130, 110]].map(([a, b]) => g(munt(), { x: a, y: b, s: 2.1 })).join('');
  const kaart = M.stamp.map((q, k) => { const u = t - q, klap = u > 0 ? Math.exp(-u * 14) : 0; return g(V.prijskaartje({ tekst: u >= 0 ? '5 FR.' : '', touw: 40 }), { x: x(k), y: Y - 60 + klap * 8, s: 2.35 * (1 - klap * 0.05), r: [-4, 3, -2, 5, -3][k] }); }).join('');
  // anticipatie omhoog, dan recht naar beneden
  const van = j > 0 ? x(j - 1) : 60, hx = i < 0 ? lerp(x(4), 2150, easeIn(prog(t, M.stamp[4] + 0.1, 33.7))) : lerp(van, x(j), smooth(prog(t, t0 - 0.24, t0 - 0.09)));
  const op = i < 0 ? prog(t, M.stamp[4] + 0.1, 33.6) * 260 : t < t0 ? 190 * (1 - easeIn(prog(t, t0 - 0.08, t0))) * smooth(prog(t, t0 - 0.25, t0 - 0.12)) : 0;
  const [dx, dy] = M.stamp.reduce((a, q) => { const s = T.schok(t, q, 11); return [a[0] + s[0] * 0.3, a[1] + s[1]]; }, [0, 0]);
  const arm = g(P.vrainArm({ hoek: -34, lang: 1500, vast: g(V.stempel({ tekst: '5 FR.' }), {}), duim: 1 }), { x: hx + 10, y: 440 - op, s: 1.5 });
  return T.camera(hout + kaart + arm, { z: lerp(1.0, 1.06, prog(t, 31.35, 33.72)), cx: 960, cy: 500, naarX: 960, naarY: 510, dx, dy });
}
function koopje(t) {
  const d = D.decorB({ t }), LX = 760, S = 1.15, X = 1090, Y = 1400, rel = (x, y) => [(x - X) / S, (y - Y) / S], deal = t >= M.deal, z = Math.sin(t * 1.7) * 1.4, u = t - M.deal;
  const kaart = deal ? g(V.prijskaartje({ tekst: 'SPECIAL\nOFFER', touw: 26, zwaai: 26 * Math.exp(-u * 3) * Math.cos(u * 11) }), { s: 1.4 * backOut(prog(u, -0.01, 0.16)) }) : t < 35.52 ? g(V.prijskaartje({ touw: 26, zwaai: z * 3 + 24 * Math.exp(-(t - 33.72) * 2.4) * Math.cos((t - 33.72) * 10) }), { s: 1.35 }) : '';
  const lijn = line([[-300, 150], [LX, 178], [2200, 140]], 9) + line([[-300, 150], [LX, 178], [2200, 140]], 5, '#d9c391') + g(g(V.brief({ naam: 'CLEOPATRA', zaad: 9 }), { y: 118 }) + [-44, 44].map((q) => p([[q - 7, -14], [q + 7, -14], [q + 6, 24], [q - 6, 24]], '#c98f4c', 4)).join(''), { x: LX, y: 178, r: z, s: 1.5 }) + D.waslijn({ x0: -300, x1: LX, y0: 150, y1: 178, zak: 0, t, s: 1.15, brieven: [{ naam: 'BOYLE', k: 0.53, kaartje: true }] });
  const tik = t > 34.35 && t < 35.05 ? Math.max(0, Math.sin((t - 34.35) * 18)) * 9 : 0, kin = [-34, -800 - tik];
  const Q = {
    r: [104, -470], handR: 'rust', l: sl(t, [[33.9, [-120, -480]], [34.3, kin, 'veer'], [35.15, kin], [35.32, [-90, -700]], [35.52, rel(LX + 34, 560), 'snel'], [35.72, rel(LX + 34, 560)], [36.05, [-150, -620]]]), handL: t > 34.1 && t < 35.25 ? 'wijs' : t < 35.72 && t > 35.25 ? 'greep' : t > 35 ? 'open' : 'rust', voorL: t > 34.0 && t < 35.3,
    draai: sl(t, [[33.72, -0.6], [34.3, -0.3], [35.2, -0.3], [35.4, -0.6, 'snel'], [35.85, -0.6], [36.05, 0]]), kr: sl(t, [[34, 0], [34.4, -8], [34.9, -8], [35.15, 0, 'snel'], [36.0, 0], [36.2, 7], [36.4, 0]]), adem: Math.sin(t * 2.2),
    kop: { look: sl(t, [[34.2, -1], [34.4, 0.6], [34.9, 0.6], [35.05, -1, 'snel'], [35.9, -1], [36.0, 0, 'snel']]), lookY: sl(t, [[34.2, 0.9], [34.4, 0], [34.95, 0], [35.1, 0.8, 'snel'], [35.9, 0.8], [36, 0.2]]), brow: sl(t, [[34.2, 0], [34.45, 0.8], [35, 0.8], [35.12, -0.5, 'snel']]), liftL: sl(t, [[35, 0], [M.idee, 1.6, 'snel'], [35.6, 0]]), liftR: sl(t, [[35, 0], [M.idee, 1.6, 'snel'], [35.6, 0], [36, 0], [36.12, 1.2, 'snel']]), mond: sl(t, [[35, -0.6], [35.15, 1, 'snel']]), wide: sl(t, [[35, 0], [M.idee, 0.5, 'snel'], [35.6, 0]]), blink: T.knipper(t, 34.25, 34.98, 35.95) },
  };
  const fig = g(P.vrain(Q), { x: X, y: Y, s: S }), kt = g(kaart, { x: LX - 218 * 1.5 * Math.sin((z * Math.PI) / 180), y: 178 + 218 * 1.5 });
  return T.camera(d.achter + lijn + kt + fig, { z: lerp(1.0, 1.1, smooth(prog(t, 33.72, 35.6))) + 0.05 * easeOut(prog(t, M.deal, M.deal + 0.2)), cx: 920, cy: 480, naarX: 960, naarY: 490 });
}
// Chasles ziet het bijna: hij is geen domoor, maar de vreugde wint
function goedMetGetallen(t) {
  const d = D.decorC({ hoogte: 0.3 }), weg = t >= M.stapel, S = { x: 960, y: 1310, s: 1.05 }, C = (x, y) => [(x - S.x) / S.s, (y - S.y) / S.s];
  const kt = (t0) => g(V.prijskaartje({ tekst: 'SPECIAL\nOFFER', touw: 18, zwaai: 14 * Math.exp(-(t - t0) * 1.5) * Math.cos((t - t0) * 7) }), { x: 36, y: 98, s: 0.82 }), brf = g(V.brief({ naam: 'CLEOPATRA', zaad: 9 }), {}) + (t < M.bijna || t > 39.72 ? kt(M.goed) : '');
  const til = sl(t, [[37.3, 0], [37.7, 22]]), L0 = [-42, -668 - til], R0 = [112, -668 - til], LS = C(664, 650);
  const Q = {
    medaille: false, l: sl(t, [[39.75, L0], [M.stapel, LS, 'snel'], [40.2, LS], [40.5, [-80, -480]]]), r: sl(t, [[39.7, R0], [39.95, [100, -480]], [40.3, [100, -480]], [40.62, C(1236, 780), 'snel']]), handL: t < 40.3 ? 'greep' : 'plat', handR: t < 39.8 || t > 40.4 ? 'greep' : 'plat',
    vastL: t > 39.75 && !weg ? g(brf, { x: lerp(75, 0, prog(t, 39.75, M.stapel)), y: 30 * prog(t, 39.75, M.stapel) }) : '', vastR: t <= 39.75 ? g(brf, { x: -76, r: til * -0.15 }) : '',
    draai: sl(t, [[38.5, 0], [39.6, 0], [39.85, -0.45], [40.2, -0.45], [40.4, 0.5, 'snel']]), adem: Math.sin(t * 2.1), kr: sl(t, [[37.3, 3], [37.7, -4], [38.6, -6], [39.4, -6], [M.vergeet + 0.1, 3, 'snel']]),
    kop: {
      look: sl(t, [[36.7, -0.4], [37.1, 0.4], [37.6, 0.3], [38.55, 0.3], [38.7, 0.9, 'snel'], [39.0, 0.9], [39.12, -0.8, 'snel'], [39.4, -0.8], [M.vergeet, 0, 'snel'], [39.75, 0], [39.9, -0.9, 'snel'], [40.2, -0.9], [40.32, 0.9, 'snel']]), lookY: sl(t, [[38.55, 1], [38.7, 0.05, 'snel'], [39.4, 0.05], [M.vergeet, 1, 'snel']]),
      brow: sl(t, [[37.3, -0.3], [37.6, 0.7], [39.45, 0.8], [M.vergeet + 0.05, -0.4, 'snel']]), liftR: sl(t, [[37.4, 0], [37.65, 1.5, 'snel'], [39.4, 1.5], [M.vergeet, 0, 'snel']]), knijp: sl(t, [[37.5, 0], [37.8, 0.55], [39.42, 0.55], [M.vergeet, 0, 'snel']]), wide: sl(t, [[M.vergeet, 0], [39.7, 0.6, 'snel'], [40, 0.2]]), mond: sl(t, [[37.4, 0.8], [37.7, -0.7], [39.45, -0.7], [M.vergeet + 0.05, 1, 'snel']]), blink: T.knipper(t, 37.25, 38.35, 39.44, 40.24),
    },
  };
  const ligt = weg ? g(V.brief({ naam: 'CLEOPATRA', zaad: 9 }), { x: 640, y: 716, sy: 0.24 }) : '';
  const nx = sl(t, [[40.12, 1800], [40.5, 1262, 'snel']]), nieuw = t > 40.1 ? g(V.brief({ naam: 'LAZARUS', zaad: 5 }), { x: nx, y: 800, sy: 0.3 }) + g(P.vrainArm({ hand: 'plat', hoek: 6, lang: 1200 }), { x: nx + 74, y: 786, s: 0.95 }) : '';
  const beeld = d.achter + P.aanTafel(P.chasles, Q, S, d.meubel + g(V.stapel(70, { b: 160, zaad: 6 }), { x: 640, y: 806 }) + ligt, t > 39.72 && !weg ? 480 : 774) + nieuw;
  const c = t < M.bijna ? { z: lerp(1.28, 1.38, prog(t, M.goed, M.bijna)), cx: 960, cy: 540, naarX: 960, naarY: 520 } : t < 39.72 ? { z: lerp(1.56, 1.64, prog(t, M.bijna, 39.72)), cx: 960, cy: 400, naarX: 960, naarY: 465 } : { z: lerp(1.16, 1.12, prog(t, 39.72, DUUR)), cx: 960, cy: 560, naarX: 960, naarY: 540 };
  return T.camera(beeld, c);
}

// ---------- Montage ----------
const SCENES = [[0, hand], [M.land, land], [M.klerk, klerk], [M.lijn, ophangen], [M.studeer, verkoop], [M.bord, bordWissen], [M.schrijf, som], [M.dagen[0], dagen], [M.kerst, kerst], [M.gal, galileo], [M.brood, boterham], [M.cleo, cleopatra], [M.rekening, rekening], [M.stempels, stempelen], [M.koopje, koopje], [M.goed, goedMetGetallen]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(beeld(t) + D.VIGNET + (t >= M.land && t < M.klerk ? T.plaats(t, 'NEAR CHÂTEAUDUN', 3.75, 5.4, { y: 170, maat: 100 }) : '') + T.veeg(t, M.bord) + T.veeg(t, M.rekening) + T.hoofdstuktitel(t, 2, H.titel, { y: 230 }) + T.ondertitel(t, REGELS), D.DEFS_VRAIN + L.DEFS_LAND, FORMAAT);
