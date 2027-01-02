// Hoofdstuk 13: MIDDAY. Scène 35 de tafel met de lege stoel (0 - 14.55), 36 de spiegel (14.55 - 20.6), 37 de hoek (20.6 - 33.9), 38 bloemen (33.9 - eind).
// Het ernstigste hoofdstuk: geen grap. Holly alleen op de rug, rustig lopend. Van de daad zien we niets: de klok, en de secondewijzer die stilstaat.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[12];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  viltje: 3.3, rond: 5.55, draai: 10.95, leeg: 13.15, spiegel: 14.55, wang: 15.5, snor: 16.1, gezicht: 16.75, bril: 19.5,
  rijdt: 20.6, straat: 24.75, klok: 27.75, staat: 29.0, weg: 31.45, bloemen: 33.9,
};

// ==================== Scène 35: de tafel. Het eindkader komt terug in hoofdstuk 24 (scène 71) ====================
// Vast kader: stoel 0 (leeg) achteraan in het midden, daarna met de klok mee Bokun, Shannon, Kelly, Coonan
export const TAFEL_KADER = { draai: 0, z: 1.42, cx: 960, cy: 570 };
export const TAFEL_GASTEN = [null, P.bokun, P.shannon, P.kelly, P.coonan];
const mengK = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
// licht: per gast 0..1, hoe fel zijn lichtrand is
export function tafelschimmen(t, { draai = 0, licht = [0, 0, 0, 0, 0], lamp = 1, leegK = 0, viltje = true } = {}) {
  const gasten = TAFEL_GASTEN.map((wie, i) => wie && ((q) => Q.schim(wie({ houding: 'zit', zitH: 290, ...q, l: [-118, -372], r: [118, -372], leun: Math.sin(t * 0.7 + i * 2) * 1.2, ky: Math.sin(t * 1.3 + i * 1.7) * 3, kr: Math.sin(t * 0.9 + i * 2.3) * 2.2 }), { kleur: mengK('#120c1e', '#2a1e34', licht[i]), rand: mengK('#6d4a4a', '#ffd890', licht[i]), dx: -7, dy: -6 })));
  const d = D2.decorTafel({ draai, gasten, lamp, leeg: 0, leegK, viltje });
  // de lichtkegel hoort achter wie met de rug naar ons zit; op de lege stoel valt een eigen bundel
  const e = d.plek(0), bundel = leegK > 0 ? f([[925, 90], [995, 90], [e.x + 190, e.y + 10], [e.x - 190, e.y + 10]], '#ffe9a8', 0.1 * leegK) : '';
  return d.achter + d.lamp + bundel + d.voor;
}
function tafelA(t) { return cam(tafelschimmen(t, { draai: lerp(-300, -272, prog(t, 0, M.viltje)) }), 1.04 + t * 0.03, 960, 560 + t * 6); }
// Van boven: één hand schuift het viltje het licht in
function viltje(t) {
  const u = t - M.viltje, k = smooth(prog(u, 0.3, 1.25)), weg = easeIn(prog(u, 1.55, 2.25)), x = lerp(1340, 960, k), y = lerp(330, 560, k), hx = x + 108 + weg * 430, hy = y - 66 - weg * 300;
  let s = rect(-200, -200, 2320, 1480, '#3a211b') + p(V.veelhoek(960, 560, 1120, 26), '#64341f', 12) + D.gloed(960, 540, 1000, 'warm', 0.9) + f(V.veelhoek(960, 560, 560, 24), '#a8643a', 0.85) + f(V.veelhoek(950, 550, 380, 22), '#c98a52', 0.9) + [[420, 250, 380], [1180, 860, 420], [300, 700, 300], [820, 180, 300], [700, 960, 260]].map(([X, Y, B]) => line([[X, Y], [X + B, Y + 8]], 6, '#7c4528')).join('');
  s += f(V.veelhoek(x + 16, y + 20, 176, 20), INK, 0.4) + g(P.dun(V2.bierviltje({ r: lerp(38, -6, k) }), 0.7), { x, y, s: 2.15 }) + V2.tint(g(P.losseArm({ wie: 'coonan', van: 308, hand: 'plat', knik: -1, lijn: 0.6 }), { x: hx, y: hy, s: 2.1 }), '#8f7a8c', 0.75);
  return cam(s, 1.02 + u * 0.05, 960, 550);
}
// Coonan zit met zijn rug naar ons toe, de drie anderen onder de lamp. Wie genoemd wordt, vangt even licht
function rond(t) {
  const aan = (a, b) => smooth(prog(t, a, a + 0.25)) * (1 - 0.72 * smooth(prog(t, b, b + 0.35))), uit = 1 - smooth(prog(t, M.draai, M.draai + 0.6));
  const draai = sl(t, [[M.rond, -196], [8.5, -146], [M.draai, -144], [M.leeg, 0]]), leegK = smooth(prog(t, 11.9, M.leeg)), K = TAFEL_KADER;
  const svg = tafelschimmen(t, { draai, licht: [0, aan(10.1, 10.9) * uit, aan(9.35, 10.1) * uit, aan(8.72, 9.35) * uit, 0], leegK, lamp: lerp(1, 0.6, leegK) });
  return cam(svg, sl(t, [[M.rond, 1.08], [8.5, 1.14], [M.draai, 1.17], [M.leeg, K.z], [M.spiegel, K.z + 0.03]]), K.cx, sl(t, [[M.rond, 560], [8.5, 585], [M.leeg, K.cy], [M.spiegel, K.cy]]));
}

