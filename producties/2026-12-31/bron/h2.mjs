// Hoofdstuk 2: SIX VETOES. Scène 5-8, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, text, kader, clamp, lerp, prog, smooth, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[1];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, tel = (t, a, d) => smooth(prog(t, a, a + d));
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const gang = (t, a, b) => { const k = prog(t, a, b); return k * 0.7 + smooth(k) * 0.3; }; // looptempo: bijna gelijkmatig
const STAP = (s) => (P.STAP * (520 / 430) * s) / 2; // één stap van Ramsey in beeldpunten
const GRIJS = 0.8; // na de zes veto's; scène 5 en 8 spelen erna, dus daar is hij het al

// Momenten die ook het geluid gebruikt
export const M = {
  in: 2.0, bij: 3.9, hang: 4.62, terug: 6.15, weer: 8.45, duw: 9.45, recht: 9.85, trots: 10.4,
  kaart: 12.3, kool: 13.3, kachel: 14.62, kachel2: 15.5, ril: 15.85, tikA: 18.55, tikB: 19.5, grens: 20.65, horloge: 21.75, start: 24.15, klaar: 28.15,
  staat: 28.85, vraag: 30.2, aan: 31.45, wet: Array.from({ length: 8 }, (_, i) => 31.75 + i * 0.19), rij: 33.4,
  slag: Array.from({ length: 8 }, (_, i) => 34.6 + i * 0.56), goed: [3, 6],
  bureau: 39.0, bord: [40.0, 40.88, 41.62], op: 43.05, loop: 43.35, daar: 46.0, zit: 46.4, advies: 46.75, luister: 48.15, alleen: 49.05, reken: 49.3,
  dorp: 50.0, geef: [50.95, 51.85, 52.75, 53.55], lint: 54.35, knip: 55.75, rijdt: 56.2, mee: 57.15, na: 60.1, schaduw: 60.5,
};

// ==================== Scène 5: het plankje ====================
const S5 = 0.76, X5 = 745, st5 = STAP(S5), HK = [1010, 265];
function scene5(t) {
  const x = t < M.terug ? X5 - 4 * st5 * (1 - gang(t, M.in, M.bij)) : X5 - st5 * (gang(t, M.terug, M.terug + 0.6) - gang(t, M.weer, M.weer + 0.6));
  const loopt = (t > M.in && t < M.bij) || (t > M.terug && t < M.terug + 0.6) || (t > M.weer && t < M.weer + 0.6);
  const u = t - M.hang, v = t - M.recht, scheef = v < 0 ? lerp(-3.2, 0, tel(t, M.duw + 0.05, 0.35)) : 0;
  const r = u < 0 ? 0 : scheef + 13 * Math.exp(-u * 2.3) * Math.cos(u * 9);
  const d = D.decorA({ plankjes: u >= 0 ? [{ tekst: 'RAMSEY', r }] : [], haak: u < 0 ? 0 : r * 0.3, klok: [9, 5 + t / 6] });
  const op = [193, -842], rust = [128, -522];
  const hr = sl(t, [[3.7, [178, -600]], [4.1, [165, -570]], [M.hang - 0.1, [193, -862], 'snel'], [M.hang, op], [M.hang + 0.2, op], [M.hang + 0.6, rust], [M.weer + 0.4, rust], [M.duw - 0.05, [172, -803], 'snel'], [M.duw + 0.05, [172, -803]], [M.recht - 0.05, [176, -813]], [10.05, [176, -813]], [10.4, rust]]);
  const plank = g(V.plankje({ tekst: 'RAMSEY', r: loopt ? Math.sin(t * 13) * 3 : 0 }), { x: 118 / S5, y: -80 / S5, s: 0.8 / S5 });
  const kant = sl(t, [[6.9, 0], [7.15, -9], [7.6, -9], [7.85, 8], [8.3, 8], [8.45, 0], [10.7, 0], [10.95, -4], [11.7, -4], [11.9, 0]]);
  const fig = g(P.ramsey({ houding: loopt ? 'loop' : 'sta', richting: 1, fase: (x - X5) / (2 * st5) + 0.25, r: hr, handR: u < 0.18 ? 'greep' : t > M.duw - 0.5 && t < 10.15 ? 'wijs' : 'rust', vastR: u < 0 ? plank : '', adem: loopt ? 0 : Math.sin(t * 2),
    draai: sl(t, [[4, 0.75], [4.4, 0.45], [10.5, 0.45], [10.8, 0.05]]), kr: kant, leun: sl(t, [[4.0, 0], [4.15, -2], [M.hang, 3, 'snel'], [5.1, 0], [M.duw - 0.3, 0], [M.duw, 4], [10.1, 4], [10.4, 0]]),
    kop: { grijs: GRIJS, look: t > 10.7 ? 0 : 0.8, lookY: t > 3.9 && t < 10.5 ? 0 : 0.2, blink: T.knipper(t, 5.35, 7.45, 8.25, 10.62, 12.0), trek: sl(t, [[7.1, 0], [7.2, 0.8, 'snel'], [7.6, 0.8], [7.75, 0], [11.15, 0], [11.3, 1, 'snel']]), knijp: t > 7.9 && t < 10.2 ? 0.5 : 0, mond: sl(t, [[4.6, 0.1], [5, 0.7], [6.8, 0.2], [10.7, 0.2], [11, 1]]) } }), { x, y: 985, s: S5 });
  const w = d.achter + fig;
  if (t < 4.22) return cam(w, 0.88, sl(t, [[0, 940], [4.2, 980]]), 540, { naarY: 535 });
  if (t < 6.05) return cam(w, sl(t, [[4.22, 1.7], [6.05, 1.84]]), 885, 330, stoot(t, M.hang, 7));
  if (t < 9.12) return cam(w, sl(t, [[6.05, 0.88], [9.1, 0.92]]), sl(t, [[6.05, 930], [9.1, 890]]), 540, { naarY: 530 });
  return cam(w, sl(t, [[9.12, 2.2], [10.45, 2.32], [12.3, 2.45]]), sl(t, [[9.12, 960], [10.45, 950], [11.15, 790], [12.3, 775]]), sl(t, [[9.12, 306], [10.45, 304], [11.15, 262]]));
}

