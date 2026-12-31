// Hoofdstuk 11: THE PATENT FROG. Scène 40-43, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, mix, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[10];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);

// Momenten die ook het geluid gebruikt
export const M = {
  st: [3.95, 5.6, 6.95, 8.1], bain: 8.1, ogen: 11.25, lucifer: 12.0, uit: 12.75, kijk: 13.45, wig: 14.35, klop: [14.85, 15.15], weg: 15.35, land: 16.6,
  proef: 17.3, op: 17.95, top: 18.95, kiep: 19.45, neer: 19.95, naam: 20.4, kwaak: 22.35, licht: 22.95, rol: 23.45, wegsprong: 24.75, raak: 25.2, zakt: 26.35, plof: 26.8,
  aan: 27.75, uitrit: 27.95, langs: 29.3, sluit: 30.55, wissel: 30.85, vast: 31.45, gevangen: 32.1, beseft: 33.15, zoekt: 34.2, gooi: [34.65, 35.15, 35.6], hoed: 36.3,
  kaart: 37.25, pop: [38.0, 39.0, 39.95], stokt: 41.0, mijl: 41.55, heuvel: 42.9, remt: 44.1, dak: 44.5, klim: [44.55, 44.85, 45.15], zien: 46.2, rook: 46.6, tocht: 49.0, pet: 49.65,
};

// Alle kleuren een stuk naar nachtblauw, behalve de ogen: zo staat een trein zonder licht in het donker
const NB = [10, 18, 44];
const nacht = (svg, k = 0.4) => svg.replace(/#([0-9a-f]{6})\b/gi, (heel, h) => (h === 'f4e9b8' ? heel : '#' + [0, 2, 4].map((i, j) => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), NB[j], k)).toString(16).padStart(2, '0')).join('')));

// ==================== Treinen ====================
const hoofdE = (n, kop = {}) => (i) => g(Q.erieMan((i * 3 + n) % 7, { kop: { look: 0.5, ...kop } }), { y: 330, s: 0.42 });
const hoofdR = (n, kop = {}) => (i) => g(Q.ramseyMan((i * 3 + n) % 7, { kop: { look: -0.5, ...kop } }), { y: 330, s: 0.42 });
const LOSSE = (rij) => D.locomotief({ kleur: 'rood', rij, tender: false });
const TENDER = (rij) => { const heel = D.locomotief({ kleur: 'rood', rij }); return heel.slice(0, heel.length - LOSSE(rij).length); };
// Wagens, mannen in de tender en de tender zelf, zonder de locomotief
const staart = (t, { x, y = 905, s = 0.62, rij = 0, kop = {}, tril = 0 }) => [0, 1].map((i) => g(D.rijtuig({ kleur: 'rood', rij, hoofden: hoofdE(i * 2, kop) }), { x: x - (1290 + 800 * i) * s, y, s })).join('') + [-740, -610, -490].map((dx, i) => g(Q.erieMan([5, 2, 0][i], { draai: 0.4, adem: Math.sin(t * (tril ? 9 : 2) + i * 2), l: [-60, -430], r: [80, -430], kop: { look: 0.6, blink: T.knippert(t, i), ...kop } }), { x: x + dx * s, y: y - 90 * s, s: 0.68 * s })).join('') + g(TENDER(rij), { x, y, s });
// De Erie-trein rijdt naar rechts. Een paar mannen staan in de tender, de rest zit achter de ramen
const erie = (t, { x, y = 905, s = 0.62, rij = 0, lamp = 0, kop }) => staart(t, { x, y, s, rij, kop, tril: 1 }) + g(LOSSE(rij), { x, y, s }) + (lamp ? D2.lichtkegel({ x: x + 516 * s, y: y - 466 * s, lengte: 900, op: lamp }) : '');
// Ramseys trein rijdt naar links. licht 0 = donker met ogen achter de ramen
const oog = (t, i, look = 0) => Q.ogenrij({ n: 1, s: 0.5, y: -18, t: t + i * 3.1, look, kleur: '#070b18' });
function groen(t, { x, y = 770, s = 0.52, rij = 0, licht = 0, kop = {}, look = -0.8 }) {
  const w = [0, 1].map((i) => g(D.rijtuig({ rij: -rij, licht, hoofden: licht ? hoofdR(i * 2, kop) : (j) => oog(t, i * 7 + j, look) }), { x: x + (1290 + 800 * i) * s, y, s })).join(''), l = g(D.locomotief({ rij }), { x, y, s, sx: -1 });
  return licht ? w + l + D2.lichtkegel({ x: x - 516 * s, y: y - 466 * s, lengte: 700, dir: -1 }) : nacht(w + l.replace(/#ffd97a|#e08a34/g, '#1c2542'), 0.5);
}

// ==================== Scène 40: drie stations ====================
const vel = (r = 0, s = 0.62) => g(V2.velTekst(), { y: -34, s, r });
function rit(t) { // de sheriff staat als een boegbeeld op de loopplank
  const v = 560, x = 1060, s = 0.62, d = D2.decorG({ moment: 'dag', x: 300 + v * t, zijspoor: false, t }), hob = Math.abs(Math.sin(t * 11)) * 3;
  const sh = g(Q.sheriff({ papieren: true, opHoed: 'r', draai: 0.45, leun: -3 + Math.sin(t * 5) * 1.5, kr: 4, kop: { look: 0.8, brow: 0.6, mond: 0.6, blink: T.knipper(t, 2.75, 3.5) } }), { x: x + 25, y: 812 - hob, s: 0.5 });
  const los = [0, 1, 2].map((i) => { const u = (t * 0.8 + i / 3) % 1; return g(V2.velTekst({ zaad: i }), { x: x - 40 - u * 900, y: 560 - 160 * Math.sin(u * 2.6 + i) - 60 * u, s: 0.3, r: u * 420 + i * 50 }); }).join('');
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.8, drift: -620 }) + g(erie(t, { x, rij: (v * t) / s, s }), { y: -hob * 0.5 }) + los + sh + d.voor;
  return cam(w, sl(t, [[0, 1.0], [2.0, 1.12], [2.75, 1.65], [3.1, 1.65], [3.8, 1.3]]), sl(t, [[0, 960], [2.0, 1000], [2.75, 1060], [3.1, 1050], [3.8, 660]]), sl(t, [[0, 580], [2.0, 570], [2.75, 530], [3.1, 530], [3.8, 620]]));
}
const HALTE = [['dag', 'STATION', {}], ['schemer', 'HARPURSVILLE', { bouw: 'smal', snor: 'hang', haar: 'bruin', huid: 'midden' }], ['nacht', 'AFTON', { bouw: 'gewoon', snor: 'borstel', haar: 'rood', huid: 'licht' }]];
function halte(t) { // drie keer precies dezelfde beweging, steeds korter en donkerder
  const i = t < M.st[1] ? 0 : t < M.st[2] ? 1 : 2, a = M.st[i], b = M.st[i + 1], u = (t - a) / (b - a), [moment, naam, wie] = HALTE[i], s = 0.62, X = 840;
  const x = u < 0.3 ? lerp(-60, X, easeOut(prog(u, 0, 0.27))) : X + 1500 * prog(u, 0.62, 1) ** 2, d = D2.decorG({ moment, x: 700 + i * 2300, zijspoor: false, stations: [{ x: 700 + i * 2300 + 1590, naam }], t });
  const geef = sl(u, [[0.22, 0], [0.38, 1, 'snel'], [0.52, 1], [0.64, 0]]), over = u > 0.44, lees = sl(u, [[0.46, 0], [0.62, 1, 'snel']]), dx = x - X;
  const sx = 865 + dx, cx = 1290, A = Q.MAAT[wie.bouw ?? 'dik'], hand = [1088, 560], ss = 0.5, cs = 0.58, wijst = i === 0 && lees > 0.6;
  const sheriff = g(Q.sheriff({ papieren: true, draai: 0.5, leun: geef * 7, r: mix([70, -560], [(hand[0] - 14 - 865) / ss, (hand[1] - 812) / ss], geef), handR: 'greep', vastR: over ? '' : vel(8), kop: { look: 0.8, lookY: geef > 0.5 ? 1 : 0, brow: 0.5, blink: T.knipper(t, a + 0.2) } }), { x: sx, y: 812, s: ss });
  const reik = sl(u, [[i === 2 ? 0 : 0.2, 0], [i === 2 ? 0.12 : 0.36, 1, 'snel']]), gezicht = [-A.sx - 30, A.sy + 20], pak = [(hand[0] + 14 - cx) / cs, (hand[1] + 14 - 1000) / cs];
  const chef = g(Q.stationschef({ ...wie, draai: -0.45, l: over ? mix(pak, gezicht, lees) : mix([-A.sx - 20, A.sy + 285], pak, reik), handL: reik > 0.1 ? 'greep' : 'rust', vastL: over ? vel(i === 1 ? 180 * lees : -6) : '', r: wijst ? [70, A.sy - 210] : [A.sx + 24, A.sy + 285], handR: wijst ? 'wijs' : 'rust', kr: lees * (i === 1 ? -14 : 6), kop: { look: -0.8, lookY: lees > 0.5 ? 1 : 0, liftL: lees, brow: -0.4 * lees, blink: T.knipper(t, a + 0.3 * (b - a)) } }), { x: cx, y: 1000, s: cs });
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.7, drift: u > 0.62 ? -500 : -120 }) + erie(t, { x, s, rij: x / s, lamp: moment === 'nacht' ? 1 : 0 }) + sheriff + d.voor + chef;
  return cam(w, sl(u, [[0, 1.16], [1, 1.24]]), 1150, 600, stoot(t, a + 0.27 * (b - a), 5));
}

