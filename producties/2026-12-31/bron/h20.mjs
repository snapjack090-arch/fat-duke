// Hoofdstuk 20: THE STRAW HAT. Scène 73-75, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[19];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);
const snel = (t, a, d = 0.16) => easeOut(prog(t, a, a + d)); // van 0 naar 1 vanaf a

// Momenten die ook het geluid gebruikt
export const M = {
  tik: [2.5, 2.78, 3.06], kwart: 2.5, boei: 3.75, noon: 5.5, op: [6.0, 6.55, 7.1, 7.65], wandel: 8.75, buigt: 10.75, knik: 11.6,
  glas: 12.45, giet: 12.95, vol: 13.95, veto: [14.2, 14.55, 14.9, 15.25, 15.6, 15.95], slok: 16.45, neer: 17.3,
  nieuw: 17.8, bijbel: 19.35, hef: 19.95, weg: 20.75, zoek: 21.72, ziet: 22.45, graai: 23.05, plek: 23.62, landt: 23.78,
  boven: 24.42, val: [24.75, 25.1, 25.4, 25.75, 26.1, 26.4, 26.7], trein: 26.95, sprong: 27.95, erin: 28.3,
  pak: 29.3, plof: 30.85, mak: 32.6, kuch: 32.95, wijst: 33.6, zelf: 34.35, fluit: 34.95, wint: 35.3, nog: [35.8, 36.35, 36.9], opzij: 37.65, schuif: 38.5, bel: 39.35, groen: [39.9], breed: 40.3,
  samen: 42.05, laag: 42.38, zakt: 42.6, terug: 43.3, proost: 43.65,
};

// ==================== Het kantoor en het bureau ====================
// Het bureau heeft rechts geen poot meer: de stapel bevelen (330 hoog) draagt het blad
const TY = 690, VY = 712, BX0 = 330, BX1 = 1760, SX = 1630, GRONDY = 1068;
const WOOD = ['#9a5630', '#5a2f1c', '#371b12'];
const kantel = (svg, zak) => g(g(svg, { x: -470, y: -740 }), { x: 470, y: 740, r: zak * 0.5 }); // het blad zakt rechts
function bureau(op = '', zak = 0) {
  const [c, cs, cd] = WOOD, la = [0, 1, 2].map((i) => { const y = 764 + i * 98; return p([[388, y], [552, y], [552, y + 78], [388, y + 78]], cs, 5) + line([[394, y + 72], [394, y + 6], [546, y + 6]], 3, c) + ell(470, y + 40, 12, 8, V.K.goud, 4); }).join('');
  const blad = p([[BX0 + 26, TY], [BX1 - 26, TY], [BX1, VY], [BX1, VY + 34], [BX0, VY + 34], [BX0, VY]], c, 7) + f([[BX0 + 3, VY + 6], [BX1 - 3, VY + 6], [BX1 - 3, VY + 31], [BX0 + 3, VY + 31]], cs) + f([[BX0 + 90, TY + 4], [BX1 - 90, TY + 4], [BX1 - 70, VY - 3], [BX0 + 70, VY - 3]], '#2f6148');
  const stomp = p([[1500, 740], [1540, 740], [1540, 792], [1530, 776], [1521, 800], [1512, 780], [1500, 794]], c, 5); // hier zat een poot
  return f([[BX0 - 20, 1060], [BX1 + 10, 1060], [BX1 + 50, 1084], [BX0 - 50, 1084]], '#0b0910', 0.35) + p([[560, 740], [1480, 740], [1480, 1036], [560, 1036]], cd, 6) + [0, 1, 2, 3, 4].map((i) => line([[600 + i * 176, 1004], [600 + i * 176, 772], [740 + i * 176, 772]], 4, cs)).join('') +
    p([[372, 740], [568, 740], [568, GRONDY], [372, GRONDY]], c, 6) + f([[520, 743], [565, 743], [565, GRONDY - 3], [520, GRONDY - 3]], cs) + la + g(V.stapel(330, { b: 210, zaad: 3 }), { x: SX, y: GRONDY + 4, s: 0.935, sy: 1 - zak * 0.03 }) + stomp + kantel(blad + op, zak);
}
const BORD = (t) => g(V.bordInCharge({ plankjes: [] }) + g(V.plankje({ tekst: 'STATE OF\nNEW YORK' }), { y: -34, s: 1.12, r: Math.sin(t * 1.3) * 0.7 }) + line([[-7, -36], [-9, -29], [2, -27]], 7, '#ffd97a'), D.BORD_A);
const kamer = (t, o = {}) => D.decorA({ boeken: 3, bord: false, hoed: true, klok: [11, 45], ...o }).achter + BORD(t);
// Mensen achter het bureau: eerst het lijf, dan het blad; alleen wie op het blad leunt (op: true) krijgt zijn armen eroverheen
const WEL = (fig, { op, ...H0 }, x, y = 1050, s = 0.8) => ({ lijf: g(fig(H0), { x, y, s }), arm: !op ? '' : g(fig({ ...H0, deel: 'voor', rand: (TY - 2 - y) / s }), { x, y, s }) });
const scene = (achter, men, tafel, na = '') => achter + men.map((m) => m.lijf).join('') + tafel + men.map((m) => m.arm).join('') + na;
const naar = (X, Y, s) => ([x, y]) => [(x - X) / s, (y - Y) / s]; // van beeld naar figuur
const R0 = { x: 500, y: 1226, s: 0.8 }, relR = naar(R0.x, R0.y, R0.s);
const ramsey = (t, o = {}) => WEL(Q.ramseyX, { op: true, benen: false, l: [34, -664], r: [-34, -672], handL: 'plat', handR: 'plat', adem: Math.sin(t * 2), ...o, kop: { grijs: GRIJS, blink: T.knippert(t, 1), ...(o.kop ?? {}) } }, R0.x, R0.y, R0.s);
const sher = (t, o = {}, x = 232) => WEL(Q.hulpsheriff, { adem: Math.sin(t * 1.8), draai: 0.5, ...o, kop: { look: 0.8, blink: T.knippert(t, 5), ...(o.kop ?? {}) } }, x);
const shearman = (t, o = {}, x = 1215, y = 1050) => WEL(Q.shearman, { adem: Math.sin(t * 2), ...o, kop: { blink: T.knippert(t, 7), ...(o.kop ?? {}) } }, x, y);
const nummer = (t, i, o = {}, x = 0, y = 1050, s = 0.76) => WEL((q) => Q.erieAdvocaat(i, q), { nummer: true, adem: Math.sin(t * 2 + i), ...o, kop: { blink: T.knippert(t, i + 2), ...(o.kop ?? {}) } }, x, y, s);
const vest = (t, o = {}, x = 800) => WEL(Q.vestAdvocaat, { adem: Math.sin(t * 2), ...o, kop: { blink: T.knippert(t, 9), ...(o.kop ?? {}) } }, x);
const jong = (t, o = {}, x = 1530, y = 1050) => WEL(Q.jongeAdvocaat, { hoed: false, adem: Math.sin(t * 2.4), ...o, kop: { blink: T.knippert(t, 4), ...(o.kop ?? {}) } }, x, y);
const mouwarm = (o) => P.losseArm({ wie: 'secretaris', ...o }).replaceAll('#7a7f8c', '#6e2a3c').replaceAll('#454956', '#38121f'); // wijnrode mouw van de Erie-advocaten
const horloge = (uur, min, sec = 0) => g(Q.zakhorloge({ uur, min, sec }), { y: -62 });
const bel = (r = 0) => g(line([[0, 0], [0, 34]], 15) + line([[0, 0], [0, 34]], 8, '#5e3222') + ell(0, 92, 8, 9, V.K.goudS, 4) + p([[-16, 34], [16, 34], [24, 66], [40, 88], [-40, 88], [-24, 66]], V.K.goud, 5) + f([[5, 37], [14, 37], [21, 67], [36, 85], [9, 85]], V.K.goudS), { r });
const boei = (r) => g(V2.boeien({ open: 1 }), { y: 62, s: 0.62, r });
const KS = 0.62, KAN = [732, VY - 70]; // schaal van kan en glas; rustplek van het oor van de kan
const kanOpTafel = g(V2.waterkan(), { x: KAN[0] - 98 * KS, y: KAN[1] + 100 * KS, s: KS });

