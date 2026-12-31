// Hoofdstuk 10: THE THIRD LOCOMOTIVE. Scène 36-39, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeOut, backOut, text, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import { tweeBazen } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[9];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// Momenten die ook het geluid gebruikt
export const M = {
  deur: 2.75, erf: 3.65, plak: [4.15, 5.4, 6.65], mis: 7.95, borst: 8.35,
  helling: 8.97, rol: 10.4, spring: [11.75, 12.3], vuur: 13.85, strijk: 14.2, vlam: 14.85, stoom: 15.55, stoot: [15.65, 16.2, 16.62, 16.96, 17.24, 17.48, 17.7, 17.9, 18.1], hijg: 18.1,
  klim: 19.0, op: 19.75, weg: 20.15, jacht: 20.6, prooi: 21.5, wissel: 22.35, langs: [22.5, 23.75], om: 24.2, bocht: 24.9, eind: 27.0, stil: 28.05, wei: 28.5, hap: 29.05, scheur: 29.55, loei: 30.2,
  sein: 30.92, tik: [31.2, 31.38, 31.75, 31.92, 32.1], vonk: 32.3, draad: 32.95, arm: [33.35, 34.0, 34.72], perron: 35.4, vertrek: 37.35, teken: 38.0,
  kaart: 39.5, rood: 40.3, groen: 41.65, rij: 42.95, tweeluik: 45.25, slot: 46.8,
};