// ==================== Scène 41: Bainbridge ====================
function aankomst(t) { // de camera rijdt de Erie-trein vooruit naar het dorp
  const u = t - M.bain, wx = 1000 + 400 * u, cx = sl(t, [[M.bain, 380], [9.0, 760], [10.4, 3000], [M.ogen, 3080]]), d = D2.decorG({ moment: 'nacht', x: cx, stations: [{ x: 3580, naam: 'BAINBRIDGE' }], t }), x = wx - cx;
  const w = d.achter + groen(t, { x: 4370 - cx }) + d.spoor + (x > -1200 ? D.stoom(x + 398 * 0.62, 905 - 397, t, { s: 0.7, drift: -500 }) + erie(t, { x, rij: wx / 0.62, lamp: 1 }) : '') + d.voor;
  return cam(w, sl(t, [[M.bain, 1.05], [10.3, 1.08], [M.ogen, 1.34]]), sl(t, [[10.0, 960], [M.ogen, 860]]), sl(t, [[10.0, 590], [M.ogen, 620]]));
}
function ogen(t) { // een donkere trein vol petten; iemand steekt een lucifer aan
  const s = 1.85, cx = sl(t, [[M.ogen, 1290], [M.wig, 660]]), d = D2.decorG({ moment: 'nacht', x: 3300 - cx * 0.15, zijspoor: false, t }), vlam = t > M.lucifer && t < M.uit, L = 3;
  const kijk = (n) => { const laat = n === 5 ? 0.42 : 0, a = M.kijk + n * 0.05 + laat; return sl(t, [[a, Math.sin(n * 2.1 + Math.floor(t * 0.9 + n * 0.37)) * 0.7], [a + 0.1, -1, 'snel']]); };
  const wagen = (x0, off) => {
    const kaal = nacht(D.rijtuig({ licht: 0 }), 0.52), binnen = Array.from({ length: 7 }, (_, j) => {
      const n = off + j, x = -282 + j * 94, aan = vlam && n === L, buur = vlam && Math.abs(n - L) === 1, op = bult(t, M.lucifer, M.uit);
      const man = aan ? rect(-32, -132, 64, 132, '#7a3f1c') + g(Q.ramseyMan(3, { r: [62, -806], handR: 'greep', vastR: g(V2.lucifer({ t }), { s: 0.8 }), voorR: true, kop: { look: t > 12.4 ? 0.9 : 0, lookY: t < 12.35 ? 1 : 0, wide: t > 12.4 ? 0.9 : 0, brow: -0.5 } }), { x: -4, y: 330, s: 0.42 }) : rect(-32, -132, 64, 132, buur ? '#3a2a30' : '#16203c') + g(oog(t, n, buur ? (n < L ? 1 : -1) : kijk(n)), { y: Math.sin(t * 1.5 + n * 2) * 2 });
      return `<svg x="${x - 32}" y="-352" width="64" height="132" viewBox="-32 -132 64 132">${man}</svg>` + `<rect x="${x - 32}" y="-352" width="64" height="132" fill="none" stroke="${INK}" stroke-width="6"/>` + (aan ? D.gloed(x, -290, 190, 'warm', 0.8 * Math.min(1, op * 3)) : '');
    }).join('');
    return g(kaal + binnen + line([[-366, -424], [366, -424]], 4, '#a9c4f0'), { x: x0, y: 990, s });
  };
  const rookje = t > M.uit ? g(V.stofwolk(prog(t, M.uit, M.uit + 0.9), { richting: -90, kleur: '#9aa6c0' }) ?? '', { x: 960, y: 480, s: 0.3 }) : '';
  return cam(d.achter + rect(-600, 940, 3600, 400, '#0b1322') + wagen(960, 0) + wagen(960 + 800 * s, 7) + wagen(960 - 800 * s, 14) + rookje, 1.12, cx, 590);
}
const WX = 1250, RY = 690, ramp = (x) => clamp((x - (WX - 230)) / 400) * 112;
const railwerk = (t, inhoud, achter = '') => { const d = D2.decorRail({ t }); return d.achter + achter + g(V2.patentFrog({ glans: 0.55 + 0.45 * Math.sin(t * 2.4) }), { x: WX, y: RY }) + inhoud + d.voor; };
const kik = (o, x, y, r = 0, sx = 1) => g(V2.kikker({ kleur: 'nacht', ...o }), { x, y, r, sx, s: 1.25 });
// Sprong van a naar b met een boog
const sprong = (t, t0, t1, a, b, h) => { const k = prog(t, t0, t1); return kik({ houding: 'sprong' }, lerp(a[0], b[0], k), lerp(a[1], b[1], k) - (60 + h) * Math.sin(k * Math.PI), lerp(-14, 26, k)); };
function wigErop(t) { // de hand die de wig net neerlegde, en dan een andere kikker
  const tik = M.klop.reduce((a, m) => a + bult(t, m - 0.12, m + 0.02), 0), weg = easeIn(prog(t, M.weg, M.weg + 0.55)), arm = weg < 1 ? g(P.losseArm({ wie: 'groen', van: 300, hand: 'plat', hr: 10 }), { x: 1300 + weg * 260, y: 588 - tik * 46 - weg * 760, s: 1.5 }) : '';
  const L = [700, 806], k = t < M.land - 0.5 ? '' : t < M.land ? sprong(t, M.land - 0.5, M.land, [-60, 860], L, 230) : kik({ kijk: 1, blink: T.knipper(t, 17.0) }, L[0], L[1] + 6 * bult(t, M.land, M.land + 0.14));
  const lab = T.stoot(t, 'PATENT FROG', 16.05, M.proef, { x: 1270, y: 400, maat: 104, r: -2 }) + (t > 16.05 ? line([[1262, 430], [1262, 520]], 20) + line([[1262, 430], [1262, 520]], 9, '#ffd24a') + p([[1236, 508], [1288, 508], [1262, 552]], '#ffd24a', 6) : '');
  return cam(railwerk(t, arm + k) + lab, sl(t, [[M.wig, 1.5], [15.5, 1.42], [16.5, 1.14], [M.proef, 1.18]]), sl(t, [[M.wig, 1080], [15.5, 1230], [16.5, 1010], [M.proef, 1030]]), sl(t, [[M.wig, 640], [16.5, 610]]), stoot(t, M.klop[1], 4));
}
function proef(t) { // de kikker doet voor hoe het werkt
  const A = [700, 806], B = [1110, RY - ramp(1110) + 4], C = [1400, RY - 112], E = [1640, 806]; let k;
  if (t < M.op - 0.35) k = kik({ kijk: 1, blink: T.knipper(t, 17.45) }, A[0], A[1] + 8 * bult(t, M.op - 0.5, M.op - 0.35));
  else if (t < M.op) k = sprong(t, M.op - 0.35, M.op, A, B, 120);
  else if (t < M.top) { const u = prog(t, M.op + 0.2, M.top), st = Math.floor(u * 4) / 4 + smooth((u * 4) % 1) / 4, x = lerp(B[0], C[0], Math.min(1, st)); k = kik({ kijk: 1 }, x, RY - ramp(x) - 16 * Math.abs(Math.sin(u * 4 * Math.PI)), -15); }
  else if (t < M.kiep) k = kik({ kijk: t < 19.2 ? 1 : -1, blink: T.knipper(t, 19.12) }, C[0] + 60 * prog(t, M.top, M.kiep), C[1], -6 + Math.sin((t - M.top) * 17) * 7 + 22 * prog(t, 19.2, M.kiep));
  else if (t < M.neer) { const u = prog(t, M.kiep, M.neer); k = kik({ blink: 1 }, lerp(1460, E[0], u), lerp(C[1], E[1] - 60, u * u) - 40 * bult(u, 0, 1), lerp(16, 178, easeIn(u) * 0.4 + u * 0.6)); }
  else k = kik({ blink: t < 20.15 ? 1 : 0, kijk: -1 }, E[0], E[1] - 172 + 10 * bult(t, M.neer, M.neer + 0.15) + (t > 20.1 ? Math.sin(t * 30) * 2 : 0), 180);
  return cam(railwerk(t, k), sl(t, [[M.proef, 1.3], [M.top, 1.55], [M.naam, 1.42]]), sl(t, [[M.proef, 980], [M.top, 1240], [M.kiep, 1290], [M.neer, 1420, 'snel']]), sl(t, [[M.proef, 640], [M.top, 590], [M.neer, 650]]), stoot(t, M.neer, 7));
}
function naam(t) { // van dichtbij: twee kikkers, één ervan vriendelijk
  const kw = Math.max(bult(t, M.kwaak, M.kwaak + 0.15), bult(t, M.kwaak + 0.16, M.kwaak + 0.5)), l = sl(t, [[M.licht, 0], [M.rol, 1]]), x = 1640, om = easeOut(prog(t, 20.45, 20.72));
  const fig = t < 20.75 ? kik({ kijk: 1 }, x, 806 - lerp(172, 0, om) - 80 * bult(t, 20.45, 20.75), lerp(180, 0, om)) : kik({ keel: kw, kijk: sl(t, [[21.5, 1], [21.6, -1, 'snel'], [22.05, -1], [22.15, 1, 'snel']]), blink: T.knipper(t, 21.2, 21.95, 23.05) }, x, 806 - kw * 5, sl(t, [[20.9, 0], [21.2, -7, 'veer'], [22.1, -7], [22.3, 0]]), -1);
  const w = railwerk(t, fig + (l > 0 ? D.gloed(1130, 560, 760, 'warm', 0.75 * l) : ''), l > 0 ? line([[600, 697], [2200, 697]], 7, '#fff0b0') : '');
  const golf = kw > 0.2 ? [0, 1, 2].map((i) => { const a = Math.PI + (i - 1) * 0.42, q = [[1500 + Math.cos(a) * 46, 700 + Math.sin(a) * 46], [1500 + Math.cos(a) * 88, 700 + Math.sin(a) * 88]]; return line(q, 13) + line(q, 6, '#ffd24a'); }).join('') : '';
  return cam(w + golf, sl(t, [[M.naam, 1.55], [M.kwaak, 1.9], [M.licht, 1.95], [M.rol, 1.8]]), sl(t, [[M.naam, 1430], [M.kwaak, 1490]]), sl(t, [[M.naam, 670], [M.kwaak, 665]]), { dx: l * Math.sin(t * 60) * 2.5, dy: l * Math.cos(t * 51) * 2.5 });
}