// ==================== Scène 73: gearresteerd, op tijd ====================
function links(t) { // één lang shot: tik op de arm, de klok springt, de buren beginnen, de heer met de duimen wandelt langs
  const tik = M.tik.reduce((a, m) => a + bult(t, m - 0.1, m + 0.1), 0), na = snel(t, 3.0), om = snel(t, 3.14), bo = sl(t, [[M.boei - 0.25, 0], [M.boei + 0.05, 1, 'veer']]);
  const loopt = t > M.wandel && t < 10.45, vx = lerp(1225, 800, prog(t, M.wandel, 10.45)), buigt = sl(t, [[10.35, 0], [M.buigt, 1]]), knik = bult(t, M.knik, M.knik + 0.35);
  const naarKlok = sl(t, [[4.7, 0], [4.85, 1, 'snel'], [5.5, 1], [5.65, 0.4], [10.3, 0.4], [10.5, 1]]);
  const klok = t < M.kwart ? [11, 44] : [11, lerp(45, 60, smooth(prog(t, 5.15, M.noon)))];
  const R = ramsey(t, { draai: lerp(lerp(0, -0.5, om), 0.5, naarKlok), kr: -3 * tik, ky: 3 * tik, kop: { look: lerp(-0.9 * om, 0.9, naarKlok), lookY: t > M.boei && t < 4.7 ? 0.7 : 0, trek: sl(t, [[3.3, 0], [3.5, 1, 'snel'], [7, 1], [7.4, 0], [M.buigt, 0], [M.buigt + 0.2, 1, 'snel']]), blink: T.knipper(t, 1.2, 3.1, 4.72, 7.3, 10.3) } });
  const tap = [231 + 6 * tik, -575 + 22 * tik], papier = sl(t, [[6.2, 0], [6.5, 1]]);
  const S = { leun: 4 * na, r: mix(mix(tap, [96, -470], snel(t, 3.35, 0.3)), [60, -590], papier), handR: t < 3.35 ? 'wijs' : 'greep', l: mix(mix([-100, -430], [30, -610], bo), [-60, -520], papier), handL: 'greep', vastL: t > M.boei - 0.25 ? boei(naveer(t - M.boei, 26, 2, 11)) : '', kop: { look: 0.9, liftL: bo, mond: -0.3, open: t > 3.5 && t < 4.9 && Math.sin(t * 17) > 0 ? 0.35 : 0 } };
  const sh = { l: [-30, -600], handL: 'greep', r: [110, -640], handR: 'greep', vastR: horloge(t < 5.15 ? 11 : 12, t < 5.15 ? 45 : 0, (t * 6) % 60), vastL: bel(t > M.noon && t < 6.1 ? Math.sin(t * 34) * 26 : 0), draai: -0.4, kop: { look: t < M.noon ? 0.6 : -0.9, lookY: t < M.noon ? 1 : 0, mond: t > M.noon ? 0.8 : 0 } };
  const men = M.op.map((m, i) => { const k = sl(t, [[m - 0.14, 0], [m, -0.08], [m + 0.2, 1, 'veer']]), op = k > 0.5; return nummer(t, i, { ky: 8 * bult(t, m + 0.1, m + 0.4), ...(op ? {} : { l: [-60, -655], r: [60, -655] }), ...(t > 8.1 && i % 2 ? { r: [140, -800], handR: 'plat' } : {}), kop: { look: t < m ? 0.5 : -0.1, mond: op ? 0.3 : 0, liftL: bult(t, m, m + 0.5), brow: 0.3 } }, 1215 + i * 148, lerp(1172, 1050, k)); });
  const v = vest(t, { ...(loopt ? { houding: 'loop', draai: -0.8, fase: (1225 - vx) / (380 * 0.8 * (330 / 430)) } : { draai: -0.5 }), leun: -11 * buigt, kr: -4 * buigt - 5 * knik, kop: { look: -0.9, lookY: buigt * 0.6, mond: 0.9, liftL: buigt, liftR: buigt, open: t > 10.9 && t < 12 && Math.sin(t * 19) > 0 ? 0.3 : 0 } }, vx);
  const w = scene(kamer(t, { klok }), [sher(t, S), R, ...(t > M.wandel - 0.1 ? [v] : []), ...men, shearman(t, sh, 1842, 1030)], bureau(kanOpTafel + g(V2.glas({ vol: 0 }), { x: 590, y: VY - 4, s: KS })), g(Q.hulpsheriff({ adem: Math.sin(t * 1.8), draai: 0.5, ...S, kop: {}, deel: 'voor', rand: -1300 }), { x: 232, y: 1050, s: 0.8 }));
  const c = sl(t, [[0, [1.06, 930, 540]], [2.35, [1.1, 800, 530]], [3.3, [1.5, 590, 505]], [4.85, [1.56, 590, 500]], [5.6, [1.17, 1100, 510]], [8.5, [1.12, 1062, 515]], [10.3, [1.5, 650, 500]], [M.glas, [1.6, 630, 495]]]);
  return cam(w, ...c, t < 5 ? stoot(t, M.tik[0], 4) : stoot(t, M.noon, 5));
}
const VP = [[262, 236, -9], [742, 226, 8], [268, 384, 7], [752, 372, -6], [254, 528, -6], [744, 516, 9]];
function water(t) { // hij schenkt in zonder te morsen; zes stempels later neemt hij een slok
  const pak = sl(t, [[M.glas, 0], [M.giet - 0.1, 1]]), kant = sl(t, [[M.giet - 0.15, 0], [M.giet + 0.1, 1], [M.vol - 0.1, 1], [M.vol + 0.15, 0]]), zet = sl(t, [[M.vol + 0.1, 0], [M.vol + 0.45, 1]]), drink = sl(t, [[16.15, 0], [M.slok, 1], [16.98, 1], [M.neer, 0]]);
  const klap = Math.max(0, ...M.veto.map((m) => (t >= m ? Math.exp(-(t - m) * 9) : 0))), dim = sl(t, [[14.0, 0], [14.2, 1], [16.2, 1], [16.5, 0]]);
  // de kan hangt aan het oor en draait daaromheen; de tuit volgt
  const K = mix(mix(KAN, [640, 585], pak), KAN, zet), rk = -58 * kant, ra = (rk * Math.PI) / 180, [tx, ty] = [-162 * KS, -94 * KS];
  const tuit = [K[0] + tx * Math.cos(ra) - ty * Math.sin(ra), K[1] + tx * Math.sin(ra) + ty * Math.cos(ra)];
  const GL = mix([505, VY - 34], [R0.x - 36, 470], drink), vol = 0.8 * prog(t, M.giet + 0.12, M.vol - 0.02) - 0.55 * prog(t, M.slok, 16.95), handK = zet < 0.95;
  const R = ramsey(t, { l: relR(GL), handL: 'greep', vastL: g(g(V2.glas({ vol }), { y: 48 }), { s: KS / R0.s, r: 34 * drink }), r: handK ? relR(K) : [90, -664], handR: handK ? 'greep' : 'plat', vastR: handK ? g(g(V2.waterkan(), { x: -98, y: 100 }), { s: KS / R0.s, r: rk }) : '', draai: lerp(0.1, 0, drink), ky: 9 * klap, kr: 3 * drink - 2 * klap, kop: { lookY: t < M.vol + 0.1 ? 1 : 0, look: t < M.vol ? -0.1 : t > 17.35 ? 0.8 : 0, lid: drink * 0.5, mond: t > M.neer ? 0.6 : 0, trek: t > M.neer + 0.05 ? 1 : 0, blink: T.knipper(t, 13.9, M.slok + 0.05, 17.3) || (drink > 0.9 ? 1 : 0) } });
  const straal = t > M.giet + 0.08 && t < M.vol ? V2.straal(tuit, [tuit[0] + 2, VY - 24]) : '';
  const s = sher(t, { l: [-60, -520], handL: 'greep', vastL: boei(Math.sin(t * 2.4) * 5), r: [90, -440], draai: 0.4, kop: { look: 0.9, lookY: t < M.vol ? 0.8 : 0, open: drink * 0.3, wide: drink * 0.4, liftL: snel(t, M.vol) } }, 66);
  const v = vest(t, { draai: -0.5, leun: -6 + 6 * drink, ...(t > 16.9 ? { l: [-140, -380], r: [140, -380], handL: 'rust', handR: 'rust', hrL: 0, hrR: 0, buigL: 0.2, buigR: -0.2 } : {}), kop: { look: -0.9, lookY: t < M.vol ? 0.7 : 0, mond: t > M.slok ? -0.6 : 0.8, brow: t > M.slok ? -0.7 : 0, liftL: 1 - drink } }, 990);
  const stempels = M.veto.map((m, i) => { const op = 1 - prog(t, 16.2, 16.5); return t < m || op <= 0 ? '' : g(V.afdruk({ tekst: 'VETO', kleur: '#ff4a52' }), { x: VP[i][0], y: VP[i][1], r: VP[i][2], s: 0.98 * (1 + 0.9 * (1 - snel(t, m, 0.1))), op }); }).join('');
  const wand = kamer(t, { klok: [12, 1] }) + (dim > 0 ? rect(-400, -400, 2800, 1900, '#14060f', 0.62 * dim) : '') + stempels, raak = M.veto.filter((m) => t >= m).at(-1) ?? -9;
  return cam(scene(wand, [s, v, R], bureau(handK ? '' : kanOpTafel), straal), sl(t, [[M.glas, 1.75], [M.vol, 1.95], [16.1, 1.72], [M.nieuw, 1.9]]), sl(t, [[M.glas, 530], [M.vol, 540], [14.2, 504]]), sl(t, [[M.glas, 520], [M.vol, 540], [14.3, 462], [M.nieuw, 470]]), stoot(t, raak, 5));
}

