// Hoofdstuk 13: THE THUD. Scène 47-50, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, o, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, mix, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[12];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, K = V.K;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const rnd = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5; return v - Math.floor(v); };

// Momenten die ook het geluid gebruikt
export const M = {
  tunnel: 3.2, uit: 4.75, rail: 6.0, leg: 8.2, klop: [8.75, 9.7, 10.1], terug: 10.3, boven: 10.85, neus: 12.35, fluit: [11.0, 12.5],
  spring: 13.45, af: 14.0, zwaai: 15.5, cabine: 17.3, slip: 18.75, ramenE: 20.45, ramenR: 21.5, uitE: 22.5, uitR: 23.55,
  breed: 24.7, stil: 28.9, raak: 32.35, kantel: 33.3, val: 33.75, lamp: 34.1, lamp2: 34.95, buig: [35.6, 36.0], zak: [37.25, 37.9, 38.5], dop: 39.0, stuit: 39.35,
  dicht: 40.9, om: 43.3, stokken: 47.95, wrok: 49.25, laars: 50.75, stap: 51.95, mee: 52.75,
};

// ==================== Treinen ====================
const LOSSE = (kleur, rij = 0, extra = {}) => D.locomotief({ kleur, rij, tender: false, ...extra });
const TENDER = (kleur, rij = 0) => { const heel = D.locomotief({ kleur, rij }); return heel.slice(0, heel.length - LOSSE(kleur, rij).length); };
const mach = (P2 = {}) => g(Q.machinist({ draai: 0.4, ...P2 }), { x: -263, y: -3, s: 0.42 });
const hoofdE = (n, kop = {}) => (i) => g(Q.erieMan((i * 3 + n) % 7, { kop: { look: 0.5, ...kop } }), { y: 330, s: 0.42 });
// De Erie-trein rijdt naar rechts, met dezelfde mannen in de tender als in hoofdstuk 11
const erie = (t, { x, y = 905, s = 0.62, rij = 0, machinist = mach(), wagens = 2, kop }) => Array.from({ length: wagens }, (_, i) => g(D.rijtuig({ kleur: 'rood', rij, hoofden: hoofdE(i * 2, kop) }), { x: x - (1290 + 800 * i) * s, y, s })).join('')
  + [-750, -630, -525].map((dx, i) => g(Q.erieMan([5, 2, 0][i], { draai: 0.4, adem: Math.sin(t * 2 + i * 2), l: [-60, -430], r: [80, -430], kop: { look: 0.6, blink: T.knippert(t, i), ...kop } }), { x: x + dx * s, y: y - 90 * s, s: 0.68 * s })).join('') + g(TENDER('rood', rij), { x, y, s }) + g(LOSSE('rood', rij, { machinist }), { x, y, s });
const kegel = (x, s, dir = 1, op = 1, lengte = 900, y = 905) => D2.lichtkegel({ x: x + dir * 516 * s, y: y - 466 * s, lengte, dir, op });
const vervang = (svg, oud, nieuw) => { if (!svg.includes(oud)) throw new Error('onderdeel van de locomotief niet gevonden'); return svg.replace(oud, () => nieuw); };
// Koplamp zoals in locomotief(), hier los zodat hij kan kantelen en vallen; draaipunt onderaan (474, -420)
const lampdeel = (kapot = false, uit = false) => p([[444, -420], [444, -512], [504, -512], [504, -420]], K.rood, 6) + p([[504, -424], [516, -432], [516, -500], [504, -508]], '#8f9bb0', 5) + ell(474, -466, 21, 21, kapot ? '#2a1420' : '#ffd97a', 5) + (kapot ? line([[462, -480], [478, -462], [470, -450]], 4, '#f4ead2') : '') + p([[438, -512], [510, -512], [496, -534], [452, -534]], K.goudS, 5);
// Locomotief waarvan de baanschuiver kan buigen (0..1) en de lamp kan kantelen (graden) of weg is
function loc(kleur, { rij = 0, buig = 0, lampR = 0, kapot = false, weg = false, machinist = '' } = {}) {
  let s = LOSSE(kleur, rij, { machinist });
  s = vervang(s, lampdeel(), weg ? '' : g(g(lampdeel(kapot), { x: -474, y: 420 }), { x: 474, y: -420, r: lampR }));
  const kv = '<polygon points="440,-152 474,-152 590,-14 440,-14"', leeg = g('', {}).replace('</g>', '');
  return vervang(s, leeg + kv, `<g transform="translate(440 -152) rotate(${(-17 * buig).toFixed(2)}) scale(${(1 - 0.2 * buig).toFixed(3)} 1) translate(-440 152)">` + kv);
}