// ==================== Scène 6: de kaart ====================
const KAARTEN = [[], [], ['binghamton']].map((namen) => D.decorK({ lijn: 0, namen }).achter);
const AL = D.PLAATS.albany, BI = D.PLAATS.binghamton, KOOL = [795, 850], KA = [1285, 345], KB = [1655, 590];
// Hand met potlood; de punt staat op (x, y). Korte gebogen arm vanaf de onderrand
const potloodhand = (x, y) => g(V.potlood(), { x, y, r: 34, s: 1.2 }) + g(P.losseArm({ wie: 'ramsey', van: 78, hand: 'schrijf' }), { x: x + 63, y: y - 91, s: 1.55 });
const neerzet = (t, a, van = 430) => sl(t, [[a - 0.42, -van], [a - 0.05, 0, 'snel'], [a, 0]]);
function scene6(t) {
  const k = prog(t, M.start, M.klaar), lijn = t < M.start ? 0 : clamp(k * 0.8 + smooth(k) * 0.2 + Math.sin(k * Math.PI * 4) * 0.012 * (1 - k), 0.004, 1);
  let s = KAARTEN[t < M.kachel - 0.3 ? 0 : t < M.tikB ? 1 : 2];
  const naamAL = t > M.kachel - 0.3;
  if (naamAL) s += p(V.veelhoek(...AL, 21, 8, 0.5), V.K.goud, 6) + g(p(V.veelhoek(0, 0, 7, 8), INK, 0), { x: AL[0], y: AL[1] });
  if (lijn > 0) s += D.kaartlijn(lijn);
  // grens met Pennsylvania licht op
  const gr = sl(t, [[M.grens - 0.15, 0], [M.grens + 0.45, 1]]) , gop = 1 - tel(t, 21.6, 0.4);
  if (gr > 0 && gop > 0) s += g(line([[656 - 270 * gr, 741], [656 + 262 * gr, 741]], 20) + line([[656 - 270 * gr, 741], [656 + 262 * gr, 741]], 10, '#ffd24a'), { op: gop });
  for (const [m, q] of [[M.tikA, AL], [M.tikB, BI], [M.klaar, BI]]) { const z = prog(t, m, m + 0.5); if (z > 0 && z < 1) s += `<circle cx="${q[0]}" cy="${q[1]}" r="${(24 + 90 * easeOut(z)).toFixed(1)}" fill="none" stroke="#ffd24a" stroke-width="${(12 * (1 - z)).toFixed(1)}"/>`; }
  // kool en kachels; koud tot de lijn er ligt
  const vuur = sl(t, [[M.klaar + 0.05, 0], [M.klaar + 0.35, 1.15, 'veer'], [M.klaar + 0.6, 1]]), koud = t > M.ril && t < 17.2 ? 1 : 0;
  const hup = (a) => -26 * Math.abs(Math.sin(prog(t, a, a + 0.5) * Math.PI * 2));
  const ky = neerzet(t, M.kool), k1 = neerzet(t, M.kachel), k2 = neerzet(t, M.kachel2);
  if (t > M.kool - 0.42) s += g(V.kool(), { x: KOOL[0], y: KOOL[1] - ky * 0.9, s: 1.35, r: 4 * Math.sin(prog(t, M.kool, M.kool + 0.3) * Math.PI * 2) });
  const kach = (q, dy, a, m) => (vuur > 0.1 ? D.gloed(q[0], q[1] - 70, 230, 'vuur', 0.9 * Math.min(1, vuur)) : '') + g(V.kachel({ vuur, t, pijp: 70 }), { x: q[0] + koud * Math.sin(t * 55 + m) * 3.5, y: q[1] + dy + hup(a), s: m ? 0.72 : 0.8, r: koud * Math.sin(t * 47 + m) * 1.6 });
  if (t > M.kachel - 0.42) s += kach(KA, k1, 16.1, 0);
  if (t > M.kachel2 - 0.42) s += kach(KB, k2, 16.25, 3);
  // handen die neerzetten, kort van de dichtstbijzijnde rand
  const zet = (q, a, dy, van, sch, wv) => { const w = tel(t, a + 0.08, 0.3); return t > a - 0.42 && w < 1 ? g(P.losseArm({ wie: 'ramsey', van }), { x: q[0] + w * wv[0], y: q[1] + dy + w * wv[1], s: sch }) : ''; };
  s += zet([KOOL[0] + 12, KOOL[1] - 30], M.kool, -ky * 0.9, 74, 1.5, [40, 520]) + zet([KA[0], KA[1] - 206], M.kachel, k1, 292, 1.3, [40, -430]) + zet([KB[0], KB[1] - 186], M.kachel2, k2, 292, 1.3, [40, -520]);
  // potloodhand
  const wijs = (m) => 26 * Math.sin(prog(t, m - 0.18, m + 0.16) * Math.PI) - 26;
  let q;
  if (t < M.start) q = sl(t, [[17.4, [1500, 1500]], [18.3, [AL[0] + 6, AL[1] + 10], 'snel'], [18.85, [AL[0] + 6, AL[1] + 10]], [19.3, [BI[0] + 6, BI[1] + 10]], [19.95, [BI[0] + 6, BI[1] + 10]], [20.45, [650, 750]], [21.0, [650, 750]], [21.45, [905, 752]], [21.7, [905, 752]], [22.15, [1080, 1500]], [22.6, [1650, 1200]], [23.3, [AL[0] + 60, AL[1] + 40], 'snel'], [23.75, [AL[0] + 60, AL[1] + 40]], [M.start - 0.05, AL, 'snel']]);
  else { const o = D.opLijn(lijn), w = tel(t, M.klaar + 0.12, 0.45); q = [o[0] + w * 150, o[1] + w * 420]; }
  const tik = t < M.start - 0.1 ? Math.min(0, ...[M.tikA, M.tikB, M.grens].map((m) => (Math.abs(t - m) < 0.6 ? wijs(m) : 0)), t > 23 ? -10 + Math.sin(t * 6) * 9 : 0) : 0;
  if (t > 17.4) s += potloodhand(q[0], q[1] + tik);
  if (naamAL) s += text('ALBANY', AL[0] - 24, AL[1] - 42, 58, { sw: 10, anchor: 'end', ls: 2 }); // links boven de stip en boven de hand: altijd leesbaar
  const o = D.opLijn(lijn), volg = tel(t, 21.9, 1.2) * (1 - tel(t, 27.75, 0.5));
  const z = sl(t, [[12.3, 1.3], [13.8, 1.38], [14.35, 1.3], [16.5, 1.36], [17.5, 1.24], [18.8, 1.28], [19.4, 1.04], [21.7, 1.08], [23.1, 1.55], [27.75, 1.62], [28.3, 0.98]]);
  let cx = sl(t, [[12.3, 660], [13.8, 690], [14.35, 1440], [16.5, 1460], [17.5, 1240], [18.8, 1230], [19.4, 960], [28, 1010]]), cy = sl(t, [[12.3, 800], [13.8, 790], [14.35, 445], [16.5, 450], [17.5, 395], [18.8, 400], [19.4, 600]]);
  cx = lerp(cx, Math.max(770, o[0] - 30), volg); cy = lerp(cy, o[1] - 78, volg);
  let uit = cam(s, z, cx, cy, stoot(t, M.klaar, 8));
  // stopwatch op het scherm, met geteld cijfer
  const hx = sl(t, [[M.horloge - 0.4, -260], [M.horloge, 300, 'veer'], [M.horloge + 0.15, 290]]);
  if (t > M.horloge - 0.4) uit += g(V.stopwatch({ sec: clamp(t - M.start, 0, 4), druk: Math.max(Math.sin(prog(t, M.start - 0.12, M.start + 0.12) * Math.PI), Math.sin(prog(t, M.klaar - 0.12, M.klaar + 0.12) * Math.PI)) }), { x: hx, y: 330, s: 1.3, r: t > M.start && t < M.klaar ? Math.sin(t * Math.PI * 2) * 1.6 : 0 });
  for (let i = 1; i < 4; i++) uit += T.stoot(t, String(i), M.start + i, M.start + Math.min(4, i + 0.8), { x: 520, y: 390, maat: 150 });
  return uit + T.stoot(t, '4 SECONDS', M.klaar, M.staat, { x: 800, y: 210, maat: 160 });
}