// ==================== Scène 42: gevangen ====================
function botst(t) { // laag bij de rail: de locomotief klimt sloom op de wig
  const s = 1.2, x = sl(t, [[M.rol, -980], [M.raak, 1020 - 590 * s], [M.zakt, 1470 - 590 * s]]), tip = x + 590 * s, h = ramp(tip), px = x - 160 * s, r = (-Math.asin(h / (750 * s)) * 180) / Math.PI, tr = t > M.raak ? Math.sin(t * 46) * 2.5 : 0;
  const loc = g(TENDER((x + 980) / s), { x, y: RY, s }) + g(g(LOSSE((x + 980) / s), { x: 160 * s, s }), { x: px, y: RY + tr, r });
  const a = (r * Math.PI) / 180, lx = 676 * s, ly = -466 * s, lamp = [px + lx * Math.cos(a) - ly * Math.sin(a), RY + lx * Math.sin(a) + ly * Math.cos(a)], W = M.wegsprong;
  const k = t < W - 0.5 ? kik({ kijk: 1, blink: T.knipper(t, 23.8) }, 1640, 806 + 8 * bult(t, 24.1, 24.25), 0, -1) : t < W + 0.1 ? sprong(t, W - 0.5, W + 0.1, [1640, 800], [2250, 760], 230) : '';
  const vonk = t > M.raak ? [0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 3.1 + i / 6) % 1, X = tip - 20 - u * 150 - i * 12, Y = RY - h - 10 - 110 * u + 190 * u * u; return line([[X, Y], [X + 22, Y - 9]], 6, i % 2 ? '#ffd45e' : '#f58a2a'); }).join('') : '';
  const w = railwerk(t, vonk + k, D.stoom(x + 398 * s, RY - 640 * s, t, { s: 1.2 }) + loc + D2.lichtkegel({ x: lamp[0], y: lamp[1], lengte: 1000 }));
  return cam(w, sl(t, [[M.rol, 1.0], [M.raak, 1.08], [M.zakt, 1.16]]), sl(t, [[M.rol, 960], [M.raak, 990], [M.zakt, 1050]]), sl(t, [[M.rol, 560], [M.zakt, 520]]), stoot(t, M.raak, 10));
}
// De ontspoorde trein: wagens en tender staan nog op de rails, de locomotief hangt met zijn neus in de berm
const OX = 900;
const ontspoord = (t, { r = 9, dx = 0, dy = 14, kop = {}, s = 0.62 } = {}) => staart(t, { x: OX + Math.min(0, dx), kop, s }) + g(g(LOSSE(0), { x: 160 * s, s }), { x: OX + dx - 160 * s, y: 905 + dy, r });
const pijp = (r = 9, dx = 0, dy = 14, s = 0.62) => { const a = (r * Math.PI) / 180, X = 558 * s, Y = -646 * s; return [OX + dx - 160 * s + X * Math.cos(a) - Y * Math.sin(a), 905 + dy + X * Math.sin(a) + Y * Math.cos(a)]; };
function uitDeRails(t) { // hij zakt scheef; daarachter gaat het licht aan en rijdt Ramseys trein weg
  const r = sl(t, [[M.zakt, -6], [26.55, -6], [M.plof, 10, 'snel'], [26.95, 7.5], [27.15, 9]]), dx = sl(t, [[M.zakt, -140], [26.6, -20], [M.plof, 0]]), dy = sl(t, [[26.55, -18], [M.plof, 14, 'snel']]);
  const aan = t > M.aan, gx = 1690 - 1250 * easeIn(prog(t, M.uitrit, M.langs + 0.15)) - 60 * prog(t, M.uitrit, M.langs), schrik = t > M.plof && t < M.aan, d = D2.decorG({ moment: 'nacht', x: 3080, stations: [{ x: 3400, naam: 'BAINBRIDGE' }], t });
  const kop = schrik ? { wide: 1, open: 0.5, brow: -1, look: 0 } : aan ? { look: 0.9, wide: 0.7, brow: -0.7 } : { look: 0.6 }, na = prog(t, M.plof, M.plof + 1.5);
  const sis = t > M.plof && na < 1 ? [0, 1, 2, 3, 4].map((i) => g(V.stofwolk(prog(t, M.plof + i * 0.12, M.plof + 0.9 + i * 0.12), { richting: i % 2 ? -20 : -150, kleur: '#d5deea' }) ?? '', { x: OX + 200 + (i - 2) * 90, y: 900, s: 0.75 })).join('') : '';
  const w = d.achter + groen(t, { x: gx, licht: aan ? 1 : 0, rij: (1690 - gx) / 0.52, kop: { look: -0.6, lookY: 1, mond: 0.6 } }) + (aan ? D.stoom(gx - 398 * 0.52, 770 - 640 * 0.52, t, { s: 0.6, drift: 260 }) : '') + d.spoor + D.stoom(...pijp(r, dx, dy), t, { s: 0.5, drift: 40, dik: lerp(1, 0.5, na) }) + g(V2.patentFrog(), { x: OX + 90, y: 905, s: 0.45 }) + ontspoord(t, { r, dx, dy, kop }) + sis + d.voor;
  return cam(w, sl(t, [[M.zakt, 1.34], [27.3, 1.3], [M.langs, 1.12]]), sl(t, [[M.zakt, 1010], [27.3, 1040], [28.3, 1090], [M.langs, 960]]), sl(t, [[M.zakt, 690], [M.langs, 640]]), stoot(t, M.plof, 18));
}
function langs(t) { // petten kijken neer op rode halsdoeken, en achterop staat de baas
  const u = t - M.langs, s = 1.3, x = 760 - 1250 * u, d = D2.decorG({ moment: 'nacht', x: 3900, zijspoor: false, t });
  const wagen = (X) => g(D.rijtuig({ rij: -u * 900, hoofden: hoofdR(1, { look: -0.1, lookY: 1, mond: 0.8, liftL: 1 }) }), { x: X, y: 850, s }), E = x + 1190 * s;
  const plat = p([[E - 6, 712], [E + 250, 712], [E + 250, 742], [E - 6, 742]], '#2a1a20', 7) + [E + 70, E + 180].map((q) => ell(q, 800, 50, 50, '#b3303a', 7) + ell(q, 800, 14, 14, V.K.goud, 5)).join('');
  const vv = g(Q.valkenburgX({ ...Q.pose('kruis', 'valkenburg'), draai: -0.1, kop: { look: -0.4, lookY: 1, mond: 0.4 } }), { x: E + 125, y: 712, s: 0.56 }), hek = line([[E + 244, 712], [E + 244, 560]], 14) + line([[E + 4, 566], [E + 244, 566]], 14) + line([[E + 4, 566], [E + 244, 566]], 5, V.K.goud);
  const kijk = clamp(0.9 - u * 1.5, -1, 1), man = ([i, X, n]) => g(Q.erieMan(i, { draai: kijk * 0.5, kr: kijk * 7, ...(n === 1 ? { l: [-225, -850 + Math.sin(t * 9) * 14], handL: 'open' } : {}), kop: { look: kijk, wide: 0.8, brow: -0.8, open: n === 2 ? 0.7 : 0.25, blink: T.knipper(t, 29.7 + n * 0.11) } }), { x: X, y: 1300 + (n % 2) * 24, s: 0.72 });
  const w = d.achter + wagen(x - 800 * s) + wagen(x) + wagen(x + 800 * s) + plat + vv + hek + rect(-400, 850, 2800, 500, '#111826') + [[1, 330, 0], [0, 730, 1], [3, 1160, 2], [6, 1580, 3]].map(man).join('');
  return cam(w, 1.06, lerp(990, 930, prog(t, M.langs, M.sluit)), 575, { dy: Math.sin(t * 24) * 2 });
}
const VOETY = 965;
function sluit(t) { // de wissel om, de groene wagen terug op het hoofdspoor: dicht
  const st = sl(t, [[M.wissel - 0.12, 0], [M.wissel + 0.12, 1, 'veer']]), gx = sl(t, [[M.sluit, 60], [M.vast, 590]]), s = 0.8, d = D2.decorG({ moment: 'nacht', x: 1700, zijspoor: false, t }), [hx, hy] = V2.HENDEL(st), WXX = 1190, WS = 1.35;
  const E = gx + 390 * s, bons = t > M.vast ? 10 * Math.exp(-(t - M.vast) * 8) * Math.sin((t - M.vast) * 34) : 0, mx = WXX + lerp(45, 140, st), ms = 0.62, hand = [WXX + hx * WS, VOETY + hy * WS + 14], doet = t > 31.2, los = t > 31.15;
  const vv = g(Q.valkenburgX({ ...Q.pose(doet ? 'wijs' : 'kruis', 'valkenburg'), draai: 0.3, kop: { look: 0.8, mond: 0.4, blink: T.knipper(t, 31.75) } }), { x: E + 70 + bons, y: 905 - 84 * s, s: 0.56 });
  const plat = p([[E - 6, 822], [E + 150, 822], [E + 150, 842], [E - 6, 842]], '#2a1a20', 6) + ell(E + 70, 875, 32, 32, '#b3303a', 6);
  const man = g(Q.ramseyMan(1, { draai: los ? -0.1 : -0.5, l: los ? [-150, -330] : [(hand[0] - mx) / ms, (hand[1] - VOETY) / ms], handL: los ? 'rust' : 'greep', r: los ? [40, -610] : [130, -440], handR: 'greep', leun: los ? 0 : lerp(-9, 6, st), kop: { look: los ? 0.6 : -0.7, mond: 0.7, blink: T.knipper(t, 31.3) } }), { x: mx, y: VOETY, s: ms });
  const rood = g(D.rijtuig({ kleur: 'rood', hoofden: hoofdE(4, { look: -1, wide: 0.9, brow: -0.9, open: 0.3 }) }), { x: 1890, y: 905, s }), wagen = (n, dx) => g(D.rijtuig({ rij: gx / s, hoofden: hoofdR(n, { look: 0.8 }) }), { x: gx + dx + bons, y: 905, s });
  const w = d.achter + d.spoor + wagen(3, 0) + wagen(1, -800 * s) + g(plat, { x: bons }) + vv + rood + d.voor + g(V2.wisselhendel({ stand: st }), { x: WXX, y: VOETY, s: WS }) + man;
  return cam(w, sl(t, [[M.sluit, 1.1], [M.gevangen, 1.2]]), sl(t, [[M.sluit, 1000], [M.gevangen, 1050]]), sl(t, [[M.sluit, 620], [M.gevangen, 640]]), stoot(t, M.vast, 12));
}
function gevangen(t) { // mannen met stokken springen eruit om te veroveren, en kijken dan naar links en rechts
  const d = D2.decorG({ moment: 'nacht', x: 3080, zijspoor: false, t }), na = sl(t, [[M.beseft + 0.35, 0], [M.beseft + 0.65, 1, 'snel']]), y = 975, dicht = smooth(prog(t, M.gevangen + 0.2, M.beseft)), val = prog(t, M.beseft + 0.4, M.beseft + 0.75);
  const zoek = sl(t, [[32.7, 0.6], [32.9, -1, 'snel'], [33.15, -1], [33.35, 1, 'snel'], [33.75, 1], [33.95, 0]]), B = ['breed', 'gewoon', 'smal', 'gewoon', 'dik'];
  const em = [0, 1, 2, 3, 4].map((i) => { const x = 560 + i * 190, spr = 90 * bult(t, M.gevangen - 0.1 + i * 0.05, M.gevangen + 0.4 + i * 0.05), A = Q.MAAT[B[i]], hoog = [A.sx + A.arm * 0.3, A.sy - A.arm * 0.72];
    return g(Q.erieMan(i, { l: mix([-A.sx - 30, A.sy + 270], [-hoog[0], hoog[1]], clamp(na * 1.2 - i * 0.05)), r: mix([A.sx + 70, A.sy - 150], hoog, na), handL: na > 0.4 ? 'open' : 'rust', handR: na > 0.4 ? 'open' : 'greep', vastR: na > 0.25 ? '' : g(Q.stok(), { r: 20 }), draai: zoek * 0.4, kop: { look: zoek, wide: na * 0.7, brow: lerp(0.9, -0.8, na), open: na > 0.5 ? 0.2 : t < 32.6 ? 0.6 : 0, blink: T.knipper(t, 34.0 + i * 0.02) } }), { x, y: y - spr, s: 0.5 }) + (na > 0.25 ? g(Q.stok(), { x: x + 62, y: lerp(y - 330, y - 4, easeIn(val)), r: lerp(20, 88, val), s: 0.5 }) : ''); }).join('');
  const rm = [[-1, 0, 5], [-1, 1, 3], [1, 0, 6], [1, 1, 0]].map(([z, n, i], q) => { const doel = z < 0 ? 380 - n * 170 : 1530 + n * 170, x = doel + z * 420 * (1 - dicht), b = ['smal', 'gewoon', 'breed', 'gewoon'][q]; return g(Q.ramseyMan(i, dicht < 0.98 ? { houding: 'loop', draai: -z * 0.8, fase: -Math.abs(x - doel) / (380 * 0.52), kop: { look: -z * 0.7 } } : { ...Q.pose('kruis', b), draai: -z * 0.4, kop: { look: -z * 0.8, mond: 0.8, blink: T.knipper(t, 33.6 + q * 0.09) } }), { x, y: y - n * 14, s: 0.52 }); }).join('');
  const w = d.achter + d.spoor + D.stoom(...pijp(), t, { s: 0.45, drift: 30, dik: 0.6 }) + ontspoord(t, { kop: { look: zoek, wide: 0.6, brow: -0.7 } }) + d.voor + rm + em;
  return cam(w, sl(t, [[M.gevangen, 1.34], [M.beseft, 1.3], [M.beseft + 0.6, 1.05, 'snel'], [M.zoekt, 1.02]]), 950, sl(t, [[M.gevangen, 690], [M.beseft + 0.6, 620]]));
}
function zoekt(t) { // ergens in deze stapel moet toch een bevel voor deze situatie zitten
  const d = D2.decorG({ moment: 'nacht', x: 3080, zijspoor: false, t }), x = 900, y = 1190, s = 0.92, G = M.gooi, laatste = t > G[2] + 0.35, top = y - 1130 * s, max = (q) => q.reduce((a, b) => Math.max(a, b), 0);
  const c = max(G.map((q) => bult(t, q - 0.2, q + 0.16))), voor = max(G.map((q) => prog(t, q - 0.42, q - 0.2)).map((q) => (q < 1 ? q : 0)));
  const r = laatste ? mix([70, -580], [100, -690], prog(t, G[2] + 0.35, G[2] + 0.6)) : mix(mix([-40, -560], [90, -660], voor), [215, -870], c), draai = laatste ? sl(t, [[36.75, -6], [36.95, 174, 'snel']]) : 6, leeg = !laatste && (c > 0.75 || (voor < 0.15 && c < 0.1));
  const blad = G.map((q, i) => { const u = t - q; return u < 0 || u > 1.5 ? '' : g(V2.velTekst({ zaad: i + 2 }), { x: x + 200 + u * 300, y: y - 870 * s - 330 * u + 620 * u * u, s: 0.85, r: u * (300 + i * 90) }); }).join('');
  const kp = prog(t, M.hoed - 0.45, M.hoed), kikker = kp <= 0 ? '' : kp < 1 ? g(V2.kikker({ kleur: 'nacht', houding: 'sprong' }), { x: lerp(120, x - 4, kp), y: lerp(560, top + 26, kp) - 190 * Math.sin(kp * Math.PI), r: lerp(-20, 20, kp), s: 0.7 }) : g(V2.kikker({ kleur: 'nacht', kijk: Math.sin(t * 3) > 0 ? 1 : -1, blink: T.knipper(t, 36.6, 37.05) }), { x: x + 2, y: top + 28 + 14 * bult(t, M.hoed, M.hoed + 0.2), s: 0.7 });
  const sheriff = g(Q.sheriff({ papieren: true, r, handR: 'greep', vastR: leeg ? '' : vel(draai, 0.95), voorR: true, draai: laatste ? 0.15 : -0.1, ky: 8 * bult(t, M.hoed, M.hoed + 0.22), adem: Math.sin(t * 6), kr: laatste ? 4 : c * 5, kop: { look: laatste ? sl(t, [[36.35, 0.4], [36.5, 0, 'snel']]) : lerp(0.3, 0.9, c), lookY: t > M.hoed + 0.05 && t < 36.7 ? 0 : 1, brow: laatste ? -0.8 : 0.7, wide: t > M.hoed && t < 36.7 ? 0.7 : 0, liftL: laatste ? 1 : 0, open: laatste ? 0.25 : 0.1, mond: -0.7, blink: T.knipper(t, 34.4, 35.35, 36.75) } }), { x, y, s });
  const helper = g(Q.ramseyMan(0, { draai: -0.4, l: [-215, -640], handL: 'greep', vastL: Q.lantaarn({ aan: true }), r: [40, -560], handR: 'greep', kop: { look: -0.8, lookY: t > M.hoed ? 0 : 0.5, liftL: t > M.hoed ? 1 : 0, mond: 0.7, blink: T.knipper(t, 35.0, 36.4) } }), { x: 1470, y: 1190, s: 0.92 });
  const vv = g(Q.valkenburgX({ ...Q.pose('kruis', 'valkenburg'), draai: 0.4, adem: Math.sin(t * 2), kop: { look: 0.8, mond: -0.3, lid: 0.3, liftR: t > 35.7 ? 1 : 0, blink: T.knipper(t, 34.9, 36.1) } }), { x: 420, y: 1200, s: 0.92 });
  const achter = cam(d.achter + d.spoor + ontspoord(t, { kop: { look: 0.3, brow: -0.8 } }) + d.voor, 1.5, 1000, 700);
  return cam(achter + rect(-300, -300, 2600, 1800, '#0a1230', 0.3) + helper + vv + blad + sheriff + kikker, sl(t, [[M.zoekt, 1.0], [35.7, 1.1], [M.hoed + 0.2, 1.04, 'snel'], [M.kaart, 1.1]]), 940, sl(t, [[M.zoekt, 570], [35.7, 540], [M.hoed + 0.2, 500, 'snel']]));
}

