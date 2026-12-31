// Hoofdstuk 6: SEVEN AGAINST SEVEN. Scène 21-24, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[5];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const GRIJS = 0.8;

// Momenten die ook het geluid gebruikt
export const M = {
  ruk: [0.5, 1.3, 2.6, 3.4, 4.2, 4.95], dicht: 2.45, zeven: [3.5, 4.35], wijd: 3.45, hand: 5.55, til: 6.05, schiet: 6.35, plof: 6.95, zes: 6.55,
  gang: 8.3, straat: 10.2, hoed: 11.25, stil: 12.75,
  rood: 13.15, stempel: 14.02, weg: 14.75, vlucht: 15.2, agent: 17.05, kantoor: 18.35, plak: 19.5, bord: 20.55, val: 21.05,
  groen: 22.4, klein: 23.45, borst: 24.15, raak: [24.75, 25.3], zaag: 26.4,
  r: [26.65, 27.55, 28.2, 28.68, 29.0], g: [27.1, 27.9, 28.46, 28.85, 29.16],
  draad: 29.38, vonk: 29.86, trein: 31.78, laat: 32.42, balkon: 33.05, station: 34.5, tik: 35.15, loer: 36.45,
  stapel: 37.5, leg: [37.95, 38.45, 38.85, 39.2, 39.5, 39.78, 40.04, 40.28, 40.5, 40.7, 40.88, 41.05, 41.2, 41.33], stop: 41.6, wis: [42.2, 42.75],
  go: 43.4, pak: 45.15, licht: 45.75, om: 46.45, neer: 47.25,
};
const A = (o = {}) => D.decorA({ boeken: 0, klok: [9, 20], ...o });

