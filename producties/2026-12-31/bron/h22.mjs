// Hoofdstuk 22: ONE AT A TIME. Scène 80-84, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[21];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);
const snel = (t, a, d = 0.16) => easeOut(prog(t, a, a + d));
const naar = (X, Y, s) => ([x, y]) => [(x - X) / s, (y - Y) / s]; // van beeld naar figuur
const rnd = (i) => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5; return v - Math.floor(v); };

// Momenten die ook het geluid gebruikt
export const M = {
  stoelG: 3.45, rechter: 4.95, hef: 9.3, hamer: 9.86, hoed: 10.12, ramsey: 11.15,
  rekening: 12.32, rol: 12.95, grond: 14.0, gaat: 15.15, hoek: 16.5, terug: 17.0, schoon: 17.85,
  bestuur: 18.15, schuif: 18.75, daar: 19.95, wenk: 20.5, dicht: 21.0, pak: 22.15,
  alleen: 23.1, bij: 24.1, hang: 24.75, stapaf: 25.4, weer: 27.05, duw: 27.85, recht: 28.2,
  tel: 30.3, binnen: [33.5, 33.82, 34.14], ruk: 34.75, hoedaf: 35.15, loop: 35.6, peg: 36.3, verder: 36.45, staat: 37.2, los: 37.95, geef: 38.55, til: 38.95, op: 39.8,
  knik: 41.3, twee: 43.1, elkaar: 44.55, kijker: 45.3, ruk2: 46.15,
  podium: 48.05, uit: 53.75, toga: 54.2, stempel: 55.5, deksel: 56.75, handen: 57.05, stem: 57.65, zakt: 61.0,
  nu: 62.1, weg: 67.15, hoorn: 67.45, kikker: 69.3, kwaak: 71.0, licht: 71.9, sprong: 72.6, zwart: 73.35,
};

// ==================== Scène 80: Rochester ====================
const E80 = D.decorE({ gordijn: 'grijs', stoelen: ['FISK', 'GOULD'] });
const ram = (t, o = {}) => Q.ramseyX({ adem: Math.sin(t * 2), ...o, kop: { grijs: GRIJS, blink: T.knippert(t, 1), ...(o.kop ?? {}) } });
const sher = (t, o = {}) => Q.shearman({ adem: Math.sin(t * 2 + 1), ...o, kop: { blink: T.knippert(t, 7), ...(o.kop ?? {}) } });
const HOEDX = 1165, KX = 690; // hoed op kussen, hamerblok
function zaal(t) {
  const J = { x: 960, y: 1000, s: 0.85 }, rel = naar(J.x, J.y, J.s), sla = t < M.hef ? 0 : t < M.hamer - 0.12 ? smooth(prog(t, M.hef, M.hamer - 0.2)) : 1;
  const klap = easeIn(prog(t, M.hamer - 0.12, M.hamer)), na = t - M.hamer;
  const rust = [836, 500], hoog = [800, 268], raak = [822, 478 - (na > 0 ? 26 * Math.abs(Math.sin(na * 12)) * Math.exp(-na * 7) : 0)];
  const hand = mix(mix(rust, hoog, sla), raak, klap), hr = lerp(lerp(-80, 12, sla), -90, klap);
  const jp = { benen: false, l: rel(hand), handL: 'greep', r: [150, -528], handR: 'plat', schaduw: '#171522', adem: Math.sin(t * 1.5), kr: sl(t, [[5, 0], [6.1, -5], [7.2, 4], [8.6, 0], [9.3, -3], [M.hamer, 4, 'snel']]), leun: sl(t, [[5, 0], [7.2, 3], [9.3, -2], [M.hamer, 4, 'snel']]) };
  const hamer = g(V2.hamer(), { x: hand[0], y: hand[1], r: hr, s: 0.85 });
  const spring = na > 0 ? 62 * bult(t, M.hamer + 0.03, M.hamer + 0.4) : 0, hy = 566 - 52 * 0.8 - 92 * 0.95;
  const val = prog(t, M.hamer + 0.08, 12.1);
  const hoed = g(V2.kussen(), { x: HOEDX, y: 568, s: 0.8 }) + g(V2.strohoedStuk({ val, n: 16 }), { x: HOEDX, y: hy - spring, s: 0.95, r: naveer(na, 7, 3, 14) });
  const kijkH = t > M.hamer + 0.15, R = t < M.rechter
    ? { draai: -0.6, leun: sl(t, [[2.2, 0], [2.7, -6]]), rol: true, r: [60, -560], kop: { look: -0.9, lookY: 0.8, trek: sl(t, [[2.9, 0], [3.05, 1, 'snel']]) } }
    : { rol: true, draai: 0.55, r: kijkH ? [90, -600] : [128, -522], kop: { look: 0.9, lookY: kijkH ? 0.5 : 0, trek: sl(t, [[11.35, 0], [11.5, 1, 'snel']]), mond: sl(t, [[11.3, 0], [11.7, 0.8]]), wide: 0.5 * bult(t, M.hamer, 10.7) } };
  const S = t < M.rechter
    ? { draai: 0.6, r: mix([110, -640], [120, -520], sl(t, [[4.1, 0], [4.35, 1, 'snel']])), handR: 'greep', vastR: g(Q.zakhorloge({ uur: 10, min: 10, sec: t * 6 }), { y: -62 }), l: [-60, -540], kop: { look: 0.9, lookY: 0.8, brow: -0.5, mond: -0.3, blink: T.knipper(t, 4.3) } }
    : { draai: -0.5, r: kijkH ? [120, -640] : [104, -490], handR: kijkH ? 'open' : 'rust', l: kijkH ? [-130, -620] : [-60, -560], handL: kijkH ? 'open' : 'greep', leun: kijkH ? -4 : 0, ky: 10 * bult(t, M.hamer, M.hamer + 0.3), kop: { look: -0.9, lookY: kijkH ? 0.9 : 0, mond: t > 8.8 ? -0.9 : -0.2, brow: -0.8, wide: kijkH ? 0.7 : 0, blink: T.knipper(t, 6.1, 8.0, 10.8) } };
  return E80.achter + g(Q.rechterRochester(jp), J) + E80.balie + g(V2.hamerblok(), { x: KX, y: 566, s: 0.85 }) + hamer + g(Q.rechterRochester({ ...jp, deel: 'voor', rand: (558 - J.y) / J.s }), J) +
    g(ram(t, R), { x: 440, y: 955, s: 0.72 }) + g(sher(t, S), { x: 1400, y: 955, s: 0.72 }) + hoed + E80.voor;
}
function scene80(t) {
  const w = zaal(t);
  if (t < M.rechter) return cam(w, ...sl(t, [[0, [1, 960, 540]], [2.1, [1.02, 940, 540]], [2.75, [1.34, 560, 490]], [M.stoelG, [1.36, 555, 490]], [4.15, [1.4, 1380, 525]], [M.rechter, [1.45, 1385, 515]]]));
  if (t < M.hoed) return cam(w, ...sl(t, [[M.rechter, [1.08, 930, 500]], [7.3, [1.3, 930, 450]], [M.hoed, [1.42, 940, 455]]]), stoot(t, M.hamer, 9));
  if (t < M.ramsey) return cam(w, sl(t, [[M.hoed, 1.6], [M.ramsey, 1.66]]), 1290, sl(t, [[M.hoed, 478], [M.ramsey, 474]]));
  return cam(w, sl(t, [[M.ramsey, 1.72], [M.rekening, 1.82]]), 640, 430);
}