// ==================== Scène 74: de hoed ====================
const OFF = [(q) => Q.bestuurslid('rood', 1, q), (q) => Q.bestuurslid('rood', 3, q)], OFFB = ['dik', 'gewoon'];
const HX = 1060, HS = 0.95, HY = VY - 4 - 92 * HS; // de hoed op zijn kop: kruin op het blad, rand op HY
const hoedOp = (n, o = {}) => g(V.strohoed({ om: true, n }), { x: HX, y: HY, s: HS, ...o });
function eed(t) { // nieuwe stemopnemers, een bijbel, en dan toch maar niet
  const hef = sl(t, [[M.hef - 0.15, 0], [M.hef + 0.08, 1, 'veer']]) * (1 - sl(t, [[21.25, 0], [21.5, 1]])), biedt = sl(t, [[M.bijbel - 0.15, 0], [M.bijbel + 0.15, 1, 'snel']]), terug = t > M.weg - 0.3, weg = sl(t, [[M.weg - 0.28, 0], [M.weg, 1, 'snel']]), ligt = t > M.weg;
  const off = OFF.map((fig, i) => {
    const x1 = [1515, 1700][i], d = i * 0.18, k = prog(t, M.nieuw - 0.35 + d, M.nieuw + 1.25 + d), x = lerp(x1 + 620, x1, k), A = Q.MAAT[OFFB[i]];
    return WEL(fig, { ...(k < 1 ? { houding: 'loop', draai: -0.8, fase: -x / (380 * 0.8 * (A.H / 430)) } : { draai: -0.35, r: mix([A.sx + 30, A.sy + A.arm * 0.95], [A.sx + 92, A.sy - A.arm * 0.5], hef), handR: hef > 0.4 ? 'plat' : 'rust', adem: Math.sin(t * 2 + i) }), kop: { look: terug && t < 21.3 ? -0.5 : -0.9, lookY: ligt ? 0.8 : 0, brow: ligt ? -0.8 : 0.2, mond: ligt ? -0.6 : 0.4, open: hef > 0.5 && !ligt ? 0.45 : 0, blink: T.knipper(t, 19.3 + i * 0.2, 21.15 + i * 0.13) } }, x);
  });
  const hand = mix(mix([40, -560], [150, -640], biedt), [-150, -462], weg);
  const s = shearman(t, { op: ligt, draai: terug ? -0.2 : 0.5, l: !terug ? [-102, -489] : ligt ? [-170, -455] : hand, handL: ligt ? 'plat' : 'greep', vastL: terug && !ligt ? g(V2.bijbel(), { s: 0.62, r: -70 * weg }) : '', r: terug ? mix([150, -640], [110, -660], snel(t, M.weg)) : hand, handR: 'greep', vastR: !terug ? g(V2.bijbel(), { s: 0.62, x: 20 }) : ligt ? horloge(12, 1, 40) : '', kop: { look: !terug ? 0.9 : ligt ? 0.5 : -0.5, lookY: terug ? 0.8 : 0, mond: ligt ? 0.5 : 0, brow: 0.5, blink: T.knipper(t, 19.0, M.weg + 0.05) } }, 1230);
  const w = scene(kamer(t, { klok: [12, 2], deur: 0.95 }), [s, ...off], bureau(ligt ? g(V2.bijbel(), { x: 1085, y: VY - 12, s: 0.62, sy: 0.18 }) : ''));
  return cam(w, sl(t, [[M.nieuw, 1.42], [19.3, 1.5], [M.weg, 1.62], [M.zoek, 1.66]]), sl(t, [[M.nieuw, 1470], [19.3, 1420], [M.zoek, 1375]]), sl(t, [[M.nieuw, 515], [M.zoek, 500]]), stoot(t, M.weg, 7));
}
function kapstok(t) { // een lege plek, een zoekende blik, een oude bekende
  const ziet = snel(t, M.ziet), reikt = sl(t, [[M.ziet + 0.2, 0], [M.graai, 1]]), weg = t > M.graai, mee = easeIn(prog(t, M.graai + 0.06, M.graai + 0.4)), teleur = snel(t, M.graai + 0.2);
  const HK = [1349, 384], hx = HK[0] - 420 * mee, hy = HK[1] - 50 * Math.sin(mee * 2) + 60 * mee, grijpt = sl(t, [[M.graai - 0.28, 0], [M.graai, 1, 'snel']]), X = 1585;
  const a = jong(t, { draai: -0.4, l: mix(mix([-104, -332], naar(X, 1050, 0.8)([1446, 440]), reikt), [-170, -690], teleur), handL: reikt > 0.1 ? 'open' : 'rust', r: mix([104, -332], [40, -560], ziet), handR: ziet ? 'open' : 'rust', ky: -12 * bult(t, M.ziet, M.ziet + 0.3) + 8 * teleur, leun: -5 * reikt + 4 * teleur, kop: { look: t < M.ziet ? -0.7 + Math.sin(t * 8) * 0.9 : -0.9, lookY: t < 22.1 ? 0.7 : 0, mond: teleur ? -1 : ziet, open: ziet * (1 - teleur) * 0.5 + teleur * 0.3, wide: Math.max(ziet * 0.5, teleur * 0.6), liftL: ziet, liftR: ziet, brow: teleur ? -1 : 0, blink: T.knipper(t, 22.3) } }, X);
  const arm = g(mouwarm({ van: 176, knik: -1 }), { x: lerp(1000, HK[0] - 78, grijpt) + hx - HK[0], y: lerp(470, HK[1] + 8, grijpt) + hy - HK[1], s: 1 });
  const hoed = g(V.strohoed(), { ...(weg ? { x: hx, y: hy, r: -14 - 20 * mee } : { x: 1330, y: 384, r: -14 }), s: 0.62 });
  const o2 = WEL(OFF[1], { draai: -0.3, adem: Math.sin(t * 2), kop: { look: t < M.ziet ? Math.sin(t * 7 + 1) : -0.9, lookY: t < 22.2 ? 1 : 0, brow: -0.4, blink: T.knippert(t, 3) } }, 1765);
  const w = scene(kamer(t, { klok: [12, 3], deur: 0.95, hoed: false }) + hoed, [o2, a], bureau(), t > M.graai - 0.28 ? arm : '');
  return cam(w, sl(t, [[M.zoek, 1.9], [22.1, 1.9], [22.5, 1.85], [M.plek, 2.0]]), sl(t, [[M.zoek, 1085], [22.05, 1100], [22.5, 1470], [M.plek, 1455]]), sl(t, [[M.zoek, 600], [22.05, 590], [22.5, 470], [M.plek, 450]]), stoot(t, M.graai, 5));
}
function plek(t) { // de hoed ligt op zijn kop op het bureau, en zijn eigenaar ziet het
  const val = easeIn(prog(t, M.plek - 0.1, M.landt)), plat = bult(t, M.landt, M.landt + 0.16), los = sl(t, [[24.0, 0], [24.3, 1]]), hy = HY - 210 * (1 - val);
  const a = jong(t, { op: true, draai: -0.5, l: [-80, -446], r: [96, -446], handL: 'plat', handR: 'plat', ky: 10 + 5 * plat, kr: -5, kop: { look: -0.9, lookY: 0.8, mond: -1, brow: -1, blink: T.knipper(t, 24.05) } }, 1300);
  const o1 = WEL(OFF[0], { draai: -0.4, l: [-80, -520], r: [60, -540], handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { look: -0.9, lookY: 0.7, mond: 0.5, blink: T.knipper(t, 24.2) } }, 1520);
  const arm = los < 1 ? g(mouwarm({ van: 200, knik: -1 }), { x: HX - 104 - 420 * los, y: hy - 4 + 60 * los, s: 1 }) : '';
  const w = scene(kamer(t, { klok: [12, 3], deur: 0.95, hoed: false }), [a, o1], bureau('', 0.25 * plat), hoedOp(0, { y: hy, sy: 1 - 0.1 * plat, r: naveer(t - M.landt, 5, 5, 20) }) + arm);
  return cam(w, sl(t, [[M.plek, 1.72], [M.boven, 1.95]]), sl(t, [[M.plek, 1290], [M.boven, 1235]]), 560, stoot(t, M.landt, 8));
}
// Recht boven de hoed
const STRO = ['#ecc865', '#a87a2c'], kring = (r) => V.veelhoek(960, 520, r, 18, 0), ring = (r, c) => `<polygon points="${kring(r).map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="4"/>`;
const PLEK = [[-60, -50, 20], [50, -20, -35], [-20, 55, 70], [70, 60, 10], [-85, 30, -60], [15, -90, 40], [0, 10, -15]];
const KOMT = [[-1, 0.4], [1, 0.1], [0.3, 1], [1, 0.8], [-0.6, 1], [1, -0.4], [-1, -0.3]];
function boven(t) {
  const schud = M.val.reduce((a, m) => a + bult(t, m + 0.18, m + 0.34), 0) * 0.012;
  const blad = rect(-300, -300, 2520, 1700, '#2a5742') + [0, 1, 2, 3, 4, 5, 6].map((i) => line([[-300, 60 + i * 170], [2220, 40 + i * 170]], 3, '#234a38')).join('') + p([[-300, 930], [2220, 930], [2220, 1400], [-300, 1400]], WOOD[0], 9) + p([[-300, -300], [2220, -300], [2220, 96], [-300, 96]], WOOD[1], 9);
  let hoed = f(kring(338).map(([x, y]) => [x + 22, y + 26]), '#0b0910', 0.35) + p(kring(330), STRO[0], 9) + [300, 270, 242].map((r) => ring(r, STRO[1])).join('') + p(kring(206), '#7d5a1e', 9) + p(kring(170), '#c49b3e', 4) + [140, 105, 70, 35].map((r) => ring(r, '#94702a')).join('');
  let armen = '', vliegt = '';
  M.val.forEach((m, i) => {
    const [px, py, pr] = PLEK[i], [kx, ky] = KOMT[i], k = prog(t, m, m + 0.3), A = [960 + kx * 270, 520 + ky * 230];
    if (t >= m) { const e = smooth(k), b = g(V2.stembriefje({ kleur: 'rood', i }), { x: lerp(A[0], 960 + px, e), y: lerp(A[1], 520 + py, e), r: lerp(pr + 150, pr, e), s: lerp(1.75, 1.08, e) }); if (k < 1) vliegt += b; else hoed += b; }
    const inn = easeOut(prog(t, m - 0.3, m - 0.04)), uit = easeIn(prog(t, m + 0.06, m + 0.34)); if (inn <= 0 || uit >= 1) return;
    const a = Math.atan2(ky, kx), q = 620 * (1 - inn + uit);
    armen += g(mouwarm({ van: (a * 180) / Math.PI, knik: i % 2 ? 1 : -1, hand: t > m ? 'open' : 'greep', vast: t < m ? g(V2.stembriefje({ kleur: 'rood', i }), { s: 1.25, r: pr }) : '' }), { x: A[0] + Math.cos(a) * q + kx * 30, y: A[1] + Math.sin(a) * q + ky * 30, s: 1.4 });
  });
  // links gaat een groene mouw met een groen briefje een heel andere kant op
  const gr = prog(t, 25.35, 26.35), groen = gr > 0 && gr < 1 ? g(P.losseArm({ wie: 'groen', van: 92, knik: 1, vast: g(V2.stembriefje({ kleur: 'groen', i: 8 }), { s: 1.2, y: -30, r: -8 }) }), { x: lerp(420, 70, smooth(gr)), y: 700 - 90 * Math.sin(gr * Math.PI), s: 1.35 }) : '';
  return cam(blad + groen + g(g(hoed, { x: -960, y: -520 }), { x: 960, y: 520, r: (t - M.boven) * 4 - 6, s: 1 + schud }) + vliegt + armen, sl(t, [[M.boven, 1.02], [M.trein, 1.24]]), 960, sl(t, [[M.boven, 500], [M.trein, 520]]));
}
function treintje(t) { // honderdveertig mijl spoor, op heel kleine schaal
  const rijd = smooth(prog(t, M.trein - 0.2, M.sprong)), sp = prog(t, M.sprong, M.erin), na = t - M.erin, duw = easeIn(prog(t, M.sprong - 0.05, M.sprong + 0.35)), x0 = lerp(1640, 1262, rijd);
  const x = lerp(x0, HX + 14, easeOut(sp)), y = lerp(VY - 6, HY - 22, sp) - 150 * Math.sin(sp * Math.PI) + (na > 0 ? -22 * easeOut(prog(na, 0, 0.25)) + naveer(na, 8, 4, 18) : 0);
  const tr = g(V.houtentrein({ wagens: 0, rol: t * 900 }), { x, y, s: 0.86, sx: -1, r: -68 * smooth(sp) + naveer(na, 9, 3, 15) });
  const arm = duw < 1 ? g(mouwarm({ van: 12, knik: 1, hand: sp > 0 ? 'open' : 'greep' }), { x: x0 + 112 + 520 * duw, y: VY - 74 - 40 * duw, s: 1 }) : '';
  const oog = clamp((x - 1330) / 180, -0.95, 0.95), a = jong(t, { op: true, draai: clamp(oog, -0.5, 0.5), l: [-90, -446], r: [110, -446], handL: 'plat', handR: 'plat', ky: 6 + (na > 0.35 ? 8 : 0), kr: na > 0 ? -6 : oog * 5, leun: -6 * snel(t, M.erin + 0.35, 0.3), kop: { look: oog, lookY: sp > 0 && sp < 1 ? 0 : 0.8, mond: na > 0 ? -0.9 : -0.3, wide: bult(t, M.sprong, M.erin + 0.2) * 0.6, brow: -0.8, blink: T.knipper(t, 28.75) } }, 1330);
  const plat = bult(t, M.erin, M.erin + 0.2), inHoed = t > M.sprong + 0.16, h = hoedOp(7, { sy: 1 - 0.08 * plat, r: naveer(na, 5, 3, 17) });
  const w = scene(kamer(t, { klok: [12, 9], deur: 0.95, hoed: false }), [a], bureau('', 0.3 * plat), (inHoed ? tr + h : h + tr) + arm);
  return cam(w, sl(t, [[M.trein, 1.8], [M.sprong, 1.85], [M.erin + 0.2, 1.95], [M.pak, 2.0]]), sl(t, [[M.trein, 1340], [M.sprong, 1285], [M.pak, 1205]]), sl(t, [[M.trein, 575], [M.pak, 548]]), stoot(t, M.erin, 6));
}