// ==================== Scène 21: touwtrekken om een tafel ====================
const TX = 1010, VLOER = 965, SM = 0.56, TAFEL = g(D.tafelA({ x: -190, b: 380, y: 0 }), { s: 1.18 }), TB = 224;
const trekker = (links, i, t, na) => {
  const dir = links ? 1 : -1, spanning = na < 0 ? M.ruk.reduce((a, m) => a + bult(t, m, m + 0.55), 0) : 0;
  const P0 = { houding: 'trek', draai: dir * 0.8, fase: 0.12 + 0.05 * Math.sin(t * 9 + i) + 0.04 * spanning, leun: -dir * (3 + 5 * spanning), adem: Math.sin(t * 5 + i), kop: { knijp: 0.5 + 0.4 * spanning, brow: 0.8, mond: -0.7, open: spanning > 0.5 ? 0.35 : 0, look: dir * 0.5, blink: T.knippert(t, i * 1.7 + (links ? 0 : 5)) } };
  if (i === 0) P0.greepY = -470;
  return P0;
};
const plekX = (links, i) => TX + (links ? -1 : 1) * (TB + (links ? 95 : 132) + i * 86);
const BOUWR = ['breed', 'dik', 'gewoon', 'smal', 'dik', 'smal', 'gewoon'];
function vergadering(t) {
  const na = t - M.schiet, dichtbij = t >= M.dicht && t < M.wijd;
  const ruk = M.ruk.reduce((a, m) => a + bult(t, m, m + 0.55) * Math.sin((t - m) * 40), 0);
  const tx = TX + (na < 0 ? ruk * 2.5 : sl(na, [[0, 0], [0.5, 275, 'snel'], [0.62, 260]]));
  const weg = t > M.hand, op = sl(t, [[M.til, 0], [M.til + 0.4, -1150, 'snel']]);
  let achter = '', voor = '';
  // groen links, Ramsey vooraan; rood rechts
  for (let i = 6; i >= 1; i--) {
    const P0 = trekker(true, i, t, na), x0 = plekX(true, i);
    if (na > 0) { // hun voorman is weg: ze schieten mee naar voren en kijken daarna verbaasd omhoog
      const k = easeOut(prog(na, 0, 0.55)), rust = na > 0.75;
      achter += g(Q.bestuurslid('groen', i - 1, rust ? { draai: 0.5, adem: Math.sin(t * 3 + i), kr: 5, kop: { wide: 0.8, brow: -1, look: 0.6, lookY: 0, mond: -0.5, blink: T.knippert(t, i) } } : { ...P0, houding: 'ren', fase: na * 1.6 + i * 0.2, leun: 10 }), { x: x0 + 120 * k, y: VLOER, s: SM });
    } else achter += g(Q.bestuurslid('groen', i - 1, P0), { x: x0 - ruk, y: VLOER, s: SM });
  }
  for (let i = 6; i >= 0; i--) {
    const P0 = trekker(false, i, t, na), x0 = plekX(false, i), val = prog(na, 0.05 + i * 0.03, 0.42 + i * 0.03);
    if (na > 0) {
      const juicht = na > 1.1 + i * 0.06;
      achter += juicht ? g(Q.bestuurslid('rood', i, { ...Q.pose('juich', BOUWR[i], { k: 1, t: t + i * 0.2 }), adem: Math.sin(t * 5 + i) }), { x: x0 + 190, y: VLOER - Math.abs(Math.sin(t * 8 + i)) * 24, s: SM })
        : g(Q.bestuurslid('rood', i, { ...P0, leun: 10 + 26 * easeOut(val), kop: { wide: 1, brow: -1, open: 0.6, look: -0.6 } }), { x: x0 + 190 * easeOut(val), y: VLOER + 14 * val, s: SM });
    } else achter += g(Q.bestuurslid('rood', i, P0), { x: x0 + ruk, y: VLOER, s: SM });
  }
  const P0 = trekker(true, 0, t, -1), hangt = t >= M.til - 0.05;
  if (!hangt) voor += g(Q.ramseyX({ ...P0, kop: { ...P0.kop, grijs: GRIJS, trek: t > 3.45 ? 1 : 0, ...(weg ? { look: 0, lookY: 0, wide: 0.7, knijp: 0, brow: -0.6, mond: -0.4 } : {}) } }), { x: plekX(true, 0) - ruk, y: VLOER, s: SM });
  else if (op > -1100) voor += g(Q.ramseyX({ houding: 'spring', draai: 0.8, fase: t * 1.5, leun: Math.sin(t * 20) * 5, kop: { grijs: GRIJS, wide: 1, brow: -1, mond: -0.8, open: 0.5 } }), { x: plekX(true, 0), y: VLOER - 14 + op, s: SM });
  // de rode mouw uit het plafond
  const hy = VLOER - 910 * SM, kx = plekX(true, 0) - 34, arm = t >= M.hand ? g(P.losseArm({ wie: 'erie', van: 276, hand: t < M.hand + 0.28 ? 'open' : 'greep' }), { x: kx, y: hy + (hangt ? op : sl(t, [[M.hand, -640], [M.hand + 0.28, 0, 'snel']])), s: 1.35 }) : '';
  const wand = A({ plankjes: [{ tekst: 'RAMSEY', r: Math.sin(t * 4) * 1.5 }] }).achter;
  const teller = (n, x, c, m) => { const k = t < m ? 0 : easeOut(prog(t, m, m + 0.16)), hup = n === '6' ? bult(t, m, m + 0.4) * 0.35 : 0; return k ? g(text(n, 0, 70, 220, { fill: c, sw: 26 }), { x, y: 200, s: (2 - k) * (1 + hup) }) : ''; };
  const w = wand + achter + g(TAFEL, { x: tx, y: VLOER - 296, r: na > 0 ? bult(na, 0, 0.5) * -7 : ruk * 0.5 }) + voor + arm;
  if (dichtbij) return cam(w, sl(t, [[M.dicht, 1.36], [M.wijd, 1.46]]), TX, 630, stoot(t, 2.7, 5));
  const nu = t >= M.wijd ? teller(t < M.zes ? '7' : '6', 300, '#7fd0a0', t < M.zes ? M.zeven[0] : M.zes) + teller('7', 1620, '#ff7a70', M.zeven[1]) : '';
  return cam(w, sl(t, [[0, 0.98], [M.dicht, 1.04], [M.wijd, 0.97], [M.hand, 0.98], [M.gang, 0.98]]), sl(t, [[M.schiet, TX], [M.plof + 0.2, TX + 85]]), 545, stoot(t, M.plof, 20)) + nu;
}
// De jonge advocaat rent weg met een map
const MAP = g(V2.map({ kleur: 'rood' }), { y: 20, s: 0.72, r: -8 });
const VREN = 1.75 * 761 * (372 / 430); // rensnelheid per schaal 1, zodat de voeten niet glijden
const renner = (t, x, y, s, extra = {}) => g(Q.jongeAdvocaat({ houding: 'ren', draai: 0.8, fase: t * 1.75, opHoed: 'l', r: [118, -430 + Math.sin(t * 22) * 14], handR: 'greep', vastR: MAP, kop: { look: 0.6, brow: -0.4, open: 0.25, mond: 0.3, blink: T.knipper(t, 9.4, 11.9) }, ...extra }), { x, y, s });
function gang(t) {
  const u = t - M.gang, s = 0.86, x = 130 + VREN * s * u;
  const wijzer = Q.bestuurslid('rood', 2, { ...Q.pose('wijs', 'gewoon', { k: smooth(prog(t, 8.45, 8.75)) }), draai: 0.7, kop: { look: 0.8, open: 0.4, brow: 0.6 } });
  return cam(A({ plankjes: [{ tekst: 'RAMSEY', r: Math.sin(t * 5) * 2 }], deur: easeOut(prog(t, 9.0, 9.3)) * 0.95 }).achter + g(wijzer, { x: 330, y: 1000, s: 0.8 }) + renner(t, x, 1010, s), sl(t, [[M.gang, 1.12], [M.straat, 1.18]]), sl(t, [[M.gang, 760], [9.7, 1240], [M.straat, 1260]]), 585);
}
function straat(t) {
  const u = t - M.straat, stil = t > M.stil, s = 0.8, cx = 3300 + VREN * s * (Math.min(t, M.stil) - M.straat);
  const waait = t > M.hoed && t < M.hoed + 0.75, k = prog(t, M.hoed, M.hoed + 0.75), X = 860 + 40 * Math.sin(u * 1.3), Y = 985;
  // windvlaag: de hoed schiet omhoog en hij vangt hem weer
  const hoed = waait ? g(V.strohoed(), { x: X + 30 - 90 * Math.sin(k * Math.PI), y: Y - 800 * s - 120 * Math.sin(k * Math.PI), r: -360 * smooth(k), s: 0.76 }) : '';
  const fig = stil ? g(Q.jongeAdvocaat({ draai: 0.5, opHoed: 'l', r: [120, -400], handR: 'greep', vastR: MAP, adem: Math.sin(t * 14) * 2, kr: -4, kop: { look: 0.7, lookY: 0, open: 0.4, wide: 0.4 } }), { x: X, y: Y, s })
    : renner(t, X, Y, s, waait ? { hoed: false, opHoed: undefined, l: [-60 + 40 * k, -850 - 50 * Math.sin(k * Math.PI)], handL: 'open', kop: { look: -0.2, lookY: 0, wide: 0.9, brow: -1, open: 0.6 } } : {});
  const d = D2.decorStraat({ moment: 'dag', x: cx, gewoon: true, t });
  const strepen = stil ? '' : [0, 1, 2, 3].map((i) => { const x = 1900 - ((u * 2600 + i * 730) % 2700); return line([[x, 330 + i * 130], [x + 210, 330 + i * 130]], 5, '#fff6d8'); }).join('');
  return cam(d.achter + strepen + fig + hoed + d.voor, sl(t, [[M.straat, 1.04], [M.hoed, 1.14], [M.rood, 1.2]]), 930, 565);
}