// ==================== Scène 36: terug bij de spiegel. Dezelfde shots als s1b, s1f, s1g en s1h in h1.mjs ====================
const spiegelbeeld = (t, kop, extra = '') => g(P.bokunGroot({ blink: T.knippert(t, 2), ...kop }), { y: 300, s: 0.86 }) + extra;
function pruik(t) { // s1b: de pruik wordt met twee handen rechtgetrokken
  const u = t - M.spiegel + 0.35, r = sl(u, [[0, -9], [0.45, -9], [0.6, 5, 'snel'], [0.95, 5], [1.08, -3, 'snel'], [1.35, -3]]), H1 = [-235, -130 + r * 3], H2 = [235, -150 - r * 3];
  const d = D.decorK({ spiegel: spiegelbeeld(t, { pruik: true, pruikR: r, duister: 1, kr: r * 0.12, blink: 0 }, g(P.losseArm({ lijn: 0.6, van: 150, hand: 'greep' }), { x: H1[0], y: H1[1], s: 2 }) + g(P.losseArm({ lijn: 0.6, van: 35, hand: 'greep' }), { x: H2[0], y: H2[1], s: 2 })) });
  return cam(d.achter + d.tafel, 1.3 + u * 0.045, 960, 366 + u * 4);
}
function wang(t) { // s1f: de wijnvlek verdwijnt
  const u = (t - M.wang) * 1.5 + 0.65, slag = [0.35, 0.8, 1.25, 1.7], dep = Math.max(...slag.map((a) => hob(u, a - 0.14, a + 0.14))), klaar = slag.reduce((s, a) => s + easeOut(prog(u, a, a + 0.16)) / 4, 0);
  const d = D.decorK({ spiegel: spiegelbeeld(t, { pruik: true, duister: 0.79, wijnvlek: 1 - klaar, kr: -2 + dep * 1.2, mond: -0.3, blink: 0 }, g(P.losseArm({ lijn: 0.6, van: 48, hand: 'greep', vast: V.spons() }), { x: 176 - dep * 16, y: lerp(168, 42, klaar) - dep * 8, s: 1.8 })) });
  return cam(d.achter + d.tafel, 1.95 + u * 0.08, 1030, 478);
}
function snor(t) { // s1g: de tweede helft van de snor
  const u = t - M.snor + 0.95, k2 = prog(u, 1.0, 1.4), [x, y] = sl(u, [[0.95, [-92 * 0.86, 300 - 112 * 0.86]], [1.4, [-22 * 0.86, 300 - 140 * 0.86]], [1.6, [-22 * 0.86, 300 - 140 * 0.86]]]);
  const d = D.decorK({ spiegel: spiegelbeeld(t, { pruik: true, duister: 0.79, wijnvlek: 0, snorK: (1 + k2) / 2, mond: -0.2, blink: 0 }, g(V.potlood({ kleur: 'bruin' }), { x, y, s: 1.5, r: 62 }) + g(P.losseArm({ lijn: 0.6, van: 40, hand: 'schrijf' }), { x: x + 174, y: y + 10, s: 1.9 })) });
  return cam(d.achter + d.tafel, 2.25 + u * 0.06, 985, 530);
}
// Nu wel: hij komt uit de schaduw en we zien het hele gezicht van Billy Bokun. Dan gaat de zonnebril op
function gezicht(t) {
  const uit = easeOut(prog(t, 17.25, 17.95)), br = easeOut(prog(t, M.bril, M.bril + 0.3)), ver = sl(t, [[18.95, 1], [19.35, 0], [M.bril + 0.34, 0], [20.25, 1]]);
  const hx = 250 + ver * 330, hy = lerp(-370, -2, br) + ver * (t > M.bril + 0.3 ? 330 : -60);
  const kop = { pruik: true, duister: 0.79 * (1 - uit), wijnvlek: 0, snorK: 1, kr: sl(t, [[17.0, 3], [17.9, 0], [19.3, 0]]), look: sl(t, [[17.9, 0.5], [18.35, 0.5], [18.5, 0, 'snel']]), lookY: sl(t, [[17.2, 1], [17.8, 0.1]]), brow: -0.25, mond: -0.35, blink: T.knipper(t, 18.42, 19.25), bril: br };
  const armen = t > 18.95 && t < 20.25 ? [-1, 1].map((z) => g(P.losseArm({ lijn: 0.6, van: z < 0 ? 140 : 40, hand: 'greep', knik: z }), { x: z * hx, y: hy, s: 1.9 })).join('') : '';
  const d = D.decorK({ kaal: true, dingen: ['pruik', 'hoed', 'schmink', 'kwast', 'potlood', ...(t < 19.0 ? ['bril'] : [])], spiegel: spiegelbeeld(t, kop, armen) });
  return cam(d.achter + d.tafel + d.dingen, sl(t, [[M.gezicht, 1.5], [18.2, 1.3], [M.rijdt, 1.4]]), 960, sl(t, [[M.gezicht, 420], [18.2, 400], [M.rijdt, 385]]));
}