// ==================== Scène 75: het pak aandelen, en een tweede verkiezing op hetzelfde bureau ====================
const receiver = (t, o, x) => WEL((q) => Q.man({ bouw: 'breed', jas: ['#56506a', '#2c283a'], vest: 'linnen', broek: 'zwart', hoed: 'hoog', hoedkleur: ['#2f2b3c', '#14111c', '#7a2f35'], haar: 'grijs', snor: 'bak', huid: 'licht', das: 'strik', kin: 44, ...q }), { adem: Math.sin(t * 2), ...o, kop: { blink: T.knippert(t, 6), ...(o.kop ?? {}) } }, x);
const makelaar = (t, o, x) => WEL(Q.makelaar, { adem: Math.sin(t * 2.2), ...o, kop: { blink: T.knippert(t, 8), ...(o.kop ?? {}) } }, x);
// De volle hoed: treintje, briefjes en het pak aandelen. bol 1 = hij puilt uit
const volle = (bol, o = {}) => g(V.houtentrein({ wagens: 0, rol: 0 }), { x: HX + 14 + 48 * bol, y: HY - 44 - 4 * bol, s: 0.86, sx: -1, r: -68 + 8 * bol }) + ((q) => hoedOp(9, q) + (bol > 0 ? g(V2.aandelenpak(), { x: HX - 22, y: HY + 14, s: 0.74, r: -9 }) + hoedOp(0, q) : ''))({ ...o, s: HS * (1 + 0.1 * bol), y: HY - 9 * bol });
function pak(t) { // een receiver laat een heel pak in de hoed vallen
  const til = sl(t, [[M.pak, 0], [30.2, 1]]), los = t > 30.62, val = easeIn(prog(t, 30.62, M.plof)), na = t - M.plof, plat = bult(t, M.plof, M.plof + 0.22), klopt = t > 31.4 && t < 32.2 ? Math.max(0, Math.sin((t - 31.4) * 11)) : 0, k2 = snel(t, 31.0, 0.25);
  const RX = 1265, rel = naar(RX, 1050, 0.8), pk = mix([1180, 560], [HX + 30, 372], til);
  const a = receiver(t, { draai: -0.4, leun: -5 * til + 4 * snel(t, M.plof), l: los ? mix(rel([pk[0] - 30, pk[1]]), [-112, -500 - 30 * klopt], k2) : rel([pk[0] - 52, pk[1]]), r: los ? mix(rel([pk[0] + 60, pk[1]]), [70, -500 + 30 * klopt], k2) : rel([pk[0] + 62, pk[1]]), handL: los ? 'open' : 'greep', handR: los ? 'open' : 'greep', voorL: false, voorR: false, kop: { look: -0.8, lookY: 0.7, brow: 0.4, mond: na > 0.3 ? 0.8 : 0, blink: T.knipper(t, M.plof, 31.9) } }, RX);
  const m = makelaar(t, { draai: -0.5, ky: -10 * bult(t, M.plof, M.plof + 0.3), leun: -6 * snel(t, 31.2, 0.3), kop: { look: -0.9, lookY: na > 0 ? 0.5 : 0, wide: na > 0 ? 0.7 : 0, liftL: na > 0 ? 1 : 0, liftR: na > 0 ? 1 : 0, brow: na > 0 ? -0.6 : 0.2, open: bult(t, M.plof, 31.5) * 0.5 } }, 1545);
  const bundel = g(V2.aandelenpak(), { x: lerp(pk[0], HX - 10, val), y: lerp(pk[1] + 50, HY + 14, val), s: 0.74, r: -9 * val - 3 * Math.sin(t * 9) * (1 - val) * til });
  const stof = [0, 1].map((i) => { const q = V.stofwolk(prog(t, M.plof, M.plof + 0.55), { richting: i ? 0 : 180, zaad: i + 1 }); return q ? g(q, { x: HX + (i ? 110 : -110), y: VY - 20, s: 0.34 }) : ''; }).join('');
  const papier = na > 0 && na < 1.1 ? [0, 1, 2, 3].map((i) => g(V2.stembriefje({ i }), { x: HX + [-210, 150, -90, 220][i] * na, y: HY - 40 - [360, 420, 480, 330][i] * na + 620 * na * na, r: na * [300, -260, 190, -340][i], s: 0.7 })).join('') : '';
  const w = scene(kamer(t, { klok: [12, 12], deur: 0.95, hoed: false }), [a, m], bureau('', 0.9 * plat + (na > 0 ? 0.25 : 0)), (na > 0 ? volle(1, { sy: 1 - 0.18 * plat }) : bundel + volle(0)) + stof + papier);
  return cam(w, sl(t, [[M.pak, 1.55], [30.2, 1.62], [M.mak, 1.7]]), sl(t, [[M.pak, 1385], [M.mak, 1325]]), sl(t, [[M.pak, 520], [30.2, 490], [30.9, 530]]), stoot(t, M.plof, 14));
}
function claim(t) { // de man die zegt dat ze van hem zijn, staat ernaast
  const MX = 1470, rel = naar(MX, 1050, 0.8), ku = bult(t, M.kuch - 0.18, M.kuch + 0.5), w1 = sl(t, [[M.wijst - 0.15, 0], [M.wijst + 0.08, 1, 'veer']]), z1 = sl(t, [[M.zelf - 0.16, 0], [M.zelf + 0.08, 1, 'veer']]), prik = bult(t, 33.85, 34.1) * 14, fl = t > M.fluit - 0.15;
  const m = makelaar(t, { draai: lerp(-0.5, 0.1, z1), leun: -5 * w1 * (1 - z1), l: mix(mix(mix([-118, -432], [-26, -792], ku), rel([1240 - prik, 596]), w1), [-52, -610], z1), handL: z1 > 0.4 ? 'plat' : w1 > 0.3 ? 'wijs' : 'greep', r: mix([118, -432], [44, -600], z1), handR: z1 > 0.4 ? 'plat' : 'rust', ky: 5 * bult(t, M.zelf + 0.1, M.zelf + 0.3) + 6 * bult(t, M.kuch, M.kuch + 0.14) + 6 * bult(t, M.kuch + 0.19, M.kuch + 0.33), kop: { look: z1 > 0.5 ? -0.4 : -0.9, lookY: w1 * (1 - z1) * 0.6, knijp: ku * 0.6, liftL: w1, liftR: w1, wide: z1 * 0.5, brow: lerp(0.4, -0.7, z1), mond: -0.5, open: ku * 0.3 + (w1 > 0.5 && Math.sin(t * 16) > 0 ? 0.3 : 0), blink: T.knipper(t, 33.35, 34.7) } }, MX);
  const kijkt = sl(t, [[M.wijst + 0.1, 0], [M.wijst + 0.22, 1, 'snel'], [M.fluit - 0.25, 1], [M.fluit - 0.12, 0, 'snel']]);
  const a = receiver(t, { draai: lerp(-0.4, 0.45, kijkt) * (fl ? 0.2 : 1), l: [-166, -396], r: [60, -575], handR: 'greep', vastR: g(V2.sleutelbos({ draai: naveer(t - M.fluit, 16, 1.5, 9) }), { s: 0.55, y: 4 }), kr: fl ? 5 : 0, kop: { look: fl ? -0.3 : lerp(-0.8, 0.95, kijkt), mond: fl ? 0.2 : 0.5, open: fl ? 0.35 : 0, liftL: fl ? 1 : 0, liftR: fl ? 1 : 0, brow: kijkt * 0.5, blink: T.knipper(t, 33.72, 35.0) } }, 1215);
  const w = scene(kamer(t, { klok: [12, 13], deur: 0.95, hoed: false }), [a, m], bureau('', 0.25), volle(1));
  return cam(w, sl(t, [[M.mak, 1.85], [M.wijst, 1.8], [M.wint, 1.95]]), sl(t, [[M.mak, 1420], [M.wijst, 1310], [M.zelf, 1310], [M.wint, 1330]]), sl(t, [[M.mak, 500], [M.wijst, 535], [M.wint, 500]]));
}
function erieKant(t) { // de Erie-kant van het bureau, blij met de hoed
  const [h0, h1] = M.nog.map((m) => bult(t, m - 0.35, m + 0.2)), schrik = t > M.samen + 0.25, tel = bult(t, 36.1, 36.9);
  return [
    nummer(t, 0, { draai: -0.4, l: [lerp(-118, -170, h0), lerp(-432, -640, h0)], handL: 'greep', vastL: h0 > 0.1 && t < M.nog[0] ? g(V2.stembriefje({ i: 1 }), { s: 0.95, y: 30 }) : '', kop: { look: schrik ? -1 : -0.6, lookY: t < M.opzij ? 0.6 : 0, mond: schrik ? -0.5 : 0.9 } }, 1205),
    vest(t, { ...(schrik ? { l: [-150, -440], r: [150, -440], handL: 'plat', handR: 'plat', hrL: 0, hrR: 0, buigL: 0.4, buigR: -0.4 } : {}), kr: t < M.opzij ? 3 * Math.sin(t * 5) : 0, kop: { look: schrik ? -1 : -0.3, mond: schrik ? -0.6 : 1, brow: schrik ? -0.8 : 0, wide: schrik ? 0.6 : 0 } }, 1372),
    shearman(t, { draai: -0.3, r: [110, -640], handR: 'greep', vastR: horloge(12, 15, (t * 6) % 60), l: [lerp(-102, -60, h1), lerp(-489, -700, h1)], handL: 'greep', kop: { look: schrik ? -1 : lerp(-0.5, 0.7, tel), lookY: tel, mond: schrik ? -0.6 : 0.8, liftL: schrik ? 1 : 0, liftR: schrik ? 1 : 0 } }, 1710),
    nummer(t, 3, { draai: -0.4, r: mix([118, -432], [150, -860 + 24 * Math.sin(t * 15)], sl(t, [[36.0, 0], [36.2, 1, 'snel'], [37.2, 1], [37.45, 0]])), handR: 'greep', ky: -6 * bult(t, 36.0, 36.3), kop: { look: lerp(-0.8, 0.8, tel), mond: schrik ? -0.5 : 0.9, open: 0.5 * bult(t, 36.05, 37.3) } }, 1545),
  ];
}
const vallend = (t, tijden, x0, kleur, doel) => tijden.map((m, i) => { const k = prog(t, m, m + 0.3); return k > 0 && k < 1 ? g(V2.stembriefje({ kleur, i }), { x: lerp(x0, doel[0], k), y: lerp(540, doel[1], k * k), r: 40 * (1 - k) * (i % 2 ? 1 : -1), s: 0.76 }) : ''; }).join('');
const BUS = { x: 668, y: VY - 6, s: 0.84 };
function onthulling(t) { // de Erie staat voor. Een klein stukje opzij begint het opnieuw
  const belt = t > M.bel - 0.1 && t < M.bel + 0.75, sam = bult(t, M.samen - 0.4, M.samen + 0.15), schrik = t > M.samen + 0.25, kijkR = t > 41.2 ? 1 : 0;
  const zak = 0.25 + (t > M.samen ? 0.9 * easeOut(prog(t, M.samen, M.samen + 0.2)) + naveer(t - M.samen, 0.5, 2, 16) : 0);
  const rm = (i, o, x) => WEL((q) => Q.ramseyMan(i, q), { adem: Math.sin(t * 2 + i), ...o, kop: { blink: T.knippert(t, i + 11), ...(o.kop ?? {}) } }, x, 1050, 0.76);
  const g1 = Math.max(bult(t, M.groen[0] - 0.35, M.groen[0] + 0.15), sam), briefG = g1 > 0.1 && t < M.samen && !(t > M.groen[0] && t < M.groen[0] + 0.5), drinkt = sl(t, [[43.35, 0], [M.proost, 1]]);
  const mensen = [
    rm(4, { draai: 0.3, kop: { look: 0.7, mond: schrik ? -0.3 : 0.6, open: belt ? 0.3 : 0 } }, 352),
    sher(t, { l: [-60, -520], handL: 'greep', vastL: boei(Math.sin(t * 3) * 6), r: [80, -430], kop: { look: 0.9, lookY: t > 41 ? 0 : 0.6, brow: -0.5 } }, 150),
    rm(0, { draai: 0.3, r: [lerp(118, 10, g1), lerp(-432, -670, g1)], handR: 'greep', vastR: briefG ? g(V2.stembriefje({ kleur: 'groen', i: 4 }), { s: 0.9, y: 30 }) : '', kop: { look: schrik ? 1 : lerp(0, 0.9, kijkR), lookY: g1, mond: schrik ? -0.3 : 0.4, brow: kijkR * 0.7 } }, 664),
    rm(3, { draai: 0.2, r: mix([118, -432], [130, -770], sl(t, [[38.7, 0], [39.1, 1], [41.9, 1], [42.2, 0]])), handR: 'greep', vastR: bel(belt ? Math.sin((t - M.bel) * 36) * 26 : 0), kop: { look: lerp(-0.5, 0.95, kijkR), mond: schrik ? -0.3 : 0.9, open: belt ? 0.5 : 0, brow: kijkR * 0.6 } }, sl(t, [[M.schuif + 0.05, 700], [M.schuif + 0.6, 830]])),
  ];
  const R = [ramsey(t, { l: relR(mix([500, VY - 32], [R0.x - 36, 470], drinkt)), handL: 'greep', vastL: g(g(V2.glas({ vol: 0.5 }), { y: 48 }), { s: KS / R0.s, r: 30 * drinkt }), r: [80, -664], draai: 0.3, kop: { look: schrik && t < 43.3 ? 0.9 : 0.5, trek: t > 40.2 ? 1 : 0, mond: 0.3, blink: T.knipper(t, 40.9, 42.9) || (drinkt > 0.9 ? 1 : 0) } })];
  // een Erie-mouw legt er drie keer nog een briefje bovenop, en dat blijft liggen
  const RUST = [[-30, -96, -24], [24, -104, 16], [-4, -116, -6]];
  const nog = M.nog.map((m, i) => {
    const [dx, dy, dr] = RUST[i], k = prog(t, m, m + 0.2), b = (x, y, rr) => g(V2.stembriefje({ i }), { x, y, r: rr, s: 0.7 }), inn = easeOut(prog(t, m - 0.34, m - 0.05)), uit = easeIn(prog(t, m + 0.08, m + 0.36)), hx = HX - 42 - 330 * (1 - inn + uit), hy = 452 + 24 * (1 - inn);
    return (t >= m ? b(lerp(HX - 14, HX + dx, k), lerp(470, HY + dy, k * k), lerp(0, dr, k)) : '') + (inn > 0 && uit < 1 ? g(mouwarm({ van: 176, knik: -1, hand: t < m ? 'greep' : 'open', vast: t < m ? g(V2.stembriefje({ i }), { x: 26, y: 18, s: 0.7 }) : '' }), { x: hx, y: hy, s: 0.95 }) : '');
  }).join('');
  const val = vallend(t, [M.samen - 0.12], 1090, 'rood', [HX, HY - 100]) + vallend(t, [...M.groen, M.samen - 0.12], BUS.x + 8, 'groen', [BUS.x + 6, VY - 165]);
  const w = scene(kamer(t, { klok: [12, 15], hoed: false }), [...mensen, ...erieKant(t), ...R], bureau('', zak), kantel(g(V2.stembus(), BUS) + volle(1, { r: naveer(t - M.samen, 3, 3, 15), sy: 1 - 0.05 * Math.max(...M.nog.map((m) => bult(t, m + 0.18, m + 0.36))) }) + nog + val, zak));
  const c = sl(t, [[M.wint, [1.66, 1424, 478]], [M.opzij, [1.74, 1412, 482]], [M.schuif, [1.75, 1410, 486]], [M.schuif + 0.75, [1.7, 850, 500]], [M.breed, [1.66, 830, 505]], [41.6, [1.07, 965, 548]], [DUUR, [1.1, 940, 560]]]);
  return cam(w, ...c, t > 42 ? stoot(t, M.samen + 0.04, 9) : {});
}
function laag(t) { // wat dit bureau overeind houdt
  const u = t - M.zakt, zak = u > 0 ? 1.6 * easeOut(prog(u, 0, 0.16)) + naveer(u, 1, 4, 20) : 0.3, k = prog(u, 0, 0.7);
  const vel = u > 0 ? g(V.vel({ tekst: 'STOP' }), { x: SX - 130 - 190 * easeOut(k), y: 930 + 118 * k * k, s: 0.62, sy: 0.5, r: -24 * k }) : '';
  const stof = [0, 1].map((i) => { const q = V.stofwolk(prog(u, 0, 0.65), { richting: i ? 0 : 180, zaad: i + 3 }); return q ? g(q, { x: SX + (i ? 120 : -120), y: 770, s: 0.5 }) : ''; }).join('');
  return cam(kamer(t, { klok: [12, 15], hoed: false }) + nummer(t, 2, {}, 1850, 1036).lijf + bureau('', zak) + vel + stof, 1.7 + (t - M.laag) * 0.08, 1500, 830, stoot(t, M.zakt, 12));
}

const SHOTS = [[M.glas, links], [M.nieuw, water], [M.zoek, eed], [M.plek, kapstok], [M.boven, plek], [M.trein, boven], [M.pak, treintje], [M.mak, pak], [M.wint, claim], [M.laag, onthulling], [M.terug, laag], [Infinity, onthulling]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 20, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