// ==================== Rechters ====================
// Hoogte van de stempel: 0 = op het papier, 1 = opgeheven
function hef(t, slagen) {
  let vorig = null, volg = null; for (const m of slagen) { if (m <= t) vorig = m; else { volg = m; break; } }
  const gat = vorig !== null && volg !== null ? volg - vorig : 9, op = vorig === null ? 1 : smooth(prog(t, vorig + 0.09, vorig + 0.09 + Math.min(0.32, gat * 0.45)));
  return op * (volg === null ? 1 : 1 - easeIn(prog(t, volg - 0.12, volg)));
}
const DR = D.decorE({ gordijn: 'rood' }), DG = D.decorE({ gordijn: 'groen' });
const platVel = (x, y, s = 0.8) => g(V.vel(), { x, y, s, sy: 0.16 });
const opTafel = (n, zaad) => (n ? g(V.stapel(n * 15, { b: 150, zaad }), { x: 690, y: 584, s: 0.8 }) : '');
function barnard(t, slagen, { kop = {}, blad = true, n = 0 } = {}) {
  const h = hef(t, slagen);
  const fig = { l: [-210, -548], handL: 'plat', r: [262 + 30 * h, -668 - 190 * h], buigR: -0.8, handR: 'greep', vastR: V.stempel({ tekst: 'STOP' }), leun: lerp(4, -5, h), adem: Math.sin(t * 2.4), kop: { look: 0.4, lookY: 1 - h, mond: 1, brow: 0.4, blink: T.knippert(t, 3), ...kop } };
  return DR.achter + P.aanTafel(Q.barnard, fig, { x: 960, y: 1020, s: 0.85 }, DR.balie + (blad ? platVel(1183, 582) : '') + opTafel(n, 2), 560);
}
function peckham(t, slagen, { kop = {}, blad = true, n = 0 } = {}) {
  const h = hef(t, slagen);
  const fig = { l: [-150, -545], handL: 'plat', r: [170 + 20 * h, -602 - 150 * h], handR: 'greep', vastR: g(V.stempel({ tekst: 'STOP', kleur: V.K.groen, kleurS: V.K.groenS }), { s: 0.55 }), leun: lerp(2, -3, h), adem: Math.sin(t * 2), kop: { look: 0.3, lookY: 1 - h, mond: -0.6, blink: T.knippert(t, 8), ...kop } };
  return DG.achter + P.aanTafel(Q.peckham, fig, { x: 960, y: 1020, s: 0.85 }, DG.balie + (blad ? platVel(1108, 578, 0.6) : '') + opTafel(n, 5), 560);
}
// Vel dat flappert in de lucht
const flap = (t, x, y, s, r = 0) => g(V.vel(), { x, y, s, sx: 0.72 + 0.28 * Math.cos(t * 15), r: r + Math.sin(t * 9) * 12 });