// ==================== Scène 37: de hoek ====================
const auto = ({ x, t, kijk = 0.8 }) => g(V.auto({ rol: ((x - 560) / 55) * 57.3, bestuurder: g(P.shannon({ draai: 0.6, benen: false, kop: { look: kijk, blink: T.knippert(t, 5) } }), { y: 302, s: 0.34 }) }) + `<svg x="-176" y="-245" width="170" height="76" viewBox="-176 -245 170 76">${g(Q.schim(P.bokunVermomd({ benen: false }), { kleur: '#0d1220', rand: '#7f97b0' }), { x: -96, y: 185, s: 0.41 })}</svg>`, { x, y: 1000, s: 1.1 });
const HB = [430, 440, 460, 490, 440, 360];
const loper = (i, x0, v, u, { y = 838, s = 0.33, e = {} } = {}) => { const x = x0 + v * u; return g(P.buurt(i, { houding: 'loop', draai: v > 0 ? 0.8 : -0.8, fase: Math.abs(v * u) / (P.STAP * (HB[i] / 430) * s) + i * 0.3, ...e }), { x, y, s }); };
const menigte = (u) => loper(1, 120, 66, u) + loper(3, 1000, -70, u) + loper(2, -80, 78, u) + loper(0, 620, -58, u) + loper(4, 380, 60, u) + loper(5, 860, -52, u) + loper(0, 1760, -62, u, { e: { jas: 'groen', hoed: undefined } }) + loper(4, 1980, -74, u);
function rijdt(t) { // Mee met de auto, tot hij bij het straatbord stopt
  const u = t - M.rijdt, x = t < 22.4 ? -600 + (t - M.rijdt) * 450 : lerp(210, 560, easeOut(prog(t, 22.4, 24.2))), d = D.decorA({ stoom: 1, t, klok: [12, 0, (t - 20) % 60] });
  return cam(d.achter + menigte(u) + auto({ x, t, kijk: sl(t, [[22.6, 0.8], [22.8, -0.5, 'snel'], [23.3, -0.5], [23.5, 0.8, 'snel']]) }) + d.voor, sl(t, [[M.rijdt, 1.62], [22.0, 1.5], [24.1, 1.12], [M.straat, 1.13]]), sl(t, [[M.rijdt, 560], [22.0, 620], [24.1, 890], [M.straat, 900]]), sl(t, [[M.rijdt, 720], [24.1, 590], [M.straat, 590]]));
}
function straat(t) { // Michael Holly steekt over en loopt van ons weg, tussen de mensen. Daarna omhoog, naar de klok
  const u = t - M.straat, d = D.decorA({ stoom: 1, t, klok: [12, 0, (t - 20) % 60] }), k = prog(u, -0.3, 3.9), til = smooth(prog(t, 26.95, M.klok + 0.45));
  const lijf = g(Q.holly({ houding: 'loop', draai: -0.5, fase: u * 0.92 + 0.2 }), { x: lerp(1215, 1010, k), y: lerp(985, 836, k), s: lerp(0.45, 0.33, k) });
  const vz = loper(3, 640, -150, u, { y: 1215, s: 0.62 }) + loper(1, 1480, 165, u, { y: 1230, s: 0.64 });
  return cam(d.achter + menigte(u + 4.1) + lijf + d.voor + (til < 0.6 ? vz : ''), lerp(1.55 + u * 0.05, 2.7, til), lerp(1060 - u * 25, 610, til), lerp(745, 215, til));
}
function klok(t) { // Het moment zelf: alleen de klok. De secondewijzer staat stil en de kleur trekt weg
  const sec = Math.min(t, M.staat) - 20, k = smooth(prog(t, M.staat, M.staat + 0.7)) * 0.75, d = D.decorA({ klok: [12, 0, sec] }), q = Math.min(t, M.staat + 0.7) - M.klok - 0.45;
  return V2.ontkleur(cam(d.achter, 2.7 + Math.max(0, q) * 0.12, 610, 215), k);
}
function weg(t) { // De auto rijdt weg. Drie mensen staan stil en kijken dezelfde kant op, buiten beeld
  const x = sl(t, [[M.weg, 560], [31.65, 560], [33.2, 1950]]), d = D.decorA({ klok: [12, 0, 9 + t - M.weg] }), kk = smooth(prog(t, 32.0, 32.5));
  const sta = (i, X) => g(P.buurt(i, { draai: lerp(0.2, 0.6, kk), kop: { look: 0.9, brow: -0.7, blink: T.knippert(t, i) } }), { x: X, y: 838, s: 0.33 });
  return V2.ontkleur(cam(d.achter + sta(4, 250) + sta(0, 395) + sta(5, 820) + auto({ x, t }) + d.voor, 1.75 + (t - M.weg) * 0.02, 440, 700), 0.75);
}