// ==================== Scène 7: de staat ====================
const EG = D.decorE({ gordijn: 'goud' });
const HEREN = [{ bouw: 'dik', jas: 'zwart', vest: 'oker', hoed: 'haar', haar: 'grijs', snor: 'bak', huid: 'rood', x: 690 }, { bouw: 'gewoon', jas: 'petrol', vest: 'linnen', hoed: 'kaal', snor: 'baard', haar: 'rood', huid: 'licht', x: 960 }, { bouw: 'smal', jas: 'paars', vest: 'grijs', hoed: 'haar', haar: 'zwart', snor: 'krul', huid: 'donker', x: 1232 }];
function staat(t) {
  const Y = 1010, s = 0.85, dicht = t >= M.aan;
  const pose = (i) => {
    const a = M.aan + 0.02 + i * 0.07, om = dicht ? tel(t, a, 0.18) : 0, veer = om * Math.max(0, ...M.wet.map((m) => Math.sin(prog(t, m - 0.05, m + 0.16) * Math.PI)));
    const { x, ...B } = HEREN[i], knik = dicht ? 0 : Math.sin(prog(t, 30.6 + i * 0.14, 31.0 + i * 0.14) * Math.PI);
    return [x, { ...B, benen: false, l: [-140, -528], handL: 'plat', r: [lerp(140, 178, om), lerp(-528, -930, om) - veer * 34], handR: om > 0.4 ? 'open' : 'plat', adem: Math.sin(t * 2 + i), draai: dicht ? 0 : -0.55, kr: dicht ? Math.sin(t * 5 + i) * 2 : 0, ky: knik * 22 - veer * 5,
      kop: { look: dicht ? 0 : -0.8, lookY: dicht ? 0.6 : 0.4, blink: T.knippert(t, i + 3), mond: dicht ? 0.9 : 0, liftL: !dicht && t > 30.5 && i === 1 ? 1 : 0 } }];
  };
  const L = [0, 1, 2].map(pose);
  let w = EG.achter + L.map(([x, q]) => g(P.bijrol(q), { x, y: Y, s })).join('') + EG.balie + L.map(([x, q]) => g(P.bijrol({ ...q, deel: 'voor', rand: (560 - Y) / s }), { x, y: Y, s })).join('');
  if (dicht) {
    M.wet.forEach((m, i) => { if (t < m - 0.1) return; const k = sl(t, [[m - 0.1, 0.2], [m + 0.08, 1, 'veer']]); w += g(V.wetsvoorstel({ nr: i + 1 }), { x: 960 + (i - 3.5) * 172, y: 686 + (1 - k) * 90, s: 0.7 * k, r: (i % 2 ? 3 : -3) * k }); });
    return cam(w, sl(t, [[M.aan, 1.2], [M.rij, 1.28]]), 960, 480);
  }
  // Ramsey stapt naar voren met zijn stapeltje en houdt een voorstel omhoog
  const S = 0.7, ST = STAP(S), X = 360, x = X - 3 * ST * (1 - gang(t, M.staat - 0.25, 29.95)), loopt = t < 29.95;
  const omh = sl(t, [[29.9, 0], [M.vraag - 0.08, -0.1], [M.vraag + 0.25, 1, 'veer']]);
  w += g(P.ramsey({ rol: false, houding: loopt ? 'loop' : 'sta', fase: (x - X) / (2 * ST) + 0.25, richting: 1, draai: 0.7, adem: loopt ? 0 : Math.sin(t * 2), l: [30, -600], handL: 'greep', vastL: g(V.stapel(60, { b: 150 }), { x: 30, y: 4, s: 0.9 }), r: [lerp(140, 235, omh), lerp(-660, -930, omh)], handR: 'greep', vastR: g(V.wetsvoorstel({ nr: 1 }), { x: 34, y: -80, s: 0.62, r: 6 }), leun: omh * 3,
    kop: { grijs: 0, look: 0.8, lookY: 0, mond: omh, blink: T.knipper(t, 30.75), wide: omh * 0.3 } }), { x, y: 955, s: S });
  return cam(w, sl(t, [[M.staat, 0.98], [M.aan, 1.05]]), sl(t, [[M.staat, 940], [M.aan, 850]]), 520, { naarY: 520 });
}
const GOUV = { bouw: 'dik', jas: 'zwart', vest: 'roest', hoed: 'hoog', snor: 'bak', haar: 'grijs', huid: 'rood' };
const TAFEL = D.tafelA({ x: -160, b: 2240, y: 800 });
const isGoed = (i) => M.goed.includes(i);
function veto(t) {
  const B = M.slag, sx = 1085, py = 716, veto = B.map((_, i) => i).filter((i) => !isGoed(i));
  let c = sl(t, [[M.rij, -2.6], [34.25, 0, 'snel']]); B.forEach((b) => { c += tel(t, b + 0.16, 0.26); });
  const klap = (b, v = 5) => (t < b ? 0 : Math.exp(-(t - b) * v));
  const grijs = veto.reduce((s, i) => s + (prog(t, B[i], B[i] + 0.12) * 0.85) / 6, 0), schrik = Math.max(...veto.map((i) => klap(B[i], 7))), hoop = Math.max(...M.goed.map((i) => (t >= B[i] - 0.05 && t < B[i] + 0.4 ? 1 : 0)));
  const nu = t > B[7] + 0.3;
  // stempelhand: omhoog, uithalen, klap; bij twee papieren blijft hij hangen
  const hoog = [1120, 372], punten = [[M.rij, [1180, 520]], [34.1, hoog]];
  B.forEach((b, i) => { if (isGoed(i)) punten.push([b - 0.16, [1112, 400]], [b, [1098, 480]], [b + 0.22, [1098, 474]], [b + 0.36, hoog]); else punten.push([b - 0.16, [1128, 346]], [b, [sx, py - 118], 'snel'], [b + 0.1, [sx, py - 118]], [b + 0.32, hoog]); });
  punten.push([39, [1140, 420]]);
  const hs = sl(t, punten), GX = 1400, GY = 1310, GS = 1.1;
  const gov = { ...GOUV, benen: false, l: [(hs[0] - GX) / GS, (hs[1] - GY) / GS], handL: 'greep', vastL: g(V.stempel(), { s: 1 / GS }), r: [150, -487], handR: 'plat', draai: -0.4, adem: Math.sin(t * 2), ky: schrik * 12, leun: schrik * -3, kop: { look: -0.6, lookY: 1, lid: 0.55, blink: T.knippert(t, 8), mond: -0.6, liftR: hoop } };
  const R = { rol: false, l: [-160, -545], r: [160, -545], handL: 'plat', handR: 'plat', draai: nu ? sl(t, [[B[7] + 0.3, 0.5], [B[7] + 0.42, 0]]) : 0.5, ky: schrik * 26 + (nu ? 10 : 0), kr: schrik * -5 + hoop * 4, leun: schrik * -3, adem: Math.sin(t * 2),
    kop: { grijs, look: nu ? 0 : 0.8, lookY: 0.6, wide: schrik * 0.7 + hoop * 0.3, brow: nu ? -0.5 : hoop ? 0 : -0.25 - 0.6 * schrik, trek: hoop * 0.8, mond: hoop ? 0.9 : -0.6, blink: T.knipper(t, 34.0, B[7] + 0.02, 38.85), open: schrik > 0.5 ? 0.35 : 0 } };
  let w = EG.achter + P.aanTafel(P.ramsey, R, { x: 480, y: 1340, s: 1 }, '', 774) + g(P.bijrol(gov), { x: GX, y: GY, s: GS }) + TAFEL + g(P.ramsey({ ...R, benen: false, deel: 'voor', rand: -566 }), { x: 480, y: 1340 });
  veto.forEach((i) => { const st = V.stofwolk(prog(t, B[i] + 0.02, B[i] + 0.5), { richting: -90, kleur: '#d6d2cc', zaad: i }); if (st) w += g(st, { x: 490, y: 210, s: 0.36 }); });
  B.forEach((b, i) => { const x = sx + (i - c) * 292; if (x < -200 || x > 2150) return; w += g(V.wetsvoorstel({ nr: i + 1, veto: !isGoed(i) && t >= b ? 1 : 0, goed: isGoed(i) && t >= b ? 1 : 0 }), { x, y: py + 14 * klap(b, 14) * (isGoed(i) ? 0 : 1), s: 1.08, r: (i % 2 ? 2 : -2) }); });
  w += g(P.bijrol({ ...gov, deel: 'voor', rand: -1300 }), { x: GX, y: GY, s: GS });
  const raak = veto.map((i) => B[i]).filter((b) => t >= b).at(-1) ?? -9, sch = stoot(t, raak, raak === B[7] ? 26 : 15);
  if (t < 36.02) return cam(w, sl(t, [[M.rij, 1.0], [36, 1.08]]), sl(t, [[M.rij, 1000], [36, 940]]), 540, sch);
  if (t < 37.16) return cam(w, 1.62 + (t - 36) * 0.05, 1120, 600, sch);
  if (t < 38.28) return cam(w, 1.5 + (t - 37.16) * 0.1, 560, 470, sch);
  return cam(w, sl(t, [[38.28, 1.05], [38.62, 1.05], [39, 1.3]]), sl(t, [[38.62, 930], [39, 640]]), sl(t, [[38.62, 540], [39, 440]]), sch);
}