// ==================== Scène 22: het vliegende vel ====================
function roodshot(t) {
  const los = t > M.weg, k = easeIn(prog(t, M.weg, M.vlucht));
  const w = barnard(t, [M.stempel], { blad: !los, kop: { lookY: t < M.stempel + 0.3 ? 1 : 0, look: t < M.stempel + 0.35 ? 0.4 : los ? 0.8 : 0, brow: t > M.stempel + 0.3 ? -0.2 : 0.7 } });
  const vel = los ? flap(t, lerp(1183, 1500, k), lerp(560, 330, k) - 90 * Math.sin(k * 3.1), lerp(0.7, 2.6, k), k * 40) : '';
  return cam(w + vel, sl(t, [[M.rood, 1.08], [M.stempel - 0.15, 1.16], [M.stempel, 1.27, 'snel'], [M.vlucht, 1.3]]), 1020, 480, stoot(t, M.stempel, 26));
}
function vlucht(t) {
  const u = t - M.vlucht;
  if (t < M.agent) { // over de straat, langs de jonge advocaat
    const cx = 3900 + 1500 * u, d = D2.decorStraat({ moment: 'dag', x: cx, gewoon: true, t }), jx = 5300 - cx, dr = clamp((960 - jx) / 500, -0.8, 0.8);
    return cam(d.achter + g(Q.jongeAdvocaat({ draai: dr, opHoed: 'l', r: [120, -400], handR: 'greep', vastR: MAP, kop: { look: dr * 1.2, lookY: 0, wide: 0.8, open: 0.5, brow: -0.6 } }), { x: jx, y: 985, s: 0.78 }) + d.voor + flap(t, 960 + Math.sin(u * 5) * 50, 195 + Math.sin(u * 7) * 30, 1.05, 14), 1.12, 960, 520);
  }
  const v = t - M.agent, cx = 2200 + 150 * v, d = D2.decorStraat({ moment: 'dag', x: cx, t }), X = 2750 - cx, vx = sl(v, [[0, 260], [1.3, 1900]]), tik = Math.max(0, Math.sin(t * 9)), kijk = clamp((vx - X) / 420, -0.9, 0.9);
  const ag = g(Q.agent({ draai: kijk * 0.7, r: [150, -640 + tik * 40], handR: 'greep', vastR: Q.knuppel(), l: [-60, -590], handL: 'open', kop: { look: kijk, brow: 0.8, lookY: 0, knijp: 0.3 } }), { x: X, y: 1000, s: 0.68 });
  return cam(d.achter + ag + d.voor + flap(t, vx, 300 + Math.sin(v * 7) * 50 - 80 * v, 1.05, 10), 1.18, 960, 560);
}
function plakt(t) {
  const na = t - M.plak, v = prog(t, 19.0, M.plak), stoel = { x: 1370, y: 1000, s: 0.8 };
  // hij wrijft in zijn handen en zakt half; daar blijft hij hangen
  const zak = sl(t, [[18.75, 0], [M.plak, 1]]), hang = na > 0, tril = hang ? Math.sin(t * 38) * 3 * Math.exp(-na * 1.2) : 0;
  const kop = { grijs: GRIJS, look: hang ? sl(t, [[M.plak, -0.7], [19.95, -0.7], [20.05, 0.2]]) : -0.2, lookY: na > 0.15 && na < 0.55 ? 1 : 0, wide: hang ? 0.9 : 0, brow: hang ? -1 : 0, mond: hang ? -0.6 : 0.4, blink: T.knipper(t, 18.7, 20.0, 20.3) };
  const stop = g(V.vel(), { x: -70, y: -610, r: -8 + tril, s: 0.86 });
  const fig = zak < 0.12 ? Q.ramseyX({ draai: -0.4, l: [-30 + 30 * Math.sin(t * 16), -560], r: [30 + 30 * Math.sin(t * 16), -575], handL: 'plat', handR: 'plat', adem: Math.sin(t * 2), kop })
    : Q.ramseyX({ houding: 'buk', draai: -0.6, leun: lerp(6, 28, zak) + tril * 0.4, l: hang ? [-250, -560 + tril * 3] : [-120, -470], r: hang ? [190, -520 - tril * 3] : [120, -400], handL: 'open', handR: 'open', tussen: hang ? stop : '', kop });
  const vel = !hang && v > 0 ? flap(t, lerp(120, stoel.x - 60, v), lerp(300, stoel.y - 480, v) - 60 * Math.sin(v * 3), lerp(1.2, 0.7, v)) : '';
  const w = A({ plankjes: [{ tekst: 'RAMSEY', r: hang ? Math.exp(-na * 2) * Math.sin(na * 14) * 9 : 0 }], klok: [2, 5] }).achter + g(D.stoel({ dir: -1, zitH: 270 }), { x: stoel.x + 60, y: stoel.y, s: stoel.s }) + g(fig, stoel) + vel;
  return cam(w, sl(t, [[M.kantoor, 1.12], [M.plak - 0.1, 1.22], [M.plak + 0.1, 1.32, 'snel'], [M.bord, 1.4]]), sl(t, [[M.kantoor, 1060], [M.plak, 1180]]), sl(t, [[M.kantoor, 570], [M.plak, 500]]), stoot(t, M.plak, 16));
}
function valt(t) {
  const na = t - M.val, los = na > 0.18, r = na > 0 ? -34 * easeOut(prog(na, 0, 0.12)) : Math.sin(t * 9) * 5 * prog(t, M.bord, M.val);
  const haak = los ? -34 * Math.exp(-(na - 0.18) * 0.9) * Math.cos((na - 0.18) * 7) : r * 0.4, u = Math.max(0, na - 0.18);
  const w = A({ plankjes: los ? [] : [{ tekst: 'RAMSEY', r }], haak, klok: [2, 5] }).achter;
  const val = los && u < 0.9 ? g(V.plankje({ tekst: 'RAMSEY' }), { x: 1010 - 260 * u, y: 265 - 190 * u + 1500 * u * u, r: -34 - 250 * u, s: 0.8 }) : '';
  const kijk = sl(t, [[M.bord, 0], [M.val + 0.1, -0.1], [M.val + 0.6, -0.9, 'snel'], [21.9, -0.9], [22.0, 0, 'snel']]);
  // Ramsey hangt nog steeds, links onder het bord
  const ram = g(Q.ramseyX({ draai: -0.3, leun: -12, l: [-230, -560], r: [230, -600], handL: 'open', handR: 'open', tussen: g(V.vel(), { x: 6, y: -600, r: 6 + Math.sin(t * 5), s: 0.86 }), ky: na > 0.65 ? 8 : 0, kop: { grijs: GRIJS, look: kijk, lookY: na > 0.5 && t < 21.95 ? 1 : 0, wide: 0.7, brow: -1, mond: -0.7, trek: t > 22.05 ? 1 : 0, blink: T.knipper(t, 20.8, 21.95) } }), { x: 1430, y: 1100, s: 0.86 });
  return cam(w + ram + val, sl(t, [[M.bord, 1.4], [M.groen, 1.52]]), 1170, 460, stoot(t, M.val + 0.8, 8));
}