// ==================== Scène 47: het gaat niet snel ====================
function kruipt(t) { // de trein kruipt, een man te voet haalt hem in
  const s = 0.62, x = 1010, v = 95, d = D2.decorG({ moment: 'schemer', x: 300 + v * t, zijspoor: false, t }), mx = 850 + 176 * t, kijk = sl(t, [[1.7, 0], [1.95, -1, 'snel'], [2.75, -1], [2.95, 0.8, 'snel']]), sch = bult(t, 2.0, 2.8);
  const kop = { look: kijk, brow: -0.3, liftL: kijk < -0.4 ? 1 : 0, liftR: kijk < -0.4 ? 1 : 0, mond: kijk < 0 ? -0.5 : 0.4, blink: T.knipper(t, 0.9, 2.96) }, A = Q.MAAT.gewoon;
  const man = g(Q.erieMan(3, { houding: 'loop', draai: lerp(0.8, 0.3, clamp(-kijk)), fase: ((176 + v) * t) / (380 * 0.56), ...(sch > 0.05 ? { l: mix([-A.sx - 20, A.sy + 285], [-A.sx - 130, A.sy + 110], sch), r: mix([A.sx + 20, A.sy + 285], [A.sx + 130, A.sy + 110], sch), handL: 'open', handR: 'open', ky: 12 * sch } : {}), kop }), { x: mx, y: 962, s: 0.56 });
  const drijver = mach({ kop: { look: t > 2.2 && t < 3 ? 1 : 0.4, lookY: t > 2.2 ? 0.6 : 0, brow: t > 2.2 ? 0.8 : 0, blink: T.knipper(t, 1.2, 2.4) } });
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.7, drift: -90, tempo: 0.3 }) + erie(t, { x, s, rij: (v * t) / s, machinist: drijver, kop: t > 1.9 ? { look: 1, lookY: 0.6 } : {} }) + kegel(x, s) + d.voor + man;
  return cam(w, sl(t, [[0, 1.0], [1.6, 1.04], [M.tunnel, 1.36]]), sl(t, [[0, 960], [1.6, 990], [M.tunnel, 1200]]), sl(t, [[0, 560], [1.6, 580], [M.tunnel, 670]]));
}
function tunnel(t) { // eerst alleen ogen, dan de kegel van de lamp, dan een lichtpunt
  const u = t - M.tunnel, licht = sl(u, [[0.18, 0], [0.24, 0.8, 'vast'], [0.3, 0.8], [0.34, 0.2], [0.42, 1]]);
  const d = D2.decorHtunnel({ ogen: 110, licht, diepte: u * 0.75, t: t * 1.6, uitgang: sl(u, [[0.6, 0], [0.75, 0.05], [1.55, 0.75]]) }).achter;
  return cam(d.replace(/#ffcf7a/g, '#d8604a'), sl(u, [[0, 1.02], [1.55, 1.18]]), 960 + Math.sin(t * 5) * 8, 550 + Math.abs(Math.sin(t * 7)) * 5, { r: Math.sin(t * 3.4) * 0.6 });
}
function eruit(t) { // licht eerst, dan de trein; de voetganger staat er al
  const s = 0.6, u = t - M.uit, x = 60 + 125 * u, d = D2.decorH({ moment: 'schemer', t }), wenk = sl(t, [[5.0, 0], [5.25, 1, 'snel']]), A = Q.MAAT.gewoon;
  const man = g(Q.erieMan(3, { draai: -0.5, l: [-40, -470], r: mix([A.sx + 26, A.sy + 270], [A.sx + 120, A.sy - 20 + Math.sin(t * 9) * 55], wenk), handR: wenk > 0.4 ? 'open' : 'rust', kr: -5, kop: { look: -0.9, lid: 0.35, mond: -0.3, open: u < 0.5 ? 0.9 * bult(u, -0.2, 0.5) : 0, blink: T.knipper(t, 4.95, 5.7) } }), { x: 890, y: 957, s: 0.5 });
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.55, drift: -30, tempo: 0.35 }) + erie(t, { x, s, rij: x / s, wagens: 0 }) + kegel(x, s) + d.mond + d.rots + d.voor + man;
  return cam(w, sl(t, [[M.uit, 1.62], [M.rail, 1.5]]), sl(t, [[M.uit, 700], [M.rail, 740]]), 685);
}
const GAT = [1130, 1330], KB = ['dik', 'gewoon', 'smal', 'gewoon'];
function railgat(t) { // vier mannen, één rail, drie klappen, en weer instappen
  const s = 0.55, lx = 505 + 10 * prog(t, 10.4, M.boven), d = D2.decorH({ moment: 'schemer', t }), c = (GAT[0] + GAT[1]) / 2, ss = 0.43, vy = 893, weg = t > M.terug, ligt = t >= M.leg;
  const cx = sl(t, [[6.0, 760], [7.85, c, 'zacht']]), loopt = t < 7.85, laag = sl(t, [[7.85, 0], [M.leg, 1, 'snel']]), ry = lerp(vy - 455 * ss, 908, laag), slag = (n) => { const a = M.klop[n]; return t > a - 0.02 && t < a + 0.22 ? 1 : 0; }, neer = [slag(0) || slag(2), slag(1)];
  const man = [-1.5, -0.5, 0.5, 1.5].map((q, i) => {
    const rand = Math.abs(q) > 1, kant = Math.sign(q), n = i ? 1 : 0, dichtbij = c + q * 62, plek = rand ? c + kant * 108 : c + kant * 225, id = [4, 3, 2, 1][i], A = Q.MAAT[['dik', 'gewoon', 'smal', 'gewoon'][i]];
    if (weg) { const u = t - M.terug - i * 0.05, X = plek - 330 * Math.max(0, u); return g(Q.erieMan(id, { houding: 'loop', draai: -0.8, fase: (330 * Math.max(0, u)) / (380 * ss) + i * 0.3, kop: { look: -0.8, mond: 0.6 } }), { x: X, y: vy, s: ss }); }
    if (loopt) return g(Q.erieMan(id, { houding: 'loop', draai: 0.8, fase: (cx - 760) / (380 * ss) + i * 0.25, l: [30, -455], r: [78, -455], handL: 'greep', handR: 'greep', kop: { look: 0.8, brow: 0.5, blink: T.knipper(t, 6.7 + i * 0.2) } }), { x: cx + q * 62, y: vy, s: ss });
    if (t < M.leg + 0.18) return g(Q.erieMan(id, { houding: 'buk', draai: 0.7, l: [40, lerp(-455, -40, laag)], r: [90, lerp(-455, -40, laag)], handL: 'greep', handR: 'greep', kop: { lookY: 1, brow: 0.6 } }), { x: dichtbij, y: vy, s: ss });
    const X = lerp(dichtbij, plek, smooth(prog(t, M.leg + 0.18, M.leg + 0.42)));
    if (rand) { const op = !neer[n], dr = -kant; return g(Q.erieMan(id, op ? { draai: dr * 0.5, l: [dr * 40 - 26, A.sy - 90], r: [dr * 40 + 26, A.sy - 130], handL: 'greep', handR: 'greep', vastR: g(V2.voorhamer(), { r: -dr * 18, s: 0.95 }), kop: { look: dr * 0.8, lookY: 0.8, brow: 1 } } : { houding: 'buk', draai: dr * 0.8, l: [dr * 170 - 20, -300], r: [dr * 190, -270], handL: 'greep', handR: 'greep', vastR: g(V2.voorhamer(), { r: dr * 148, s: 1.05 }), kop: { lookY: 1, brow: 1, open: 0.4 } }), { x: X, y: vy, s: ss }); }
    const knik = bult(t, M.klop[2] + 0.02, M.klop[2] + 0.2); return g(Q.erieMan(id, { ...Q.pose('zij', A), draai: -kant * 0.35, ky: 14 * knik, kop: { look: -kant * 0.8, lookY: 1, knijp: neer[0] || neer[1] ? 1 : 0, mond: 0.3, blink: T.knipper(t, 9.2 + i * 0.13) } }), { x: X, y: vy - 6, s: ss });
  }).join('');
  const wijst = sl(t, [[6.4, 0], [6.65, 1, 'snel'], [7.7, 1], [7.95, 0]]), sm = Q.MAAT.smal;
  const cond = g(Q.conducteur({ draai: 0.4, l: [-120, -520], handL: 'greep', vastL: Q.lantaarn({ aan: true }), r: mix([sm.sx + 20, sm.sy + 285], [sm.sx + 235, sm.sy + 40], wijst), handR: wijst > 0.4 ? 'wijs' : 'rust', kop: { look: 0.8, lookY: 0.6, open: wijst > 0.5 ? 0.4 : 0, blink: T.knipper(t, 7.1, 9.3) } }), { x: 865, y: 958, s: 0.46 });
  const open = ligt ? '' : f([[GAT[0], 895], [GAT[1], 895], [GAT[1], 919], [GAT[0], 919]], '#3a2030') + [GAT[0], GAT[1]].map((q) => line([[q, 899], [q, 917]], 5)).join('');
  const vonk = M.klop.map((a, n) => (t > a && t < a + 0.2 ? [0, 1, 2, 3, 4].map((i) => { const u = (t - a) / 0.2, h = -2.6 + i * 0.52, X = c + [-30, 30, -30][n], r = 14 + 46 * u; return line([[X + Math.cos(h) * r, 898 + Math.sin(h) * r], [X + Math.cos(h) * (r + 14), 898 + Math.sin(h) * (r + 14)]], 4, '#ffd45e'); }).join('') : '')).join('');
  const rail = t < M.leg ? g(V2.losseRail({ L: 264 }), { x: cx, y: ry, s: 0.75 }) : '';
  const w = d.achter + man + d.spoor + open + rail + vonk + D.stoom(lx + 398 * s, 905 - 640 * s, t, { s: 0.5, drift: -40, tempo: 0.3 }) + erie(t, { x: lx, s, wagens: 0, kop: { look: 1 }, machinist: mach({ kop: { look: 1, blink: T.knipper(t, 7.4, 9.0) } }) }) + kegel(lx, s) + d.mond + d.rots + d.voor + cond;
  return cam(w, sl(t, [[M.rail, 1.42], [8.1, 1.7], [9.5, 1.8], [M.boven, 1.4]]), sl(t, [[M.rail, 960], [8.1, 1170], [9.5, 1200], [M.boven, 1230]]), sl(t, [[M.rail, 680], [8.1, 712], [M.boven, 680]]), stoot(t, M.klop.find((a) => t < a + 0.6) ?? 99, 5));
}