// ==================== Scène 81: kosten, een zak geld, een plankje ====================
const HOEK = 1330;
const gang = () => { // gang van het gerechtsgebouw, met een hoek rechts
  const paneel = Array.from({ length: 12 }, (_, i) => p([[-310 + i * 150, 690], [-196 + i * 150, 690], [-196 + i * 150, 850], [-310 + i * 150, 850]], '#3a4156', 4)).join('');
  const baan = Array.from({ length: 12 }, (_, i) => rect(-290 + i * 150, -300, 54, 930, '#0b0910', 0.1)).join('');
  const zuil = (x) => p([[x - 52, -300], [x + 52, -300], [x + 52, 900], [x - 52, 900]], '#8d95a8', 7) + f([[x + 14, -297], [x + 49, -297], [x + 49, 897], [x + 14, 897]], '#5a6178') + p([[x - 74, 120], [x + 74, 120], [x + 56, 166], [x - 56, 166]], V.K.goud, 6) + p([[x - 70, 862], [x + 70, 862], [x + 70, 912], [x - 70, 912]], '#8d95a8', 6);
  const achter = rect(-500, -400, 3000, 1300, '#67708a') + baan + rect(-500, 640, 3000, 260, '#4c546c') + line([[-500, 640], [2420, 640]], 6) + paneel +
    f([[-500, 900], [2420, 900], [2420, 1400], [-500, 1400]], '#4d2c22') + line([[-500, 900], [2420, 900]], 7) + Array.from({ length: 18 }, (_, i) => line([[-200 + i * 140, 903], [-700 + i * 200, 1400]], 4, '#2f1916')).join('') +
    f([[560, -300], [800, -300], [1180, 1300], [500, 1300]], '#ffe2a6', 0.14) + zuil(150) + p([[HOEK - 190, -300], [HOEK, -300], [HOEK, 900], [HOEK - 190, 900]], '#2b3044', 6);
  const voor = p([[HOEK, -400], [2500, -400], [2500, 968], [HOEK, 968]], '#838ba2', 8) + f([[HOEK + 4, -396], [HOEK + 44, -396], [HOEK + 44, 964], [HOEK + 4, 964]], '#b4bac8') + rect(HOEK + 4, 690, 1200, 274, '#5c647c') + line([[HOEK, 690], [2500, 690]], 6) + [0, 1, 2, 3, 4].map((i) => p([[HOEK + 80 + i * 170, 735], [HOEK + 210 + i * 170, 735], [HOEK + 210 + i * 170, 920], [HOEK + 80 + i * 170, 920]], '#474f68', 4)).join('') +
    g(p([[-170, -62], [170, -62], [170, 62], [-170, 62]], '#1c1220', 7) + `<rect x="-156" y="-48" width="312" height="96" fill="none" stroke="${V.K.goud}" stroke-width="5"/>` + text('APPEALS', 0, 26, 70, { fill: '#ffd24a', sw: 0, ls: 4 }), { x: HOEK + 245, y: 330 });
  return { achter, voor };
};
const GANG = gang();
function kosten(t) { // een rekening tot op de grond, en een hoek verder is hij weg
  const s = 0.72, y = 950, per = 380 * s * (500 / 430), x0 = 860, weg = t < M.terug;
  const x = weg ? lerp(x0, 1500, prog(t, M.gaat, M.hoek)) : lerp(1500, 1165, prog(t, M.terug, M.schoon)), loopt = (t > M.gaat && t < M.hoek) || (t > M.terug && t < M.schoon);
  const neemt = snel(t, M.rekening + 0.35, 0.25), val = prog(t, M.rol, M.grond), Lm = (948 - (y - 800 * s)) / 0.85 - 26;
  const L = lerp(84, Lm, easeIn(val)), tik = t > M.grond ? Math.abs(naveer(t - M.grond, 14, 6, 16)) : 0;
  const zwaai = loopt ? 5 * Math.sin(t * 11) + 8 : naveer(t - M.grond, 3, 2, 9);
  const houd = [-190 + (loopt ? 30 : 0), -800 + tik];
  const bon = g(V2.rekening({ L: loopt ? L - 24 : L }), { x: -70, s: 0.85 / s, r: zwaai });
  const veeg = t > M.schoon ? Math.sin((t - M.schoon) * 30) * 34 : 0;
  const P0 = weg
    ? { l: neemt < 1 ? mix([-130, -560], houd, neemt) : houd, handL: 'greep', vastL: t > M.rekening + 0.38 ? bon : '', r: sl(t, [[14.3, [104, -490]], [14.55, [60, -700]], [14.95, [60, -700]], [15.15, [104, -490]]]), handR: 'rust' }
    : { ...(t > M.schoon ? { l: [-40, -600 + veeg], r: [44, -600 - veeg], handL: 'plat', handR: 'plat' } : {}) };
  const volgt = clamp(val * 1.1);
  const S = g(sher(t, { ...P0, ...(loopt ? { houding: 'loop', draai: weg ? 0.8 : -0.8, fase: Math.abs(x - (weg ? x0 : 1500)) / per } : { draai: weg ? -0.5 : -0.2 }), leun: weg && !loopt ? -4 * volgt : 0, kop: { look: weg ? (t < 14.7 ? -0.9 : 0.9) : t > M.schoon ? 0 : -0.8, lookY: weg && t < 14.7 ? volgt : 0, wide: weg && t > 13.7 && t < 14.7 ? 0.8 : 0, brow: weg ? -0.7 : 0.1, mond: weg ? -0.6 : 0.9, liftL: weg ? 0 : 1, blink: T.knipper(t, 14.2, 14.68, 17.95) } }), { x, y, s });
  const geef = t < 13.1 ? g(P.losseArm({ wie: 'secretaris', van: 282, knik: 1, vast: t < M.rekening + 0.38 ? g(V2.rekening({ L: 84 }), { s: 0.85 / 1.05, x: -50 }) : '', hand: t < M.rekening + 0.38 ? 'greep' : 'open' }), { x: 722, y: 378 - 420 * easeIn(prog(t, M.rekening + 0.45, 13.0)), s: 1.05 }) : '';
  return cam(GANG.achter + geef + S + GANG.voor, ...sl(t, [[M.rekening, [1.08, 800, 585]], [M.gaat, [1.12, 820, 592]], [M.hoek, [1.12, 1130, 590]], [M.bestuur, [1.2, 1180, 565]]]), stoot(t, M.grond, 3));
}
const A0 = D.decorA({ plankjes: [], klok: [3, 20] });
function zak(t) { // zijn eigen bestuur schuift een zak geld over de tafel
  const k = smooth(prog(t, M.schuif, M.daar)), trekt = sl(t, [[M.pak, 0], [M.pak + 0.45, 1]]), bx = lerp(1030, 820, k) - 74 * trekt, by = 796 - 132 * 0.95, schok = 3 * Math.sin(t * 30) * (k > 0 && k < 1 ? 1 : 0);
  const RY = 1300, RX = 590, rel = naar(RX, RY, 0.8), BY = 1130, los = sl(t, [[M.daar + 0.15, 0], [M.daar + 0.5, 1]]);
  const wie = [[0, 1085], [2, 1290], [4, 1490]];
  const rp = { benen: false, l: [-120, -640], handL: 'plat', r: mix(rel([760, 782]), rel([bx - 6, by + 2]), sl(t, [[M.pak - 0.45, 0], [M.pak - 0.05, 1]])), handR: t > M.pak - 0.3 ? 'greep' : 'plat', draai: sl(t, [[18.2, 0.5], [21.3, 0.45], [21.7, 0.05]]), kr: sl(t, [[20.4, 0], [20.7, -3], [22.4, -3], [22.7, 2]]),
    kop: { look: t < 21.5 ? 0.9 : t < M.pak - 0.1 ? 0 : 0.5, lookY: t < M.wenk - 0.25 || (t > M.pak - 0.1 && t < 22.7) ? 0.9 : 0, trek: sl(t, [[M.wenk, 0], [M.wenk + 0.15, 1, 'snel']]), mond: sl(t, [[21.6, 0], [22.0, 0.5]]), blink: T.knipper(t, 19.2, 21.45, 22.68) } };
  const R = (extra = {}) => g(ram(t, { ...rp, ...extra }), { x: RX, y: RY, s: 0.8 });
  const B = (i, X, extra = {}) => { const r2 = naar(X, BY, 0.8), nr = wie.findIndex(([q]) => q === i), blij = snel(t, M.daar + 0.2 + nr * 0.15, 0.25); return g(Q.bestuurslid('groen', i, { benen: false, adem: Math.sin(t * 2 + i), draai: -0.45, ...(nr === 0 ? { l: mix(r2([bx + 62, by + 62]), [-130, -470], los), handL: 'plat', r: [90, -430], handR: 'plat' } : nr === 1 ? { l: [-40, -560 - 12 * blij * Math.abs(Math.sin(t * 9))], r: [40, -560 + 12 * blij * Math.abs(Math.sin(t * 9))], handL: 'plat', handR: 'plat' } : {}), ky: 8 * bult(t, M.daar + 0.35 + nr * 0.2, M.daar + 0.7 + nr * 0.2), kop: { look: -0.9, lookY: t < M.daar ? 0.6 : 0, mond: 0.4 + 0.5 * blij, liftL: blij, liftR: blij, blink: T.knippert(t, i + 3) }, ...extra }), { x: X, y: BY, s: 0.8 }); };
  const voor = { deel: 'voor', rand: (772 - RY) / 0.8 }, voorB = { deel: 'voor', rand: (772 - BY) / 0.8 };
  const buidel = g(V2.buidel(), { x: bx, y: by + schok * 0.4, s: 0.95, r: schok * 0.6 + naveer(t - M.daar, 6, 4, 14) });
  const w = A0.achter + wie.slice().reverse().map(([i, X]) => B(i, X)).join('') + R() + A0.meubel + buidel + B(0, 1085, voorB) + R(voor);
  return t < M.dicht ? cam(w, sl(t, [[M.bestuur, 1.22], [M.dicht, 1.34]]), sl(t, [[M.bestuur, 1010], [M.dicht, 900]]), 560) : cam(w, sl(t, [[M.dicht, 1.95], [M.alleen, 2.08]]), sl(t, [[M.dicht, 680], [M.alleen, 690]]), 575);
}
// Het rechthangen, met dezelfde camera en dezelfde gebaren als scène 5 (h2.mjs). v = de tijd in scène 5
const S5 = 0.76, X5 = 745, st5 = (P.STAP * (520 / 430) * S5) / 2, HK = [1010, 265];
const gelijk = (t, a, b) => { const k = prog(t, a, b); return k * 0.7 + smooth(k) * 0.3; };
const KLOK5 = [[M.alleen, 2.4], [M.bij, 3.9], [M.hang, 4.62], [M.stapaf, 6.15], [26.0, 6.75], [M.weer, 8.45], [27.5, 9.05], [M.duw, 9.45], [M.recht, 9.85], [28.75, 10.5], [M.tel, 12.2]];
const tijd5 = (t) => { const i = Math.max(0, KLOK5.findLastIndex(([a]) => t >= a)), [a, u] = KLOK5[i], [b, w] = KLOK5[i + 1] ?? [a + 1, u + 1]; return lerp(u, w, prog(t, a, b)); };
function rechthangen(t) {
  const v = tijd5(t), u = t - M.hang;
  const x = v < 6.15 ? X5 - 4 * st5 * (1 - gelijk(v, 2, 3.9)) : X5 - st5 * (gelijk(v, 6.15, 6.75) - gelijk(v, 8.45, 9.05));
  const loopt = v < 3.9 || (v > 6.15 && v < 6.75) || (v > 8.45 && v < 9.05);
  const scheef = v < 9.85 ? lerp(-3.2, 0, smooth(prog(v, 9.5, 9.85))) : 0, r = u < 0 ? 0 : scheef + 13 * Math.exp(-u * 3) * Math.cos(u * 10);
  const d = D.decorA({ plankjes: u >= 0 ? [{ tekst: 'RAMSEY', r }] : [], haak: u < 0 ? 0 : r * 0.3, klok: [9, 5] });
  const op = [193, -842], rust = [128, -522];
  const hr = sl(v, [[3.7, [178, -600]], [4.1, [165, -570]], [4.52, [193, -862], 'snel'], [4.62, op], [4.82, op], [5.22, rust], [8.85, rust], [9.4, [172, -803], 'snel'], [9.5, [172, -803]], [9.8, [176, -813]], [10.05, [176, -813]], [10.4, rust]]);
  const plank = g(V.plankje({ tekst: 'RAMSEY', r: loopt ? Math.sin(t * 13) * 3 : 0 }), { x: 118 / S5, y: -80 / S5, s: 0.8 / S5 });
  const fig = g(P.ramsey({ houding: loopt ? 'loop' : 'sta', richting: 1, fase: (x - X5) / (2 * st5) + 0.25, r: hr, handR: u < 0.18 ? 'greep' : v > 8.95 && v < 10.15 ? 'wijs' : 'rust', vastR: u < 0 ? plank : '', adem: loopt ? 0 : Math.sin(t * 2),
    draai: sl(v, [[4, 0.75], [4.4, 0.45], [10.5, 0.45], [10.8, 0.05]]), kr: sl(v, [[6.9, 0], [7.15, -9], [7.6, -9], [7.85, 8], [8.3, 8], [8.45, 0], [10.7, 0], [10.95, -4], [11.7, -4], [11.9, 0]]), leun: sl(v, [[4.0, 0], [4.15, -2], [4.62, 3, 'snel'], [5.1, 0], [9.15, 0], [9.45, 4], [10.1, 4], [10.4, 0]]),
    kop: { grijs: GRIJS, look: v > 10.7 ? 0 : 0.8, lookY: v > 3.9 && v < 10.5 ? 0 : 0.2, blink: T.knipper(t, 25.15, 26.55, 28.85, 29.95), trek: sl(v, [[7.1, 0], [7.2, 0.8, 'snel'], [7.6, 0.8], [7.75, 0], [11.15, 0], [11.3, 1, 'snel']]), knijp: v > 7.9 && v < 10.2 ? 0.5 : 0, mond: sl(v, [[4.6, 0.1], [5, 0.7], [6.8, 0.2], [10.7, 0.2], [11, 1]]) } }), { x, y: 985, s: S5 });
  const w = d.achter + fig;
  if (v < 4.22) return cam(w, 0.88, sl(v, [[0, 940], [4.2, 980]]), 540, { naarY: 535 });
  if (v < 6.05) return cam(w, sl(v, [[4.22, 1.7], [6.05, 1.84]]), 885, 330, stoot(t, M.hang, 7));
  if (v < 9.12) return cam(w, sl(v, [[6.05, 0.88], [9.1, 0.92]]), sl(v, [[6.05, 930], [9.1, 890]]), 540, { naarY: 530 });
  return cam(w, sl(v, [[9.12, 2.2], [10.45, 2.32], [12.3, 2.45]]), sl(v, [[9.12, 960], [10.45, 950], [11.15, 790], [12.3, 775]]), sl(v, [[9.12, 306], [10.45, 304], [11.15, 262]]));
}