// ---------- Het bureau met twee stoelen ----------
const S7 = 0.8, ST7 = STAP(S7), XL = 500, XR = XL + 5 * ST7, DA = D.decorA({ plankjes: [] , klok: [4, 20] }).achter;
const geldzak = () => p([[-34, 60], [-52, 18], [-22, -22], [22, -22], [52, 18], [34, 60]], '#c9a263', 5) + f([[14, -20], [21, -20], [49, 18], [32, 57], [12, 57]], '#8a5f2c') + p([[-24, -22], [-32, -48], [-8, -38], [8, -50], [32, -44], [24, -22]], '#c9a263', 5) + line([[-24, -22], [24, -22]], 8, V.K.rood) + text('$', -4, 42, 56, { fill: '#2a1a14', sw: 0 });
function deskbord(t) {
  const N = ['PRESIDENT', 'FUNDRAISER', 'LEGAL ADVISER'], i = M.bord.filter((m) => t >= m).length - 1, laatst = M.bord[Math.max(0, i)], k = i < 0 ? 0 : clamp((t - laatst + 0.02) / 0.14, 0.06, 1), b = 176;
  if (i < 0) return p([[-b + 6, 0], [b - 6, 0], [b - 14, -18], [-b + 14, -18]], V.K.houtS, 5);
  return f([[-b - 10, 0], [b + 10, 0], [b + 22, 9], [-b - 22, 9]], INK, 0.35) + g(p([[-b, 0], [b, 0], [b, -82], [-b, -82]], '#1c1220', 6) + line([[-b + 10, -10], [b - 10, -10]], 4, V.K.goud) + line([[-b + 10, -72], [b - 10, -72]], 4, V.K.goud) + text(N[i], 0, -23, N[i].length > 10 ? 47 : 52, { fill: '#ffd24a', sw: 0, ls: 2 }), { sy: k });
}
function kantoor(t) {
  const c = { x: 960, y: 1010, s: S7 }, stoelen = g(D.stoel({ dir: 1 }), { x: XL, y: 1010, s: S7 }) + g(D.stoel({ dir: -1 }), { x: XR, y: 1010, s: S7 }), bur = g(D.bureau({ b: 640 }), c) + g(deskbord(t), { x: 960, y: 734 });
  const adem = Math.sin(t * 2);
  const zitten = (kant, q) => g(P.ramsey({ rol: false, houding: 'zijzit', draai: kant * 0.8, zitH: 270, adem, ...q, kop: { grijs: GRIJS, look: kant * 0.8, ...q.kop } }), { x: kant > 0 ? XL : XR, y: 1010, s: S7 });
  const breed = (w, extra = {}) => cam(w, 0.9, 960, 540, { naarY: 452, ...extra });
  if (t < 42.35) { // drie functies, drie houdingen, één man
    const [a, b, d] = M.bord; let q;
    if (t < b - 0.05) q = { l: sl(t, [[39.2, [150, -400]], [39.9, [150, -400]]]), handL: 'plat', r: t < a - 0.05 ? [262 + Math.sin(t * 17) * 12, -392 + Math.sin(t * 23) * 4] : sl(t, [[a - 0.05, [262, -392]], [a + 0.14, [200, -800], 'veer']]), handR: t < a ? 'schrijf' : 'wijs', vastR: t < a ? g(V.potlood(), { x: 0, y: 26, r: 22, s: 0.7 }) : '', kop: { lookY: t < a - 0.1 ? 1 : 0, brow: t > a ? 0.7 : 0.1, blink: T.knipper(t, 39.5) } };
    else if (t < d - 0.05) q = { l: [150, -430], handL: 'open', r: sl(t, [[b - 0.05, [200, -520]], [b + 0.14, [285, -600], 'veer'], [41.2, [285, -575]], [41.4, [285, -600]]]), handR: 'open', vastL: '', leun: 4, vastR: g(geldzak(), { x: 24, y: -52, s: 0.9 }), kop: { mond: 1, wide: 0.2, blink: T.knipper(t, 41.3) } };
    else q = { l: [130, -470], handL: 'greep', r: sl(t, [[d - 0.05, [200, -520]], [d + 0.14, [205, -610], 'veer']]), handR: 'greep', vastR: g(V.vel({ tekst: 'LAW' }), { x: 6, y: -60, s: 0.72, r: 5 }), leun: -3, kr: 3, kop: { lookY: 0.7, trek: 1, mond: -0.5, blink: T.knipper(t, 42.1) } };
    return cam(DA + stoelen + bur + g(p([[-52, 0], [60, 0], [44, -16], [-36, -16]], V.K.papier, 4) + V.krabbel(-24, -8, 50, 2, V.K.kras, 3), { x: 716, y: 738 }) + zitten(1, q), sl(t, [[39, 1.3], [42.3, 1.4]]), sl(t, [[39, 790], [42.3, 770]]), 585);
  }
  if (t < M.advies) {
    if (t < M.op - 0.08) return breed(DA + stoelen + zitten(1, { l: [140, -400], r: sl(t, [[42.6, [205, -520]], [42.85, [150, -400]]]), handL: 'plat', handR: 'plat', leun: sl(t, [[42.8, 0], [43, 9]]), kop: { trek: sl(t, [[42.5, 0], [42.65, 1, 'snel']]), lookY: 0, blink: T.knipper(t, 42.75) } }) + bur);
    if (t >= M.zit) return breed(DA + stoelen + zitten(-1, { zitH: sl(t, [[M.zit, 330], [M.zit + 0.1, 258], [M.zit + 0.25, 270]]), l: [-150, -400], r: [-90, -400], handL: 'plat', handR: 'plat', kop: { lookY: 0 } }) + bur);
    // opstaan, vijf stappen vóór het bureau langs, omdraaien
    const k = gang(t, M.loop, M.daar), x = XL + 5 * ST7 * k, loopt = t > M.loop && t < M.daar, diep = Math.min(1, k * 6, (1 - k) * 6);
    const fig = g(P.ramsey({ rol: false, houding: loopt ? 'loop' : 'sta', richting: 1, fase: (x - XL) / (2 * ST7) + 0.25, draai: sl(t, [[M.op, 0.8], [M.daar, 0.8], [M.daar + 0.22, -0.8]]), leun: sl(t, [[M.op - 0.08, 12], [M.op + 0.2, 0, 'snel'], [M.daar + 0.2, 0], [M.zit, -8]]), ky: t < M.op ? 20 : 0, adem: loopt ? 0 : adem, kop: { grijs: GRIJS, look: t > 45.2 && t < M.daar ? 0 : sl(t, [[M.daar, 0.8], [M.daar + 0.22, -0.8]]), trek: t > 45.0 && t < 46 ? 1 : 0, mond: 0.2, blink: T.knipper(t, 44.3, 46.1) } }), { x, y: 1010 + diep * 32, s: S7 * (1 + diep * 0.03) });
    return breed(DA + stoelen + (diep > 0.02 ? bur + fig : fig + bur), { dx: lerp(12, -12, k) });
  }
  if (t < M.luister) { // de advocaat adviseert
    const u = t - M.advies, tk = Math.abs(Math.sin(u * 9)) * 22;
    return cam(DA + stoelen + zitten(-1, { l: u < 0.95 ? [-245, -560 + tk] : sl(t, [[M.advies + 0.95, [-245, -560]], [M.advies + 1.15, [-230, -680], 'veer']]), handL: u < 0.95 ? 'wijs' : 'open', r: [-110, -400], handR: 'plat', leun: u < 0.95 ? -7 : 2, kr: u < 0.95 ? Math.sin(u * 18) * 2 : -5, kop: { brow: u < 0.95 ? 0.8 : 0, trek: u < 0.95 ? 0 : 1, lookY: 0.2, open: Math.abs(Math.sin(u * 14)) * 0.5 * (u < 1.2 ? 1 : 0) } }) + bur, 1.38 + u * 0.04, 1165, 590);
  }
  if (t < M.alleen) { // de president luistert
    const u = t - M.luister, nk = Math.abs(Math.sin(prog(u, 0.25, 0.8) * Math.PI * 2));
    return cam(DA + stoelen + zitten(1, { l: [130, -400], handL: 'plat', r: [66, -678], handR: 'greep', ky: nk * 16, kr: nk * 4, kop: { look: 0.8, trek: u > 0.1 ? 1 : 0, mond: u > 0.5 ? 0.8 : -0.4, blink: T.knipper(u, 0.12) } }) + bur, 1.38 + u * 0.04, 750, 590);
  }
  // alleen in de kamer: hij schuift zichzelf de rekening toe
  const sch = sl(t, [[M.reken, 0], [M.reken + 0.3, 1, 'snel']]);
  return cam(DA + stoelen + zitten(-1, { l: [lerp(-190, -300, sch), lerp(-462, -470, sch)], handL: 'plat', r: [-110, -400], handR: 'plat', leun: -sch * 9, ky: 10 * Math.sin(prog(t, 49.68, 49.92) * Math.PI), kop: { mond: 0.7, trek: sch, blink: T.knipper(t, 49.2) } }) + bur + g(V.vel({ tekst: 'BILL' }), { x: lerp(1190, 720, sch), y: 733, s: 0.8, sy: 0.32 }), sl(t, [[M.alleen, 1.1], [M.dorp, 1.15]]), 960, 590);
}

