// Hoofdstuk 11: THE ARGUMENT. Scène 29 de stoep in 1977 (0 - 16.3), 30 de sinaasappels (16.3 - 27.45), 31 de bar (27.45 - eind).
// Ernstig: Michael Holly alleen op de rug en zonder grap. Het schieten is niet te zien: dan zien we alleen een boodschappentas, en daarna alleen sinaasappels. De grap in scène 31 gaat over de bende.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[10];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  dichtbij: 5.95, foto: 9.05, tas: 12.4, halt: 14.0, agent: 16.3, val: 19.8, goot: 23.7,
  bar: 27.45, naam: 33.15, plan: 36.4, jaren: 40.1, billy: 43.25, vilt: 44.85, glas: 45.9,
};

// ==================== Scène 29: 25 maart 1977, van een afstand ====================
const schim = (svg) => Q.schim(svg, { kleur: '#141a2a', rand: '#6d82a6' });
const schemer = (svg) => V2.tint(V2.ontkleur(svg, 0.45), '#6a7ba4', 0.92);
const HX = 530, JX = 850, SY = 880, SS = 0.5;
// De ruzie: John wijst en buigt naar voren, Holly staat rechtop en heft alleen een open hand
function ruzie(t) {
  const a = sl(t, [[0, 0], [0.7, 1], [1.5, 1], [2.0, 0.2], [2.9, 0.3], [3.3, 1], [4.3, 1], [4.8, 0], [6.1, 0], [6.5, 1], [7.5, 1], [7.9, 0.1], [8.4, 0.9]]), b = sl(t, [[1.3, 0], [1.9, 1], [2.9, 1], [3.4, 0], [4.5, 0], [5.0, 1], [6.3, 1], [6.8, 0], [7.5, 0], [7.95, 1]]), tik = a > 0.8 ? Math.sin(t * 13) * 12 : 0;
  return {
    john: { draai: -0.55, leun: -2 - a * 6, l: [lerp(-130, -268, a), lerp(-430, -610, a) + tik], handL: a > 0.5 ? 'wijs' : 'rust', r: [lerp(140, 168, a), lerp(-440, -520, a)], handR: a > 0.5 ? 'open' : 'rust', kr: -a * 4, kop: { look: -0.8, brow: 1, mond: -0.7, open: a * 0.35, blink: T.knipper(t, 7.0, 8.2) } },
    holly: { draai: 0.35, leun: b * -2, r: [lerp(130, 205, b), lerp(-430, -560, b)], handR: b > 0.5 ? 'open' : 'rust', kr: (hob(t, 2.0, 2.5) - hob(t, 2.5, 3.0) + hob(t, 7.9, 8.3) - hob(t, 8.3, 8.7)) * 5, adem: Math.sin(t * 2) },
  };
}
function stoep(t) {
  const d = D2.decorStoep({ licht: 'grijs', t }), r = ruzie(t);
  return cam(d.achter + schim(g(Q.holly(r.holly), { x: HX, y: SY, s: SS }) + g(Q.johnBokun(r.john), { x: JX, y: SY, s: SS })) + d.voor, 1.04 + t * 0.025, lerp(900, 830, t / 6), 560);
}
function dichtbij(t) { // Zelfde plek, dichterbij. Holly blijft een rug
  const u = t - M.dichtbij, d = D2.decorStoep({ licht: 'grijs', t }), r = ruzie(t);
  return cam(d.achter + schemer(g(Q.johnBokun(r.john), { x: JX - 10, y: SY, s: SS }) + g(Q.holly(r.holly), { x: HX + 20, y: SY + 10, s: SS * 1.06 })), 1.9 + u * 0.03, 705, 580);
}
function foto(t) { // Een ingelijste foto: John tussen vrienden. De anderen zijn schimmen, want de verteller noemt ze niet
  const u = t - M.foto, S = (svg) => Q.schim(svg, { kleur: '#3a3f4a', rand: '#68707c' });
  const groep = S(g(Q.sixties(0, { benen: false, hoed: undefined }), { x: -104, y: 196, s: 0.38 }) + g(Q.klant(1, { benen: false }), { x: 92, y: 206, s: 0.4 }) + g(Q.klant(3, { benen: false, hoed: 'klep' }), { x: 158, y: 206, s: 0.38 })) + V2.tint(V2.ontkleur(g(Q.johnBokun({ benen: false, kop: { mond: 1, lid: 0.1, brow: -0.2 } }), { x: -6, y: 214, s: 0.42 }), 0.55), '#e8dcc4', 0.7);
  const flessen = [-130, -40, 50, 140].map((x, i) => g(V2.fles(i), { x, y: -170, s: 0.7 })).join('').replace(/fill="#[0-9a-f]{6}"/g, 'fill="#75818c"').replace(/stroke="#[0-9a-f]{6}"/g, 'stroke="#5c6872"');
  let s = rect(-400, -400, 2720, 1900, '#2a3c4a') + Array.from({ length: 16 }, (_, i) => rect(-380 + i * 170, -400, 74, 1900, '#314656')).join('');
  s += f(V2.q4(560, 190, 900, 760), INK, 0.35) + p(V2.q4(500, 130, 920, 760), '#7a4a30', 10) + f(V2.q4(1330, 138, 82, 744), '#4a2a1e') + p(V2.q4(548, 178, 824, 664), '#e9e2cf', 7) + `<svg x="596" y="226" width="728" height="568" viewBox="-182 -284 364 284">${rect(-190, -290, 380, 300, '#8c97a0') + rect(-190, -90, 380, 100, '#6c7780') + flessen + groep}</svg>` + line([[596, 226], [1324, 226], [1324, 794], [596, 794], [596, 226]], 7);
  const gl = lerp(560, 1120, smooth(prog(u, 0.2, 3.2)));
  s += `<svg x="596" y="226" width="728" height="568" viewBox="596 226 728 568">${f([[gl, 226], [gl + 110, 226], [gl - 90, 794], [gl - 200, 794]], '#ffffff', 0.13)}</svg>`;
  return cam(s, 1.06 + u * 0.05, 955, lerp(592, 580, u / 3.4), { r: -1.2 + u * 0.3 });
}
// Een man met boodschappen loopt langs. Tijdens de zin over het schot zien we alleen de tas: hij blijft stokstijf staan
const AX = 1400;
function tas(t) {
  const d = D2.decorStoep({ licht: 'grijs', t }), st = P.STAP * (440 / 430) * SS, fase = (Math.min(t, M.halt) - M.tas) * 0.95, x = AX + st * 0.95 * (M.halt - M.tas) - st * fase, loopt = t < M.halt;
  const na = loopt ? 0 : Math.exp(-(t - M.halt) * 2.1) * Math.cos((t - M.halt) * 8.5), zw = loopt ? Math.sin(fase * Math.PI * 2) * 7 : na * 15;
  const man = g(Q.agentBurger({ houding: loopt ? 'loop' : 'sta', draai: -0.5, fase, l: [-128, -440], r: [138, -430], vastR: g(Q.boodschappentas(), { r: zw }) }), { x, y: SY, s: SS });
  return cam(d.achter + man, 2.95 + prog(t, M.halt, M.agent) * 0.3, x + 34 + prog(t, M.halt, M.agent) * 18, 694);
}