// ==================== Scène 82: een onbekende man ====================
const MX = 1205, MS = 0.76, MY = 985, DW = [118, 80]; // DW: van de haak naar de rechterrand van het plankje, waar de hand zit
const bolhoed = () => p([[-52, -8], [-54, -50], [-34, -76], [34, -76], [54, -50], [52, -8]], '#7d818b', 6) + f([[14, -73], [33, -73], [51, -49], [49, -11], [22, -11]], '#494d55') + p([[-54, -28], [54, -28], [53, -8], [-53, -8]], '#3a3d44', 4) + p([[-82, -12], [-62, -4], [62, -4], [82, -12], [72, 8], [-72, 8]], '#7d818b', 6);
const inHand = (svg, dx, dy, extra = {}) => g(svg, { x: dx / MS, y: dy / MS, s: 0.8 / MS, ...extra });
function kantoor(t) {
  const u = t - M.op, hangt = t >= M.op, los = t >= M.los, bijR = t >= M.geef + 0.15;
  const d = D.decorA({ plankjes: hangt ? [{ tekst: 'DELAWARE\n& HUDSON', r: naveer(u, 5, 3.5, 11) }] : los ? [] : [{ tekst: 'RAMSEY', r: 0.5 * Math.sin(t * 1.3) }], haak: !los || hangt ? 0 : 30 * Math.exp(-(t - M.los) * 1.6) * Math.cos((t - M.los) * 9), klok: [9, 7], deur: sl(t, [[33.0, 0], [33.4, 0.95]]) });
  // de man: voordeur, hoed af, hoed aan de kapstok, naar het bord
  const mx = sl(t, [[33.3, 1700], [34.25, 1640]]) + (t > M.loop ? lerp(0, -200, gelijk(t, M.loop, 36.05)) + lerp(0, MX - 1440, gelijk(t, M.verder, M.staat)) : 0);
  const loopt = t < 34.25 || (t > M.loop && t < 36.05) || (t > M.verder && t < M.staat), rel = naar(mx, MY, MS);
  const af = t > M.hoedaf + 0.12, aanPeg = t > M.peg, PEG = [1345, 380];
  const hoofd = [mx, MY - 985 * MS + 52];
  let lh = [mx - 78, 690], handL = 'rust', vastL = '';
  if (t > M.hoedaf - 0.25 && t < M.peg + 0.3) { lh = sl(t, [[M.hoedaf - 0.25, [mx - 78, 690]], [M.hoedaf + 0.1, [hoofd[0] - 50, hoofd[1]]], [M.hoedaf + 0.4, [mx - 95, 560]], [M.peg - 0.3, [mx - 95, 560]], [M.peg, [PEG[0] + 42, PEG[1] + 4], 'snel'], [M.peg + 0.28, [mx - 78, 690]]]); handL = 'greep'; if (af && !aanPeg) vastL = g(bolhoed(), { x: -55, s: 1, r: t < M.hoedaf + 0.4 ? 0 : -10 }); }
  const H0 = [HK[0] + DW[0], HK[1] + DW[1]], GEEF = [980 + DW[0], 430 + DW[1]];
  if (t > M.staat + 0.1) { lh = sl(t, [[M.staat + 0.1, [mx - 78, 690]], [M.los - 0.15, H0], [M.los, H0], [M.los + 0.15, [H0[0], H0[1] - 26]], [M.geef, GEEF], [M.geef + 0.2, GEEF], [M.geef + 0.6, [mx - 78, 690]]]); handL = t < M.geef + 0.5 ? 'greep' : 'rust'; if (los && !bijR) vastL = inHand(V.plankje({ tekst: 'RAMSEY' }), -DW[0], -DW[1]); }
  const draagR = [mx + 84, 625], om = prog(t, M.til + 0.1, M.til + 0.4), plank = V.plankje({ tekst: om < 0.5 ? '' : 'DELAWARE\n& HUDSON', r: loopt ? 2 * Math.sin(t * 9) : 0 });
  const rh = t < M.til ? draagR : sl(t, [[M.til, draagR], [M.op - 0.12, [H0[0], H0[1] - 22]], [M.op, H0, 'snel'], [M.op + 0.25, H0], [M.op + 0.7, [mx + 78, 690]]]);
  const knik = bult(t, M.knik + 0.25, M.knik + 0.75) + 0.6 * bult(t, M.knik + 0.95, M.knik + 1.35), rond = t > M.ruk2;
  const man = g(Q.onbekende({ hoed: !af, ...(loopt ? { houding: 'loop', draai: -0.8, fase: -(mx - MX) / (380 * MS) } : { draai: sl(t, [[34.3, -0.5], [39, -0.45], [40.5, -0.45], [40.8, -0.2], [M.ruk2 - 0.1, -0.2], [M.ruk2 + 0.2, 0]]), adem: Math.sin(t * 2) }), l: rel(lh), handL, vastL, r: rel(rh), handR: t < M.op + 0.3 ? 'greep' : 'rust', vastR: hangt ? '' : inHand(plank, -DW[0], -DW[1], { sx: Math.max(0.04, Math.abs(Math.cos(om * Math.PI))) }),
    ky: 15 * knik + (rond ? 14 * bult(t, 47.1, 47.55) : 0), kr: 2 * knik, kop: { look: rond ? sl(t, [[46.35, -0.8], [46.5, 0.9, 'snel'], [46.8, 0.9], [46.95, 0, 'snel']]) : t > M.twee ? -0.8 : t > M.staat && t < 40.7 ? -0.8 : -0.7, lookY: 0.5 * knik, mond: t > 39 ? 0.75 : 0.4, liftL: knik > 0.1 || t > 46.95 ? 0.8 : 0, liftR: knik > 0.1 || t > 46.95 ? 0.8 : 0, blink: T.knipper(t, 35.0, 37.3, 40.6, 42.9, 46.85) || (knik > 0.85 ? 1 : 0) } }), { x: mx, y: MY, s: MS });
  const peg = aanPeg ? g(bolhoed(), { x: PEG[0], y: PEG[1] + 4, s: 0.8, r: -12 + naveer(t - M.peg, 9, 3, 12) }) : '';
  // Ramsey en Van Valkenburg: trots, dan verbaasd
  const ziet = snel(t, 34.3, 0.2), ziet2 = snel(t, 34.5, 0.2), naarPlank = t > M.los && t < 40.0, relR = naar(X5, 985, S5), el = t > M.elkaar && t < M.kijker, kijker = t > M.kijker && t < 46.0;
  const rhR = t < M.geef - 0.45 ? [X5 + 97, 588] : sl(t, [[M.geef - 0.45, [X5 + 97, 588]], [M.geef, [980 - 128, 430 + DW[1]]], [M.geef + 0.2, [980 - 128, 430 + DW[1]]], [M.geef + 0.9, [846, 520]]]);
  const leest = sl(t, [[43.3, 0], [43.5, 1], [44.1, 1], [44.3, 0]]); // kijkt naar zijn eigen plankje en weer naar het bord
  const volgM = clamp((mx - 1010) / 420, 0.4, 0.95);
  const R = g(ram(t, { rol: true, draai: sl(t, [[30.3, 0.4], [31.2, 0.4], [31.45, -0.45], [32.6, -0.45], [32.85, 0.4], [34.3, 0.4], [34.5, 0.75], [M.elkaar, 0.6], [M.elkaar + 0.2, -0.45], [M.kijker, -0.45], [M.kijker + 0.2, 0], [46.0, 0], [46.2, 0.6]]), ky: -12 * bult(t, 34.3, 34.6) + 6 * snel(t, M.geef + 0.9, 0.4), kr: naarPlank ? 3 : el ? -3 : 4 * leest, r: relR(rhR), handR: t > M.geef - 0.4 ? 'greep' : 'rust', vastR: bijR ? inHand(V.plankje({ tekst: 'RAMSEY', r: naveer(t - M.geef - 0.15, 4, 2, 9) }), 128, -DW[1]) : '',
    kop: { look: el || (t > 31.25 && t < 32.65) ? -0.9 : kijker ? 0 : lerp(0.75, volgM, ziet), lookY: t > 39.1 && t < 39.6 ? 1 : leest, wide: sl(t, [[34.3, 0], [34.45, 0.8, 'snel'], [36, 0.3], [M.op, 0.3], [M.op + 0.15, 0.9, 'snel'], [44.4, 0.5]]), mond: lerp(0.8, -0.5, ziet), liftL: bult(t, 31.5, 32.5), brow: -0.6 * ziet, trek: kijker ? 1 : 0, open: 0.3 * bult(t, M.op + 0.1, 41.2), blink: T.knipper(t, 31.6, 35.3, 37.4, 39.65, 43.7, 45.15) } }), { x: X5, y: 985, s: S5 });
  const VV = g(Q.valkenburgX({ adem: Math.sin(t * 1.8), l: [70, -560], r: [-70, -590], draai: sl(t, [[34.5, 0.4], [34.7, 0.7], [M.elkaar + 0.1, 0.7], [M.elkaar + 0.3, 0.75], [M.kijker + 0.1, 0.75], [M.kijker + 0.3, 0], [46, 0], [46.2, 0.6]]), ky: -9 * bult(t, 34.5, 34.8) + 12 * bult(t, 31.9, 32.3), kr: kijker ? 3 : -4 * leest, kop: { look: kijker && t > M.kijker + 0.1 ? 0 : 0.9, lookY: bult(t, 31.9, 32.3) * 0.6, mond: lerp(0.5, -0.6, ziet2), wide: ziet2 * 0.4, liftL: ziet2, brow: 0.3 - 0.6 * ziet2, blink: T.knipper(t, 32.3, 35.9, 38.2, 41.0, 44.2, 45.5) } }), { x: 430, y: 985, s: S5 });
  return d.achter + peg + VV + R + man;
}
function scene82(t) {
  const w = kantoor(t);
  if (t < 37.5) { // stil op de drie tellen; de camera merkt de man als laatste op
    return cam(w, ...sl(t, [[M.tel, [1.28, 738, 500]], [M.ruk, [1.34, 738, 480]], [M.ruk + 0.22, [1.45, 1470, 480], 'veer'], [35.7, [1.45, 1460, 480]], [37.1, [1.36, 1060, 474]], [37.5, [1.37, 1050, 474]]]));
  }
  if (t < M.knik) return cam(w, ...sl(t, [[37.5, [1.6, 990, 415]], [M.til, [1.63, 995, 408]], [M.op, [1.84, 1000, 366]], [M.knik, [1.9, 1000, 358]]]), stoot(t, M.op, 5));
  if (t < M.twee) return cam(w, ...sl(t, [[M.knik, [1.9, 1000, 358]], [M.knik + 0.2, [2.0, 1190, 400], 'veer'], [M.twee, [2.1, 1190, 395]]]));
  return cam(w, ...sl(t, [[M.twee, [1.5, 690, 435]], [M.ruk2, [1.56, 690, 424]], [M.ruk2 + 0.2, [2.0, 1190, 400], 'veer'], [M.podium, [2.08, 1190, 395]]]));
}