// ==================== Scène 43: de kaart en de heuvel ====================
const KAART = D.decorK({ lijn: 1, erie: true, namen: ['albany'], streken: false }).achter;
const PL = D.PLAATS, K0 = 0.782, KS = [K0, 0.826, 0.874], KE = 0.897, NAMEN = [['BAINBRIDGE', PL.bainbridge], ['AFTON', D.opLijn(0.826)], ['HARPURSVILLE', PL.harpursville]];
function kaart(t) { // station voor station wordt de lijn weer groen
  const k = sl(t, [[37.6, K0 - 0.05], [M.pop[0], K0], [M.pop[1], KS[1]], [M.pop[2], KS[2]], [M.stokt, KE, 'snel']]), schud = t > M.stokt ? 3 * Math.exp(-(t - M.stokt) * 7) * Math.sin((t - M.stokt) * 40) : 0;
  const q = D.opLijn(k - 0.024), a = D.opLijn(k)[2] - 180, B = PL.binghamton, TU = D.opLijn(0.925);
  let s = KAART + D.kaartlijn(1, { van: Math.max(k, K0), kleur: V.K.rood, kleurS: V.K.roodS });
  // heuvel met tunnelmond, zelfde ontwerp als in hoofdstuk 1 maar kleiner
  s += g(p([[-56, 32], [-58, -14], [-44, -62], [-18, -96], [12, -118], [46, -126], [78, -106], [96, -66], [100, -22], [40, 4], [-10, 22]], '#6f8f58', 7) + f([[46, -123], [77, -104], [93, -65], [97, -24], [40, 1], [10, 10], [26, -60]], '#3f5f42') + line([[-50, -14], [-38, -58], [-14, -88]], 5, '#a9c27c') + g(p([[-37, 6], [-37, -53], [-22, -79], [0, -88], [22, -79], [37, -53], [37, 6]], '#a9adb8', 7) + p([[-24, 6], [-24, -43], [-14, -65], [0, -72], [14, -65], [24, -43], [24, 6]], '#0d0a14', 5), { x: 52, y: 4, r: -20 }), { x: TU[0] - 4, y: TU[1] + 4, s: 0.34 });
  s += p(V.veelhoek(...B, 12, 8, 0.5), V.K.goud, 4) + text('BINGHAMTON', B[0] - 20, B[1] + 6, 24, { sw: 6, ls: 1, anchor: 'end' });
  NAMEN.forEach(([n, [x, y]], i) => { const u = t - M.pop[i], w = u > 0 ? backOut(prog(u, 0, 0.22)) : 0, r = 7 + 4 * bult(u, 0, 0.3); s += ell(x, y, r, r, u > 0 ? V.K.groen : V.K.rood, 3.5) + (w > 0 ? g(Q.vlag({ t }), { x: x - 5, y: y - 6, s: 0.13 * w }) : '') + text(n, x + 17, y + 11, 18, { sw: 5, ls: 0.5, anchor: 'start', fill: u > 0 ? '#ffd24a' : '#f4ead2' }); });
  s += g(V.houtentrein({ kleur: 'groen', rol: -k * 9000 }), { x: q[0] + schud, y: q[1] - 1, s: 0.23, sx: -1, r: a });
  const m = prog(t, M.mijl, M.mijl + 0.2);
  if (m > 0) { const A = D.opLijn(0.9), E = D.opLijn(0.995), y = 630, h = [[A[0], y + 9], [A[0], y], [E[0], y], [E[0], y + 9]]; s += line(h, 9) + line(h, 4, '#ffd24a') + text('15 MILES', (A[0] + E[0]) / 2, y - 9, 30 * lerp(1.5, 1, easeOut(m)), { fill: '#ffd24a', sw: 7 }); }
  return cam(s, sl(t, [[M.kaart, 1.25], [38.1, 2.3], [M.stokt, 3.0], [M.heuvel, 3.15]]), sl(t, [[M.kaart, 900], [38.1, 770], [M.stokt, 722], [M.heuvel, 712]]), sl(t, [[M.kaart, 600], [38.1, 640], [M.stokt, 668], [M.heuvel, 672]]), stoot(t, M.stokt, 6)) + T.plaatsbord(t, 'TUESDAY, 10 A.M.', 37.5, 40.4);
}
function remt(t) { // de trein komt om de rots en remt voor een zwart gat
  const s = 0.56, x = sl(t, [[M.heuvel, 2050], [M.remt, 1120, 'snel'], [M.dak, 1105]]), d = D2.decorH({ moment: 'dag', t }), v = 1 - prog(t, M.heuvel, M.remt);
  const vonk = v > 0.03 ? [-160, 52, 290].flatMap((w, j) => [0, 1, 2].map((i) => { const u = (t * 4 + i / 3 + j * 0.2) % 1, X = x - w * s - u * 70, Y = 900 - 34 * u; return line([[X, Y], [X - 16, Y - 6]], 5, '#ffd45e'); })).join('') : '';
  const w = d.achter + d.spoor + D.stoom(x - 398 * s, 905 - 640 * s, t, { s: 0.6, drift: 300 * v + 30 }) + [0, 1].map((i) => g(D.rijtuig({ rij: x / s, hoofden: hoofdR(i, { look: -0.9, wide: 0.5 }) }), { x: x + (1290 + 800 * i) * s, y: 905, s })).join('') + g(D.locomotief({ rij: (2050 - x) / s }), { x, y: 905, s, sx: -1 }) + vonk + d.mond + d.rots + d.voor;
  return cam(w, sl(t, [[M.heuvel, 1.05], [M.dak, 1.16]]), sl(t, [[M.heuvel, 1010], [M.dak, 860]]), sl(t, [[M.heuvel, 590], [M.dak, 600]]), { dx: v > 0.05 ? Math.sin(t * 60) * 2 : 0 });
}
const DAKY = 830, DAKVOLK = [[4, 1330, 'dik'], [0, 960, 'gewoon'], [5, 600, 'smal']];
const dakrand = () => g(D.rijtuig({ hoofden: hoofdR(2, { look: -0.9 }) }), { x: 960, y: DAKY + 454 * 1.9, s: 1.9 });
const lucht = (t) => D2.decorG({ moment: 'dag', x: 1200, zijspoor: false, t }).achter;
function dak(t) { // één voor één het dak op, en dan omhoog kijken
  const man = DAKVOLK.map(([i, x, b], n) => { const k = sl(t, [[M.klim[n], 0], [M.klim[n] + 0.26, 1.03, 'snel'], [M.klim[n] + 0.36, 1]]), zie = sl(t, [[M.klim[n] + 0.42, 0], [M.klim[n] + 0.62, 1, 'snel']]), A = Q.MAAT[b], hand = [-A.sx + 10, A.sy - 165]; return t < M.klim[n] ? '' : g(Q.ramseyMan(i, { draai: -0.5, kr: 9 * zie, leun: 3 * zie, ...(n === 1 ? { l: mix([-A.sx - 30, A.sy + 240], hand, zie), handL: 'plat', voorL: true } : {}), ...(n === 2 ? { l: mix([-A.sx - 20, A.sy + 260], [-A.sx - 230, A.sy - 60], zie), handL: zie > 0.3 ? 'wijs' : 'rust' } : {}), kop: { look: -0.9, wide: zie, brow: -zie, open: 0.45 * zie, blink: T.knipper(t, M.klim[n] + 0.4) } }), { x, y: DAKY + 14 + 760 * (1 - k), s: 0.72 }); }).join('');
  return cam(lucht(t) + man + dakrand(), sl(t, [[M.dak, 1.12], [M.zien, 1.22]]), sl(t, [[M.dak, 990], [M.zien, 930]]), sl(t, [[M.dak, 515], [M.zien, 510]]));
}
function heuvel(t) { // omhoog tot de heuvel het hele beeld vult
  const rook = sl(t, [[M.rook, 0], [47.4, 1]]), d = D2.decorHmond({ moment: 'dag', rook, t }), k = smooth(prog(t, M.zien, 48.4));
  const ruggen = [[420, 0, 0.4], [960, 1, 0], [1490, 2, -0.8]].map(([x, i, kijk], n) => g(P.rug({ i, hoed: 'pet', rand: '#dfe8d0', kijk: n === 1 && t > 47.6 ? -0.8 : kijk, kr: n === 0 ? 5 * bult(t, 47.4, 48.9) : 0, wijs: n === 2 ? sl(t, [[46.9, 0], [47.15, 0.75, 'snel'], [48.3, 0.75], [48.6, 0]]) : 0, hoek: -22, zij: -1 }), { x: x + (x - 960) * 0.25 * (1 - k), y: 1165 + 94 * k + Math.sin(t * 2 + n) * 3, s: 0.92 })).join('').replace(/#6d2434/g, '#2f6148');
  return cam(d.achter, sl(t, [[M.zien, 1.5], [48.4, 1.08], [M.tocht, 1.06]]), 960, sl(t, [[M.zien, 690], [48.4, 500]])) + ruggen;
}
function tocht(t) { // de wind uit de tunnel neemt één pet mee
  const grijp = sl(t, [[M.pet + 0.2, 0], [M.pet + 0.38, 1, 'snel']]), na = t > 50.35;
  const man = DAKVOLK.map(([i, x, b], n) => { const kwijt = n === 1 && t > M.pet, A = Q.MAAT[b], w = Math.sin(t * 13 + n) * 1.5, houdt = n !== 1 && t > (n === 2 ? 49.35 : 49.5);
    return g(Q.ramseyMan(i, { draai: -0.4, leun: 3 + w, ...(kwijt ? { hoed: 'haar' } : {}), ...(houdt ? { opHoed: 'r' } : {}), ...(n === 1 ? { r: mix([A.sx + 30, A.sy + 260], [52, A.sy - 262], grijp), handR: grijp > 0.4 ? 'plat' : 'rust', voorR: true } : {}), kop: { look: na ? [-0.9, -0.9, 0.9][n] : kwijt && t > M.pet + 0.1 && t < 50.2 ? 0.9 : -0.9, knijp: t > 49.25 && !na ? 0.4 : 0, wide: na || (kwijt && t < 50.2) ? 0.8 : 0, brow: -0.8, mond: -0.5, open: kwijt && t < 50.1 ? 0.5 : 0, blink: T.knipper(t, 49.3 + n * 0.1, 50.5 + n * 0.13) } }), { x, y: DAKY + 14, s: 0.72 }); }).join('');
  const u = t - M.pet, pet = u > 0 && u < 1.3 ? g(Q.pet(), { x: 985 + 820 * u, y: DAKY - 690 - 60 * u + 330 * u * u, r: u * 430, s: 0.75 }) : '';
  const slierten = [0, 1, 2, 3, 4].map((i) => { const q = ((t - M.tocht) * 0.62 + i * 0.23) % 1.2, X = -260 + q * 2100, Y = 300 + i * 74 + Math.sin(q * 6 + i) * 26; return g([[0, 0, 62], [-78, 16, 48], [-146, 6, 34], [58, 20, 40]].map(([a, b, c], j) => f(V.veelhoek(X + a, Y + b, c + q * 26, 9, i + j), j % 2 ? '#8a7a84' : '#a89a9e')).join(''), { op: 0.62 * Math.min(1, (t - M.tocht) * 3 + 0.01) }) + line([[X + 90, Y + 50], [X + 260, Y + 38]], 5, '#e8f0e4'); }).join('');
  return cam(lucht(t) + slierten + man + dakrand() + pet, sl(t, [[M.tocht, 1.2], [DUUR, 1.32]]), sl(t, [[M.tocht, 950], [DUUR, 940]]), sl(t, [[M.tocht, 530], [DUUR, 470]]));
}

const SHOTS = [[M.st[0], rit], [M.bain, halte], [M.ogen, aankomst], [M.wig, ogen], [M.proef, wigErop], [M.naam, proef], [M.rol, naam], [M.zakt, botst], [M.langs, uitDeRails], [M.sluit, langs], [M.gevangen, sluit], [M.zoekt, gevangen], [M.kaart, zoekt], [M.heuvel, kaart], [M.dak, remt], [M.zien, dak], [M.tocht, heuvel], [Infinity, tocht]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 11, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