// ==================== Scène 30: de sinaasappels ====================
function agent(t) { // Hij ziet het. Wij zien alleen hem
  const u = t - M.agent, d = D2.decorStoep({ licht: 'grijs', t }), schrik = sl(t, [[16.9, 0], [17.1, 1, 'snel'], [18.2, 1], [18.6, 0.35]]), ga = sl(t, [[18.7, 0], [19.2, 1]]), om = sl(t, [[16.3, 0.3], [16.75, 0.3], [17.05, -0.6, 'snel']]);
  const man = g(Q.agentBurger({ draai: om, leun: -6 * ga, l: [lerp(-128, -188, ga), lerp(-430, -560, Math.max(ga, schrik * 0.5))], handL: ga > 0.4 ? 'open' : 'rust', r: [lerp(140, 158, ga), -430], vastR: g(Q.boodschappentas(), { r: Math.sin(t * 5) * 3 * (1 + schrik) }), ky: schrik * -5, kop: { look: om < 0 ? -0.95 : 0.5, wide: schrik * 0.7, brow: lerp(lerp(0, -0.7, schrik), 1, ga), mond: -0.5, blink: T.knipper(t, 16.55, 18.45) } }), { x: AX, y: SY, s: SS });
  return cam(d.achter + man + d.voor, 1.85 + u * 0.06, 1385, 628);
}
// Vijf sinaasappels: [vertrek, eind-x, eind-y, duur]. Ze rollen van de gebeurtenis weg, de goot in
const SIN = [[20.28, 1700, 925, 3.0], [20.36, 1654, 918, 2.5], [20.44, 1850, 929, 3.5], [20.5, 1606, 926, 2.1], [20.62, 1772, 917, 3.1]];
const V0 = 1475; // waar de tas neerkomt
const plek = ([a, ex, ey, du], t) => {
  const x = lerp(V0 + 74, ex, easeOut(prog(t, a, a + du))), rand = 1576;
  return [x, x < rand ? lerp(884, 893, prog(x, V0 + 74, rand)) : lerp(893, ey, easeIn(prog(x, rand, rand + 34))) - hob(x, rand + 34, rand + 76) * 7];
};
function val(t) { // De tas valt, de man loopt uit beeld, en de camera gaat met de sinaasappels mee
  const zw = t > 22.5 ? (t - 22.5) * 400 : undefined, d = D2.decorStoep({ licht: 'grijs', nat: true, zwaai: zw, t }), k = easeIn(prog(t, M.val, 20.14)), om = easeOut(prog(t, 20.14, 20.42)), plof = t > 20.14 ? Math.exp(-(t - 20.14) * 9) * 0.1 : 0;
  const fase = Math.max(0, t - 20.0) * 2.1, X = AX - P.STAP * (440 / 430) * SS * fase, man = X > 1040 ? g(Q.agentBurger({ tas: false, houding: t > 20.0 ? 'loop' : 'sta', draai: -0.75, fase, leun: -7, l: [-205, -500 + Math.sin(fase * 6.28) * 30], r: [120, -470 - Math.sin(fase * 6.28) * 30] }), { x: X, y: SY, s: SS }) : '';
  const zak = g(g(Q.boodschappentas({ vol: t < 20.34 }), { y: -150, sy: 1 - plof }), { x: lerp(AX + 78, V0, k), y: lerp(742, 892, k) - om * 4, r: om * 86, s: SS });
  const los = SIN.filter((o) => t >= o[0]).map((o) => plek(o, t)).sort((a, b) => a[1] - b[1]);
  const fruit = los.map(([x, y]) => ell(x + 4, y + 15, 17, 4, '#1b2030')).join('') + zak + los.map(([x, y]) => g(V2.sinaasappel({ rol: ((x - V0) / 15.6) * 57.3 }), { x, y, s: 0.65 })).join('');
  return cam(d.achter + man + fruit, sl(t, [[M.val, 2.2], [20.5, 2.3], [M.goot, 2.75]]), sl(t, [[M.val, 1450], [20.3, 1470], [22.4, 1660], [M.goot, 1700]]), sl(t, [[M.val, 760], [20.14, 812], [21.5, 838], [M.goot, 850]]));
}
function goot(t) { // Heel dichtbij. Zwaailicht op het natte asfalt, en verder niets
  const u = t - M.goot, zw = (t - 22.5) * 400;
  let s = rect(-300, -300, 2600, 700, '#6f7d90') + line([[-300, 190], [2220, 176]], 7, '#566377') + [200, 980, 1760].map((x) => line([[x, -300], [x - 80, 392]], 7, '#566377')).join('');
  s += p([[-300, 392], [2220, 372], [2220, 560], [-300, 580]], '#8996a8', 9) + f([[-300, 520], [2220, 500], [2220, 556], [-300, 576]], '#5d6a7e') + rect(-300, 576, 2600, 900, '#343c4e') + f([[-300, 580], [2220, 560], [2220, 640], [-300, 664]], '#232a3a');
  s += f([[240, 740], [620, 690], [1240, 700], [1760, 760], [1640, 860], [1180, 910], [560, 900], [220, 830]], '#56667f') + f([[420, 760], [760, 720], [1180, 730], [900, 800], [520, 810]], '#7e90ab', 0.5);
  s += g(V2.weerschijn({ k: zw, b: 1700 }), { x: 980, y: 790, sy: 1.9 });
  s += [[420, 820, 0], [1460, 800, 0.37], [980, 870, 0.7], [1240, 760, 0.16]].map(([x, y, q0]) => { const k = (u * 0.75 + q0) % 1; return `<ellipse cx="${x}" cy="${y}" rx="${(10 + k * 74).toFixed(1)}" ry="${(3 + k * 20).toFixed(1)}" fill="none" stroke="#b9c8dc" stroke-width="4" stroke-opacity="${(0.7 * (1 - k)).toFixed(2)}"/>`; }).join('');
  const een = (x0, x1, y, sc, a, b) => { const x = lerp(x0, x1, easeOut(prog(t, a, b))), R = 24 * sc; return ell(x + R * 0.25, y + R * 0.96, R * 1.12, R * 0.2, '#171c2a') + g(P.dun(V2.sinaasappel({ rol: ((x - x0) / R) * 57.3 + 30 }), 0.55), { x, y, s: sc }); };
  s += een(1120, 1420, 640, 3.0, 23.2, 24.9) + een(-260, 640, 690, 4.3, 23.3, 25.1) + een(-700, 985, 742, 4.6, 24.0, 26.5);
  return cam(s, 1.0 + u * 0.045, 960, 560);
}