// ==================== Scène 83: stil en eerbiedig ====================
function podium(t) {
  const aan = t < M.uit, d = D2.decorC({ licht: aan ? 'koud' : 'donker', t: t * 0.5 });
  const stof = aan ? Array.from({ length: 26 }, (_, i) => { const u = (t * (0.03 + 0.03 * rnd(i)) + rnd(i * 3)) % 1, y = 140 + 660 * u, b = 30 + 150 * (y + 200) / 1050; return ell(1180 + (rnd(i * 7) - 0.5) * 1.5 * b + 12 * Math.sin(t * 0.8 + i), y, 2.6, 2.6, '#fff0b8'); }).join('') : '';
  const w = d.achter + (aan ? D2.spot(1180, -200, 1180, 846, 230) : '') + g(Q.uniformOpStoel(), { x: 1180, y: 850, s: 0.74 }) + stof + d.doek + d.boog + d.voor + (aan ? '' : rect(-900, -900, 3800, 3000, '#05030a', 0.72));
  return cam(w, sl(t, [[M.podium, 1.02], [M.toga, 1.5]]), sl(t, [[M.podium, 960], [M.toga, 1050]]), sl(t, [[M.podium, 540], [M.toga, 605]]));
}
const E83 = D.decorE({ gordijn: 'rood', licht: 0.3, bordje: '' });
const DS = 1.35, doosOpen = (inhoud) => p([[-130, -104], [-104, -134], [156, -134], [130, -104]], '#2a1810', 6) + g(inhoud, { x: 10, y: -98 }) + p([[-130, 0], [-130, -104], [130, -104], [130, 0]], '#b8864c', 7) + f([[70, -101], [127, -101], [127, -3], [50, -3]], '#8a5e30') + f([[130, 0], [130, -104], [156, -134], [156, -30]], '#6d4824') + line([[130, 0], [156, -30], [156, -134], [130, -104]], 6);
const DEKSEL = p([[-138, 0], [-110, -32], [164, -32], [138, 0], [138, 20], [-138, 20]], '#c89a5c', 6) + f([[80, 2], [135, 2], [135, 17], [70, 17]], '#8a5e30');
function toga(t) {
  const erin = smooth(prog(t, M.toga + 0.15, M.stempel)), uit = smooth(prog(t, M.stempel + 0.1, M.stempel + 0.65)), dek = smooth(prog(t, M.deksel - 0.75, M.deksel)), dekuit = smooth(prog(t, M.deksel + 0.05, M.deksel + 0.5));
  const arm = uit < 1 ? g(P.losseArm({ wie: 'secretaris', van: 292, knik: 1, hand: uit > 0 ? 'open' : 'greep' }), { x: 90 * uit, y: lerp(-250, 0, erin) - 560 * uit, s: 0.95 }) : '';
  const stempel = g(V.stempel({ tekst: 'STOP' }), { y: lerp(-250, 0, erin), s: 0.72 });
  const deksel = dek > 0 ? g(DEKSEL + (dekuit < 1 ? g(P.losseArm({ wie: 'secretaris', van: 350, knik: -1, hand: 'plat' }), { x: 130 + 700 * dekuit, y: -30 - 40 * dekuit, s: 0.95 }) : ''), { x: 760 * (1 - dek), y: -104 - 130 * (1 - dek) }) : '';
  const tafel = p([[960, 730], [1700, 730], [1730, 768], [930, 768]], '#8a4f2f', 7) + p([[960, 768], [1700, 768], [1690, 812], [970, 812]], '#4d2819', 6) + [990, 1640].map((x) => p([[x, 812], [x + 40, 812], [x + 32, 1000], [x + 8, 1000]], '#6b3a24', 6)).join('');
  const staander = line([[520, 205], [520, 960]], 26) + line([[520, 205], [520, 960]], 13, '#6b3a24') + p([[430, 975], [450, 940], [590, 940], [610, 975]], '#6b3a24', 6) + ell(520, 196, 16, 16, V.K.goud, 5) + line([[520, 236], [566, 244]], 20) + line([[520, 236], [566, 244]], 9, V.K.goud);
  const w = E83.achter + f([[300, -300], [760, -300], [1180, 1100], [300, 1100]], '#ffe2a6', 0.1) + staander + g(Q.togaAanHaak(), { x: 566, y: 262, s: 0.88, r: 0.7 * Math.sin(t * 1.1) }) + tafel + g(doosOpen(stempel + arm) + deksel, { x: 1310, y: 752, s: DS });
  return cam(w, sl(t, [[M.toga, 1.08], [M.handen, 1.2]]), sl(t, [[M.toga, 900], [M.handen, 960]]), 560);
}
const E83B = D.decorE({ gordijn: 'rood', licht: 0.55, bordje: '' });
function handen(t) { // eenparig: alle handen tegelijk, tegenover een lege rechterstoel
  const k = sl(t, [[M.stem, 0], [M.stem + 0.55, 1], [M.zakt, 1], [M.zakt + 0.9, 0]]), wieg = (q) => 4 * Math.sin(t * 1.3 + q);
  const leeg = p([[850, 560], [850, 300], [890, 250], [1030, 250], [1070, 300], [1070, 560]], '#6b3a24', 8) + p([[880, 560], [880, 318], [908, 284], [1012, 284], [1040, 318], [1040, 560]], '#7a2230', 6) + f([[975, 287], [1010, 287], [1037, 319], [1037, 556], [990, 556]], '#4d1420');
  const w = cam(E83B.achter + leeg + E83B.balie, sl(t, [[M.handen, 1.22], [M.nu, 1.05]]), 960, sl(t, [[M.handen, 500], [M.nu, 530]]));
  return w + g(V2.handenrij({ n: 15, stap: 168, k, h: 640, kleuren: ['grijs', 'zwart', 'paars', 'bruin'] }), { x: -40 + wieg(0), y: 905, s: 0.82 }) + rect(-20, -20, 1960, 1120, '#14060f', 0.28) + g(V2.handenrij({ n: 12, stap: 168, k, h: 460 }), { x: 38 + wieg(2), y: 1010, s: 1 });
}