// ==================== Scène 23: rood tegen groen ====================
function groenshot(t) {
  const los = t > 23.85, k = easeIn(prog(t, 23.85, M.borst));
  return cam(peckham(t, [M.klein], { blad: !los, kop: { brow: 0.5, liftR: t > 23.6 ? 1 : 0, lookY: t < 23.65 ? 1 : 0, look: t > 23.65 ? 0 : 0.3 } }) + (los ? flap(t, lerp(1108, 1450, k), lerp(550, 260, k), lerp(0.6, 2, k), 20) : ''), sl(t, [[M.groen, 1.1], [M.klein, 1.24], [M.borst, 1.28]]), 1000, 480, stoot(t, M.klein, 7));
}
function tegenpartij(t) {
  const man = (i, x, m, j) => {
    const na = t - m, hang = na > 0, tr = hang ? Math.sin(t * 36) * Math.exp(-na * 3) * 6 : 0;
    return g(Q.bestuurslid('rood', i, hang ? { l: [-230, -600 + tr], r: [230, -600 - tr], handL: 'open', handR: 'open', leun: tr * 0.4, tussen: g(V.vel(), { x: 0, y: -545, r: j ? -7 : 6, s: 0.86 }), kop: { wide: 0.9, brow: -1, mond: -0.8, lookY: na < 0.7 ? 1 : 0, look: na < 0.7 ? 0 : j ? -0.9 : 0.9, blink: T.knipper(t, m + 0.75) } }
      : { ...Q.pose('juich', BOUWR[i], { k: 1, t }), kop: { mond: 1, open: 0.5, look: j ? -0.4 : 0.4 } }), { x, y: 1010 - (hang ? 0 : Math.abs(Math.sin(t * 9 + j)) * 22), s: 0.78 });
  };
  const vlieg = (m, x, van) => { const k = prog(t, m - 0.42, m); return k > 0 && k < 1 ? flap(t, lerp(van, x, k), lerp(240, 585, k), lerp(1.4, 0.68, k)) : ''; };
  return cam(A({ klok: [3, 30] }).achter + man(0, 700, M.raak[0], 0) + man(3, 1190, M.raak[1], 1) + vlieg(M.raak[0], 700, 2000) + vlieg(M.raak[1], 1190, 2100), sl(t, [[M.borst, 1.12], [M.raak[1], 1.25], [M.zaag, 1.36]]), 945, sl(t, [[M.borst, 600], [M.zaag, 540]]), stoot(t, t > M.raak[1] ? M.raak[1] : M.raak[0], 12));
}
function zaag(t) {
  const nr = M.r.filter((m) => t > m + 0.4).length, ng = M.g.filter((m) => t > m + 0.4).length, moe = t > 29.2;
  const half = (svg, x, cx, dy, m) => `<svg x="${x}" y="0" width="954" height="1080" viewBox="${x} 0 954 1080">${T.camera(svg, { z: 1.12, cx, cy: 440 + dy, naarX: x + 477, naarY: 500, ...stoot(t, m, 11) })}</svg>`;
  const lr = M.r.filter((m) => t >= m).at(-1) ?? 0, lg = M.g.filter((m) => t >= m).at(-1) ?? 0;
  const duw = (hef(t, M.g) - hef(t, M.r)) * 22; // de een omhoog, de ander omlaag: twee mannen aan een zaag
  const kop = moe ? { open: 0.5, mond: -0.3, brow: -0.6 } : { brow: 1, knijp: 0.3 };
  const s = half(barnard(t, M.r, { n: ng, kop: { ...kop, look: 0.9 } }), 0, 1015, duw, lr) + half(peckham(t, M.g, { n: nr, kop: { ...kop, look: -0.9, lookY: 0 } }), 966, 965, -duw, lg) + rect(952, -20, 16, 1120, INK) + rect(957, -20, 6, 1120, '#ffd24a');
  const boog = (m, a, b, z) => { const k = prog(t, m + 0.08, m + 0.42); return k > 0 && k < 1 ? g(V.vel(), { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k) - 330 * Math.sin(k * Math.PI), r: z * 330 * k, s: 0.6 }) : ''; };
  return s + M.r.map((m) => boog(m, [665, 620], [1140, 630], 1)).join('') + M.g.map((m) => boog(m, [1600, 620], [190, 630], -1)).join('') + (t > M.draad - 0.1 ? V2.telegraafdraad({ k: easeIn(prog(t, M.draad, M.vonk)), t, y: 62, slap: 46 }) : '');
}
const jurist = (q) => Q.man({ bouw: 'smal', hoed: 'bol', jas: 'petrol', vest: 'grijs', broek: 'zwart', haar: 'grijs', snor: 'streep', huid: 'licht', bril: true, ...q });
const GMAP = g(V2.map({ kleur: 'groen' }), { y: 26, s: 0.8, r: -5 });
function trein(x, rij, s, t) {
  const raam = (i) => (i === 5 ? g(jurist({ draai: 0.4, kop: { look: 0.5, blink: T.knippert(t, 2) } }), { y: 366, s: 0.42 }) : '');
  return D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 0.42, drift: -110 }) + g(D.rijtuig({ rij, licht: 1, hoofden: raam }), { x: x - 1290 * s, y: 905, s }) + g(D.locomotief({ rij }), { x, y: 905, s });
}
function vonkshot(t) {
  const u = t - M.vonk, vx = 1000 + 1750 * u, cx = vx - 1180, tx = 3000 + 55 * u, d = D2.decorG({ moment: 'dag', x: cx, vonk: vx, zijspoor: false, t });
  return cam(d.achter + d.spoor + trein(tx - cx, (55 * u) / 0.62, 0.62, t) + d.voor, 1.06, 960, 640);
}
function treinshot(t) {
  // Het licht verspringt van dag naar schemer: uren later, bijna even ver
  const laat = t >= M.laat, u = t - M.trein, d = D2.decorG({ moment: laat ? 'schemer' : 'dag', x: 400 + 20 * u + (laat ? 900 : 0), zijspoor: false, t });
  return cam(d.achter + d.spoor + trein(1130 + 62 * u, (62 * u) / 0.62, 0.62, t) + d.voor, sl(t, [[M.trein, 1.1], [M.balkon, 1.2]]), sl(t, [[M.trein, 960], [M.balkon, 830]]), 650);
}
function balkon(t) {
  const u = t - M.balkon, hob = Math.abs(Math.sin(t * 5)) * 5, d = D2.decorG({ moment: 'schemer', x: 3000 + 150 * u, zijspoor: false, t }), w = D2.wagonBalkon({ hobbel: hob }), kijkt = t > 33.7;
  const man = g(jurist({ draai: kijkt ? -0.5 : 0.2, l: [-40, -500], r: kijkt ? [150, -700] : [70, -490], handL: 'greep', handR: 'greep', vastL: GMAP, vastR: kijkt ? g(V2.zakhorloge({ uur: 6, minuut: 40, sec: t * 6 }), { s: 0.8, y: 78 }) : '', kr: Math.sin(t * 5) * 2, adem: Math.sin(t * 2), kop: { look: kijkt ? sl(t, [[33.75, 0.8], [34.1, 0.8], [34.2, -0.9]]) : -0.6, lookY: kijkt && t < 34.15 ? 1 : 0, lid: 0.4, mond: -0.7, blink: T.knipper(t, 33.4, 34.15) } }), { x: 450, y: 862 + hob, s: 0.6 });
  return cam(d.achter + d.spoor + w.wagon.replaceAll('#8f2734', '#2f6a4c').replaceAll('#4d0f1e', '#153a2a') + man + w.hek, sl(t, [[M.balkon, 1.36], [M.station, 1.48]]), 600, 565);
}
const BANK = (() => { const pl = (x, y, b, h) => V.blok(x, y, b, h, '#6b4a3a', 6); return pl(-330, -560, 660, 34) + pl(-330, -500, 660, 34) + pl(-300, -560, 26, 560) + pl(274, -560, 26, 560) + pl(-340, -300, 680, 34); })();
function station(t) {
  const k = prog(t, M.station + 0.1, M.tik), d = D2.decorG({ moment: 'nacht', x: 260, zijspoor: false, vonk: k < 1 ? lerp(180, 1500, k) : null, stations: [{ x: 1660, naam: 'STATION' }], t });
  // De bode slaapt al; het telegram valt op zijn schoot. Eén keer kijken, niets, weer slapen
  const loert = t > M.loer && t < 37.12, snurk = Math.sin(t * 3.4), schok = bult(t, M.tik, M.tik + 0.25), kijk = sl(t, [[M.loer, 0], [M.loer + 0.15, -0.9, 'snel'], [36.95, -0.9], [37.08, 0]]);
  const fig = Q.bode({ houding: 'zit', zitH: 300, draai: kijk * 0.5, kr: loert ? -6 : 15 + snurk * 3, ky: loert ? 0 : 12 + snurk * 4, leun: loert ? -3 : 4, adem: snurk * 2.4, l: [-60, -420 - schok * 20], r: [78, -415 - schok * 20], handL: 'greep', handR: 'greep', kop: { blink: loert ? 0 : 1, look: kijk, liftL: loert ? 0.7 : 0, open: loert ? 0 : 0.3 + 0.3 * snurk, mond: loert ? -0.4 : 0.2 } });
  const tele = g(V.vel(), { x: 9, y: -470 + sl(t, [[M.tik - 0.25, -900], [M.tik, 0, 'snel']]) - schok * 24, r: 5 + snurk * 2 + (t < M.tik ? 200 * (M.tik - t) : 0), s: 0.8 });
  const z = !loert && t > M.tik ? [0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return text('Z', 760 + q * 130 + Math.sin(q * 6) * 14, 380 - q * 170, 34 + q * 44, { fill: '#cfe2ff', op: Math.sin(q * Math.PI) }); }).join('') : '';
  return cam(d.achter + d.spoor + g(BANK + fig + (t > M.tik - 0.25 ? tele : ''), { x: 700, y: 950, s: 0.76 }) + d.voor + z, sl(t, [[M.station, 1.16], [36.2, 1.3], [M.stapel, 1.36]]), sl(t, [[M.station, 900], [36.2, 840], [M.loer, 840], [M.stapel, 800]]), 560);
}