// ==================== Scène 48: om de bocht ====================
function boven(t) { // twee lichtbundels schuiven over de rotswand
  const d = D2.decorHboven({ moment: 'schemer' }), u = prog(t, M.boven, M.neus), licht = [[[132, -8], [560, -120], [620, 0], [560, 120], [132, 8]], [[132, -5], [400, -60], [430, 0], [400, 60], [132, 5]]].map((q, i) => f(q, '#fff0b0', i ? 0.24 : 0.17)).join('');
  const trein = (kleur, k0, z) => [2, 1, 0].map((i) => { const [x, y, a] = D2.bochtXY(k0 - z * i * 0.125), r = a + (z < 0 ? 180 : 0); return (k0 - z * i * 0.125) > 0.995 ? '' : g((i ? '' : licht) + V2.treinBoven({ kleur, deel: i ? 'wagen' : 'loc' }), { x, y, r, s: 0.92 }); }).join('');
  const pluim = (k0, z) => { const [x, y, a] = D2.bochtXY(k0), h = ((a + (z < 0 ? 180 : 0)) * Math.PI) / 180; return [0, 1, 2, 3].map((i) => { const q = (t * 0.7 + i / 4) % 1; return f(V.veelhoek(x + Math.cos(h) * (74 - q * 150), y + Math.sin(h) * (74 - q * 150) - q * 40, 14 + q * 42, 9, i), '#f4ead2', 0.75 * (1 - q)); }).join(''); };
  const kE = lerp(0.31, 0.375, u), kR = lerp(0.84, 0.72, u);
  return cam(d.achter + trein('rood', kE, 1) + trein('groen', kR, -1) + pluim(kE, 1) + pluim(kR, -1) + d.mond, lerp(1.12, 1.28, smooth(u)), lerp(860, 940, u), lerp(560, 600, u), { r: lerp(-3, 2, u) });
}
const RL = (rij, extra = {}) => LOSSE('groen', rij, { machinist: g(Q.machinist({ kant: 'groen', draai: 0.4, ...extra }), { x: -263, y: -3, s: 0.42 }) });
const groen = (x, s, rij, extra) => g(TENDER('groen', rij), { x, y: 905, s, sx: -1 }) + g(RL(rij, extra), { x, y: 905, s, sx: -1 });
function neus(t) { // Ramseys locomotief schuift achter de rots vandaan
  const s = 0.62, u = t - M.neus, x = 2060 - 230 * u, d = D2.decorH({ moment: 'schemer', t });
  const w = d.achter + d.spoor + D.stoom(x - 398 * s, 905 - 640 * s, t, { s: 0.7, drift: 120, tempo: 0.4 }) + groen(x, s, (2060 - x) / s, { kop: { look: 0.6, wide: u > 0.6 ? 1 : 0, brow: u > 0.6 ? -1 : 0 } }) + kegel(x, s, -1) + D2.lichtkegel({ x: 860, y: 640, lengte: 760, op: 0.8 }) + d.rots + d.voor;
  return cam(w, sl(t, [[M.neus, 1.45], [M.spring, 1.75]]), sl(t, [[M.neus, 1500], [M.spring, 1560]]), sl(t, [[M.neus, 650], [M.spring, 670]]));
}
const PETH = (r = 0) => g(Q.pet(), { y: -6, r, s: 0.95 });
function springt(t) { // van de locomotief af, hollen, zwaaien
  const s = 0.55, x = 560 + 34 * (t - M.spring), d = D2.decorH({ moment: 'schemer', t }), cs = 0.5, sm = Q.MAAT.smal, ren = 1085, u = t - 14.08, hut = [x - 262 * s, 905 - 84 * s]; let c;
  if (t < 13.68) c = g(Q.conducteur({ houding: 'buk', draai: 0.7, kop: { look: 0.9, wide: 1, brow: -1, open: 0.6 } }), { x: hut[0] + 26, y: hut[1], s: cs });
  else if (t < M.af) { const k = prog(t, 13.68, M.af); c = g(Q.conducteur({ houding: 'spring', draai: 0.7, kop: { look: 0.9, wide: 1, brow: -1, open: 0.9 } }), { x: lerp(hut[0] + 26, 560, k), y: lerp(hut[1], 958, k * k) - 26 * bult(k, 0, 1), s: cs }); }
  else if (t < 14.08) c = g(Q.conducteur({ houding: 'buk', draai: 0.7, kop: { look: 0.9, wide: 1, open: 0.6 } }), { x: 560, y: 958, s: cs });
  else if (t < 14.92) { const X = 560 + 625 * u; c = g(Q.conducteur({ hoed: false, houding: 'ren', draai: 0.8, fase: (625 * u) / (761 * cs * (450 / 430)), r: [sm.sx + 90, sm.sy - 215], handR: 'greep', vastR: PETH(Math.sin(t * 30) * 25), kop: { look: 0.9, wide: 1, brow: -1, open: 1 } }), { x: X, y: 958, s: cs }); }
  else { const hop = Math.abs(Math.sin((t - 14.92) * 9)) * 34; c = g(Q.conducteur({ hoed: false, ...Q.pose('zwaai', 'smal', { t: t * 1.5 }), draai: 0.5, handR: 'greep', vastR: PETH(Math.sin(t * 26) * 40), kop: { look: 0.9, wide: 1, brow: -1, open: 1 } }), { x: ren, y: 958 - hop, s: cs }); }
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.5, drift: -40, tempo: 0.35 }) + erie(t, { x, s, rij: x / s, wagens: 0, machinist: mach({ kop: { look: 1, wide: t > 13.9 ? 1 : 0, open: t > 13.9 ? 0.5 : 0 } }), kop: { look: 1, wide: 0.8, brow: -0.6 } }) + kegel(x, s) + kegel(1900, s, -1, 0.9, 760) + d.mond + d.rots + d.voor + c;
  return cam(w, sl(t, [[M.spring, 1.55], [14.1, 1.45], [M.zwaai, 1.6]]), sl(t, [[M.spring, 620], [14.0, 660], [14.95, 1010], [M.zwaai, 1050]]), sl(t, [[M.spring, 640], [14.0, 665], [M.zwaai, 685]]), stoot(t, M.af, 6));
}
function zwaait(t) { // van voren, met zijn eigen trein die er rustig achteraan komt
  const u = t - M.zwaai, d = D2.decorHmond({ moment: 'schemer', t }), hop = Math.abs(Math.sin(u * 8.5)), kruis = Math.sin(u * 17), A = Q.MAAT.smal, om = t > 16.35 && t < 16.8;
  const l = [-A.sx - 105 + 80 * kruis, A.sy - 235 + 40 * Math.abs(kruis)], r = [A.sx + 105 - 80 * kruis, A.sy - 235 + 40 * Math.abs(kruis)], breed = [[-A.sx - 270, A.sy - 40 + 130 * kruis], [A.sx + 270, A.sy - 40 - 130 * kruis]];
  const c = g(Q.conducteur({ hoed: false, l: om ? breed[0] : l, r: om ? breed[1] : r, handL: 'open', handR: 'greep', vastR: PETH(kruis * 45), leun: kruis * 5, kr: -kruis * 8, kop: { wide: 1, brow: -1, open: 0.6 + 0.4 * Math.abs(kruis), look: om ? kruis * 0.8 : 0 } }), { x: 960 + kruis * 14, y: 1190 - hop * 70, s: 0.98 });
  const w = d.achter + g(V2.locVoor({ kleur: 'rood' }), { x: 960, y: 880, s: 0.62 + 0.035 * u }) + D.stoom(960, 480 - 20 * u, t, { s: 0.7, drift: 60, tempo: 0.35 });
  return cam(w, lerp(1.1, 1.2, u / 1.8), 960, 580) + c + f([[-20, 1100], [-20, 760], [500, 1100]], '#fff0b0', 0.1) + f([[1940, 1100], [1940, 760], [1420, 1100]], '#fff0b0', 0.1);
}
function cabine(t) { // de machinist hangt aan de hendel
  const u = t - M.cabine, st = sl(u, [[0, -0.1], [0.2, 0.15], [0.45, 0.78, 'veer'], [1.45, 0.82]]), r = lerp(-26, 26, st), a = (r * Math.PI) / 180, tr = Math.sin(t * 48) * 3, top = [1560 + Math.sin(a) * 275, 1090 - Math.cos(a) * 275], S = 1.02, hang = sl(u, [[0.45, 0], [0.75, 1, 'snel']]), mx = 1660 + 95 * hang, my = 1370 + 25 * hang + Math.abs(Math.sin(u * 10)) * 10 * hang, naar = (dx, dy) => [(top[0] + dx - mx) / S, (top[1] + dy - my) / S];
  const d = D2.decorH({ moment: 'schemer', t }), buiten = cam(d.achter + d.spoor + d.rots, 1, 1420, 760) + g(V2.locVoor({ kleur: 'groen' }), { x: 1215, y: 640, s: 0.34 + 0.1 * u });
  const man = g(Q.machinist({ draai: -0.6, leun: 10 * hang, l: naar(-10, 26), r: naar(12, -22), handL: 'greep', handR: 'greep', voorL: true, voorR: true, kr: 5 * hang, kop: { look: u > 0.75 && u < 1.15 ? 0.2 : -1, wide: 1, brow: u > 0.5 ? 1 : -1, open: 0.5 + 0.3 * Math.sin(t * 20), knijp: 0 } }), { x: mx + tr, y: my, s: S });
  return cam(buiten + V2.cabinekader({ hendel: 0.6 + 0.3 * Math.sin(t * 30) }) + g(V2.remhendel({ stand: st }), { x: 1560, y: 1090 }) + man, sl(u, [[0, 1.08], [1.45, 1.22]]), sl(u, [[0, 1120], [1.45, 1300]]), sl(u, [[0, 560], [1.45, 590]]), { dx: tr, dy: Math.cos(t * 41) * 3, r: 4 });
}
function slip(t) { // wielen achteruit, trein vooruit
  const u = t - M.slip, s = 1.35, x = 800 + 62 * u, d = D2.decorH({ moment: 'schemer', t, rots: false }), rij = -1500 * u;
  const vonk = [-160, 52].flatMap((w, j) => [0, 1, 2, 3, 4, 5, 6].map((i) => { const q = (t * 3.6 + i / 7 + j * 0.31) % 1, X = x + w * s + 10 + q * (190 + 60 * rnd(i)), Y = 900 - (110 + 70 * rnd(i + j * 9)) * q + 130 * q * q; return line([[X, Y], [X + 24, Y - 8 + 14 * q]], 7, i % 2 ? '#ffd45e' : '#f58a2a'); })).join('');
  const damp = [0, 1, 2].map((i) => { const q = (t * 1.1 + i / 3) % 1; return g(V.stofwolk(q, { richting: i % 2 ? -25 : -60, kleur: '#d8b8b4' }) ?? '', { x: x + 330 * s, y: 860, s: 1.2 }); }).join('');
  const w = d.achter + d.spoor + g(TENDER('rood', x / s), { x, y: 905, s }) + g(LOSSE('rood', rij), { x: x + Math.sin(t * 70) * 2, y: 905 + Math.cos(t * 55) * 2, s }) + damp + vonk + d.voor;
  return cam(w, sl(u, [[0, 1.12], [1.7, 1.26]]), 900, sl(u, [[0, 690], [1.7, 720]]), { r: 7, dy: Math.sin(t * 60) * 3 });
}
function ramen(t, kleur) { // alle hoofden één kant op, slikken, en dan netjes achter elkaar weg
  const rood = kleur === 'rood', a = rood ? M.ramenE : M.ramenR, u = t - a, z = rood ? 1 : -1, s = 1.8, d = D2.decorH({ moment: 'schemer', t });
  const wagen = (x0, off) => g(D.rijtuig({ kleur, hoofden: (j) => {
    const n = rood ? 6 - j : j, k = off + j, zie = sl(u, [[0.05 + n * 0.035, -0.5], [0.15 + n * 0.035, 1, 'snel']]), weg = prog(u, 0.68 + n * 0.055, 0.98 + n * 0.055), fig = (rood ? Q.erieMan : Q.ramseyMan)((k * 3 + 1) % 7, { draai: z * (weg > 0 ? -0.4 : 0.3), kop: weg > 0 ? { look: -z * 0.7 } : { look: zie * z, wide: zie > 0.5 ? 1 : 0, brow: zie > 0.5 ? -1 : 0, open: zie > 0.5 && k % 3 === 0 ? 0.5 : 0, blink: T.knipper(t, a + 0.45 + (k % 4) * 0.05) } });
    return weg < 1 ? g(fig, { x: -z * 100 * easeIn(weg), y: 330 + Math.sin(u * 14 + k) * 2 + 8 * bult(u, 0.42, 0.6), s: 0.42 }) : '';
  } }), { x: x0, y: 990, s });
  const lx = 960 + z * lerp(500, -350, prog(u, 0, 1.05)), licht = f([[lx - 260, -200], [lx + 160, -200], [lx - 40, 1200], [lx - 560, 1200]], '#fff0b0', 0.16);
  return cam(cam(d.achter, 1.3, 1100, 600) + rect(-600, 940, 3600, 500, '#241422') + wagen(960, 0) + wagen(960 - 800 * s, 7) + wagen(960 + 800 * s, 14) + licht, 1.12, 960 + z * lerp(-40, 40, u), 610);
}
function uitstap(t, kleur) { // precies dezelfde ordelijke rij, aan beide kanten
  const rood = kleur === 'rood', a = rood ? M.uitE : M.uitR, u = t - a, z = rood ? 1 : -1, X = (x) => 1260 + z * x, s = 1.25, ss = 0.5, d = D2.decorH({ moment: 'schemer', t, rots: false }), fig = rood ? Q.erieMan : Q.ramseyMan;
  const v = 430, vloer = 905 - 104 * s, wie = [-1.65, -1.35, -1.06, -0.78, -0.5, -0.22, 0.06, 0.34, 0.62, 0.9].map((q, i) => { const w = u - q, id = (i * 2 + 1) % 7; if (w < -0.4) return '';
    const k = prog(w, 0, 0.22), x = -84 + 40 * k + v * Math.max(0, w - 0.22), S2 = lerp(0.36, ss, k), kop = { look: z * 0.7, mond: 0.2, blink: T.knippert(t, i) };
    if (w < 0) return g(fig(id, { draai: z * 0.4, kop }), { x: X(-84 - 30 * prog(w, 0, -0.4)), y: vloer, s: S2 });
    return g(fig(id, k < 1 ? { houding: 'spring', draai: z * 0.8, kop } : { houding: 'loop', draai: z * 0.8, fase: (v * (w - 0.22)) / (380 * ss) + i * 0.4, kop }), { x: X(x), y: lerp(vloer, 962, k * k), s: S2 }); }).reverse().join('');
  const vol = (n) => (j) => ((rood ? 6 - j : j) > 5.6 - 5.4 * clamp(u / 1.05) ? '' : g(fig((j * 3 + n) % 7, { draai: z * 0.4, kop: { look: z * 0.8 } }), { y: 330, s: 0.42 }));
  const wagen = (x, n) => g(D.rijtuig({ kleur, hoofden: vol(n) }), { x: X(x), y: 905, s }), wijs = Q.pose('wijs', 'smal', { zij: z });
  const kop = { look: -z * 0.7, blink: T.knipper(t, a + 0.6), mond: 0.3 }, gids = g(rood ? Q.conducteur({ ...wijs, draai: 0.3, kop }) : Q.ramseyMan(5, { ...wijs, draai: -0.3, kop }), { x: X(300), y: 890, s: 0.5 });
  return cam(d.achter + gids + d.spoor + wagen(-540, 0) + wagen(460, 3) + d.voor + wie, 1.14, 1260 + z * lerp(-30, 60, u), 650);
}

