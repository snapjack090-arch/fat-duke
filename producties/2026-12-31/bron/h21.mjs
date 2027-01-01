// Hoofdstuk 21: BOTH SIDES WIN. Scène 76-79, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, mix, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[20];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8, K = V.K;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);
const naar = (X, Y, s) => ([x, y]) => [(x - X) / s, (y - Y) / s]; // van beeld naar figuur
const knip = (id, x, y, b, h, s) => `<clipPath id="${id}"><rect x="${x.toFixed(1)}" y="${y}" width="${Math.max(0, b).toFixed(1)}" height="${h}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;

// Momenten die ook het geluid gebruikt
export const M = {
  krijt1: 3.05, k1: [3.3, 4.4], samen: 4.75, war: 5.35, schrik: 5.5, weer: 6.05, krijt2: 6.5, k2: [6.7, 7.85], een: 8.25, heel: 8.75, pak: 9.3, op: 9.85, op2: 10.02, oei: 10.75,
  stil: 11.45, hoest: 15.62, horloge: 16.5, hoed: 18.5, deur: 18.75, loop: 19.05, na: 21.25, eerst: 21.55, bots: 21.8, weg: 22.05, dicht: 22.95,
  loge: 23.2, blad: [23.5, 23.85, 24.2, 24.6, 25.0, 25.35], ruil: 26.25, koolweg: 26.6, neemt: 27.0, goud: 27.3, rol: 27.85, rolEind: 28.8, markt: 29.2, stijg: 30.1, piek: 32.55, val: 33.15, plof: 34.15, schuld: 35.1, weg2: 35.55, plons: 37.2,
  huur: 38.1, toon: 39.0, leg: 39.95, schuif: 40.45, vel: 41.25, tik: 42.55, leeg: 43.15, hart: 43.7, hand: 44.2, mouw: 45.15, kijk: 46.2, terug: 47.4, slot: 48.35, pen: 49.55, kaart: 50.75,
};

// ==================== Het bureau uit hoofdstuk 20 en het bord ====================
const TY = 690, VY = 712, BX0 = 330, BX1 = 1760, GRONDY = 1068, WOOD = ['#9a5630', '#5a2f1c', '#371b12'];
const bureau = (() => {
  const [c, cs, cd] = WOOD, la = [0, 1, 2].map((i) => { const y = 764 + i * 98; return p([[388, y], [552, y], [552, y + 78], [388, y + 78]], cs, 5) + line([[394, y + 72], [394, y + 6], [546, y + 6]], 3, c) + ell(470, y + 40, 12, 8, K.goud, 4); }).join('');
  const blad = p([[BX0 + 26, TY], [BX1 - 26, TY], [BX1, VY], [BX1, VY + 34], [BX0, VY + 34], [BX0, VY]], c, 7) + f([[BX0 + 3, VY + 6], [BX1 - 3, VY + 6], [BX1 - 3, VY + 31], [BX0 + 3, VY + 31]], cs) + f([[BX0 + 90, TY + 4], [BX1 - 90, TY + 4], [BX1 - 70, VY - 3], [BX0 + 70, VY - 3]], '#2f6148');
  const stomp = p([[1500, 740], [1540, 740], [1540, 792], [1530, 776], [1521, 800], [1512, 780], [1500, 794]], c, 5);
  return f([[BX0 - 20, 1060], [BX1 + 10, 1060], [BX1 + 50, 1084], [BX0 - 50, 1084]], '#0b0910', 0.35) + p([[560, 740], [1480, 740], [1480, 1036], [560, 1036]], cd, 6) + [0, 1, 2, 3, 4].map((i) => line([[600 + i * 176, 1004], [600 + i * 176, 772], [740 + i * 176, 772]], 4, cs)).join('') + p([[372, 740], [568, 740], [568, GRONDY], [372, GRONDY]], c, 6) + f([[520, 743], [565, 743], [565, GRONDY - 3], [520, GRONDY - 3]], cs) + la + g(V.stapel(330, { b: 210, zaad: 3 }), { x: 1630, y: GRONDY + 4, s: 0.935 }) + stomp + blad;
})();
const HAAKJE = line([[-7, -36], [-9, -29], [2, -27]], 7, '#ffd97a');
const STAAT = g(V.bordInCharge({ plankjes: [] }) + g(V.plankje({ tekst: 'STATE OF\nNEW YORK' }), { y: -34, s: 1.12 }) + HAAKJE, D.BORD_A);
// Twee namen scheef aan één haak (naar tweeBazen uit h7.mjs)
const naambord = (tekst, y0, b, h, m) => { const c = '#e2c48c', cs = '#a57a42', touw = [-1, 1].map((s) => [[0, 0], [s * b * 0.91, y0 + 5]]); return touw.map((q) => line(q, 11)).join('') + touw.map((q) => line(q, 4, '#c9a263')).join('') + p([[-b, y0], [b, y0], [b, y0 + h], [-b, y0 + h]], c, 7) + f([[-b + 4, y0 + h - 10], [b - 4, y0 + h - 10], [b - 4, y0 + h - 4], [-b + 4, y0 + h - 4]], cs) + f([[b * 0.62, y0 + 4], [b - 4, y0 + 4], [b - 4, y0 + h - 4], [b * 0.42, y0 + h - 4]], cs, 0.55) + [-1, 1].map((s) => ell(s * b * 0.91, y0 + 10, 5, 5, INK)).join('') + text(tekst, 0, y0 + h / 2 + m * 0.4, m, { fill: '#2a1a14', sw: 0, ls: 2 }); };
const PR = naambord('RAMSEY', 30, 158, 86, 76), PF = naambord('FISK', 122, 128, 86, 76);
const TWEE = (r = 0) => g(V.bordInCharge({ plankjes: [] }) + g(PF, { y: -34, r: 9 + r * 1.4 }) + g(PR, { y: -34, r: -7 + r }) + HAAKJE, D.BORD_A);
const A = (o = {}) => D.decorA({ boeken: 3, bord: false, hoed: false, klok: [12, 40], ...o });

// ==================== Scène 76: twee tellingen ====================
const WEL = (fig, { op, ...o }, x, y = 1050, s = 0.8) => ({ lijf: g(fig(o), { x, y, s }), arm: op ? g(fig({ ...o, deel: 'voor', rand: (TY - 2 - y) / s }), { x, y, s }) : '' });
const stapeltje = (n, kleur, x) => Array.from({ length: n }, (_, i) => { const q = ((i * 7) % 5) * 3 - 6, y = VY - 6 - i * 9; return p([[x - 44 + q, y], [x + 44 + q, y], [x + 44 + q, y - 9], [x - 44 + q, y - 9]], i % 3 === 2 ? (kleur === 'rood' ? K.rood : K.groen) : '#f4ead2', 4); }).join('');
const BORD_S = { x: 950, y: 792, s: 0.8 }, CIJ = [['10,742', -118, M.k2], ['13,400', 118, M.k1]];
const wissel = (s) => s.replace('#ff9a90', '#TMP').replace('#a8e0b0', '#ff9a90').replace('#TMP', '#a8e0b0');
const SBORD = wissel(V2.schoolbord({ kopL: 'RAMSEY', kopR: 'ERIE' }));
const schoolbord = (t) => g(SBORD + CIJ.map(([s, x, [a, b]], i) => (t > a ? knip(`krijt${i}`, x - 112, -310, 224 * prog(t, a, b), 120, text(s, x, -220, 82, { fill: '#f4f4ea', sw: 0, ls: 1 })) : '')).join(''), BORD_S);
const RX = 470, RY = 1226, SX = 1490, SY = 1120, HX = 1310, HY = VY - 4 - 88, BUSX = 650;
// Tellen: uit de bus of hoed, op de stapel, met een eigen tempo
const ritme = (t, per, ph) => { const u = (t + ph) / per, n = Math.floor(u), q = u - n; return { n, k: q < 0.45 ? smooth(q / 0.45) : 1 - smooth((q - 0.45) / 0.55), heen: q < 0.45 }; };
function telkamer(t) {
  const war = sl(t, [[M.war, 0], [M.war + 0.12, 1, 'snel'], [M.weer, 1], [M.weer + 0.15, 0]]), war2 = sl(t, [[M.schrik, 0], [M.schrik + 0.12, 1, 'snel'], [M.weer + 0.1, 1], [M.weer + 0.25, 0]]), klaar = t > M.heel;
  const snelheid = t > M.weer ? 0.4 : 0.56, a = ritme(t, snelheid, 0), b = ritme(t, snelheid * 1.13, 0.2);
  const nR = Math.min(13, 2 + Math.floor(t * 1.25)), nS = Math.min(15, 3 + Math.floor(t * 1.4));
  const pak = sl(t, [[M.pak, 0], [M.pak + 0.3, 1]]), opR = sl(t, [[M.op - 0.16, 0], [M.op + 0.1, 1, 'veer']]), opS = sl(t, [[M.op2 - 0.16, 0], [M.op2 + 0.1, 1, 'veer']]), oei = sl(t, [[M.oei, 0], [M.oei + 0.14, 1, 'snel']]), oei2 = sl(t, [[M.oei + 0.18, 0], [M.oei + 0.32, 1, 'snel']]);
  // Ramsey
  const rel = naar(RX, RY, 0.8), topR = VY - 30 - nR * 9, stapR = [RX - 90, topR];
  let r = mix([BUSX - 6, VY - 212], [RX - 46, topR - 20], a.k); r[1] -= 50 * Math.sin(a.k * Math.PI);
  r = mix(r, [RX - 14, topR - 12], Math.max(war, klaar ? 1 : 0)); r = mix(mix(r, [RX + 130, 650], pak), [RX + 120, 322], opR);
  const R = WEL(Q.ramseyX, { op: !pak, benen: false, l: rel(mix(stapR, [RX - 130, VY - 22], pak)), handL: 'plat', r: rel(r), handR: !pak && (war || klaar) ? 'plat' : 'greep', voorR: true, vastR: pak > 0.5 ? g(V.plankje({ tekst: 'RAMSEY' }), { s: 0.78, y: 20, r: naveer(t - M.op, 12, 2.5, 11) }) : a.heen && !war && !klaar ? g(V2.stembriefje({ kleur: 'groen', i: a.n }), { y: 26, s: 0.85 }) : '', adem: Math.sin(t * 2), draai: 0.25 * (war + oei) - 0.1 * pak, ky: -10 * opR, kop: { grijs: GRIJS, look: war || oei ? 0.95 : lerp(0.5, -0.7, a.k) * (pak ? 0 : 1), lookY: war || pak ? 0 : 0.9, trek: war || oei ? 1 : 0, mond: oei ? -0.5 : pak ? 0.8 : 0, open: !war && !klaar && Math.sin(t * 11) > 0.1 ? 0.28 : 0, blink: T.knipper(t, 2.7, 5.9, 8.9, 10.5) } }, RX, RY);
  // Shearman
  const rs = naar(SX, SY, 0.8), topS = VY - 30 - nS * 9;
  let l = mix([HX + 30, HY - 30], [SX + 50, topS - 20], b.k); l[1] -= 60 * Math.sin(b.k * Math.PI);
  l = mix(l, [SX + 62, topS - 12], Math.max(war2, klaar ? 1 : 0)); l = mix(mix(l, [SX - 130, 650], pak), [SX - 118, 302], opS);
  const S = WEL(Q.shearman, { op: !pak, l: rs(l), handL: !pak && (war2 || klaar) ? 'plat' : 'greep', voorL: true, r: rs(mix([SX + 112, topS], [SX + 150, VY - 22], pak)), handR: 'plat', vastL: pak > 0.5 ? g(V.plankje({ tekst: 'FISK' }), { s: 0.78, y: 20, r: naveer(t - M.op2, 12, 2.5, 11) }) : b.heen && !war2 && !klaar ? g(V2.stembriefje({ i: b.n }), { y: 26, s: 0.85 }) : '', adem: Math.sin(t * 2.2), draai: -0.25 * (war2 + oei2), ky: -10 * opS, kop: { look: war2 || oei2 ? -0.95 : lerp(-0.6, 0.7, b.k) * (pak ? 0 : 1), lookY: war2 || pak ? 0 : 0.9, brow: war2 ? 0.8 : oei2 ? -0.5 : 0.3, liftL: oei2, mond: oei2 ? -0.7 : pak ? 0.9 : 0, open: !war2 && !klaar && Math.sin(t * 13 + 1) > 0.1 ? 0.3 : 0, blink: T.knipper(t, 2.9, 6.0, 8.7, 10.65) } }, SX, SY);
  const volk = [[-1, 'groen', 1, 290], [-1, 'groen', 2, 140], [1, 'rood', 0, 1700], [1, 'rood', 3, 1822]].map(([z, kant, i, x], n) => {
    const k = i + (kant === 'rood' ? 3 : 0), bw = ['dik', 'smal', 'gewoon', 'breed', 'dik', 'gewoon', 'smal'][k % 7], juich = sl(t, [[M.op + 0.1 + n * 0.07, 0], [M.op + 0.35 + n * 0.07, 1, 'veer'], [M.oei + 0.25 + n * 0.05, 1], [M.oei + 0.6 + n * 0.05, 0]]), ps = juich > 0.02 ? Q.pose('stem', bw, { zij: z, k: juich * (1 - 0.05 * Math.sin(t * 15 + n)) }) : {};
    return WEL((q) => Q.bestuurslid(kant, i, q), { ...ps, adem: Math.sin(t * 2 + n), ky: -8 * juich * Math.abs(Math.sin(t * 9 + n)), kop: { look: -z * 0.7, lookY: pak ? 0 : 0.5, open: juich * 0.7, mond: juich > 0.1 ? 1 : 0.2, wide: t > M.oei + 0.4 ? 0.4 : 0, blink: T.knippert(t, n + 3) } }, x, 1050, 0.74);
  });
  const men = [...volk, R, S], hoed = g(V.strohoed({ om: true, n: klaar ? 0 : 7 }), { x: HX, y: HY, s: 0.9 }), bus = g(V2.stembus(), { x: BUSX, y: VY - 6, s: 0.8 });
  return A().achter + STAAT + schoolbord(t) + men.map((m) => m.lijf).join('') + bureau + stapeltje(nR, 'groen', RX - 90) + stapeltje(nS, 'rood', SX + 96) + bus + hoed + men.map((m) => m.arm).join('');
}
function splits(t) { // twee beelden naast elkaar, die samen één kamer blijken
  const k = smooth(prog(t, M.een, M.heel)), w = telkamer(t);
  const z = lerp(sl(t, [[0, 1.42], [M.krijt1, 1.52], [M.samen, 1.62], [M.krijt2, 1.72], [M.een, 1.5]]), 1.1, k), C = 960;
  const cl = lerp(RX + 50, C - 480 / 1.1, k), cr = lerp(SX - 40, C + 480 / 1.1, k), cy = lerp(510, 545, k), naad = 9 * (1 - k);
  if (k >= 1) return cam(w, sl(t, [[M.heel, 1.1], [M.op - 0.1, 1.13], [M.op + 0.1, 1.06, 'snel'], [M.stil, 1.1]]), 960, sl(t, [[M.heel, 545], [M.op, 530]]), stoot(t, M.op, 8));
  const half = (cx, nx) => T.camera(w, { z, cx, cy, naarX: nx, naarY: 540 });
  return knip('halfL', 0, 0, 960, 1080, half(cl, 480)) + knip('halfR', 960, 0, 960, 1080, half(cr, 1440)) + (naad > 0.5 ? rect(960 - naad - 5, -10, naad * 2 + 10, 1100, INK) + rect(960 - naad * 0.5, -10, naad, 1100, K.goud) : '');
}
function krijten(t) { // de hand schrijft de uitslag
  const erie = t < M.samen, [, x, [a, b]] = CIJ[erie ? 1 : 0], k = prog(t, a, b), uit = easeIn(prog(t, b + 0.02, b + 0.35)), inn = 1 - easeOut(prog(t, a - 0.25, a));
  const px = BORD_S.x + (x - 104 + 205 * k) * 0.8, py = BORD_S.y + (-248 + 24 * Math.sin(t * 30)) * 0.8, dx = (inn + uit) * 420;
  const o = { van: erie ? 48 : 62, knik: 1, hand: 'schrijf', vast: g(V2.krijt(), { y: -12, x: -4, s: 0.9, r: 20 }) };
  const arm = erie ? P.losseArm({ wie: 'secretaris', ...o }).replaceAll('#7a7f8c', '#6e2a3c').replaceAll('#454956', '#38121f') : P.losseArm({ wie: 'ramsey', ...o });
  return cam(telkamer(t) + g(arm, { x: px + 6 + dx, y: py + 12 + dx * 0.5, s: 0.66 }), erie ? sl(t, [[M.krijt1, 2.0], [M.samen, 2.25]]) : sl(t, [[M.krijt2, 2.0], [M.een, 2.25]]), BORD_S.x + (erie ? 45 : -45), 575);
}

// ==================== Scène 77: twee besturen, één kamer, geen geluid ====================
const DEURX = 1600, DS = 0.58, BW = ['dik', 'smal', 'gewoon', 'breed', 'dik', 'gewoon', 'smal'];
const groep = [['groen', 0, 105, 905], ['groen', 1, 215, 950], ['groen', 2, 330, 905], ['groen', 3, 445, 950], ['groen', 5, 548, 905], ['rood', 0, 1430, 905], ['rood', 1, 1530, 950], ['rood', 2, 1640, 905], ['rood', 3, 1745, 950], ['rood', 4, 1850, 905]];
const RODE = [0.05, 0.3, 0.0, 0.45, 0.62]; // vertrek van de rode heren
const HOEDK = [['#2f2b3c', '#14111c'], ['#4a3a2c', '#241a14'], ['#3a4048', '#1a1e26']];
const DEURGAT = (open) => [1500, 250, 260 * (1 - 0.2 * open) - 2, 630];
function loopNaar(t, x0, y0, doel, t0, t1, s, Hm) { // gelijkmatig lopen zonder glijden
  const k = prog(t, t0, t1), x = lerp(x0, doel, k); return { x, y: lerp(y0, 905, k), k, q: k > 0 && k < 1 ? { houding: 'loop', draai: doel > x0 ? 0.8 : -0.8, fase: Math.abs(x - x0) / (380 * s * (Hm / 430)) } : null };
}
function naarBinnen(t, t1, x, y) { const k = prog(t, t1, t1 + 0.42); return { x: x + 150 * k, y: lerp(y, 884, clamp(k * 4)) + 190 * k * k, in: k > 0, weg: k >= 1 }; }
function kamerStil(t) {
  const open = sl(t, [[M.deur, 0], [M.deur + 0.35, 1], [M.dicht - 0.2, 1], [M.dicht, 0, 'snel']]), fig = [], binnen = [];
  const zet = (svg, q, y) => (q ? binnen : fig).push([y, svg]);
  groep.forEach(([kant, i, x0, y0], n) => {
    const rood = kant === 'rood', bw = BW[(i + (rood ? 3 : 0)) % 7], A1 = Q.MAAT[bw], s = DS, z = rood ? -1 : 1;
    const t0 = rood ? M.loop + RODE[n - 5] : M.loop - 0.1 + (4 - n) * 0.16, t1 = rood ? t0 + 0.25 + Math.abs(DEURX - x0) / 700 : t0 + (DEURX - x0) / 690;
    const lo = loopNaar(t, x0, y0, DEURX, t0, t1, s, A1.H), b = naarBinnen(t, t1, lo.x, lo.y); if (b.weg) return;
    const hk = smooth(prog(t, M.hoed + n * 0.035, M.hoed + 0.3 + n * 0.035)), op = hk >= 1, laag = [A1.sx + 14, A1.sy + A1.arm * 0.72], hoog = [A1.sx * 0.75, A1.sy - 150], zak = op ? prog(t, M.hoed + 0.3 + n * 0.035, M.hoed + 0.5 + n * 0.035) : 0;
    const hoest = n === 3 ? bult(t, M.hoest - 0.25, M.hoest + 0.5) : 0, schok = n === 3 ? bult(t, M.hoest, M.hoest + 0.13) + bult(t, M.hoest + 0.19, M.hoest + 0.32) : 0, schrik = n !== 3 ? sl(t, [[M.hoest + 0.08 + n * 0.02, 0], [M.hoest + 0.2 + n * 0.02, 1, 'snel'], [16.25 + n * 0.03, 1], [16.4 + n * 0.03, 0]]) : 0;
    const klokt = n === 6 ? sl(t, [[M.horloge, 0], [M.horloge + 0.3, 1], [17.9, 1], [18.2, 0]]) : 0;
    // kleine onrust tijdens de lange stilte: op de tenen wippen, hoed draaien, buurman aankijken
    const wip = n === 8 ? -7 * Math.max(0, Math.sin((t - 12.4) * 5)) * (t > 12.4 && t < 14.9 ? 1 : 0) : 0, hoeddraai = n === 1 ? 24 * Math.sin(prog(t, 13.2, 14.5) * Math.PI * 4) : 0, buur = n === 9 ? bult(t, 13.6, 14.7) : n === 4 ? bult(t, 14.3, 15.3) : n === 7 ? bult(t, 16.9, 18.1) : n === 5 ? bult(t, 17.1, 18.2) : 0;
    const r = op ? mix(hoog, [A1.sx + 20, A1.sy + A1.arm * 0.95], zak) : mix(laag, hoog, hk), L0 = [-A1.sx - 10, A1.sy + A1.arm * 0.94], hkl = HOEDK[n % 3].concat(rood ? '#7a2f35' : '#2f6148');
    const q = { adem: Math.sin(t * 2 + n), draai: 0.4 * z, kr: 5 * hoest * z + 3 * buur, ky: 7 * schok + 4 * klokt, ...(lo.q ?? {}), ...(op && lo.q ? {} : { r, handR: op ? 'rust' : 'greep' }), ...(op ? { hoed: 'hoog', hoedkleur: hkl } : { vastR: g(Q.hogeHoed({ kleur: hkl }), { y: 6, s: 0.92, r: hoeddraai - 8 * (1 - hk) }) }),
      ...(hoest > 0.02 ? { l: mix(L0, [-10, A1.sy - 70], hoest), handL: 'greep', voorL: true } : klokt > 0.02 ? { l: mix(L0, [-50, A1.sy + 90], klokt), handL: 'greep', vastL: g(Q.zakhorloge({ uur: 12, min: 44, sec: 10 }), { y: -62, s: 0.95 }), voorL: true } : {}),
      kop: { look: schrik ? clamp((445 - x0) / 120, -0.95, 0.95) : buur > 0.3 ? (n === 7 || n === 9 || n === 4 ? -0.95 : 0.95) : z * 0.85, lookY: klokt > 0.5 ? 1 : n === 1 && t > 13.2 && t < 14.5 ? 0.8 : 0, knijp: hoest * 0.8, open: schok * 0.6, brow: schrik * 0.5 + 0.1, mond: -0.3, blink: T.knippert(t, n * 2.7 + 1) } };
    zet(g(Q.bestuurslid(kant, i, q), { x: b.x, y: b.y + wip, s }), b.in, y0 + n * 0.1);
  });
  // Ramsey en Fisk staan vooraan, en blijven als laatsten over bij de deur
  const H1 = smooth(prog(t, M.hoed + 0.1, M.hoed + 0.45)), stap = sl(t, [[M.eerst + 0.1, 0], [M.bots, 1], [M.bots + 0.12, 0.7, 'snel'], [M.weg - 0.1, 0.7]]);
  const gaR = prog(t, M.weg - 0.08, M.weg + 0.1), gaF = prog(t, M.weg + 0.12, M.weg + 0.28);
  const rl = loopNaar(t, 690, 965, 1375, 19.75, M.na, 0.6, 520), rx = lerp(lerp(rl.x, 1470, stap), DEURX, gaR), rb = naarBinnen(t, M.weg + 0.1, rx, lerp(965, 915, rl.k)), bod = bult(t, M.na + 0.02, M.eerst + 0.2);
  const af = t > 21.96, naHoofd = smooth(prog(t, 21.78, 21.95)), daal = smooth(prog(t, 21.97, 22.15));
  const ROOK = { adem: Math.sin(t * 2), draai: 0.4, hoed: H1 >= 1 && !af, ky: 34 * gaR, ...(rl.q ?? (gaR > 0 ? { houding: 'loop', draai: 0.8, fase: gaR * 0.6 + prog(t, M.weg + 0.1, M.weg + 0.5) } : {})), ...(t > M.na ? { r: mix(mix([lerp(130, 250, bod), lerp(-560, -600, bod)], [75, -1020], naHoofd), [150, -560], daal), handR: naHoofd > 0.3 ? 'greep' : 'open', vastR: af ? g(Q.hogeHoed(), { s: 0.92, y: 6 }) : '' } : rl.q || gaR > 0 ? {} : { r: H1 < 1 ? mix([150, -560], [70, -1000], H1) : mix([70, -1000], [130, -540], prog(t, M.hoed + 0.45, M.hoed + 0.7)), handR: H1 < 1 ? 'greep' : 'rust', vastR: H1 < 1 ? g(Q.hogeHoed(), { s: 0.92, y: 6 }) : '' }), kr: 6 * bod, kop: { grijs: GRIJS, look: 0.9, trek: sl(t, [[12.6, 0], [12.75, 1, 'snel'], [14.1, 1], [14.3, 0], [M.bots, 0], [M.bots + 0.1, 1, 'snel']]), mond: bod * 0.5, blink: T.knipper(t, 12.2, 14.8, 17.3, 21.3) } };
  if (!rb.weg) zet(g(Q.ramseyX(ROOK), { x: rb.x, y: rb.in ? rb.y : lerp(965, 915, rl.k), s: 0.6 }), rb.in, 965);
  const fl = loopNaar(t, 1265, 965, 1762, 19.9, 21.1, 0.62, 226), fx = lerp(lerp(fl.x, 1690, stap), DEURX, gaF), fb = naarBinnen(t, M.weg + 0.28, fx, lerp(965, 915, fl.k)), bodF = bult(t, M.na - 0.1, M.eerst + 0.05), blij = bult(t, 13.9, 15.1);
  const FI = { adem: Math.sin(t * 2), draai: fl.k >= 1 ? -0.5 : -0.4, steek: H1 >= 1, ...(fl.q ?? (gaF > 0 ? { houding: 'loop', draai: gaF < 1 ? -0.8 : 0.8, fase: gaF + prog(t, M.weg + 0.28, M.weg + 0.6) * 2 } : {})), ...(fl.q || gaF > 0 ? {} : t > 21.1 ? { l: [lerp(-190, -300, bodF), lerp(-330, -440, bodF)], handL: 'open' } : { l: H1 < 1 ? mix([-120, -300], [-60, -800], H1) : mix([-60, -800], [-190, -310], prog(t, M.hoed + 0.45, M.hoed + 0.7)), handL: H1 < 1 ? 'greep' : 'rust', voorL: true, vastL: H1 < 1 ? g(V2.uniformstuk('steek'), { y: 46 * (1 - H1), s: 1.05 }) : '', ...(blij > 0.02 ? { r: [lerp(190, 240, blij), lerp(-300, -640, blij) + 10 * Math.sin(t * 16)], handR: 'open' } : {}) }), kr: -6 * bodF, kop: { look: fl.k >= 1 ? -0.9 : fl.q ? 0.8 : -0.9, blij: 0.9, mond: 1, blink: T.knipper(t, 12.9, 15.4, 18.0, 21.4) } };
  if (!fb.weg) zet(g(Q.fiskX(FI), { x: fb.x, y: fb.in ? fb.y : lerp(965, 915, fl.k), s: 0.62 }), fb.in, 966);
  const orde = (l) => l.sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  const tafel = g(bureau + g(V2.stembus(), { x: 760, y: VY - 6, s: 0.84 }) + g(V.strohoed({ om: true, n: 0 }), { x: 1250, y: HY, s: 0.95 }), { x: 967 - 1045 * 0.34, y: 945 - 1068 * 0.34, s: 0.34 });
  const w = A({ deur: open, klok: [12, 44] }).achter + TWEE(0.6 * Math.sin(t * 1.5) + naveer(t - M.dicht, 3, 1.6, 9)) + knip('gat', ...DEURGAT(open), orde(binnen)) + tafel + orde(fig);
  return cam(w, sl(t, [[M.stil, 1.0], [M.loge, 1.045]]), sl(t, [[M.stil, 960], [19.5, 965], [21.2, 995], [M.loge, 995]]), sl(t, [[M.stil, 548], [M.loge, 556]]), stoot(t, M.dicht, 2));
}

// ==================== Scène 78: intussen, in het operahuis (echo van scène 10) ====================
const TB = 746, GX = 1180, GY = 1120, GS = 0.9, U = (TB + 4 - GY) / GS;
const ROOSTER = Array.from({ length: 5 }, (_, i) => line([[-176, -90 + i * 45], [176, -90 + i * 45]], 3, '#c8b890')).join('');
const LOGE = D2.decorCloge({}), LOGE_K = (s) => D2.decorCloge({ lijst: ROOSTER + s });
const MAAND = ['SEPTEMBER', 'SEPTEMBER', 'OCTOBER', 'OCTOBER', 'NOVEMBER', 'NOVEMBER'];
const wandblad = (m) => p([[-82, -120], [82, -120], [82, 110], [-82, 110]], '#c8b890', 6) + g(V2.kalenderblad({ boven: m, kr: 0 }), { y: 6, s: 1.05 }) + ell(0, -104, 8, 8, K.goud, 4);
function goudIn(t) { // de goudstaaf rolt: hij kantelt steeds over een hoek
  const k = prog(t, M.rol, M.rolEind), n = 4, q = k * n, i = Math.min(n - 1, Math.floor(q)), u = k >= 1 ? 0 : smooth(q - i);
  return { x: lerp(-165, 95, smooth(k)), r: 180 * u, hup: 34 * Math.sin(u * Math.PI) };
}
function bladeren(t) { // bladen waaien langs een man die niet beweegt
  const n = M.blad.filter((m) => t >= m).length, wand = g(wandblad(n < 2 ? 'SEPTEMBER' : n < 4 ? 'OCTOBER' : 'NOVEMBER'), { x: 850, y: 320, s: 1.1 });
  const los = M.blad.map((m, i) => { const u = t - m; if (u < 0 || u > 1.5) return ''; const k = u / 1.5; return g(V2.kalenderblad({ boven: MAAND[i], kr: 0.4 + 0.6 * Math.sin(u * 9) }), { x: 850 + 1180 * k * (0.5 + 0.5 * k) + 20, y: 320 - (215 + 30 * (i % 3)) * Math.sin(Math.min(1, k * 1.9) * 1.57) + 60 * k * k, s: 1.1 + 0.8 * k, r: 210 * k * (i % 2 ? 1 : -0.7) }); }).join('');
  const volgt = M.blad.reduce((a, m) => a + bult(t, m + 0.25, m + 0.75), 0), haar = 1.5 * Math.sin(t * 9) * prog(t, M.blad[0], 23.8);
  const w = LOGE.achter + wand + P.aanTafel(P.gould, { l: [-160, U], r: [172, U], handL: 'greep', handR: 'open', kr: haar, adem: Math.sin(t * 1.6) * 0.6, kop: { look: clamp(volgt, 0, 0.9), lookY: 0.2, liftL: t > 25.3 ? 1 : 0, blink: T.knipper(t, 23.35, 24.45, 25.75) } }, { x: GX, y: GY, s: GS }, LOGE.meubel + g(V.kool(), { x: GX - 86 * GS, y: TB - 14, s: 0.62 }), TB) + los + LOGE.voor;
  return cam(w, sl(t, [[M.loge, 1.08], [M.ruil, 1.34]]), sl(t, [[M.loge, 1010], [M.ruil, 1100]]), sl(t, [[M.loge, 560], [M.ruil, 540]]));
}
function ruil(t) { // kool eruit, goud erin
  const weg = smooth(prog(t, M.koolweg, M.neemt)), kx = lerp(-86, -262, weg), ga = easeIn(prog(t, M.goud + 0.05, M.goud + 0.4)), kom = easeOut(prog(t, M.ruil, M.ruil + 0.35));
  const go = goudIn(t), gx = t < M.rol ? -165 : go.x, gelegd = t >= M.goud - 0.28;
  const duw = bult(t, M.koolweg - 0.1, M.neemt), pak = smooth(prog(t, M.goud, M.goud + 0.2));
  const handF = [GX + (-330 - 420 * (1 - kom) - 480 * ga) * GS, TB - 26];
  const l = t < M.koolweg ? [-160, U] : t < M.neemt ? [-50 - 110 * weg, U - 10] : mix([-150, U], [Math.max(-225, gx - 100), U], pak);
  const blik = t > M.rolEind + 0.05;
  const kool = ga < 1 ? g(V.kool(), { x: t < M.neemt ? GX + kx * GS : Math.min(GX + kx * GS, handF[0] + 74), y: TB - 14 - 20 * ga, s: 0.62, r: (kx + 86) * 1.9 }) : '';
  const staaf = gelegd ? g(g(V2.goudstaaf(), { y: -2 }), { x: GX + gx * GS, y: TB - 22 - go.hup, s: 0.72, r: go.r }) : '';
  const glans = gelegd ? D.gloed(GX + gx * GS, TB - 30, 130, 'warm', 0.5) : '';
  const arm = (kom > 0 && ga < 1) ? g(P.losseArm({ wie: 'fisk', van: 184, knik: 1, hand: t > M.goud - 0.28 && t < M.goud ? 'open' : 'greep', vast: gelegd ? '' : g(V2.goudstaaf(), { x: 30, y: 8, s: 0.55 }) }), { x: gelegd && ga === 0 ? GX - 292 * GS : handF[0] + (t < M.goud ? 30 : 0), y: handF[1], s: 0.9 }) : '';
  const w = LOGE.achter + P.aanTafel(P.gould, { l, r: [172 - 30 * bult(t, M.rolEind - 0.2, M.rolEind + 0.2), U], handL: t > M.koolweg && t < M.neemt + 0.1 ? 'plat' : 'greep', handR: 'open', leun: 2 * duw + gx * 0.006 * (t > M.rol ? 1 : 0), kr: t > M.rol ? gx * 0.03 : -3 * duw, adem: Math.sin(t * 1.6) * 0.6, kop: { look: blik ? 0 : t < M.rol ? -0.8 : clamp(gx / 110, -0.9, 0.9), lookY: blik ? 0 : 1, liftL: blik ? 1 : 0, mond: blik ? 0.5 : 0, blink: T.knipper(t, 26.45, 27.75, 28.95) } }, { x: GX, y: GY, s: GS }, LOGE.meubel + glans + kool + staaf, TB) + arm + LOGE.voor;
  return cam(w, sl(t, [[M.ruil, 1.84], [M.markt, 2.05]]), sl(t, [[M.ruil, 1110], [M.goud, 1095], [M.rolEind, 1185]]), 608);
}
const KL = [[-160, 90], [-120, 60], [-90, 76], [-50, 36], [-20, 50], [20, 0], [50, 14], [90, -50], [125, -90], [165, -250]];
const langs = (k) => { const q = clamp(k) * (KL.length - 1), i = Math.min(KL.length - 2, Math.floor(q)); return [...KL.slice(0, i + 1), mix(KL[i], KL[i + 1], q - i)]; };
const koerslijn = (L) => line(L, 21) + line(L, 11, '#d8283c');
const FX = 560, FY = 1010, FS = 0.86, GX2 = 985;
function markt(t) { // de koers schiet de lijst uit, en komt dan terug
  const k = sl(t, [[M.stijg, 0.05], [31.3, 0.6], [32.1, 0.78], [M.piek, 1, 'snel']]), dal = prog(t, M.val, M.plof), valt = t >= M.val, L = langs(k);
  // eerst schiet hij de lijst uit, dan laat hij los en tuimelt langs de muur op het bureau
  const stuk = valt ? g(koerslijn(KL), { x: 1290 + 60 * dal, y: 330 + 405 * easeIn(dal) - 24 * bult(t, M.val, M.val + 0.3) + naveer(t - M.plof, -14, 6, 20), r: 32 * easeIn(dal) + naveer(t - M.plof, 5, 5, 20), s: 0.92, sy: lerp(1, 0.32, easeIn(dal)) }) : g(koerslijn(L), { x: 1290, y: 330 });
  const kijk = k > 0.55, weeg = Math.sin(t * 3.2), schr = t > M.val + 0.1;
  const figG = P.aanTafel(P.gould, { l: [-150, U], r: [150, U], handL: 'greep', handR: 'plat', ky: -6 * bult(t, M.plof, M.plof + 0.25), draai: kijk ? 0.4 : -0.1, adem: Math.sin(t * 1.6) * 0.6, kop: { look: kijk ? 0.95 : t > 30.2 ? 0.6 : -0.7, lookY: t > M.plof - 0.2 ? 1 : kijk ? 0 : 0.7, wide: schr ? 0.6 : 0, liftL: kijk ? 1 : 0, liftR: schr ? 1 : 0, blink: T.knipper(t, 30.4, 32.3, 34.6) } }, { x: GX2, y: GY, s: GS }, LOGE.meubel + D.gloed(1180, TB - 30, 120, 'warm', 0.45) + g(V2.goudstaaf(), { x: 1182, y: TB - 24, s: 0.72 }) + g(V2.goudstaaf(), { x: 1330, y: TB - 24, s: 0.72 }) + g(V2.goudstaaf(), { x: 1256, y: TB - 73, s: 0.72 }), TB);
  const juich = bult(t, M.piek - 0.1, M.val + 0.15), gr = [232, -500 - 26 * weeg - 110 * juich];
  const fk = g(P.fisk({ l: [-205, -300], handL: 'greep', r: gr, handR: 'open', hrR: 0, vastR: g(V2.goudstaaf(), { x: 8, y: -66, s: 0.95, r: 4 * weeg }), leun: 2 * weeg, draai: 0.3, ky: -8 * juich, adem: Math.sin(t * 2), kop: { blij: schr ? 0 : 1, mond: schr ? -0.5 : 1, look: 0.8, lookY: kijk ? 0 : 0.6 + 0.3 * weeg, open: juich * 0.7, wide: schr ? 0.9 : 0, brow: schr ? -1 : 0, blink: T.knipper(t, 29.9, 31.6, 34.4) } }), { x: FX, y: FY, s: FS });
  const voorop = valt && t > M.plof - 0.45, w = LOGE_K('').achter + (voorop ? '' : stuk) + figG + (voorop ? stuk : '') + fk + LOGE.voor;
  const c = sl(t, [[M.markt, [1.14, 860, 545]], [32.2, [1.24, 900, 530]], [M.val - 0.1, [1.3, 1010, 450]], [M.val + 0.15, [1.3, 1010, 450]], [M.plof, [1.28, 960, 560]], [M.schuld, [1.32, 950, 565]]]);
  return cam(w, ...c, t > M.val ? stoot(t, M.plof, 9) : stoot(t, M.piek, 5)) + T.plaatsbord(t, 'SEPTEMBER 24', 29.5, 31.6, { x: 800, y: 118 });
}
function schuld(t) { // wie, wij?
  const weg = smooth(prog(t, M.weg2, M.weg2 + 0.35)), blik = sl(t, [[M.schuld, 0.9], [M.schuld + 0.3, 0.9], [M.schuld + 0.42, 0, 'snel'], [M.plons + 0.02, 0], [M.plons + 0.1, 0.9, 'snel'], [37.5, 0.9], [37.6, 0, 'snel']]), grijns = sl(t, [[M.weg2 + 0.3, 0], [M.weg2 + 0.55, 1]]), val = prog(t, M.plons - 0.28, M.plons);
  const r = mix([232, -470], [225, -250], weg), fl = t > 36.35 && t < 36.95;
  const fk = g(P.fisk({ l: [lerp(-205, -222, weg), lerp(-300, -270, weg)], handL: 'greep', r, handR: weg > 0.9 && t > M.plons - 0.28 ? 'open' : 'greep', vastR: t < M.plons - 0.28 ? g(V2.goudstaaf(), { x: lerp(8, -10, weg), y: lerp(-50, 10, weg), s: 0.9, r: 75 * weg }) : '', draai: lerp(0.3, 0, weg), leun: fl ? -4 : 0, kr: 5 * grijns + (fl ? 4 * Math.sin(t * 9) : 0), ky: -7 * bult(t, M.plons, M.plons + 0.2), adem: Math.sin(t * 2), kop: { blij: grijns, mond: lerp(-0.6, 1, grijns), look: blik, wide: 0.6 * (1 - grijns) + bult(t, M.plons, 37.5) * 0.7, brow: -1 + 0.4 * grijns, liftL: grijns, blink: T.knipper(t, 35.7, 36.9, 37.75) } }), { x: FX, y: FY, s: FS });
  const staaf = t > M.plons - 0.28 ? g(V2.goudstaaf(), { x: FX + 235 + 24 * val, y: lerp(FY - 200, FY - 14, easeIn(val)), s: 0.72, r: 75 * (1 - val) }) : '';
  const go = P.aanTafel(P.gould, { l: [-150, U], r: [150, U], handL: 'greep', handR: 'plat', adem: Math.sin(t * 1.6) * 0.6, kop: { look: t > 36.2 ? 0 : -0.9, lookY: 0, liftL: t > 36.2 ? 1 : 0, blink: T.knipper(t, 36.15, 37.85) } }, { x: GX2, y: GY, s: GS }, LOGE.meubel + g(V2.goudstaaf(), { x: 1182, y: TB - 24, s: 0.72 }) + g(koerslijn(KL), { x: 1350, y: 735, s: 0.92, sy: 0.32, r: 32 }), TB);
  return cam(LOGE_K('').achter + go + fk + staaf + LOGE.voor, sl(t, [[M.schuld, 1.62], [36.2, 1.74], [37.0, 1.74], [37.3, 1.32]]), sl(t, [[M.schuld, 690], [37.0, 680], [37.3, 720]]), sl(t, [[M.schuld, 520], [37.0, 510], [37.3, 640]]), stoot(t, M.plons, 5));
}

// ==================== Scène 79: negenennegentig jaar ====================
const TA = 774;
const CON = V2.contract({ zegel: false }) + f([[-140, 72], [140, 72], [126, 194], [-140, 194]], '#f4ead2') + f([[88.9, 72], [147, 72], [147, 197], [80, 197]], '#cdbf96') + text('GUARANTEE', -104, 100, 25, { fill: '#2a1a14', sw: 0, ls: 2, anchor: 'start' }) + `<rect x="-106" y="110" width="200" height="38" fill="none" stroke="#2a1a14" stroke-width="4" stroke-dasharray="12 8"/>` + line([[-106, 180], [30, 180]], 4, '#2a1a14') + line([[-104, 164], [-92, 176]], 4, '#2a1a14') + line([[-92, 164], [-104, 176]], 4, '#2a1a14');
const plat = (x, r = 0) => g(p([[-66, -22], [72, -22], [86, 14], [-82, 14]], '#f4ead2', 5) + text('99', 2, 9, 30, { fill: '#c22436', sw: 0 }), { x, y: TA + 2, r });
const VX = 420, RX9 = 690, FX9 = 1240;
function kantoor9(t, o = {}) { // Van Valkenburg, Ramsey en Fisk aan de lange tafel
  const d = A({ klok: [3, 10] }), { F = {}, R = {}, Vk = {}, hart = false, tafel = '' } = o;
  const figs = [[P.valkenburg, { l: [70, -560], r: [-70, -590], adem: Math.sin(t * 2 + 1), ...Vk, kop: { look: 0.9, blink: T.knippert(t, 5), ...Vk.kop } }, { x: VX, y: 1130, s: 0.84 }, false],
    [Q.ramseyX, { adem: Math.sin(t * 2), draai: 0.3, ...R, kop: { grijs: GRIJS, look: 0.8, blink: T.knippert(t, 2), ...R.kop } }, { x: RX9, y: 1190, s: 0.84 }, true],
    [hart ? Q.fiskHart : P.fisk, { adem: Math.sin(t * 2.3), draai: -0.3, ...F, kop: { blij: 1, mond: 1, look: -0.8, blink: T.knippert(t, 8), ...F.kop } }, { x: FX9, y: 1110, s: 0.88 }, true]];
  return d.achter + TWEE(0.5 * Math.sin(t * 1.4)) + figs.map(([fn, q, pl]) => g(fn({ benen: false, ...q }), pl)).join('') + d.meubel + tafel + figs.filter((q) => q[3]).map(([fn, q, pl]) => g(fn({ benen: false, ...q, deel: 'voor', rand: (TA - pl.y) / pl.s }), pl)).join('');
}
const relF = naar(FX9, 1110, 0.88), rel9 = naar(RX9, 1190, 0.84);
function aanbod(t) {
  const toon = sl(t, [[M.toon - 0.3, 0], [M.toon, 1, 'veer'], [M.leg - 0.3, 1], [M.leg, 0, 'snel']]), ligt = t >= M.leg, sch = smooth(prog(t, M.schuif, M.schuif + 0.6)), cx = lerp(FX9 - 170, RX9 + 185, sch), terug = smooth(prog(t, M.schuif + 0.6, M.schuif + 0.85));
  const hl = ligt ? mix([cx + 60, TA - 2], [FX9 - 150, TA - 2], terug) : mix([FX9 - 150, TA - 110], [FX9 - 175, 600], toon);
  if (ligt && hl[0] < FX9 - 285) hl[0] = FX9 - 285;
  const F = { l: relF(hl), handL: ligt ? 'plat' : 'greep', vastL: ligt ? '' : g(CON, { y: -10, x: -130, s: 0.74, r: -3 + naveer(t - M.toon, 8, 3, 12) }), voorL: true, r: [lerp(150, 220, toon), lerp(-370, -560, toon)], handR: 'open', leun: -5 * sch * (1 - terug), ky: -10 * toon, kop: { open: toon * 0.5 } };
  const R = { l: rel9([RX9 - 90, TA - 4]), r: rel9([RX9 + 80, TA - 4]), handL: 'plat', handR: 'plat', kop: { lookY: ligt ? 1 : 0, trek: sl(t, [[39.25, 0], [39.4, 1, 'snel'], [40.4, 1], [40.6, 0]]), blink: T.knipper(t, 38.7, 40.9) } };
  return cam(kantoor9(t, { F, R, Vk: { kop: { lookY: ligt ? 0.8 : 0, brow: 0.5 } }, tafel: ligt ? plat(cx, -3 * (1 - sch)) : '' }), sl(t, [[M.huur, 1.08], [M.toon, 1.14], [M.leg, 1.22], [M.vel, 1.38]]), sl(t, [[M.huur, 900], [M.leg, 960], [M.schuif + 0.6, 830]]), sl(t, [[M.huur, 560], [M.leg, 570], [M.vel, 590]]), stoot(t, M.leg, 7));
}
// Recht van boven op tafel
const HOUTB = rect(-400, -400, 2720, 1900, '#b5703e') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => line([[-400, 40 + i * 150], [2320, 24 + i * 150]], 4, '#8a4f2c') + line([[-200 + i * 260, 100 + i * 150], [40 + i * 260, 96 + i * 150]], 4, '#9a5b32')).join('') + f([[1250, -400], [2320, -400], [2320, 1500], [700, 1500]], '#6d3d22', 0.28);
const blad = (x, y, s, r) => g(f([[-138, -186], [166, -186], [166, 218], [-138, 218]], INK, 0.3) + CON, { x, y, s, r });
function vel(t) { // een groot getal, en een leeg vakje
  const S = 1.95, X = 930, Y = lerp(360, 470, easeOut(prog(t, M.vel, M.vel + 0.35))), tik = bult(t, M.tik, M.tik + 0.16) + bult(t, M.tik + 0.22, M.tik + 0.38), h = sl(t, [[M.vel, [1240, 560]], [M.vel + 0.35, [1240, 670]], [M.tik - 0.5, [1240, 670]], [M.tik - 0.1, [1105, 345]], [M.leeg - 0.15, [1105, 345]], [M.leeg + 0.1, [1130, 735]], [M.hart, [1020, 735]]]);
  const wijst = t > M.tik - 0.4;
  return cam(HOUTB + blad(X, Y, S, -2) + g(P.losseArm({ wie: 'fisk', van: 22, hand: wijst ? 'wijs' : 'plat', knik: 1 }), { x: h[0] + (wijst ? 50 : 0) - 14 * tik, y: h[1] + 8 * tik, s: 1.5 }), sl(t, [[M.vel, 1.0], [M.tik - 0.2, 1.06], [M.leeg - 0.1, 1.06], [M.leeg + 0.2, 1.42]]), sl(t, [[M.vel, 980], [M.leeg - 0.1, 960], [M.leeg + 0.2, 940]]), sl(t, [[M.vel, 540], [M.leeg - 0.1, 535], [M.leeg + 0.2, 640]]), stoot(t, M.tik, 4));
}
const CX9 = RX9 + 185;
function hartje(t) { // zijn hand op zijn hart. En dan iets lager
  const k = sl(t, [[M.hand - 0.25, 0], [M.hand, 1, 'veer']]), groei = sl(t, [[M.mouw + 0.2, 0.3], [M.mouw + 0.45, 1, 'veer']]);
  const F = { r: mix([170, -380], [-36, -452], k), handR: k > 0.5 ? 'plat' : 'open', l: relF([FX9 - 214, TA - 4]), kaarten: groei, kr: -6 * k, ky: 6 * k, kop: { look: lerp(-0.8, 0, k), brow: -0.9 * k, blij: 0.9, mond: 0.8, blink: T.knipper(t, 45.9) || (t > 44.5 && t < 44.95 ? 1 : 0), liftL: k, liftR: k } };
  return cam(kantoor9(t, { F, hart: true, tafel: plat(CX9) }), sl(t, [[M.hart, 1.66], [M.mouw - 0.3, 1.78], [M.mouw + 0.15, 2.6], [M.kijk, 2.75]]), sl(t, [[M.hart, 1220], [M.mouw - 0.3, 1215], [M.mouw + 0.15, 1060]]), sl(t, [[M.hart, 560], [M.mouw - 0.3, 560], [M.mouw + 0.15, 742]]));
}
function weiger(t) { // zij zien de hand. En de mouw. En dan gaat het papier terug
  const laag = sl(t, [[46.6, 0], [46.72, 1, 'snel']]), tr = smooth(prog(t, M.terug, M.terug + 0.55)), cx = lerp(CX9, CX9 + 84, tr), reik = smooth(prog(t, M.terug - 0.3, M.terug)), los = smooth(prog(t, M.terug + 0.6, M.slot));
  const hand = mix(mix([RX9 + 80, TA - 4], [CX9 - 74, TA - 2], reik), [Math.min(cx - 74, RX9 + 262), TA - 2], tr);
  const R = { l: rel9([RX9 - 90, TA - 4]), handL: 'plat', r: rel9(mix(hand, [RX9 + 90, TA - 4], los)), handR: 'plat', leun: 5 * tr * (1 - los), kr: -3 * laag, kop: { look: 0.95, lookY: laag * 0.8 * (1 - los), trek: laag, mond: -0.4, blink: T.knipper(t, 46.45, 48.1) } };
  const Vk = { kr: t > 46.9 && t < 47.9 ? 5 * Math.sin((t - 46.9) * 12.6) : 0, kop: { look: 0.95, lookY: laag * 0.8, brow: 1, mond: -0.6, blink: T.knipper(t, 46.55, 47.95) } };
  const sip = t > M.terug + 0.3, F = { r: [-36, -452], handR: 'plat', l: relF([FX9 - 214, TA - 4]), kaarten: 1, kr: -6, kop: { look: -0.9, blij: sip ? 0.2 : 0.9, mond: sip ? -0.3 : 0.9, brow: -0.8 } };
  return cam(kantoor9(t, { F, R, Vk, hart: true, tafel: plat(cx) }), sl(t, [[M.kijk, 1.48], [M.terug - 0.2, 1.56], [M.terug + 0.5, 1.3], [M.slot, 1.32]]), sl(t, [[M.kijk, 650], [M.terug - 0.2, 660], [M.terug + 0.5, 860]]), sl(t, [[M.kijk, 530], [M.terug + 0.5, 550]]));
}
function getal(t) { // niemand tekent. Het getal blijft liggen
  const k = easeOut(prog(t, M.slot, M.slot + 0.5)), S = 1.85, X = lerp(760, 950, k), Y = lerp(480, 450, k), uit = easeIn(prog(t, M.slot + 0.6, M.slot + 1.0));
  const arm = uit < 1 ? g(P.losseArm({ wie: 'ramsey', van: 158, knik: -1, hand: 'plat' }), { x: X - 300 - 620 * uit, y: Y + 130 + 120 * uit, s: 1.5 }) : '';
  const pk = smooth(prog(t, M.pen, M.pen + 0.8)), pen = t > M.pen - 0.1 ? g(V2.pen(), { x: lerp(1950, 1305, pk), y: 590, s: 1.35, r: 70 + 180 * (1 - pk) + naveer(t - M.pen - 0.8, 5, 4, 12) }) : '';
  const vk = prog(t, M.kaart - 0.35, M.kaart), kaart = vk > 0 ? g(V2.kaart({ soort: 'harten', teken: 'A' }), { x: lerp(1700, 1500, vk), y: lerp(-200, 330, vk), s: 1.25 + 0.5 * (1 - vk), r: 18 + 200 * (1 - vk) + naveer(t - M.kaart, 4, 7, 20) }) : '';
  const z = sl(t, [[M.slot, 1.0], [M.slot + 0.6, 1.08], [M.kaart + 0.1, 1.22], [DUUR, 1.9]]);
  return cam(HOUTB + blad(X, Y, S, lerp(5, -2, k)) + arm + pen + kaart, z, sl(t, [[M.slot, 960], [M.kaart, 990], [DUUR, 950]]), sl(t, [[M.slot, 540], [M.kaart, 500], [DUUR, 430]]));
}

const SHOTS = [[M.krijt1, splits], [M.samen, krijten], [M.krijt2, splits], [M.een, krijten], [M.stil, splits], [M.loge, kamerStil], [M.ruil, bladeren], [M.markt, ruil], [M.schuld, markt], [M.huur, schuld], [M.vel, aanbod], [M.hart, vel], [M.kijk, hartje], [M.slot, weiger], [Infinity, getal]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 21, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