// ==================== Scène 8: het dorp en het lint ====================
// Stationsbord hoog op palen boven het dak, zodat niemand ervoor staat
const station = (naam, klok) => { const d = D.decorF({ slinger: true, naam: '', klok }), oud = p([[790, 490], [1110, 490], [1110, 548], [790, 548]], '#14202a', 6); return { ...d, achter: d.achter.replace(oud, '') + [826, 1074].map((x) => p([[x - 7, 364], [x + 7, 364], [x + 7, 190], [x - 7, 190]], '#5f3f28', 5)).join('') + p([[782, 136], [1118, 136], [1118, 196], [782, 196]], '#14202a', 7) + text(naam, 950, 183, 46, { fill: '#ffd24a', sw: 0, ls: 4 }) }; };
const FD = station('BINGHAMTON', [1, 55]), FN = station('HARPURSVILLE', [10, 10]);
const aandeel = (s = 0.8, dy = -30) => g(V.aandeel(), { y: dy, s });
const zwaai = (i, t, q = {}) => { const w = Math.sin(t * 8 + i * 1.7); return P.dorpeling(i, { r: [165 + w * 26, -905 + Math.abs(w) * 16], handR: i % 2 ? 'open' : 'greep', vastR: i % 2 ? '' : aandeel(), adem: Math.sin(t * 2 + i), ky: -Math.abs(w) * 5, ...q, kop: { mond: 1, open: (i + Math.floor(t * 1.3)) % 3 ? 0 : 0.8, blink: T.knippert(t, i), ...q.kop } }); };
function dorp(t) {
  const S = 0.52, ST = STAP(S), Y = 800, X = [760, 1000, 1240, 1445], DW = [0, 1, 5, 3], G = M.geef;
  const XE = 1228, x = Math.min(XE, XE - (53.68 - t) * 2 * ST * 1.07), loopt = x < XE;
  let s = FN.achter;
  DW.forEach((w, i) => {
    const m = G[i], groot = i === 3, k = tel(t, m - 0.28, 0.22), kr = tel(t, m + 0.05, 0.25), z = Math.sin(t * 8 + i) * 22 * kr;
    s += g(P.dorpeling(w, groot ? { r: [lerp(130, 128, k), lerp(-520, -940, kr) - Math.abs(z) * 0.5], l: [lerp(-130, -128, k), lerp(-520, -940, kr) - Math.abs(z) * 0.5], handL: 'greep', handR: 'greep', tussen: '', adem: Math.sin(t * 2), kop: { look: t < m ? -0.8 : 0, mond: 1, wide: kr * 0.5 } }
      : { l: t < m ? [lerp(-130, -205, k), lerp(-440, -650, k)] : [lerp(-205, -150, kr) + z, lerp(-650, -890, kr)], handL: 'greep', vastL: t >= m ? aandeel(0.85) : '', adem: Math.sin(t * 2 + i), draai: lerp(-0.5, 0.1, kr), ky: -Math.abs(z) * 0.3, kop: { look: t < m ? -0.8 : 0.4, mond: kr, open: kr * 0.5, blink: T.knippert(t, i + 1) } }), { x: X[i], y: Y, s: S });
    if (groot && t >= m) s += g(V.aandeel(), { x: X[i], y: Y + lerp(-560, -1108, kr) * S - Math.abs(z) * 0.4, s: lerp(0.6, 1.1, kr) });
  });
  // Ramsey deelt lopend uit: pakken bij zijn bundel, aanreiken, loslaten
  const vol = G.find((m) => t < m), vorig = G.filter((m) => t >= m).at(-1) ?? 49.9, rk = vol ? tel(t, vol - 0.42, 0.38) : 0, los = tel(t, vorig, 0.3), hand = vol ? [lerp(lerp(235, 30, los), 235, rk), lerp(lerp(-650, -590, los), -655, rk)] : [lerp(235, 130, los), lerp(-650, -540, los)], heeft = vol && t > vorig + 0.24;
  s += g(P.ramsey({ rol: false, houding: loopt ? 'loop' : 'sta', richting: 1, fase: (x - XE) / (2 * ST) + 0.25, draai: 0.7, kr: loopt ? 0 : -5, l: [10, -575], handL: 'greep', vastL: g(V.aandeel(), { x: -4, y: -6, r: -8, s: 0.8 }) + g(V.aandeel(), { x: 6, y: -16, r: 3, s: 0.8 }), r: hand, handR: 'greep', vastR: heeft ? aandeel(0.8, -26) : '', kop: { grijs: GRIJS, look: 0.8, mond: 0.8, blink: T.knippert(t, 6), trek: t > 53.6 ? 1 : 0 } }), { x, y: Y + 14, s: S });
  const cx = clamp(x + 190, 700, 1390);
  return cam(s, 1.52, cx, 474);
}
const paal = (x, y = 640) => g(p([[-44, 0], [44, 0], [28, -18], [-28, -18]], V.K.goudS, 5) + p([[-9, -14], [9, -14], [7, -400], [-7, -400]], V.K.goud, 5) + p(V.veelhoek(0, -412, 20, 8, 0.5), V.K.goud, 5), { x, y: y + 390 });
const strik = () => p([[-12, 10], [-54, 104], [-26, 94], [-12, 112], [6, 20]], V.K.rood, 5) + p([[12, 10], [54, 104], [26, 94], [12, 112], [-6, 20]], V.K.roodS, 5) + [-1, 1].map((s) => p([[0, 0], [s * 62, -44], [s * 76, 0], [s * 62, 44]], V.K.rood, 6) + f([[s * 8, 4], [s * 74, 2], [s * 60, 40]], V.K.roodS)).join('') + p([[-20, -20], [20, -20], [20, 20], [-20, 20]], V.K.rood, 5);
function lint(t) {
  const na = t - M.knip, kn = na < 0 ? 0 : easeOut(prog(na, 0, 0.55)), RX = 1405, S = 0.72, mx = 1130;
  const v = Math.max(0, t - M.rijdt), tx = 430 + 190 * v * v + 40 * v, rij = (tx - 430) / 0.62;
  const op = sl(t, [[54.6, 0.15], [55.15, 1.05], [M.knip - 0.12, 1.05], [M.knip, 0, 'snel']]), juich = na > 0.25 ? sl(t, [[M.knip + 0.25, 0], [M.knip + 0.5, 1, 'veer']]) : 0;
  const mensen = [[5, 905], [0, 1075], [4, 1235], [2, 1590], [1, 1745], [3, 1890]].map(([i, x], j) => g(na > 0 ? zwaai(i, t, { ky: -Math.abs(Math.sin(t * 7 + j)) * 8 }) : P.dorpeling(i, { r: i % 2 ? undefined : [120, -600], handR: i % 2 ? 'rust' : 'greep', vastR: i % 2 ? '' : aandeel(), adem: Math.sin(t * 2 + j), draai: x < RX ? 0.3 : -0.4, kop: { look: x < RX ? 0.8 : -0.8, blink: T.knippert(t, i), wide: t > 55.1 ? 0.4 : 0 } }), { x, y: 800 - (na > 0 ? Math.abs(Math.sin(t * 7 + j * 1.3)) * 16 : 0), s: 0.44 })).join('');
  const hand = [-262 + juich * 100, -555 - juich * 420], sch = g(V.schaar({ open: op }), { x: RX + (hand[0]) * S - 86 + juich * 60, y: 1030 + hand[1] * S + 24 - juich * 62, s: 0.9, sx: -1, r: juich * 60 });
  const w = FD.achter + mensen + FD.spoor + D.stoom(tx + 398 * 0.62, 905 - 640 * 0.62, t, { s: 0.7 }) + g(D.locomotief({ naam: 'A. & S.', rij, vlag: true, machinist: g(P.ramseyman(0, { kop: { look: 0.8, mond: 1 } }), { x: -263, y: -22, s: 0.42 }) }), { x: tx, y: 905, s: 0.62 }) + FD.voor + paal(180) + paal(2080) + V.lint([180, 640], [2080, 640], { knip: kn * 0.62, t }) + (na >= 0 && na < 0.9 ? g(strik(), { x: mx - 40 * na, y: 666 + 900 * na * na, r: na * 120 }) : '') +
    g(P.ramsey({ rol: false, draai: -0.5, l: hand, handL: 'greep', r: juich > 0 ? [lerp(100, 190, juich), lerp(-520, -1000, juich)] : [100, -520], handR: juich > 0.3 ? 'open' : 'rust', leun: sl(t, [[55.1, 0], [55.4, -5], [M.knip + 0.15, -5], [M.knip + 0.5, 0]]), adem: Math.sin(t * 2), kop: { grijs: GRIJS, mond: na > 0 ? 1 : 0.4, open: juich * 0.4, look: -0.7, lookY: na < 0 ? 1 : 0, blink: T.knipper(t, 54.75, 56.6) } }), { x: RX, y: 1030, s: S }) + sch;
  if (t > 55.15 && t < M.knip + 0.24) return cam(w, 1.5 + (t - 55.15) * 0.06, 1240, 472, stoot(t, M.knip, 8));
  return cam(w, sl(t, [[M.lint, 0.93], [55.15, 0.97], [M.knip + 0.24, 0.93], [57.2, 0.96]]), 1000, 540, { naarY: 478 });
}
const RIJ_VOLK = Array.from({ length: 15 }, (_, j) => [(j * 5 + 1) % 6, -140 + j * 172 + (j % 3) * 14]);
function mee(t) {
  const u = t - M.mee, s = 0.66, tx = 520 + 335 * u + 12 * u * u, cx = tx + 90 + 30 * u;
  const volk = RIJ_VOLK.filter(([, x]) => Math.abs(x - cx) < 1050).map(([i, x], j) => g(zwaai(i, t, { draai: clamp((tx - x) / 500, -0.6, 0.6) }), { x, y: 800 - Math.abs(Math.sin(t * 6 + x)) * 13, s: 0.47 })).join('');
  const w = FD.achter + volk + FD.spoor + D.stoom(tx + 398 * s, 905 - 640 * s, t, { s: 0.85, drift: -560, tempo: 0.7 }) + g(D.locomotief({ naam: 'A. & S.', rij: (tx - 520) / s + 200, vlag: true, machinist: g(P.ramseyman(0, { r: [150 + Math.sin(t * 9) * 20, -930], handR: 'open', kop: { look: 0.8, mond: 1 } }), { x: -263, y: -22, s: 0.42 }) }), { x: tx, y: 905 + Math.abs(Math.sin(t * 13)) * -2, s }) + FD.voor;
  return cam(w, sl(t, [[M.mee, 1.12], [M.na, 1.18]]), clamp(cx, 360, 1560), 566);
}
function naspel(t) {
  const k = sl(t, [[M.schaduw, 0], [62.2, 1]]), don = tel(t, 60.9, 0.9), S = 0.72, RX = 620, hd = [118, -540];
  const zw = Math.sin(t * 9) * 26 * (1 - tel(t, 60.95, 0.2)), laag = sl(t, [[61.25, 0], [62.0, 1]]);
  const mensen = [[5, 215], [0, 385], [4, 1130], [2, 1290], [1, 1450], [3, 1620]].map(([i, x], j) => g(t < 61.0 + j * 0.06 ? zwaai(i, t) : P.dorpeling(i, { r: [lerp(165, 125, tel(t, 61 + j * 0.06, 0.4)), lerp(-900, -470, tel(t, 61 + j * 0.06, 0.4))], handR: i % 2 ? 'rust' : 'greep', vastR: i % 2 ? '' : aandeel(0.8, 20), adem: Math.sin(t * 2 + j), draai: 0.3, kop: { look: 0.7, lookY: 0, brow: -0.8, wide: 0.6, mond: -0.6, blink: T.knippert(t, i) } }), { x, y: 800, s: 0.44 })).join('');
  const h = [RX + hd[0] * S, 1010 + hd[1] * S], b = 34, sag = 34 + Math.sin(t * 3) * 7, pt = Array.from({ length: 11 }, (_, i) => { const q = i / 10; return [lerp(h[0], 1760, q), lerp(h[1] - 10, 628, q) + Math.sin(q * Math.PI) * sag]; }), onder = [...pt].reverse().map(([x, y]) => [x, y + b]);
  const eind = p([[h[0] - 14, h[1]], [h[0] + 16, h[1]], [h[0] + 22 + Math.sin(t * 4) * 6, h[1] + 120], [h[0] + 4, h[1] + 104], [h[0] - 16 + Math.sin(t * 4) * 6, h[1] + 124]], V.K.roodS, 5);
  const band = p([...pt, ...onder], V.K.rood, 6) + f([...pt.map(([x, y]) => [x, y + b * 0.62]), ...onder], V.K.roodS);
  const w = FD.achter + mensen + FD.spoor + FD.voor + paal(1760, 636) + eind + band +
    g(P.ramsey({ rol: false, draai: sl(t, [[61.3, 0.35], [61.7, 0.6]]), l: laag < 1 && t < 62 ? [lerp(-190 + zw, -122, laag), lerp(-1000, -520, laag)] : [-122, -520], handL: laag < 0.6 ? 'open' : 'rust', r: hd, handR: 'greep', adem: Math.sin(t * 2), kr: sl(t, [[62.0, 0], [62.4, 5]]), kop: { grijs: GRIJS, look: sl(t, [[61.15, 0.3], [61.3, 0.9, 'snel']]), lookY: sl(t, [[61.2, 0], [61.4, 1], [61.9, 1], [62.2, 0]]), mond: sl(t, [[61.2, 1], [61.7, -0.3]]), trek: sl(t, [[62.2, 0], [62.35, 1, 'snel']]), blink: T.knipper(t, 60.4, 61.75, 62.75) } }), { x: RX, y: 1010, s: S }) +
    rect(-500, -400, 2920, 1900, '#1a1030', 0.14 * don) + D.slagschaduw(P.fisk({ steek: true, l: [-190, -330], r: [190, -330], handL: 'greep', handR: 'greep' }), { x: lerp(2480, 1190, k) + Math.sin(k * Math.PI * 6) * 8, y: 1190 + Math.abs(Math.sin(k * Math.PI * 4)) * 14, s: 1.62, lengte: 0.77, scheef: 10, omhoog: true, op: 0.72 });
  return cam(w, sl(t, [[M.na, 1.02], [DUUR, 1.14]]), sl(t, [[M.na, 1010], [DUUR, 1040]]), 560, { naarY: 530 });
}

function beeld(t) {
  if (t < M.kaart) return scene5(t);
  if (t < M.staat) return scene6(t);
  if (t < M.rij) return staat(t);
  if (t < M.bureau) return veto(t);
  if (t < M.dorp) return kantoor(t);
  if (t < M.lint) return dorp(t);
  if (t < M.mee) return lint(t);
  if (t < M.na) return mee(t);
  return naspel(t);
}
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.plaatsbord(t, 'ALBANY, JANUARY 1869', 2.45, 4.2, { x: 1190, y: 84, maat: 72 }) + T.hoofdstuktitel(t, 2, H.titel) + T.ondertitel(t, H.regels), D.DEFS_SPOOR, FORMAAT);