// ==================== Losse stukken uit decor F, zodat het erf langer kan zijn ====================
const F0 = D.decorF({ moment: 'dag', klok: [2, 0] }), FA = F0.achter;
const plek = (i) => { if (i < 0) throw new Error('stuk van decor F niet gevonden'); return i; };
const iW = plek(FA.indexOf(p([[-260, 790], [-260, 330], [40, 200], [340, 330], [340, 790]], '#9a4a36', 8)));
const iT = plek(FA.indexOf(p([[1782 - 70.2, 800], [1800 - 70.2, 800], [1798 - 52, 480], [1784 - 52, 480]], '#5f3f28', 5)));
const iS = plek(FA.indexOf(p([[640, 790], [640, 470], [1260, 470], [1260, 790]], '#d9b77c', 8)));
const iP = plek(FA.search(/<(polygon points="-500,790|rect x="-500" y="790")/));
const LUCHT = FA.slice(0, iW), WERKPLAATS = FA.slice(iW, iT), WATER = FA.slice(iT, iS), STATION = FA.slice(iS, iP), PERRON = FA.slice(iP);
// Het erf: x = wereldverschuiving (links in beeld). De heuvels schuiven langzaam mee
function erf(x) {
  const tegel = (svg, stap) => { const n = Math.floor(x / stap); return [n, n + 1].map((i) => g(svg, { x: i * stap - x })).join(''); };
  return { achter: g(LUCHT, { x: -x * 0.07 }) + g(STATION + WATER + WERKPLAATS, { x: -x }) + (x > 2400 ? g(WERKPLAATS, { x: 4990 - x }) + g(WATER, { x: 2150 - x }) : '') + tegel(PERRON, 2590), spoor: tegel(F0.spoor, 2590), voor: tegel(F0.voor, 1900) };
}

// ==================== De sheriff met kwast en emmer ====================
const VEL = V.vel({ tekst: 'SEIZED' });
const blad = (x, y, s, r = 0) => g(VEL, { x, y, s, r });
// Hand met kwast rond moment T0; het vel plakt aan de kwast tot de klap. d = richting
function plakt(t, T0, d, raak) {
  const haal = sl(t, [[T0 - 0.42, 0], [T0 - 0.14, 1], [T0, 2, 'snel']]), na = t - T0, veeg = na > 0 && na < 0.42 ? Math.sin(na * 15) * 46 : 0;
  const rust = [d * 150, -520], terug = [d * 70, -760], h = haal < 1 ? mix(rust, terug, haal) : mix(terug, raak, haal - 1);
  const weg = sl(t, [[T0 + 0.42, 0], [T0 + 0.6, 1]]), hand = mix([h[0], h[1] + veeg], rust, weg);
  return { hand, kwast: (na < 0 ? g(VEL, { x: d * 96, y: -6, s: 0.62, r: d * (haal < 1 ? -24 * haal : -24 + 24 * (haal - 1)) }) : '') + g(V2.kwast(), { x: d * 34, r: d * -82, s: 0.95 }) };
}
const EMMER = g(V2.emmer(), { y: 128, s: 0.9 });
const sheriffPlak = (t, k, d, extra = {}) => Q.sheriff({ papieren: true, draai: d * 0.6, adem: Math.sin(t * 2), ...(d > 0 ? { l: [-128, -420], vastL: EMMER, r: k.hand, handR: 'greep', vastR: k.kwast } : { r: [128, -420], handR: 'greep', vastR: EMMER, l: k.hand, handL: 'greep', vastL: k.kwast, buigL: undefined }), ...extra });

// ==================== Scène 36: vier vellen ====================
function deur(t) { // twee uur: hij loopt de deur voorbij, draait zich om en plakt
  const s = 0.42, e = erf(0), aan = clamp(t / 1.95), x = lerp(560, 1188, aan), loopt = t < 1.95, k = plakt(t, M.deur, -1, [-296, -520]);
  const wie = loopt ? sheriffPlak(t, plakt(0, 99, 1, [0, 0]), 1, { houding: 'loop', fase: (628 * aan) / (380 * s * (470 / 430)), kop: { look: 0.6, brow: 0.5 } }) : sheriffPlak(t, k, -1, { leun: -5 * bult(t, M.deur - 0.1, M.deur + 0.4), kop: { look: -0.8, brow: 0.8, mond: t > 3.2 ? 0.5 : -0.6, blink: T.knipper(t, 2.1, 3.3) } });
  return cam(e.achter + (t >= M.deur ? blad(972, 632, 0.62, -3) : '') + g(wie, { x, y: 800, s }) + e.spoor + e.voor, sl(t, [[0, 1.35], [2.2, 1.55], [M.erf, 1.72]]), sl(t, [[0, 940], [M.erf, 1030]]), sl(t, [[0, 590], [M.erf, 575]]), stoot(t, M.deur, 7));
}
const STOP = [1975, 2795, 3765, 4760], LX = [2920, 3890], ES = 0.62;
const RAAK = [[2160, 850, 0.72], [LX[0] + 50, 700, 0.66], [LX[1] + 50, 700, 0.66]];
function rij(t) { // kruiwagen, locomotief een, locomotief twee, en dan niets meer
  const T4 = [...M.plak, M.mis], i = T4.findIndex((m) => t < m + 0.45), n = i < 0 ? 3 : i, x = n === 0 ? STOP[0] - 620 * (1 - easeOut(prog(t, M.erf - 0.1, M.plak[0] - 0.15))) : lerp(STOP[n - 1], STOP[n], smooth(prog(t, T4[n - 1] + 0.45, T4[n] - 0.12)));
  const rent = n === 0 ? t < M.plak[0] - 0.18 : t > T4[n - 1] + 0.47 && t < T4[n] - 0.14, y = 1000, na = t - M.mis;
  const raak = n < 3 ? [(RAAK[n][0] - 46 - STOP[n]) / ES, (RAAK[n][1] - y) / ES] : [300, -560], k = plakt(t, T4[n], 1, raak);
  let extra = { kop: { look: 0.7, brow: 0.8, mond: -0.3, blink: T.knippert(t, 2) } };
  if (rent) extra = { ...extra, houding: 'ren', fase: x / (761 * ES * (470 / 430)) };
  let vlieg = '';
  if (n === 3 && na > 0) { // de klap gaat door de lucht; het vel komt terug
    const wankel = Math.exp(-na * 4) * Math.sin(na * 11), op = t > M.borst, u = prog(t, M.mis, M.borst), zoekt = t > 8.6;
    extra = { leun: 16 * Math.exp(-na * 3) * Math.cos(na * 7), r: op ? [150, -470] : [lerp(306, 200, u), lerp(-560, -430, u)], tussen: op ? g(VEL, { x: 22, y: -640, s: 0.92, r: 7 + wankel * 8 }) : '', kop: { look: op ? 0 : 0.8, lookY: op && !zoekt ? 1 : 0, wide: op ? 0.3 : 0.9, liftL: zoekt ? 1 : 0, mond: -0.8, blink: T.knipper(t, 8.62, 8.78) } };
    k.kwast = g(V2.kwast(), { x: 34, r: -82 + 40 * u, s: 0.95 });
    if (!op) vlieg = blad(lerp(STOP[3] + 270, STOP[3] + 20, u), 620 - 190 * Math.sin(u * Math.PI), 0.6, 360 * u);
  }
  const cx = sl(t, [[M.erf, 1750], [M.plak[0], 2080], [M.plak[0] + 0.4, 2110], [M.plak[1], 2930], [M.plak[1] + 0.4, 2960], [M.plak[2], 3900], [M.plak[2] + 0.4, 3940], [M.mis - 0.2, 4860], [M.helling, 4900]]), X = cx - 960, e = erf(X), W = (svg) => g(svg, { x: -X });
  const locs = LX.map((lx, j) => g(D.locomotief({ kleur: 'groen' }), { x: lx, y: 905, s: 0.66 }) + (t >= M.plak[j + 1] ? blad(...RAAK[j + 1], j ? 3 : -4) : '')).join('');
  const sporen = [[4640, 1], [5120, -1]].map(([a, d]) => p([[a, 905], [a + d * 46, 905], [a + d * 46, 870]], '#8a5a38', 5)).join('') + ell(4900, 942, 90, 9, INK) + [[4800, 955], [4990, 950], [5030, 962]].map(([a, b], j) => g(V.kool(j), { x: a, y: b, s: 0.24 })).join('');
  const w = e.achter + e.spoor + W(locs + sporen) + e.voor + W(g(V2.kruiwagen(), { x: 2170, y: 990, s: 1.15 }) + (t >= M.plak[0] ? blad(...RAAK[0], 5) : '') + g(sheriffPlak(t, k, 1, extra), { x, y, s: ES }) + vlieg);
  const klap = M.plak.find((m) => t >= m && t < m + 0.4);
  return cam(w, sl(t, [[M.mis, 1.14], [M.helling, 1.3]]), 960, sl(t, [[M.mis, 655], [M.helling, 660]]), klap ? stoot(t, klap, 7) : {});
}

// ==================== Scène 37: de helling ====================
const hoofd = (o = {}) => g(Q.machinist({ kant: 'groen', ...o }), { x: -262, y: -3, s: 0.42 });
const HEL = D2.decorHelling(), OUDSTATION = g(D2.station({ naam: 'BINGHAMTON', licht: 0, moment: 'dag' }), { x: 130, y: 468, s: 0.8 });
// hetzelfde gele station als op het erf
const HELLING = HEL.achter.replace(OUDSTATION, () => g(STATION, { x: 130 - 950 * 0.62, y: 408 - 790 * 0.62, s: 0.62 }) + p([[-140, 426], [360, 426], [360, 520], [-140, 440]], '#5f3f28', 6) + p([[-160, 408], [380, 408], [380, 428], [-160, 428]], '#a8794e', 6));
if (HELLING === HEL.achter) console.error('LET OP: station op de helling niet vervangen');
const HS = 0.45, MS = 0.2, hx = (t) => (t < M.rol ? 440 + 34 * (t - M.helling) ** 1.6 : 502 + 1050 * ((t - M.rol) / 3.45) ** 1.55);
const opHelling = (svg, x, dy, s) => g(svg, { x, y: D2.hellingY(x) + dy, s });
const loc3 = (x, o) => g(D.locomotief({ kleur: 'groen', rij: x / HS, ...o }), { x, y: D2.hellingY(x), s: HS, r: x < 1420 ? 12 : lerp(12, 4, clamp((x - 1420) / 200)) });
function duwen(t) { // op hun tenen, zachtjes duwen
  const x = hx(t), a = x - 415, sst = sl(t, [[9.35, 0], [9.6, 1, 'snel'], [10.15, 1], [10.35, 0]]);
  const duwer = Q.machinist({ kant: 'groen', houding: 'duw', draai: 0.8, fase: x / (233 * MS), kop: { look: 0.6, knijp: 0.8, brow: 0.6 } });
  const stil = Q.ramseyMan(2, { houding: 'sluip', draai: 0.8, fase: x / (293 * MS), ...(sst > 0.05 ? { r: mix([150, -520], [34, -800], sst), handR: 'wijs', hrR: -84, voorR: true } : {}), kop: { look: sst > 0.5 ? -0.8 : 0.6, wide: 0.4, brow: -0.3, blink: T.knipper(t, 9.8) } });
  return cam(HELLING + opHelling(duwer, a, 10, MS) + loc3(x) + HEL.voor + opHelling(stil, a + 150, 62, MS * 1.08), sl(t, [[M.helling, 2.25], [M.rol, 2.05]]), x - 210, D2.hellingY(x - 210) - 62);
}
function rollen(t) { // ernaast lopen, opspringen, zwaaien naar boven
  const x = hx(t), y = D2.hellingY(x), zw = Math.sin(t * 13), [u1, u2] = M.spring.map((m) => prog(t, m, m + 0.36)), zit1 = u1 >= 1, zit2 = u2 >= 1;
  const naast = (maak, dx, u, tx, ty) => { const X = x + dx, [a, b] = mix([X, D2.hellingY(X) + 60], [x + tx, y + ty], smooth(u)); return g(maak(u > 0 ? { houding: 'spring', draai: 0.8, kop: { wide: 0.7, look: 0.7 } } : { houding: t < 11.3 ? 'loop' : 'ren', draai: 0.8, fase: x / ((t < 11.3 ? 380 : 761) * MS), kop: { look: 0.7, wide: t > 11.3 ? 0.5 : 0, blink: T.knippert(t, 2) } }), { x: a, y: b - 60 * Math.sin(u * Math.PI), s: MS }); };
  const zwaai = Q.ramseyMan(2, { draai: -0.4, r: [170, -960 + zw * 20], handR: 'open', hrR: zw * 20, l: [-190, -560], kop: { look: -0.8, mond: 1, open: 0.4 } });
  const s = sl(t, [[11.75, 0], [12.5, 1]]), boos = Math.sin(t * 15), sher = s > 0 ? opHelling(Q.sheriff(s < 1 ? { houding: 'ren', draai: 0.8, fase: s * 2.4, kop: { open: 0.4 } } : { draai: 0.6, ...Q.pose('vuist', 'sheriff', { t, zij: 1 }), l: [-180, -560 + boos * 20], handL: 'greep', vastL: g(VEL, { y: 60, s: 0.7 }), kop: { open: 0.5 + 0.3 * boos, brow: 1, look: 0.8 } }), lerp(-60, 330, s), 60, MS * 1.05) : '';
  // man 2 staat na de sprong in de kolen, de machinist kijkt uit het raam
  const loc = (zit1 ? g(g(zwaai, { x: -590, y: -210, s: MS / HS }), { x, y, s: HS, r: 12 }) : '') + loc3(x, { machinist: zit2 ? hoofd({ draai: -0.6, kop: { look: -0.8, mond: 1, blink: T.knipper(t, 13.1) } }) : '' });
  return cam(HELLING + loc + HEL.voor + sher + (zit1 ? '' : naast((o) => Q.ramseyMan(2, o), -290, u1, -262, -86)) + (zit2 ? '' : naast((o) => Q.machinist({ kant: 'groen', ...o }), -120, u2, -130, -70)), sl(t, [[M.rol, 1.7], [12.6, 1.42], [M.vuur, 1.34]]), sl(t, [[M.rol, 480], [12.2, 700], [M.vuur, 1290]]), sl(t, [[M.rol, 500], [12.2, 540], [M.vuur, 660]]));
}
function vuur(t) { // lucifer in de vuurkist
  const aan = clamp((t - M.strijk) * 7), gaat = sl(t, [[14.45, 0], [M.vlam, 1]]), br = easeOut(prog(t, M.vlam, M.vlam + 0.45)), X = 960, Y = 560, strijk = sl(t, [[13.95, 0], [M.strijk, 1, 'snel']]);
  const h = gaat <= 0 ? [lerp(1330, 1210, strijk), lerp(500, 640, strijk)] : mix([1210, 640], [1085, 650], gaat), weg = sl(t, [[M.vlam + 0.1, 0], [15.35, 1, 'snel']]), hand = [h[0] + weg * 420, h[1] - weg * 60];
  const licht = Math.max(aan * 0.5, br), ruis = 0.92 + 0.08 * Math.sin(t * 31);
  const wand = rect(-300, -300, 2520, 1700, '#171826') + p([[300, -200], [1620, -200], [1720, 1300], [200, 1300]], '#33364a', 9) + f([[1230, -196], [1616, -196], [1716, 1296], [1330, 1296]], '#20222f') + Array.from({ length: 9 }, (_, i) => [330, 1590].map((a) => ell(a + (a < 900 ? -8 : 8) * i, -60 + i * 150, 13, 13, '#8f9bb0', 5)).join('')).join('');
  const meters = [[560, 190], [1360, 190]].map(([a, b], i) => { const hk = -3.7 + br * (0.8 + i * 0.3); return ell(a, b, 96, 96, V.K.goud, 8) + ell(a, b, 72, 72, '#f6edd2', 5) + line([[a, b], [a + Math.cos(hk) * 56, b + Math.sin(hk) * 56]], 8, '#c2303c'); }).join('');
  const kist = p([[X - 330, Y - 190], [X - 270, Y - 250], [X + 270, Y - 250], [X + 330, Y - 190], [X + 330, Y + 210], [X - 330, Y + 210]], '#4a5164', 9) + p([[X - 270, Y - 160], [X - 220, Y - 200], [X + 220, Y - 200], [X + 270, Y - 160], [X + 270, Y + 160], [X - 270, Y + 160]], br > 0 ? '#5a1c12' : '#0d0a10', 8);
  const inhoud = (br > 0 ? D.vlammen(X, Y + 150, 470, 330 * br, t, 7) : '') + [-190, -110, -30, 50, 130, 200].map((a, i) => g(V.kool(i), { x: X + a, y: Y + 128 + (i % 2) * 12, s: 0.75 })).join('') + [-90, 20].map((a, i) => { const q = [[X + a - 90, Y + 100 - i * 20], [X + a + 130, Y + 70 + i * 24]]; return line(q, 26) + line(q, 14, '#a8703f'); }).join('');
  const klep = p([[X - 345, Y - 200], [X - 560, Y - 240], [X - 560, Y + 250], [X - 345, Y + 170]], '#5a6278', 9) + f([[X - 400, Y - 190], [X - 349, Y - 194], [X - 349, Y + 166], [X - 400, Y + 185]], '#33364a');
  const w = wand + meters + klep + kist + inhoud + (br > 0 ? D.gloed(X, Y, 760, 'vuur', br * 0.75 * ruis) : '') + (weg < 1 ? g(P.losseArm({ wie: 'groen', van: 12, hand: 'greep', vast: g(V2.lucifer({ aan, t }), { x: -10, y: 6, r: -52, s: 1.5 }) }), { x: hand[0], y: hand[1], s: 1.5 }) : '') + rect(-300, -300, 2520, 1700, '#05040a', 0.5 * (1 - licht));
  return cam(w, sl(t, [[M.vuur, 1.0], [M.vlam, 1.16], [M.stoom, 1.24]]), 1000, 520, stoot(t, M.vlam, 8));
}
// Losse stoomstoten op vaste momenten; komen uit de schoorsteen (plaats xy op moment m)
const stoten = (t, xy) => M.stoot.map((m, i) => {
  const u = t - m; if (u < 0 || u > 1.5) return '';
  const [x, y] = xy(m), r = 26 + 74 * easeOut(clamp(u / 0.9)), k = clamp((1.5 - u) * 1.6), wolk = (R, dx, dy) => Array.from({ length: 9 }, (_, j) => [x + dx - u * 26 + Math.cos(j * 0.698 + i) * R, y + dy - 40 - 150 * easeOut(clamp(u / 1.4)) + Math.sin(j * 0.698 + i) * R]);
  return f(wolk(r, 0, 0), '#f4ead2', k) + f(wolk(r * 0.62, r * 0.25, r * 0.28), '#b7a8a0', 0.7 * k);
}).join('');
function wegstomen(t) { // eerste stoomstoot, weg, en dan de sheriff die te laat komt
  const s = 0.62, lx = (q) => 800 + 340 * Math.max(0, q - M.stoot[0]) ** 2, x = lx(t), d = D2.decorG({ moment: 'dag', x: 260, zijspoor: false }), hik = M.stoot.reduce((a, m) => a + (t > m && t < m + 0.16 ? Math.sin(((t - m) / 0.16) * Math.PI) : 0), 0);
  const tr = g(Q.ramseyMan(2, { draai: -0.4, r: [170, -950 + Math.sin(t * 13) * 24], handR: 'open', l: t < 16.1 ? [90, -520] : [-190, -560], kop: { look: -0.8, mond: 1, blink: T.knipper(t, 16.0) } }), { x: -590, y: -200, s: 0.44 }) + D.locomotief({ kleur: 'groen', rij: (x - 800) / s, machinist: hoofd({ draai: t < 16 ? 0.5 : -0.5, kop: { look: t < 16 ? 0.7 : -0.8, mond: 1, open: 0.3 * hik } }) });
  const st = prog(t, 16.9, M.hijg), sx = lerp(-160, 800, st), hijg = Math.sin((t - M.hijg) * 13);
  const sher = st > 0 ? g(Q.sheriff(st < 1 ? { houding: 'ren', draai: 0.8, fase: (960 * st) / (761 * s * (470 / 430)), r: [250, -700], handR: 'open', kop: { open: 0.5, brow: -0.4, look: 0.8 } } : { houding: 'buk', draai: 0.7, leun: -14 + hijg * 2, ky: hijg * 5, kop: { open: 0.4 + 0.25 * hijg, brow: -0.8, look: 0.7, blink: T.knipper(t, 18.5) } }), { x: sx, y: 985, s }) : '';
  return cam(d.achter + d.spoor + stoten(t, (m) => [lx(m) + 398 * s, 905 - 645 * s]) + g(tr, { x, y: 905 - hik * 3, s }) + d.voor + sher, sl(t, [[M.stoom, 1.36], [16.4, 1.28], [17.4, 1.12], [M.klim, 1.2]]), sl(t, [[M.stoom, 830], [16.4, 860], [17.4, 960], [M.klim, 900]]), 640, { dy: hik * 3 });
}

// ==================== Scène 38: de wissel ====================
const VOL = D.locomotief({ kleur: 'rood' }), KALE = D.locomotief({ kleur: 'rood', tender: false }), TENDER = VOL.slice(0, VOL.length - KALE.length);
if (TENDER + KALE !== VOL) throw new Error('tender niet los te maken');
const TREDE = p([[-440, -92], [-352, -92], [-352, -74], [-440, -74]], '#5e3222', 5), ERIEKOP = (o = {}) => g(Q.machinist({ kant: 'rood', ...o }), { x: -262, y: -3, s: 0.42 });
// Sheriff op de treeplank: hand aan de hut, vel in de andere hand, wapperende ster. In loc-eenheden
const aanDeLoc = (t, o = {}) => { const w = Math.sin(t * 17); return TREDE + g(Q.sheriff({ draai: 0.7, leun: 9, vlieg: -1.6 + w * 0.5, ster: false, tussen: g(Q.ster(36), { x: -30, y: -640, r: 10 + w * 26 }), l: [-250, -640 + w * 26], handL: 'greep', vastL: g(VEL, { x: -84, y: -8, s: 0.85, r: 82 + w * 12 }), r: [176, -660], handR: 'greep', kr: w * 1.5, kop: { look: 0.8, brow: 1, knijp: 0.5, blink: T.knippert(t, 5) }, ...o }), { x: -424, y: -90, s: 0.41 }); };
function opklimmen(t) {
  const s = 0.8, X = 1040, weg = Math.max(0, t - M.weg), x = X + 260 * weg ** 2, st = prog(t, M.klim - 0.05, 19.45), trapX = X - 424 * s, ms = 0.41 * s, op = smooth(prog(t, 19.6, M.op + 0.1)), staat = t > M.op + 0.1;
  const loc = g(D.locomotief({ kleur: 'rood', rij: (x - X) / s, machinist: ERIEKOP({ draai: -0.5, kop: { look: t < 20 ? -0.8 : 0.8, wide: t < 20 ? 0.6 : 0, blink: T.knipper(t, 19.5) } }) }) + (staat ? '' : TREDE), { x, y: 905, s });
  const fig = staat ? g(aanDeLoc(t, { l: [270, -800], handL: 'wijs', voorL: true, vastL: '', vlieg: -0.4, kop: { look: 0.8, brow: 1, open: 0.6 } }), { x, y: 905, s }) : g(Q.sheriff(st < 1 ? { houding: 'ren', draai: 0.8, fase: st * 1.4, kop: { look: 0.8, brow: 0.8 } } : { houding: 'klim', draai: 0.8, trede: 190, kop: { look: 0.8, brow: 0.6 } }), { x: st < 1 ? lerp(380, trapX - 30, st) : lerp(trapX - 30, trapX, op), y: lerp(960, 905 - 72, op), s: ms });
  return cam(LUCHT + g(STATION, { x: -455 }) + WATER + PERRON + F0.spoor + (weg > 0 ? D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.8, drift: -120 }) : '') + loc + F0.voor + fig, sl(t, [[M.klim, 1.5], [M.weg, 1.62], [M.jacht, 1.4]]), sl(t, [[M.klim, 800], [M.weg, 830], [M.jacht, 900]]), sl(t, [[M.klim, 700], [M.jacht, 680]]));
}
const galop = (t) => Math.sin((t - M.klim) * 24);
function jacht(t) { // de sheriff hangt eruit
  const x = 600 + 1900 * (t - M.jacht), d = D2.decorG({ moment: 'dag', x, zijspoor: false }), s = 0.9, X = 1000, b = galop(t);
  return cam(d.achter + d.spoor + D.stoom(X + 398 * s, 905 - 640 * s, t, { s: 0.9, drift: -900, tempo: 1.4 }) + g(D.locomotief({ kleur: 'rood', rij: (x - 600) / s, machinist: ERIEKOP({ draai: 0.5, kop: { look: 0.7, brow: 0.7 } }) }) + aanDeLoc(t), { x: X, y: 905 + b * 3, s, r: b * 0.35 }) + d.voor, sl(t, [[M.jacht, 1.5], [M.prooi, 1.75]]), sl(t, [[M.jacht, 860], [M.prooi, 800]]), sl(t, [[M.jacht, 640], [M.prooi, 625]]), { dx: b * 3, dy: Math.abs(b) * 4 });
}
function prooi(t) { // beide op één spoor; de prooi zwaait
  const x = 2700 + 1900 * (t - M.prooi), d = D2.decorG({ moment: 'dag', x, zijspoor: false }), s = 0.6, b = galop(t), rx = sl(t, [[M.prooi, 60], [M.wissel, 190]]), gx = 1330;
  const groen = g(Q.ramseyMan(2, { draai: -0.4, r: [170, -950 + Math.sin(t * 15) * 26], handR: 'open', l: [-170, -950 - Math.sin(t * 15) * 26], handL: 'open', kop: { look: -0.8, mond: 1, open: 0.4 } }), { x: -590, y: -200, s: 0.44 }) + D.locomotief({ kleur: 'groen', rij: x / s, machinist: hoofd({ draai: -0.5, kop: { look: -0.8, mond: 1 } }) });
  return cam(d.achter + d.spoor + [[rx, 0], [gx, 0.4]].map(([X, q]) => D.stoom(X + 398 * s, 905 - 640 * s, t + q, { s: 0.65, drift: -1100, tempo: 1.4 })).join('') + g(D.locomotief({ kleur: 'rood', rij: x / s, machinist: ERIEKOP({ draai: 0.5 }) }) + aanDeLoc(t, { l: [290, -760], vastL: '', handL: 'wijs', voorL: true, kop: { look: 0.8, brow: 1, open: 0.6 } }), { x: rx, y: 905 + b * 2, s }) + g(groen, { x: gx, y: 905 - b * 2, s }) + d.voor, 1.12, sl(t, [[M.prooi, 900], [M.wissel, 850]]), 640, { dy: Math.abs(b) * 3 });
}
// Plek op het rechte spoor, ook voorbij de randen
const recht = (k) => [lerp(-200, 2120, k), lerp(760, 560, k), -4.93, lerp(0.42, 0.34, k)];
const groenOpWissel = (t, k) => { const [x, y, r, s] = recht(k); return D.stoom(x + 380 * s, y - 660 * s, t, { s: s * 0.9, drift: -500, tempo: 1 }) + g(g(Q.ramseyMan(2, { draai: -0.4, r: [170, -950 + Math.sin(t * 15) * 26], handR: 'open', kop: { look: -0.8, mond: 1 } }), { x: -590, y: -200, s: 0.44 }) + D.locomotief({ kleur: 'groen', rij: (k * 2320) / s, machinist: hoofd({ draai: -0.5, kop: { look: -0.8, mond: 1 } }) }), { x, y, s, r }); };
function wissel(t) { // de rust zelve
  const st = sl(t, [[M.om, 0], [M.om + 0.2, 1, 'snel']]), hs = 1.6, wx = 770, wy = 985, ms = 0.78, X = lerp(525, 705, st), [ha, hb] = V2.HENDEL(st), hand = [(wx + ha * hs - X) / ms, (hb * hs) / ms];
  const lang = lerp(-0.12, 1.2, prog(t, ...M.langs)), groet = t > 22.75 && t < 23.35, gaap = bult(t, 23.5, 24.05), kracht = bult(t, M.om - 0.12, M.om + 0.4);
  const man = Q.ramseyMan(4, { draai: lerp(0.45, 0.2, st), leun: 7 - 9 * kracht + 2 * st, r: hand, handR: 'greep', ...(groet ? { opHoed: 'l' } : { l: gaap > 0.1 ? mix([-120, -500], [-20, -790], Math.min(1, gaap * 1.6)) : [-150, -470], handL: gaap > 0.1 ? 'plat' : 'rust', voorL: gaap > 0.1 }), adem: Math.sin(t * 2), kr: -3 + 6 * st, kop: { look: groet ? 0.7 : st > 0.5 ? 0 : 0.5, open: gaap * 0.7, lid: st > 0.5 ? 0 : 0.35, mond: st > 0.5 ? 1 : 0.2, liftL: st > 0.5 ? 1 : 0, blink: Math.max(gaap > 0.5 ? 1 : 0, T.knipper(t, 24.62)) } });
  return cam(D2.decorWissel({ stand: st }).achter + groenOpWissel(t, lang) + g(V2.wisselhendel({ stand: st }), { x: wx, y: wy, s: hs }) + g(man, { x: X, y: wy - 34 * bult(t, M.om, M.om + 0.2), s: ms }), sl(t, [[M.wissel, 1.12], [24.1, 1.16], [M.om + 0.15, 1.24, 'snel'], [M.bocht, 1.28]]), sl(t, [[M.wissel, 860], [M.bocht, 800]]), sl(t, [[M.wissel, 615], [M.bocht, 590]]), stoot(t, M.om + 0.18, 10));
}
const EIND = D2.decorWissel({}).eind, KOE = [2140, 1052, 0.52];
function pad(k) { // k > 1: door het weiland
  if (k <= 1) return D2.wisselXY(Math.max(0, k), 'af');
  const u = k - 1, [x, y, r, s] = D2.wisselXY(1, 'af'); return [x + 400 * u, y + 130 * u - 90 * u * u, lerp(r, 5, clamp(u * 3)), s];
}
// Het rechte spoor loopt door tot buiten beeld
const DOOR = (() => { const q = Array.from({ length: 12 }, (_, i) => recht(0.96 + i * 0.02)); return line(q.slice(3).map(([x, y]) => [x, y + 8]), 74, '#6d5a48') + q.slice(2).map(([x, y]) => p([[-9, -18], [7, -18], [13, 34], [-9, 34]].map(([a, b]) => [x + a, y + b]), '#5e3a26', 4)).join('') + [-8, 20].map((d) => line(q.map(([x, y]) => [x, y + d]), 11) + line(q.map(([x, y]) => [x, y + d]), 5, '#b4bcc8')).join(''); })();
const terugOpPad = (k, afstand) => { const [x, y] = pad(k); let q = k; while (q > -0.3) { q -= 0.004; const [a, b] = q < 0 ? recht(q) : pad(q); if (Math.hypot(a - x, b - y) >= afstand) break; } return q < 0 ? recht(q) : pad(q); };
function afbuigen(t) { // ver totaal: de een rechtdoor, de ander het weiland in
  const k = t < M.eind ? lerp(0.02, 1, prog(t, M.bocht, M.eind) ** 1.05) : 1 + 0.4 * easeOut(prog(t, M.eind, M.stil)), uit = t > M.eind, h = uit ? prog(t, M.eind, M.stil) : 0, hob = uit && h < 1 ? Math.abs(Math.sin((t - M.eind) * 14)) * 20 * (1 - h) : 0, kan = uit ? Math.sin((t - M.eind) * 17) * 5 * (1 - h) : 0;
  const [x, y, r, s] = pad(k), [tx, ty, tr, ts] = terugOpPad(k, 612 * s), kijkt = t > 25.7;
  const loc = D.locomotief({ kleur: 'rood', tender: false, rij: (k * 2300) / s, machinist: ERIEKOP({ draai: 0.4, kop: { wide: kijkt ? 1 : 0, open: uit ? 0.6 : 0 } }) });
  const sher = aanDeLoc(t, { ...(kijkt ? { l: [-190, -900], handL: 'open', vastL: '', draai: -0.1 } : {}), leun: kijkt ? -6 : 9, kop: { look: 0.8, wide: kijkt ? 1 : 0, brow: kijkt ? -1 : 1, open: kijkt ? 0.7 : 0 } });
  const stof = uit ? [0, 1, 2, 3, 4].map((i) => { const u = (t - M.eind - i * 0.17) / 0.7; return u > 0 && u < 1 ? g(V.stofwolk(u, { richting: -1 }), { x: EIND[0] + i * 34, y: EIND[1] + 34, s: 0.8 }) : ''; }).join('') : '';
  const w = D2.decorWissel({ stand: 1 }).achter + DOOR + groenOpWissel(t, lerp(0.42, 1.2, prog(t, M.bocht, 26.7))) + g(V2.koe({ vel: 0, kauw: Math.abs(Math.sin(t * 6)) }), { x: KOE[0], y: KOE[1], s: KOE[2] }) + D.stoom(x + 380 * s, y - 650 * s - hob, t, { s: s * 0.8, drift: uit ? -60 : -420, dik: 1 - 0.5 * h }) + g(g(TENDER, { x: 612 }), { x: tx, y: ty - hob * 0.6, s: ts, r: tr - kan * 0.5 }) + g(loc + sher, { x, y: y - hob, s, r: r + kan }) + stof;
  return cam(w, sl(t, [[M.bocht, 1.12], [26, 1.08], [M.stil, 1.28], [M.wei, 1.32]]), sl(t, [[M.bocht, 800], [25.6, 960], [M.stil, 1560], [M.wei, 1610]]), sl(t, [[M.bocht, 640], [25.8, 690], [M.stil, 810], [M.wei, 830]]), uit ? stoot(t, M.eind, 9) : {});
}
const HAPJES = [[[-95, -120], [95, -120], [95, 120], [-95, 120]], [[-95, -120], [40, -120], [22, -70], [48, -20], [16, 20], [44, 70], [28, 120], [-95, 120]], [[-95, -120], [-40, -120], [-58, -70], [-34, -30], [-66, 10], [-95, 20]]].map((q) => q.map((a) => a.join(',')).join(' '));
function weiland(t) { // de koe eet het bevel op
  const fase = t < M.hap ? 0 : t < M.scheur ? 1 : 2, kauw = t < M.hap - 0.12 ? 0.2 : Math.abs(Math.sin(t * 9)), nader = sl(t, [[M.wei, 0], [M.hap - 0.05, 1]]), ruk = bult(t, M.scheur - 0.22, M.scheur + 0.02), kijkt = t > M.scheur + 0.3;
  const kx = lerp(1570, 1468, nader) + ruk * 16, sx = 720, sy = 1000, s = 0.8, hand = mix([238, -455], [190, -600], sl(t, [[M.scheur, 0], [M.scheur + 0.3, 1]]));
  const vel = `<clipPath id="hap10"><polygon points="${HAPJES[fase]}"/></clipPath><g clip-path="url(#hap10)">${VEL}</g><polygon points="${HAPJES[fase]}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const sher = Q.sheriff({ draai: kijkt ? 0 : 0.6, r: hand, handR: 'greep', l: kijkt ? [-128, -420] : [-190, -560], handL: kijkt ? 'rust' : 'greep', adem: Math.sin(t * 2.4), kr: kijkt ? 0 : 4, kop: { look: kijkt ? 0 : t < M.hap ? 0.4 : 0.8, lookY: t < M.hap || kijkt ? 0 : 1, wide: t > M.hap && !kijkt ? 0.8 : 0, liftL: kijkt ? 0 : 1, mond: -1, lid: kijkt ? 0.3 : 0, blink: T.knipper(t, 28.75, 30.05, 30.45) } });
  const hapjes = t > M.hap ? [0, 1, 2].map((i) => { const u = (t * 1.3 + i / 3) % 1; return f([[0, 0], [16, 4], [10, 16]].map(([a, b]) => [kx - 460 + a - i * 14 * u, 800 + b + 150 * u]), '#f4ead2', 1 - u); }).join('') : '';
  const w = g(D2.decorWissel({ stand: 1 }).achter + DOOR, { x: -1500, y: -640, s: 1.5 }) + D.stoom(400, 330, t, { s: 0.8, drift: -20, dik: 0.7, tempo: 0.3 }) + g(D.locomotief({ kleur: 'rood', tender: false }), { x: -20, y: 985, s: 0.98, r: 5 }) + g(V2.koe({ vel: 0, kauw }), { x: kx, y: 1010, s: 1.62 }) + g(sher, { x: sx, y: sy, s }) + g(vel, { x: sx + (hand[0] + 84) * s, y: sy + (hand[1] - 20) * s, s: 0.92, r: 8 + ruk * 5 }) + hapjes;
  return cam(w, sl(t, [[M.wei, 1], [M.sein, 1.07]]), sl(t, [[M.wei, 960], [M.sein, 940]]), sl(t, [[M.wei, 545], [M.sein, 560]]));
}

// ==================== Scène 39: Albany ====================
const VX = 700, VY = 1228, VS = 0.85, SLX = 905, SLY = 800, SLS = 1.15;
const paneel = p([[494, 892], [1426, 892], [1426, 990], [494, 990]], '#432314', 6);
// Draad van de sleutel over de tafel, langs de muur het raam uit
const DR = [[SLX - 130, 792], [600, 800], [508, 770], [486, 640], [474, 330], [440, 200], [150, 150]], DL = DR.slice(1).map((q, i) => Math.hypot(q[0] - DR[i][0], q[1] - DR[i][1]));
const opDraad = (k) => { let q = k * DL.reduce((a, b) => a + b); for (let i = 0; i < DL.length; i++) { if (q <= DL[i]) return mix(DR[i], DR[i + 1], q / DL[i]); q -= DL[i]; } return DR.at(-1); };
const draad = (a, b) => line(DR.slice(a, b), 9) + line(DR.slice(a, b), 4, '#c98a4c');
function sein(t) { // één bericht
  const druk = M.tik.some((m, i) => t >= m && t < m + (i % 2 ? 0.07 : 0.14)) ? 1 : 0, d = D.decorA({ boeken: 0, bord: false, hoed: true, klok: [2, 20] }), [kx, ky] = V2.SEINKNOP(druk), klaar = t > M.vonk;
  const fig = { benen: false, l: [(500 - VX) / VS, (778 - VY) / VS], handL: 'plat', r: [(SLX + kx * SLS + 2 - VX) / VS, (SLY + ky * SLS - 34 - (druk || klaar ? 0 : 26) - 40 * prog(t, M.vonk, 32.5) - VY) / VS], handR: 'plat', draai: 0.15, adem: Math.sin(t * 2), ky: druk * 4, kop: { look: klaar ? -0.8 : 0.6, lookY: klaar ? 0 : 1, mond: -0.4, liftR: klaar ? 1 : 0, blink: T.knipper(t, 31.6, 32.45) } }, plaats = { x: VX, y: VY, s: VS };
  const vk = prog(t, M.vonk, M.draad - 0.03), [vx, vy] = opDraad(vk);
  const w = d.achter + g(tweeBazen({ zak: 7 }), D.BORD_A) + draad(3, 7) + g(Q.valkenburgX(fig), plaats) + paneel + V2.tafelBuig({ buig: 0 }) + draad(0, 4) + g(V2.kop({ t }), { x: 1250, y: 774 }) + g(V2.seinsleutel({ druk }), { x: SLX, y: SLY, s: SLS }) + g(Q.valkenburgX({ ...fig, deel: 'voor', rand: (774 - VY) / VS }), plaats) + (klaar && vk < 1 ? g(V2.vonk({ t, s: 0.9 }), { x: vx, y: vy }) + D.gloed(vx, vy, 150, 'koud', 1) : '');
  return cam(w, sl(t, [[M.sein, 1.3], [M.vonk, 1.42], [M.draad - 0.1, 1.45]]), sl(t, [[M.sein, 830], [M.vonk, 830], [M.draad - 0.1, 620]]), sl(t, [[M.sein, 570], [M.vonk, 575], [M.draad - 0.1, 480]]));
}
// Langs de draad, van Albany naar het westen (naar links): het hele beeld is gespiegeld, er staat geen tekst in
const SEINX = [1500, 2750, 4080];
function langsDeDraad(t) {
  const x = t < 34.55 ? lerp(200, 3080, prog(t, M.draad, 34.55)) : 3080 + 340 * easeOut(prog(t, 34.55, 35.3)), v = x + 700 + 900 * prog(t, 34.55, 35.3), d = D2.decorG({ moment: 'dag', x, vonk: v, t });
  const trein = (i, rail, s) => {
    const u = t - M.arm[i], stop = u < 0 ? 520 * u : 90 * (1 - Math.exp(-u * 5)), X = SEINX[i] - 560 * s - 90 + stop - x; if (Math.abs(X - 900) > 1900) return '';
    const wagons = [1290, 2090].map((q, j) => g(D.rijtuig({ kleur: 'groen', rij: stop / s, licht: 0, hoofden: (n) => g(Q.ramseyMan((n + j) % 7, { kop: { wide: u > 0 ? 0.8 : 0, look: u > 0 ? 0.6 : 0 } }), { y: 330, s: 0.42 }) }), { x: X - q * s, y: rail, s })).join('');
    return wagons + (u > 0 ? D.stoom(X + 250 * s, rail - 60, t, { s: 0.5 * Math.min(1, u * 5), drift: 60, tempo: 1.1 }) : '') + g(D.locomotief({ kleur: 'groen', rij: stop / s, machinist: hoofd({ draai: 0.6, kop: { wide: u > 0 ? 1 : 0, open: u > 0 ? 0.6 : 0, look: 0.5 } }) }), { x: X, y: rail, s, r: u > 0 ? 1.4 * Math.exp(-u * 5) * Math.cos(u * 18) : 0 });
  };
  const paal = (i) => g(V2.seinpaal({ arm: backOut(clamp((t - M.arm[i]) / 0.22)) }), { x: SEINX[i] - x, y: 1010, s: 1.2 });
  const w = d.achter + trein(1, 770, 0.5) + d.spoor + trein(0, 905, 0.6) + trein(2, 905, 0.6) + d.voor + [0, 1, 2].map(paal).join(''), klap = M.arm.find((m) => t > m && t < m + 0.3);
  return cam(g(w, { x: 1920, sx: -1 }), 1.12, 960, sl(t, [[M.draad, 560], [M.perron, 590]]), klap ? stoot(t, klap, 6) : {});
}
const ALB = D.decorF({ moment: 'dag', naam: 'ALBANY', klok: [2, 50] });
function instappen(t) { // petten stromen de trein in
  const s = 0.66, u = t - M.perron, lx = 60, W = [1290, 2090, 2890].map((q) => lx + q * s), deurX = lx + 1690 * s, v = 520, ms = 0.44;
  const mannen = Array.from({ length: 15 }, (_, i) => {
    const x = deurX - 180 + i * 118 + (i % 2) * 14 - v * u, y = i % 2 ? 1015 : 985, na = (deurX + 26 - x) / v; if (na > 0.42 || x > 2300) return '';
    if (na > 0) { const k = clamp(na / 0.42); return [905, g(Q.ramseyMan((i * 3) % 7, { houding: 'klim', draai: -0.8, trede: 190, kop: { look: -0.6 } }), { x: deurX + 20 - 26 * k, y: lerp(y, 850, smooth(k)), s: ms * (1 - 0.12 * k) })]; }
    return [y, g(Q.ramseyMan((i * 3) % 7, { houding: 'ren', draai: -0.8, fase: (v * u) / (761 * ms) + i * 0.37, kop: { look: -0.6, blink: T.knippert(t, i) } }), { x, y, s: ms })];
  }).filter(Boolean).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  const vol = (i, j) => u > 0.1 + ((i * 5 + j * 3) % 7) * 0.24, wagons = W.map((X, j) => g(D.rijtuig({ kleur: 'groen', hoofden: (i) => (vol(i, j) ? g(Q.ramseyMan((i * 3 + j) % 7, { draai: -0.3, kop: { look: -0.5, mond: 0.6, blink: T.knippert(t, i + j * 7) } }), { y: 330 + 14 * Math.abs(Math.sin(t * 5 + i * 2)), s: 0.42 }) : f([[6, -132], [32, -132], [32, 0], [-14, 0]], '#e08a34')) }), { x: X, y: 905, s })).join('');
  const conducteur = g(Q.ramseyMan(6, { draai: 0.4, l: [-150, -470], r: [210, -800 + Math.sin(t * 12) * 50], handR: 'open', kop: { look: 0.7, open: 0.5 * Math.abs(Math.sin(t * 7)) } }), { x: deurX - 190, y: 1000, s: ms });
  return cam(ALB.achter + ALB.spoor + g(D.locomotief({ kleur: 'groen' }), { x: lx, y: 905, s, sx: -1 }) + wagons + ALB.voor + conducteur + mannen, sl(t, [[M.perron, 1.1], [M.vertrek, 1.26]]), sl(t, [[M.perron, 1010], [M.vertrek, 1090]]), sl(t, [[M.perron, 635], [M.vertrek, 665]]));
}
function vertrek(t) { // één gebaar van een hand als een schop
  const s = 0.72, u = Math.max(0, t - M.teken - 0.05), weg = 520 * u ** 2, lx = 1000 - weg, W = [1290, 2090, 2890].map((q) => lx + q * s), arm = sl(t, [[37.4, 0], [37.65, 1], [M.teken - 0.1, 1], [M.teken + 0.06, 2, 'snel'], [38.7, 2], [38.95, 3]]);
  const l = arm < 1 ? mix([-190, -420], [-210, -1010], arm) : arm < 2 ? mix([-210, -1010], [-420, -700], arm - 1) : mix([-420, -700], [70, -560], arm - 2);
  const vv = Q.valkenburgX({ draai: lerp(-0.5, 0.1, clamp(arm - 2)), l, handL: arm < 1.5 ? 'open' : arm < 2.3 ? 'wijs' : 'plat', r: arm > 2 ? mix([180, -420], [-70, -590], arm - 2) : [180, -420], adem: Math.sin(t * 2), kop: { look: arm > 2.4 ? 0.7 : -0.7, mond: -0.4, liftR: arm > 2.4 ? 1 : 0, brow: 0.5, blink: T.knipper(t, 37.6, 38.75) } });
  const wagons = W.map((X, j) => g(D.rijtuig({ kleur: 'groen', rij: -weg / s, hoofden: (i) => g(Q.ramseyMan((i * 3 + j) % 7, { draai: -0.3, ...(i % 3 === 1 ? { r: [130, -930 + Math.sin(t * 12 + i) * 24], handR: 'open' } : {}), kop: { look: -0.5, mond: 1, blink: T.knippert(t, i + j * 7) } }), { y: 330, s: 0.42 }) }), { x: X, y: 905, s })).join('');
  const w = ALB.achter + ALB.spoor + (u > 0 ? D.stoom(lx - 398 * s, 905 - 640 * s, t, { s: 0.85, drift: 260, tempo: 0.8 }) : '') + g(D.locomotief({ kleur: 'groen', rij: weg / s, machinist: hoofd({ draai: 0.5, kop: { look: 0.7 } }) }), { x: lx, y: 905, s, sx: -1 }) + wagons + ALB.voor + g(vv, { x: 620, y: 1035, s: 0.74 });
  return cam(w, sl(t, [[M.vertrek, 1.2], [M.teken, 1.24], [M.kaart, 1.1]]), sl(t, [[M.vertrek, 800], [M.teken, 800], [M.kaart, 960]]), 625, stoot(t, M.teken + 0.05, 6));
}
const KAART = D.decorK({ lijn: 1, erie: true, namen: [], streken: false }).achter + [['BINGHAMTON', 'binghamton', -192, -64], ['ALBANY', 'albany', 140, -50]].map(([n, k, a, b]) => ell(...D.PLAATS[k], 17, 17, V.K.goud, 6) + ell(...D.PLAATS[k], 6, 6, INK) + text(n, D.PLAATS[k][0] + a, D.PLAATS[k][1] + b, 58, { sw: 10, ls: 2 })).join(''), TS = 0.72;
function kaart(t) { // van boven: links rood, rechts groen
  const rijdt = Math.max(0, t - M.rij), kr = 0.89 - 0.05 * rijdt, kg = 0.09 + 0.05 * rijdt, wieb = rijdt > 0 ? Math.sin(t * 21) * 1.6 : 0;
  const zet = (k, kleur, m, van, uit) => { // [trein, hand die hem neerzet]
    const o = D.opLijn(k), k0 = sl(t, [[m - 0.62, 0], [m, 1]]), los = sl(t, [[m + 0.15, 0], [m + 0.55, 1, 'snel']]); if (k0 <= 0) return ['', ''];
    const val = (1 - k0) ** 2, x = o[0] + uit[0] * val, y = o[1] - 4 + uit[1] * val, plof = t > m ? Math.exp(-(t - m) * 9) * Math.cos((t - m) * 30) * 0.1 : 0;
    return [g(V.houtentrein({ kleur, rol: (rijdt * 60 * 57.3) / (17 * TS) }), { x, y: y + wieb, s: TS * (1 + plof), sx: kleur === 'groen' ? -1 : 1, r: (o[2] - 180) * k0 }), los < 1 ? g(P.losseArm({ wie: kleur === 'rood' ? 'erie' : 'groen', van, hand: 'greep' }), { x: x + uit[0] * los * 1.3, y: y - 74 + uit[1] * los * 1.3, s: 1.1 }) : ''];
  };
  const R = zet(kr, 'rood', M.rood, 140, [-560, 420]), G = zet(kg, 'groen', M.groen, 300, [240, -520]);
  const puf = rijdt > 0 ? [[kr, 1], [kg, -1]].map(([k, d]) => [0, 1, 2].map((i) => { const u = (t * 1.1 + i / 3) % 1, o = D.opLijn(k); return ell(o[0] + d * 34 - d * u * 60, o[1] - 80 - u * 60, 8 + u * 16, 8 + u * 16, '#f4ead2', u < 0.7 ? 4 : 0); }).join('')).join('') : '';
  const z = t < M.slot ? sl(t, [[M.kaart, 1.18], [M.rij, 1.24], [M.tweeluik, 1.42]]) : sl(t, [[M.slot, 1.42], [DUUR, 1.5]]);
  return cam(KAART + puf + R[0] + G[0] + R[1] + G[1], z, sl(t, [[M.kaart, 980], [DUUR, 950]]), sl(t, [[M.kaart, 590], [DUUR, 560]]), stoot(t, t < M.groen - 0.05 ? M.rood : M.groen, 7));
}
function tweeluik(t) { // boven de een, onder de ander, recht op elkaar af
  const u = t - M.tweeluik, b = galop(t), s = 0.62, inn = easeOut(prog(t, M.tweeluik, M.tweeluik + 0.3)), x = 1700 * u, d1 = D2.decorG({ moment: 'dag', x: 900 + x, zijspoor: false }), xr = lerp(250, 860, inn) + 130 * u, xg = lerp(1670, 1060, inn) - 130 * u;
  const rood = D.stoom(xr + 398 * s, 905 - 640 * s, t, { s: 0.6, drift: -900, tempo: 1.4 }) + g(D.rijtuig({ kleur: 'rood', rij: x / s, hoofden: (i) => g(Q.erieMan(i % 7, { draai: 0.4, kop: { look: 0.7, brow: 0.6 } }), { y: 330, s: 0.42 }) }), { x: xr - 1290 * s, y: 905, s }) + g(D.locomotief({ kleur: 'rood', rij: x / s, machinist: ERIEKOP({ draai: 0.5, kop: { look: 0.7 } }) }) + aanDeLoc(t), { x: xr, y: 905 + b * 2, s });
  const groen = D.stoom(xg - 398 * s, 905 - 640 * s, t, { s: 0.3, drift: 1500, tempo: 1.4 }) + g(D.rijtuig({ kleur: 'groen', rij: -x / s, hoofden: (i) => g(Q.ramseyMan(i % 7, { draai: -0.4, kop: { look: -0.7, brow: 0.6 } }), { y: 330, s: 0.42 }) }), { x: xg + 1290 * s, y: 905, s }) + g(g(Q.ramseyMan(2, { draai: 0.6, r: [270, -780], handR: 'wijs', kop: { look: 0.8, brow: 0.8 } }), { x: -590, y: -200, s: 0.44 }) + D.locomotief({ kleur: 'groen', rij: x / s, machinist: hoofd({ draai: 0.5, kop: { look: 0.7 } }) }), { x: xg, y: 905 - b * 2, s, sx: -1 });
  // De tekenmotor laat de hoofden in de ramen weg binnen een uitsnede; daarom ligt het onderste vak, met een eigen lage lucht, gewoon over het bovenste
  const rug = (h, stap, v, c) => f([[-100, 1100], ...Array.from({ length: Math.ceil(2200 / stap) + 3 }, (_, i) => { const n = Math.floor(((5200 - x) * v) / stap) + i; return [n * stap - (5200 - x) * v - stap, h + 60 * Math.abs(Math.sin(n * 12.9))]; }), [2100, 1100]], c);
  const laag = rect(-100, 540, 2120, 640, '#9cc8bd') + rug(575, 260, 0.08, '#7f9a86') + rug(650, 200, 0.18, '#5f7f6b') + rug(735, 46, 0.4, '#4a6b5a') + rect(-100, 800, 2120, 400, '#7f8a50');
  return g(d1.achter + d1.spoor + rood + d1.voor, { y: -442 }) + laag + g(D.spoor(905, { bed: '#6d5a48', x0: -500 - ((5200 - x) % 74), x1: 2420 }), { y: 86 }) + rect(-10, 530, 1940, 20, INK) + rect(-10, 536, 1940, 8, '#ffd24a') + g(groen, { y: 86 });
}

const SHOTS = [[M.erf, deur], [M.helling, rij], [M.rol, duwen], [M.vuur, rollen], [M.stoom, vuur], [M.klim, wegstomen], [M.jacht, opklimmen], [M.prooi, jacht], [M.wissel, prooi], [M.bocht, wissel], [M.wei, afbuigen], [M.sein, weiland], [M.draad, sein], [M.perron, langsDeDraad], [M.vertrek, instappen], [M.kaart, vertrek], [M.tweeluik, kaart], [M.slot, tweeluik], [Infinity, kaart]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 10, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