// ==================== Scène 24: de stapel ====================
const HOOG = (n) => 15 + (n - 1) * 16.2, FX = 960, FY = 1340;
const leegVel = (tekst) => p([[-95, -120], [95, -120], [95, 120], [-95, 120]], V.K.papier, 6) + f([[64, -117], [92, -117], [92, 117], [40, 117]], V.K.papierS, 0.55) + (tekst ? text(tekst, 0, 62, 170, { fill: '#2a1a14', sw: 0 }) : '');
const DA = A({ klok: [4, 45] });
const toren = (h, top, wiebel = 0) => g(V.stapel(h, { b: 230 }) + g(top, { x: 6, y: -Math.max(1, Math.round(h / 15)) * 15 - 11, s: 0.98, sy: 0.13 }), { x: FX, y: 806, r: wiebel });
function stapelen(t) {
  const n = M.leg.filter((m) => t >= m).length, vorig = n ? M.leg[n - 1] : M.stapel - 0.1, volg = M.leg[n], h = n ? HOOG(n) : 0, top = -534 - h - 26;
  const k = volg ? prog(t, vorig, volg) : 1, rechts = n % 2 === 0, z = rechts ? 1 : -1;
  // hand haalt een vel van opzij, houdt het op (STOP) en slaat het neer
  const pad = (q) => (q < 0.3 ? [lerp(95, 270, q / 0.3), lerp(top, -560, q / 0.3)] : q < 0.72 ? [lerp(270, 210, (q - 0.3) / 0.42), lerp(-560, top - 130, smooth((q - 0.3) / 0.42))] : [lerp(210, 95, easeIn((q - 0.72) / 0.28)), lerp(top - 130, top, easeIn((q - 0.72) / 0.28))]);
  const a = volg ? pad(k) : [150, -540], act = [z * a[0], a[1]], rust = [-z * 165, -543], heeft = volg && k > 0.3;
  const vast = heeft ? g(V.vel(), { x: 0, y: -74, s: 0.8, r: z * (k > 0.72 ? 80 * easeIn((k - 0.72) / 0.28) : 8) }) : '', grijpt = volg ? 'greep' : 'plat';
  const q = { adem: Math.sin(t * 2), leun: volg ? z * 2 : 0, kop: { look: volg ? z * 0.4 : 0, lookY: volg ? 1 : 0, knijp: 0.2, mond: -0.5, blink: T.knipper(t, 38.2, 39.9, 41.48) }, handL: rechts ? 'plat' : grijpt, handR: rechts ? grijpt : 'plat', l: rechts ? rust : act, r: rechts ? act : rust, vastL: rechts ? '' : vast, vastR: rechts ? vast : '' };
  const w = DA.achter + P.aanTafel(Q.valkenburgX, q, { x: FX, y: FY, s: 1 }, DA.meubel + (n ? toren(h, V.vel()) : ''), 774);
  return cam(w, sl(t, [[M.stapel, 1.5], [38.6, 1.4], [M.stop, 1.24]]), sl(t, [[M.stapel, 1010], [38.6, 1130], [M.stop, 1160]]), sl(t, [[M.stapel, 690], [38.6, 640], [41.3, 500]]), stoot(t, vorig, n ? 4 : 0));
}
const WAND = rect(-300, -300, 2520, 1700, '#6b2f3c') + Array.from({ length: 13 }, (_, i) => rect(-260 + i * 180, -300, 60, 1700, INK, 0.12)).join('') + f([[300, -200], [1100, -200], [1900, 1300], [900, 1300]], '#ffe2a6', 0.13);
function stopstop(t) {
  const n = M.wis.filter((m) => t >= m).length, eind = [...M.wis, M.go]; let s = ''; const inn = sl(t, [[M.stop, 700], [M.stop + 0.14, 0, 'snel']]);
  for (let i = 2; i >= n; i--) { const weg = i < 2 ? easeIn(prog(t, eind[i] - 0.14, eind[i])) : 0; s += g(V.vel({ zaad: i * 4 + 1 }), { x: 960 + (i - n) * 14 - weg * 1500, y: 470 + inn + (i - n) * 10, r: (i - n) * 3 - 2 - weg * 40, s: 2.75 }); }
  // de hand van Van Valkenburg veegt telkens het bovenste vel weg
  const hk = n < 2 ? prog(t, eind[n] - 0.14, eind[n] + 0.04) : 0, terug = n ? 1 - prog(t, eind[n - 1], eind[n - 1] + 0.28) : 0;
  s += g(P.losseArm({ wie: 'valkenburg', van: 48, hand: 'greep' }), { x: 1215 - 900 * hk - 120 * terug, y: 610 + inn + Math.sin(t * 3) * 6 + 300 * terug, s: 1.9 });
  return cam(WAND + s, sl(t, [[M.stop, 1], [M.go, 1.1]]), 960, 500, stoot(t, n ? M.wis[n - 1] + 0.02 : M.stop + 0.14, 8));
}
function vraag(t) {
  const h = HOOG(14), gelegd = t >= M.neer, wieb = gelegd ? Math.exp(-(t - M.neer) * 2) * Math.sin((t - M.neer) * 13) * 3 : 0, pak = t >= M.pak, top = -534 - h - 40;
  // zijn hand: pakt, houdt het vel tegen het licht, draait het om, legt het neer
  const r = sl(t, [[44.75, [150, -540]], [M.pak, [300, -640]], [45.4, [300, -640]], [M.licht, [262, -960]], [47.0, [255, -950]], [M.neer, [110, top + 10], 'snel'], [47.55, [150, -540]]]);
  const om = Math.cos(prog(t, M.om, M.om + 0.4) * Math.PI), neer = prog(t, 47.0, M.neer), velv = pak && !gelegd ? g(leegVel(om > 0 ? '?' : ''), { x: 22 - 22 * neer, y: -76 + 60 * neer, s: 0.95, sx: Math.max(0.05, Math.abs(om)), r: 3 + 76 * neer }) : '';
  const kijkt = t < 44.75 ? sl(t, [[43.5, 0], [43.75, 0.8, 'snel']]) : t < 47 ? 0.75 : 0;
  const q = { l: [-150, -540], handL: 'plat', r, handR: t < 44.75 || t > 47.4 ? 'plat' : 'greep', vastR: velv, draai: t < 47 ? 0.3 * prog(t, 43.6, 43.9) : 0, kr: t > M.licht && t < 47 ? 5 : 0, adem: Math.sin(t * 2), kop: { look: kijkt, lookY: t > 47.0 && t < 47.5 ? 1 : 0, liftR: t > 44.1 && t < 47 ? 1 : 0, brow: t > 47.6 ? -0.6 : 0, liftL: t > 47.7 ? 1 : 0, mond: -0.5, knijp: t > M.licht && t < 47 ? 0.6 : 0, blink: T.knipper(t, 43.9, 45.5, 46.95, 47.85) } };
  // rode mouw houdt het vraagteken voor
  const ax = sl(t, [[43.45, 700], [43.85, 0, 'snel'], [45.3, 0], [45.7, 700]]), nee = t < M.pak ? Math.sin(t * 7) * 5 : 0;
  const rood = t < 45.75 ? g(P.losseArm({ wie: 'erie', van: 12, hand: t > M.pak + 0.08 ? 'open' : 'greep' }), { x: 1372 + ax, y: 690 + nee, s: 1.35 }) : '';
  const vr = !pak ? g(leegVel('?'), { x: 1290 + ax, y: 640 + nee, s: 0.95, r: 3 }) : '';
  const w = DA.achter + P.aanTafel(Q.valkenburgX, q, { x: FX, y: FY, s: 1 }, DA.meubel + toren(h, gelegd ? leegVel('?') : V.vel(), wieb), 774) + vr + rood;
  return cam(w, sl(t, [[M.go, 1.2], [44.8, 1.3], [M.om, 1.36], [47.1, 1.36], [DUUR, 1.5]]), sl(t, [[M.go, 1010], [44.8, 1060], [47.0, 1050], [47.5, 960]]), sl(t, [[M.go, 500], [M.licht, 480], [DUUR, 510]]), stoot(t, M.neer, 5));
}
const tellers = (t) => T.stoot(t, 'ABOUT 20 INJUNCTIONS', 39.0, M.stop, { x: 1475, y: 190, maat: 86 }) + T.stoot(t, '22 LAWSUITS', 40.35, M.stop, { x: 1475, y: 312, maat: 86 });

const SHOTS = [[M.gang, vergadering], [M.straat, gang], [M.rood, straat], [M.vlucht, roodshot], [M.kantoor, vlucht], [M.bord, plakt], [M.groen, valt], [M.borst, groenshot], [M.zaag, tegenpartij], [M.vonk, zaag], [M.trein, vonkshot], [M.balkon, treinshot], [M.station, balkon], [M.stapel, station], [M.stop, stapelen], [M.go, stopstop], [Infinity, vraag]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + tellers(t) + T.hoofdstuktitel(t, 6, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