// ==================== Scène 31: de bar ====================
const q = (s) => V2.ontkleur(V2.tint(s, '#aab2dc', 0.4), 0.25);
const krans = () => V2.foto({ b: 92, h: 108, kruis: true, achter: '#9aa4ac', erin: V2.ontkleur(g(Q.johnBokun({ benen: false, kop: { mond: 0.9, lid: 0.1 } }), { y: 262, s: 0.38 }), 0.7) });
const zitB = (w, x, e = {}) => g(w({ houding: 'zit', zitH: 370, ...e }), { x, y: 950, s: 0.8 });
const bier = (v) => g(V2.glas({ vol: v }), { y: 48, s: 1.35 });
const MAN = [[P.bokun, 520], [P.coonan, 740], [P.kelly, 960]];
const barDecor = (t) => D2.decorB({ licht: 'laat', krans: true, kransfoto: krans(), kapstok: { hoed: true }, t });
function bar(t) { // Ze heffen zwijgend het glas naar de krans. Kelly kauwt door
  const d = barDecor(t);
  const wie = MAN.map(([w, x], i) => {
    const v = i * 0.1, h = sl(t, [[29.3 + v, 0], [29.9 + v, 1], [30.9 + v, 1], [31.25 + v, 2], [32.0 + v, 2], [32.5 + v, 0]]), m = P.maat(w, { houding: 'zit', zitH: 370, draai: -0.45 }), dr = Math.max(0, h - 1), rust = [126, -470], heft = [m.x + m.schouderX + 44, m.kin + 10], mond = [m.x + 30, m.mond + 52], r = h <= 1 ? [lerp(rust[0], heft[0], h), lerp(rust[1], heft[1], h)] : [lerp(heft[0], mond[0], dr), lerp(heft[1], mond[1], dr)];
    return zitB(w, x, { draai: -0.45, r, handR: 'greep', vastR: g(bier(t > 31.7 + v ? 0.4 : 0.75), { r: -24 * dr }), voorR: dr > 0.3, kr: -5 * dr, adem: Math.sin(t * 1.8 + i), kop: { look: -0.9, lookY: h > 0.3 && h <= 1.2 ? -0.5 : 0, brow: -0.3, mond: i === 1 ? 0 : -0.5, blink: dr > 0.7 ? 1 : T.knipper(t, 28.3 + i * 0.5, 32.7 + i * 0.1), ...(i === 2 && dr < 0.4 ? P.kauwen(t) : {}) } });
  }).join('');
  return cam(d.achter + d.toog + d.krukken + q(wie) + d.voor, sl(t, [[M.bar, 2.1], [28.2, 2.0], [29.5, 1.34], [M.naam, 1.42]]), sl(t, [[M.bar, 290], [28.2, 300], [29.5, 690], [M.naam, 690]]), sl(t, [[M.bar, 360], [28.2, 360], [29.5, 470], [M.naam, 480]]));
}
// Coonan schrijft een naam op een viltje en schuift het door
const VILT = { x: 900, y: 640, s: 4.1, sy: 0.62 };
function naam(t) {
  const k = prog(t, 33.6, 34.95), dx = -1500 * easeOut(prog(t, 35.8, 36.55)), xr = lerp(-50, 52, k), komt = 1 - smooth(prog(t, M.naam, 33.55)), weg = smooth(prog(t, 35.05, 35.4)), wy = k > 0 && k < 1 ? 2 + Math.sin(t * 24) * 15 : 10;
  const A = [VILT.x + xr * VILT.s, VILT.y + wy * VILT.s * VILT.sy - 160 * komt], px = lerp(A[0], VILT.x + 250, weg) - sl(t, [[35.8, 0], [36.05, 300, 'snel'], [36.4, -300]]), py = lerp(A[1], VILT.y - 20, weg);
  const vilt = V2.bierviltje({ tekst: ' ' }) + `<svg x="-60" y="-40" width="${(60 + xr).toFixed(1)}" height="66" viewBox="-60 -40 ${(60 + xr).toFixed(1)} 66">${text('HOLLY', 0, 17, 46, { fill: '#1d1526', sw: 0, ls: 1 })}</svg>`;
  const s = D2.decorToog({ licht: 'laat' }) + ell(1480, 470, 90, 26, '#20253c') + g(P.dun(V2.glas({ vol: 0.4 }), 0.7), { x: 1480, y: 470, s: 2.9 }) + g(ell(4, 7, 80, 80, '#1a1a2c') + P.dun(vilt, 0.6), { x: VILT.x + dx, y: VILT.y, s: VILT.s, sy: VILT.sy });
  const hand = weg < 0.5 ? g(V.potlood({ kleur: 'bruin' }), { x: px, y: py, s: 1.3 }) + g(P.losseArm({ wie: 'coonan', lijn: 0.55, van: 42, hand: 'schrijf' }), { x: px + 68, y: py - 98, s: 1.9 }) : g(P.losseArm({ wie: 'coonan', lijn: 0.55, van: 30, hand: 'plat' }), { x: px, y: py, s: 2.0 });
  return cam(s + hand, 1.04 + (t - M.naam) * 0.03, 960, 560);
}
function plan(t) { // Opstaan, en weer gaan zitten. Twee keer
  const d = barDecor(t);
  const op = (i) => { const v = [0.16, 0, 0.07][i], w = [0.14, 0, 0.05][i]; return sl(t, [[36.75 + v, 0], [37.05 + v, 1], [37.75 + w, 1], [38.05 + w, 0], [38.35 + v, 0], [38.62 + v, 1], [39.1 + w, 1], [39.5 + w, 0]]); };
  const glazen = MAN.map(([, x], i) => g(V2.glas({ vol: 0.4 - i * 0.05 }), { x: x + 105, y: 540, s: 1.05 })).join('');
  const wie = MAN.map(([w, x], i) => {
    const k = op(i), zakt = t > 39.3, st = P.maat(w), m = k > 0.5 ? st : P.maat(w, { houding: 'zit', zitH: 370 }), kijk = (t > 37.3 && t < 38.2) || (t > 38.85 && t < 39.35) ? 0.9 : zakt ? [0.7, 0, -0.7][i] : -0.1;
    const arm = k > 0.5 ? { l: [-m.schouderX - 26, m.heup + 30], r: [m.schouderX + 26, m.heup + 30], handL: 'greep', handR: 'greep' } : { l: [-70, -400], r: [70, -400] };
    return g(w({ ...(k > 0.96 ? {} : { houding: 'zit', zitH: lerp(370, Math.max(400, -st.heup - 30), k) }), draai: kijk * 0.4, ...arm, ky: zakt ? hob(t, 39.3, 39.8) * 10 + 5 : 0, adem: Math.sin(t * 2 + i), kop: { look: kijk, lookY: zakt ? 0.7 : 0, brow: k > 0.5 ? 1 : -0.4, mond: k > 0.5 ? -0.2 : -0.8, blink: T.knipper(t, 36.6, 38.15, 39.6 + i * 0.07), ...(i === 2 ? P.kauwen(t) : {}) } }), { x, y: lerp(950, 975, k), s: 0.8 });
  }).join('');
  return cam(d.achter + d.toog + glazen + d.krukken + q(wie) + d.voor, 1.3 + (t - M.plan) * 0.02, 760, 500);
}
// Acht jaar: hetzelfde viltje, acht kringen. De naam blijft liggen
const KRING = [[1310, 560], [430, 520], [1400, 800], [520, 830], [1000, 420], [1590, 620], [250, 680], [1180, 880]];
const kring = ([x, y], j) => `<ellipse cx="${x}" cy="${y}" rx="${84 + (j % 3) * 5}" ry="${38 + (j % 3) * 2}" fill="none" stroke="#5c2f1a" stroke-width="10" stroke-opacity="0.75" stroke-dasharray="${300 + j * 23} ${24 + j * 5}"/>`;
const vilt3 = (schaduw) => g(ell(4, 7, 80, 80, schaduw) + P.dun(V2.bierviltje({}), 0.65), { x: 900, y: 660, s: 3, sy: 0.55 });
function jaren(t) {
  const u = t - M.jaren, n = Math.floor(u / 0.36), k = (u / 0.36) % 1, licht = 0.5 + 0.5 * Math.cos((u / 0.36) * Math.PI * 2);
  let s = D2.decorToog() + KRING.slice(0, Math.min(8, n + 1)).map(kring).join('') + vilt3('#4a2416');
  if (n < 8) { const [x, y] = KRING[n]; s += g(P.dun(V2.glas({ vol: 0.75 - 0.6 * k }), 0.7), { x, y: y + 24, s: 3.3 }); }
  return cam(V2.tint(s, '#7f8cc8', 0.8 * (1 - licht) + 0.1), 1.05 + u * 0.1, lerp(960, 920, u / 3.1), lerp(560, 610, u / 3.1));
}
function billy(t) { // Zijn blik gaat van de foto naar beneden
  const neer = sl(t, [[44.1, 0], [44.4, 1]]), u = t - M.billy;
  let s = rect(-400, -400, 2720, 1900, '#1c2f3a') + Array.from({ length: 16 }, (_, i) => rect(-380 + i * 170, -400, 70, 1900, '#213844')).join('') + D.gloed(520, 400, 620, 'warm', 0.35);
  s += g(P.dun(V2.rouwkrans({ erin: krans() }), 0.5), { x: 500, y: 430, s: 2.5 });
  return cam(s + q(g(Q.nahoofd('bokun', { look: lerp(-0.95, -0.35, neer), lookY: lerp(-0.25, 1, neer), draai: -0.5, brow: lerp(-0.8, 0.5, neer), mond: -0.6, lid: 0.25, kr: neer * 2, ky: neer * 16, blink: T.knipper(t, 44.15) }), { x: 1370, y: 830, s: 0.9 })), 1.02 + u * 0.05, 960, 530);
}
function vilt(t) { // Het glas komt naast de naam neer
  const k = easeIn(prog(t, 45.25, M.glas)), los = smooth(prog(t, 46.2, 46.8)), X = 1390, Y = lerp(380, 790, k);
  const s = D2.decorToog({ licht: 'laat' }) + V2.tint(KRING.map((c, j) => (j < 7 && c[0] < 1250 ? kring(c, j) : '')).join(''), '#7f8cc8', 0.75) + vilt3('#232540');
  const glas = ell(X, 786, 90, 24, '#232540') + g(P.dun(V2.glas({ vol: 0.35 }), 0.7), { x: X, y: Y, s: 3.3 }), arm = los < 1 ? q(g(P.losseArm({ wie: 'bokun', lijn: 0.55, van: 335, knik: -1, hand: los > 0.1 ? 'open' : 'greep' }), { x: X + 30 + los * 620, y: Y - 130 - los * 120, s: 2 })) : '';
  return cam(s + glas + arm, sl(t, [[M.vilt, 1.05], [46.0, 1.14], [DUUR, 1.62]]), sl(t, [[M.vilt, 980], [46.0, 980], [DUUR, 915]]), sl(t, [[M.vilt, 590], [46.0, 590], [DUUR, 640]]));
}

const SHOTS = [[M.dichtbij, stoep], [M.foto, dichtbij], [M.tas, foto], [M.agent, tas], [M.val, agent], [M.goot, val], [M.bar, goot], [M.naam, bar], [M.plan, naam], [M.jaren, plan], [M.billy, jaren], [M.vilt, billy], [Infinity, vilt]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