// ==================== Scène 38: dezelfde hoek, leeg ====================
// Zelfde paal en plek als D2.paalbloemen, maar de boeketten staan rechtop tegen de paal: plat lijken ze van dichtbij op een papieren bootje
const paal = () => g(D.lantaarn({ dir: -1, h: 640 }) + f(V.veelhoek(-6, 2, 96, 14, 0, 12), INK, 0.3) + g(V2.bloemen({ n: 7 }), { x: -16, y: -76, r: -74 }) + g(V2.bloemen({ n: 5 }), { x: 96, y: -4, s: 0.78 }), D2.PAAL_NU);
function bloemen(t) {
  const u = t - M.bloemen, d = D.decorA({ licht: 'grijs', t, klok: [7, 20] }), k = smooth(prog(u, 0.6, 7.2)), v = prog(t, 38.3, 40.2);
  const blad = t > 38.3 ? g(p([[0, -4], [-9, -14], [0, -24], [9, -14]], '#fff4dc', 2.5), { x: 262 - v * 54 + Math.sin(v * 9) * 8, y: lerp(806, 852, v), r: 70 * Math.sin(v * 8) * (1 - v) + 80 * v, s: 0.8, sy: lerp(1, 0.55, v) }) : '';
  return cam(d.achter + paal() + blad + d.voor, lerp(1.1, 2.3, k), lerp(700, 330, k), lerp(590, 735, k));
}

const SHOTS = [[M.viltje, tafelA], [M.rond, viltje], [M.spiegel, rond], [M.wang, pruik], [M.snor, wang], [M.gezicht, snor], [M.rijdt, gezicht], [M.straat, rijdt], [M.klok + 0.45, straat], [M.weg, klok], [M.bloemen, weg], [Infinity, bloemen]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