// ==================== Scène 84: Belden Hill, nu ====================
const vogel = (x, y, q, t) => { const v = 9 * Math.sin(t * 9); return line([[x - 20 * q, y - v * q], [x, y], [x + 20 * q, y - v * q]], 4, '#2f4a5a'); };
function heuvel(t) { // precies hetzelfde kader als de botsing in scène 49
  const s = 0.5, x = 620 + 400 * (t - M.nu), d = D2.decorH({ moment: 'nu', t });
  const trein = x - 860 < 1800 ? [1, 0].map((i) => g(V2.containerwagon({ i: i + 1, rij: x / s }), { x: x - (820 + i * 600) * s, y: 905, s })).join('') + g(V2.dieselloc({ rij: x / s }), { x, y: 905, s }) : '';
  const vogels = [0, 1, 2].map((i) => vogel(700 + (t - M.nu) * 62 + i * 58, 250 - i * 26 + 10 * Math.sin(t + i), 1 - i * 0.12, t + i * 0.3)).join('');
  return cam(d.achter + vogels + d.spoor + trein + d.mond + d.rots + d.voor, 1, 960, 540);
}
function kikker(t) {
  const d = D2.decorRail({ moment: 'dag', t }), q = prog(t, M.sprong, M.sprong + 0.5), zak = bult(t, M.sprong - 0.28, M.sprong + 0.02), keel = Math.max(bult(t, M.kwaak - 0.05, M.kwaak + 0.16), bult(t, M.kwaak + 0.14, M.kwaak + 0.5), 0.18 * Math.max(0, Math.sin(t * 5)) * (t < 70.6 ? 1 : 0));
  const gl = 1500 * easeOut(prog(t, M.licht, M.zwart)), glans = t > M.licht ? f([[2100 - gl, 690], [2420, 690], [2420, 706], [2070 - gl, 706]], '#fff6c8', 0.9) : '', tril = t > M.licht ? 1.6 * Math.sin(t * 70) * prog(t, M.licht, M.sprong) : 0;
  const K = q <= 0 ? g(V2.kikker({ keel, blink: T.knipper(t, 69.8, 70.55, 71.75), kijk: t > M.licht + 0.1 ? 1.4 : 0 }), { x: 900, y: 690 + tril, s: 1.5, sy: 1 - 0.2 * zak, sx: 1 + 0.06 * zak }) : q < 1 ? g(V2.kikker({ houding: 'sprong' }), { x: lerp(960, 1560, q), y: 610 - 330 * Math.sin(q * Math.PI * 0.72) + 760 * q ** 3, s: 1.5, r: lerp(-18, 62, q) }) : '';
  return cam(d.achter + glans + K + d.voor, sl(t, [[M.kikker, 1.02], [M.kwaak, 1.22], [M.zwart, 1.24]]), sl(t, [[M.kikker, 960], [M.zwart, 975]]), sl(t, [[M.kikker, 560], [M.kwaak, 600]]), { dy: tril });
}

const SHOTS = [[M.rekening, scene80], [M.bestuur, kosten], [M.alleen, zak], [M.tel, rechthangen], [M.podium, scene82], [M.toga, podium], [M.handen, toga], [M.nu, handen], [M.kikker, heuvel], [M.zwart, kikker]];
export const frame = (t) => t >= M.zwart ? kader(rect(-20, -20, 1960, 1120, '#000000'), '', FORMAAT) : kader(D2.veilig(SHOTS.find(([eind]) => t < eind)[1](t) + D.VIGNET + T.hoofdstuktitel(t, 22, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