// ==================== Scène 49: de botsing, één lang shot ====================
const CX = 1010, S = 0.5, E1 = CX - 590 * S, R1 = CX + 590 * S, RIJ = 330;
const afstand = (t) => { const T0 = M.raak - M.breed, u = clamp((t - M.breed) / T0); return RIJ * (1 - u) * (1 - 0.22 * u); }; // stapvoets, aan het eind iets trager
const DOPBAAN = (t) => { const x = sl(t, [[M.dop, R1 - 26], [M.stuit, 1235], [M.dicht, 800]]), y = t < M.stuit ? lerp(857, 936, prog(t, M.dop, M.stuit) ** 2) - 14 * bult(t, M.dop, M.stuit) : 936 - 34 * bult(t, M.stuit, 39.62) - 10 * bult(t, 39.62, 39.8); return [x, y]; };
// Toeschouwer op de rug, met de kleur van zijn partij om de hals (Erie blootshoofds)
function achter(kant, i, kijk = 0) {
  if (kant === 'groen') return P.rug({ i, hoed: 'pet', kijk, rand: '#e8824a' }).replace(/#6d2434/g, '#2f6148');
  const q = kijk * 12, c = ['#33304a', '#3d2f42', '#3a3b52'][i % 3], haar = ['#2b1f28', '#5a4632', '#1d1722', '#6a5140'][i % 4], jas = [[-44, -238], [44, -238], [136, -196], [158, -110], [164, 30], [-164, 30], [-158, -110], [-136, -196]];
  return p([[-34, -290], [34, -290], [40, -226], [-40, -226]], '#55302f', 5) + p(jas, c, 6) + f([[30, -235], [44, -235], [134, -194], [155, -110], [160, 27], [40, 27]], '#17142a') + line([[-46, -234], [-138, -190], [-154, -106]], 7, '#e8824a') + p([[-52, -262], [52, -262], [62, -226], [0, -196], [-62, -226]], '#8e2536', 5) +
    g([-1, 1].map((z) => p([[z * 58 - q, -112], [z * 78 - q, -118], [z * 74 - q, -78], [z * 57 - q, -70]], z < 0 ? '#8a5548' : '#55302f', 5)).join('') + p([[-60, -120], [-64, -176], [-38, -214], [40, -216], [66, -176], [60, -90], [44, -14], [-44, -14], [-60, -90]], haar, 6) + f([[24, -212], [40, -213], [63, -175], [57, -90], [42, -17], [16, -17]], INK, 0.42) + line([[-58, -120], [-62, -174], [-37, -210], [30, -212]], 6, '#e8824a'), { x: q, y: -258 });
}
function toneel(t, { volk = true } = {}) { // het totaalbeeld van opzij; hetzelfde kader komt terug in scène 84
  const d = D2.decorH({ moment: 'schemer', t }), a = afstand(t), na = t > M.raak, terug = na ? 5 * Math.exp(-(t - M.raak) * 5) * Math.cos((t - M.raak) * 18) : 0, duw = 10 * smooth(prog(t, M.buig[0] - 0.1, M.buig[1] + 0.1)), E = E1 - a - terug + duw, R = R1 + a + terug;
  const buig = 0.12 * prog(t, M.raak, M.raak + 0.08) + sl(t, [[M.buig[0], 0], [M.buig[0] + 0.12, 0.45, 'veer'], [M.buig[1], 0.45], [M.buig[1] + 0.12, 0.88, 'veer']]);
  // Ramseys locomotief: knielt voor, zucht, zakt achter
  const [z1, z2, z3] = M.zak, hel = sl(t, [[z1, 0], [z1 + 0.3, -3, 'snel'], [z2, -3], [z2 + 0.35, -7, 'snel'], [z3, -7], [z3 + 0.3, -5, 'snel']]), dy = sl(t, [[z1, 0], [z1 + 0.3, 2], [z2 + 0.3, 6], [z3, 6], [z3 + 0.22, 17, 'snel']]), dx = sl(t, [[z1, 0], [z2 + 0.4, 12]]);
  const binnen = t < 28.05, om = clamp((t - 26.0) * 0.9), drijver = mach({ kop: { look: sl(t, [[25.6, 1], [26.2, 1], [26.4, -0.8, 'snel'], [27.0, -0.8], [27.2, 0.9, 'snel'], [27.7, 0.9], [27.8, 0]]), wide: t > 27.2 ? 1 : 0, brow: -1 * om, blink: T.knipper(t, 25.2, 26.9, 27.75) } });
  const kantel = sl(t, [[M.raak, 0], [M.raak + 0.1, 5, 'snel'], [M.kantel, 5], [M.kantel + 0.25, 42, 'veer'], [M.val - 0.08, 44], [M.val, 62]]), dood = t >= M.lamp2;
  const locE = loc('rood', { rij: -a / S, buig, lampR: kantel, weg: t >= M.val, machinist: binnen ? drijver : '' }), locR = loc('groen', { rij: -a / S, buig, lampR: dood ? sl(t, [[M.lamp2, 0], [M.lamp2 + 0.2, 24, 'veer']]) : 0, kapot: dood });
  const R2 = g(TENDER('groen', -a / S), { x: R, y: 905, s: S, sx: -1 }) + g(g(locR, { x: -160 * S, s: S, sx: -1 }), { x: R + 160 * S + dx, y: 905 + dy, r: hel });
  const licht = (t < M.kantel + 0.15 ? kegel(E, S, 1, na && Math.sin(t * 60) > 0.3 ? 0.55 : 1, clamp(R - E - 516, 60, 700)) : '') + (!dood ? kegel(R, S, -1, na && Math.sin(t * 47) > 0.5 ? 0.6 : 1, clamp(R - E - 516, 60, 700)) : '');
  const damp = (x, y, a0, q = 1, richting = -90) => { const k = prog(t, a0, a0 + 0.9); return k > 0 && k < 1 ? g(V.stofwolk(k, { richting, kleur: '#c8a4a4' }) ?? '', { x, y, s: 0.5 * q }) : ''; };
  // De gevallen lamp en het glas
  const L0 = [E + 474 * S, 905 - 420 * S], vk = prog(t, M.val, M.lamp), lamp = t < M.val ? '' : t < M.lamp ? g(g(lampdeel(true), { x: -474, y: 466 }), { x: lerp(L0[0] + 12, 1000, vk), y: lerp(L0[1] - 12, 928, vk * vk), r: 62 + 110 * vk, s: S }) : g(V2.koplampStuk(), { x: 1000, y: 938 - 12 * bult(t, M.lamp, M.lamp + 0.16), s: 0.46 });
  const glas = [[M.lamp, 1000, 930], [M.lamp2, R - 500 * S, 905 - 466 * S]].map(([a0, X, Y], j) => (t > a0 && t < a0 + 0.55 ? [0, 1, 2, 3, 4, 5, 6].map((i) => { const u = t - a0, vx = (rnd(i + j * 11) - 0.5) * 260; return g(p([[-6, 4], [0, -9], [7, 4]], '#dff0f4', 2.5), { x: X + vx * u, y: Math.min(j ? 940 : 948, Y - (150 + 110 * rnd(i)) * u + 620 * u * u), r: u * 700 + i * 60, s: 0.9 }); }).join('') : '')).join('');
  // Waar iedereen naar kijkt
  const dop = DOPBAAN(t), doel = t < M.raak - 1 ? null : t < 36.9 ? [CX, t > M.kantel ? 1 : 0] : t < M.dop ? [1220, 0.6] : [dop[0], 1];
  const schrik = sl(t, [[M.raak - 1.1, 0], [M.raak - 0.5, 1], [M.raak + 0.5, 1], [M.raak + 1.0, 0]]), hik = 9 * bult(t, M.raak, M.raak + 0.22);
  const kop = (X, i, basis) => { const eigen = basis * (Math.sin(t * 0.9 + i * 2.3) > -0.2 ? 1 : -0.7); return { look: doel ? clamp((doel[0] - X) / 220, -1, 1) : eigen, lookY: doel ? doel[1] : 0.2, wide: schrik * 0.6, knijp: t > M.raak - 0.35 && t < M.raak + 0.25 && i % 2 ? 1 : 0, brow: -0.7 * schrik, open: t > M.raak + 0.4 && t < M.kantel && i % 4 === 0 ? 0.35 : 0, liftL: t > 37.4 && i % 3 === 0 ? 1 : 0, blink: (t > M.raak && t < M.raak + 0.14) || T.knippert(t, i) ? 1 : 0 }; };
  const rij2 = (kant, x0, basis) => Q.groep({ kant, n: 6, rijen: 2, diep: 40, x0, stap: 84, y: 838 - hik, s: 0.42, dir: basis, t, zaad: kant === 'erie' ? 0 : 3, los: (i, j, r) => { const A = Q.MAAT.gewoon, X = x0 + j * 84 + (r % 2) * 42; return { kr: schrik * basis * -5, ...(schrik > 0.3 && i % 3 === 1 ? { l: mix([-A.sx - 18, A.sy + 285], [-52, A.sy - 40], schrik), r: mix([A.sx + 18, A.sy + 285], [52, A.sy - 40], schrik), handL: 'plat', handR: 'plat', stok: false } : {}), kop: kop(X, i, basis) }; } });
  // laatkomers sluiten netjes aan
  const laat = [['erie', 6, 960, -1, 25.9], ['erie', 1, 905, -1, 26.5], ['groen', 2, 1070, 1, 26.1]].map(([k, id, X, z, klaar], i) => { const w = klaar - t, F = k === 'erie' ? Q.erieMan : Q.ramseyMan, x = X + z * 150 * Math.max(0, w); return g(F(id, w > 0 ? { houding: 'loop', draai: -z * 0.8, fase: -Math.abs(w) * 150 / (380 * 0.42), kop: { look: -z * 0.7 } } : { draai: -z * 0.2, adem: Math.sin(t * 2 + i), kop: kop(X, i + 1, -z) }), { x, y: 850 - (w > 0 ? 0 : hik), s: 0.42 }); }).join('');
  // de machinist stapt als laatste uit, met zijn trommeltje
  const mu = t - 28.05, sprong = prog(mu, 0, 0.3), mx0 = E - 130, trommel = g(rect(-46, 0, 92, 58, '#7a3a34') + o([[-46, 0], [46, 0], [46, 58], [-46, 58]], 6) + line([[-24, 0], [-24, -16], [24, -16], [24, 0]], 7), { y: 14 });
  const mp = mu < 0 ? '' : g(Q.machinist({ vastL: trommel, handL: 'greep', ...(sprong < 1 ? { houding: 'spring', draai: -0.6 } : mu < 0.95 ? { houding: 'loop', draai: -0.8, fase: (mu - 0.3) * 0.9 } : { l: [-150, -430], draai: 0.4, adem: Math.sin(t * 2) }), kop: mu < 0.95 ? { look: -0.7 } : { ...kop(520, 2, 1), look: 1 } }), { x: sprong < 1 ? lerp(mx0, mx0 - 26, sprong) : lerp(E1 - 226, 432, smooth(prog(mu, 0.3, 0.95))), y: lerp(866, 952, sprong ** 2) - (sprong < 1 ? 16 * bult(sprong, 0, 1) : 0), s: 0.42 });
  const rol = t > M.dop ? g(V2.wieldop({ r: -(1 / 24) * (R1 - dop[0]) * (180 / Math.PI) }), { x: dop[0], y: dop[1], s: 0.4 }) : '';
  const voorrij = [[60, 'rood'], [205, 'rood'], [345, 'rood'], [490, 'rood'], [640, 'rood'], [1255, 'groen'], [1400, 'groen'], [1550, 'groen'], [1700, 'groen'], [1850, 'groen']].map(([X, k], i) => g(achter(k, i, doel ? clamp((doel[0] - X) / 500, -1, 1) : Math.sin(t * 0.8 + i * 1.7)), { x: X, y: 1196 - hik + Math.sin(t * 1.7 + i) * 2, s: 0.56 })).join('');
  const rookE = D.stoom(E + 398 * S, 905 - 640 * S, t, { s: 0.45, drift: lerp(-50, 170, smooth(prog(t, M.raak, M.raak + 1.6))), tempo: 0.28, dik: na ? 0.4 : 1 }), rookR = D.stoom(R - 398 * S + dx, 905 - 640 * S + dy * 2, t, { s: 0.45, drift: 50, tempo: 0.28, dik: na ? lerp(0.4, 0.2, prog(t, z1, z3)) : 1 });
  return d.achter + (volk ? rij2('erie', 455, 1) + rij2('ramsey', 1115, -1) + laat : '') + d.spoor + rookE + rookR + R2 + g(TENDER('rood', -a / S), { x: E, y: 905, s: S }) + g(locE, { x: E, y: 905, s: S }) + licht + damp(CX, 895, M.raak, 1.1) + damp(CX - 60, 900, M.raak + 0.05, 0.9, -160) + damp(CX + 60, 900, M.raak + 0.05, 0.9, -20) + damp(R - 210, 905, z2 + 0.3, 1.2, -160) + damp(R + 60, 905, z3 + 0.2, 1.05, -40) + damp(R - 120, 905, z3 + 0.2, 1.05, -150) + d.mond + d.rots + d.voor + (volk ? mp : '') + lamp + glas + rol + (volk ? voorrij : '');
}
function breed(t) { // geen snede: stilstaand tot na de bons, dan pas rustig dichterbij
  const [ax, ay] = T.schok(t, M.raak, 9), [bx, by] = T.schok(t, M.zak[2] + 0.2, 6);
  return cam(toneel(t), sl(t, [[M.raak + 0.45, 1], [34.0, 1.52], [36.5, 1.6], [37.5, 1.5], [38.9, 1.58], [M.dicht, 1.62]]), sl(t, [[M.raak + 0.45, 960], [34.0, CX], [36.5, CX], [37.5, 1200], [38.9, 1210], [M.dicht, 850]]), sl(t, [[M.raak + 0.45, 540], [34.0, 693], [36.5, 702], [37.5, 700], [38.9, 710], [M.dicht, 722]]), { dx: ax + bx, dy: ay + by });
}

// ==================== Scène 50: en toen keken ze op ====================
const VELD = (t) => { const d = cam(toneel(40.7, { volk: false }), 1.28, 985, 700); return d + p([[-300, 800], [2220, 800], [2220, 1500], [-300, 1500]], '#3a2030', 6) + Array.from({ length: 34 }, (_, i) => { const x = -200 + rnd(i * 9) * 2300, y = 835 + rnd(i * 4) * 330, h = 18 + rnd(i) * 26; return f([[x - 18, y], [x - 12, y - h * 0.8], [x - 4, y - 5], [x + 2, y - h], [x + 7, y - 4], [x + 18, y - h * 0.7], [x + 20, y]], '#241422'); }).join(''); };
let veld; const veldje = () => (veld ??= VELD());
function draaiend(t, X, Y, s = 1) { // rollen, tollen, steeds platter, om
  const u = clamp((t - 41.7) / (M.om - 41.7)), x = X + 430 * (1 - easeOut(prog(t, M.dicht, 41.75))), tol = 5 + 15 * u, ph = (t - 41.7) * tol * 1.6, plat = t < 41.7 ? 0 : t < M.om ? 0.15 + 0.7 * u : 1, na = t > M.om ? 0.05 * Math.exp(-(t - M.om) * 9) * Math.sin((t - M.om) * 60) : 0;
  const sy = lerp(1, 0.24, plat) + na, sx = t < 41.7 ? 1 : lerp(0.3 + 0.7 * Math.abs(Math.cos(ph)), 1, u), wank = t > 41.7 && t < M.om ? Math.sin(ph * 1.3) * (20 - 9 * u) : 0;
  return ell(x + 6, Y + 4, 66 * s, 15 * s, '#160c18') + `<g transform="translate(${x.toFixed(1)} ${(Y - 58 * s * sy).toFixed(1)}) rotate(${wank.toFixed(1)}) scale(${(sx * s).toFixed(3)} ${(sy * s).toFixed(3)})">${V2.wieldop({ r: t < M.om ? -t * 420 : -M.om * 420 })}</g>`;
}
const LINKS = [[1, 60, 0], [5, 205, 1], [3, 360, 0], [2, 500, 1], [0, 640, 0]], RECHTS = [[1, 1280, 0], [3, 1425, 1], [6, 1570, 0], [0, 1715, 1], [4, 1865, 0]];
const BE = ['breed', 'gewoon', 'smal', 'gewoon', 'dik', 'breed', 'smal'], BR = ['gewoon', 'breed', 'smal', 'gewoon', 'dik', 'smal', 'breed'];
function opkijken(t) { // van de wieldop langzaam omhoog naar twee rijen gezichten
  const rij = (L, kant, z) => [...L].sort((a, b) => b[2] - a[2]).map(([id, X, r]) => { const n = kant === 'erie' ? (640 - X) / 145 : (X - 1280) / 145, a = 45.6 + n * 0.28 + (kant === 'erie' ? 0 : 0.18), op = sl(t, [[a, 0], [a + 0.55, 1]]), A = Q.MAAT[(kant === 'erie' ? BE : BR)[id]], stok = kant === 'erie' && id !== 2;
    return g((kant === 'erie' ? Q.erieMan : Q.ramseyMan)(id, { draai: z * lerp(0.25, 0.6, op), kr: z * lerp(9, -1, op), ky: lerp(16, 0, op), adem: Math.sin(t * 2 + X), ...(stok ? { r: [A.sx + 42, A.sy + 230], handR: 'greep', vastR: g(Q.stok(), { r: 8 }) } : {}), kop: { look: z * lerp(0.55, 1, op), lookY: 1 - op, brow: op * (kant === 'erie' ? 0.2 : 1), knijp: kant === 'erie' ? 0 : 0.45 * op, liftL: kant === 'erie' ? op : 0, mond: -0.3, blink: T.knipper(t, a - 0.1, a + 0.9, 44.3 + n * 0.17) } }), { x: X, y: 1150 - r * 46, s: 0.86 - r * 0.05 }); }).join('');
  const w = veldje() + g(V2.koplampStuk(), { x: 830, y: 880, s: 0.62 }) + rij(LINKS, 'erie', 1) + rij(RECHTS, 'groen', -1) + draaiend(t, 965, 915, 0.95);
  return cam(w, sl(t, [[M.dicht, 2.3], [M.om, 2.5], [43.7, 2.5], [45.5, 1.14], [M.stokken, 1.0]]), sl(t, [[M.dicht, 1000], [41.8, 960], [47, 960]]), sl(t, [[M.dicht, 850], [M.om, 865], [43.7, 860], [45.5, 610], [47.2, 545]]), stoot(t, M.om, 4));
}
const achterdoek = (cx, z = 1.7) => cam(D2.decorH({ moment: 'schemer', t: 0, rots: cx > 1200 }).achter, z, cx, 560);
function stokken(t) { // handen die een stok beter vastpakken
  const u = t - M.stokken, pak = (a) => sl(u, [[a, 0], [a + 0.12, 1, 'snel'], [a + 0.3, 1], [a + 0.42, 0.25, 'veer']]);
  const man = [[3, 380, 0.75, 0], [5, 1560, 0.55, 0], [1, 960, 0.2, 1]].map(([id, X, a, voor], n) => { const A = Q.MAAT[BE[id]], k = pak(a), R = [A.sx + 70, A.sy + 190 - 70 * k], los = u > a && u < a + 0.14;
    return g(Q.erieMan(id, { draai: 0.5, r: R, handR: los ? 'open' : 'greep', vastR: g(Q.stok(290), { y: 70 * k, r: 6 }), l: n === 2 ? [A.sx + 30, A.sy + 285 - 20 * k] : undefined, handL: n === 2 ? 'greep' : 'rust', armAchterL: false, kr: 2, ky: 8 * bult(u, a, a + 0.5), adem: Math.sin(t * 3 + n), kop: { look: n === 0 && u > 0.5 && u < 0.85 ? 0.1 : 0.95, brow: -0.5, wide: 0.3, mond: -0.5, liftR: 1, blink: T.knipper(t, M.stokken + 0.5 + n * 0.17) } }), { x: X, y: voor ? 1500 : 1420, s: voor ? 1.3 : 1.12 }); }).join('');
  return cam(achterdoek(900) + man, lerp(1, 1.07, u / 1.3), 990, 560);
}
function wrok(t) { // mouwen op, ogen klein
  const u = t - M.wrok, k = sl(u, [[0.1, 0], [0.35, 1]]), kn = sl(u, [[0.2, 0.1], [0.9, 0.7]]);
  const man = [[3, 390, 0, 'opstropen'], [6, 1540, 0, 'kruis'], [1, 950, 1, 'opstropen']].map(([id, X, voor, naam], n) => { const { kop, ...h } = Q.pose(naam, BR[id], { k: naam === 'kruis' ? 1 : k, t: t * 1.6 + n }); return g(Q.ramseyMan(id, { ...h, draai: -0.5, leun: -4 * k * (voor ? 1 : 0.5), kr: -4 * kn, adem: Math.sin(t * 3 + n), kop: { look: -0.95, brow: 1, knijp: kn, mond: -0.7, blink: T.knipper(t, M.wrok + 0.35 + n * 0.2) } }), { x: X, y: voor ? 1500 : 1420, s: voor ? 1.3 : 1.12 }); }).join('');
  return cam(achterdoek(1250) + man, lerp(1, 1.08, u / 1.5), 930, 560);
}
// Twee benen los van elkaar: [achterste, voorste]
const PIJP = { blauw: ['#4a6288', '#2c3f60'], grijs: ['#7a8294', '#4c5264'], zwart: ['#3a3a4e', '#22222f'], bruin: ['#7a5438', '#4d3220'] };
const been = (o2) => { const s = V2.benen(o2), uit = []; let n = 0, a = 0; for (const m of s.matchAll(/<g |<\/g>/g)) { if (m[0] === '<g ') { if (!n++) a = m.index; } else if (!--n) uit.push(s.slice(a, m.index + 4)); } return uit.map((q, i) => { const x = i ? 46 : -46, [c, cs] = PIJP[o2.kleur]; return q + f([[x - 34, -900], [x + 34, -900], [x + 34, -334], [x - 34, -334]], c) + f([[x + 8, -900], [x + 31, -900], [x + 31, -334], [x + 8, -334]], cs) + line([[x - 34, -900], [x - 34, -330]], 6) + line([[x + 34, -900], [x + 34, -330]], 6); }); };
const BEEN = { a: been({ kleur: 'blauw' }), b: been({ kleur: 'grijs' }), c: been({ kleur: 'zwart' }), d: been({ kleur: 'bruin' }) };
function eenLaars(t) { // vlak boven het gras: één laars vooruit
  const til = sl(t, [[51.35, 0], [51.7, 1], [M.stap - 0.06, 1], [M.stap, 0, 'snel']]), vooruit = sl(t, [[51.35, 0], [51.72, 0.55], [M.stap, 1, 'snel']]), tik = t > M.stap ? Math.exp(-(t - M.stap) * 5) * Math.abs(Math.sin((t - M.stap) * 24)) : 0;
  const mee = (n) => sl(t, [[M.mee + n * 0.06, 0], [M.mee + 0.22 + n * 0.06, 1, 'snel']]), wip = (n) => 16 * bult(t, M.mee + n * 0.06, M.mee + 0.22 + n * 0.06), tenen = (n) => 3 * Math.max(0, Math.sin(t * 5 + n * 2));
  const paar = (B, x, y, s, z, n, sprei = 40) => B.map((q, i) => g(q, { x: x + (i ? sprei : -sprei) + z * (i ? 42 * mee(n) : 0), y: y - (i ? wip(n) : 0) - tenen(n + i) * 0.4, s, sx: z })).join('');
  const achterR = paar(BEEN.b, 215, 872, 1.65, 1, 1) + paar(BEEN.d, 505, 868, 1.6, 1, 3) + paar(BEEN.c, 1735, 872, 1.65, -1, 2) + paar(BEEN.a, 1440, 868, 1.6, -1, 4);
  const voorL = paar(BEEN.a, 330, 965, 2.5, 1, 0, 60), rx = 1660;
  const st = g(BEEN.d[0], { x: rx + 90, y: 965, s: 2.5, sx: -1 }) + g(BEEN.d[1], { x: rx - 20 - 330 * vooruit, y: 965 - 105 * til, s: 2.5, sx: -1, r: -7 * til });
  const dop = g(`<g transform="scale(1 ${(0.26 + 0.12 * tik).toFixed(3)})">${V2.wieldop({ r: 24 })}</g>`, { x: 900, y: 905 - 26 * tik, r: Math.sin(t * 40) * 9 * tik, s: 1.45 });
  const stof = t > M.stap && t < M.stap + 0.8 ? [-1, 1].map((q) => g(V.stofwolk(prog(t, M.stap, M.stap + 0.8), { richting: q < 0 ? -160 : -20, kleur: '#9a6a70' }) ?? '', { x: 1200 + q * 90, y: 955, s: 0.9 })).join('') : '';
  const sprieten = Array.from({ length: 26 }, (_, i) => { const x = -120 + i * 86 + rnd(i) * 40, h = 40 + rnd(i * 5) * 70, z = Math.sin(t * 1.4 + i) * 7; return f([[x - 13, 1130], [x + z, 1080 - h], [x + 13, 1130]], '#1a0e1c'); }).join('');
  const w = cam(D2.decorH({ moment: 'schemer', t, rots: false }).achter, 1.7, 1150, 520) + p([[-300, 800], [2220, 800], [2220, 1400], [-300, 1400]], '#3a2030', 6) + achterR + ell(900, 912, 100, 22, '#1a0e1c') + dop + g(V2.koplampStuk(), { x: 690, y: 880, s: 0.8 }) + voorL + st + stof + sprieten;
  return cam(w, sl(t, [[M.laars, 1.02], [M.stap, 1.1], [DUUR, 1.17]]), sl(t, [[M.laars, 980], [DUUR, 990]]), sl(t, [[M.laars, 545], [DUUR, 590]]), stoot(t, M.stap, 11));
}

const SHOTS = [[M.tunnel, kruipt], [M.uit, tunnel], [M.rail, eruit], [M.boven, railgat], [M.neus, boven], [M.spring, neus], [M.zwaai, springt], [M.cabine, zwaait], [M.slip, cabine], [M.ramenE, slip], [M.ramenR, (t) => ramen(t, 'rood')], [M.uitE, (t) => ramen(t, 'groen')], [M.uitR, (t) => uitstap(t, 'rood')], [M.breed, (t) => uitstap(t, 'groen')], [M.dicht, breed], [M.stokken, opkijken], [M.wrok, stokken], [M.laars, wrok], [Infinity, eenLaars]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 13, H.titel, { y: 300 }) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
