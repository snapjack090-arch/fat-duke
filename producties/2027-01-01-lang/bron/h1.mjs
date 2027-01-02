// Hoofdstuk 1: THE WRONG MAN. Scène 1-3, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, silhouet, kader, clamp, lerp, prog, smooth, easeIn, easeOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[0];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
// Korte hobbel 0-1-0 tussen a en b
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);

// Momenten; duiven en lamp worden ook door het geluid gebruikt
export const M = {
  grijp: 2.75, pruikaf: 3.0, spiegel: 3.75, hoedtafel: 5.75, bril: 7.25, kalender: 8.3, blik: 10.95, wang: 12.3, snor: 15.05, af: 17.0,
  klok: 17.72, stop: 19.1, voet: 19.55, sta: 20.35, kantel: 21.0, dak: 21.9, duiven: 23.4,
  arrest: 26.5, greep: 27.55, wijzen: 29.15, wijs1: 29.3, wijs2: 29.8, jury: 30.85, donker: 32.05, lamp: 32.55, dichtbij: 34.75, spijt: 37.2, nee: 40.75, rug: 43.3, zelf: 46.5, uit: 48.15,
};

// ==================== Scène 1: de kaptafel ====================
const K = { pruik: [356, 800], hoed: [1562, 812], bril: [1392, 858], schmink: [800, 856] };
function spiegelbeeld(t, kop, extra = '') { return g(P.bokunGroot({ blink: T.knippert(t, 2), ...kop }), { y: 300, s: 0.86 }) + extra; }

// Totaal: de lampjes gaan één voor één aan, de hand pakt de pruik van de standaard
function s1a(t) {
  const van = sl(t, [[0, 0], [1.9, 0], [M.grijp, 1], [M.pruikaf, 1]]), op = easeIn(prog(t, M.pruikaf, M.spiegel)), weg = t > M.pruikaf;
  const d = D.decorK({ lampen: (i) => clamp((t - 0.15 - ((i * 3) % 10) * 0.11) * 9), kaal: true, dingen: ['hoed', 'bril', 'schmink', 'kwast', 'potlood'], spiegel: '' });
  const wiebel = weg ? Math.exp(-(t - M.pruikaf) * 5) * Math.sin((t - M.pruikaf) * 26) * 4 : 0;
  const px = K.pruik[0] + op * 60, py = K.pruik[1] - 147 - op * 620, hand = [lerp(-420, px - 84, van), lerp(900, py - 88, van)];
  const svg = d.achter + d.tafel + g(g(d.ding.pruik, { x: -356, y: -800 }), { x: 356, y: 800, r: wiebel }) + d.dingen + g(V.pruik({ leeg: false, scheef: -op * 14 }), { x: px, y: py, s: 0.943 }) + (van > 0 ? g(P.losseArm({ lijn: 0.8, van: 152, hand: 'greep' }), { x: hand[0], y: hand[1], s: 1.35, r: -op * 14 }) : '');
  return cam(svg, sl(t, [[0, 1.04], [1.5, 1.1], [3.1, 1.75], [3.8, 1.82]]), sl(t, [[0, 960], [1.5, 900], [3.1, 560], [3.8, 560]]), sl(t, [[0, 540], [1.5, 560], [3.1, 625], [3.8, 590]]));
}
// Spiegel: de pruik zakt op zijn hoofd en wordt met twee handen rechtgetrokken
function s1b(t) {
  const u = t - M.spiegel, zak = 1 - easeOut(prog(u, 0, 0.35)), r = sl(u, [[0, -9], [0.45, -9], [0.6, 5, 'snel'], [0.95, 5], [1.08, -3, 'snel'], [1.35, -3], [1.45, 0, 'snel']]), los = smooth(prog(u, 1.55, 1.95)), y = -zak * 300;
  const H1 = [-235 - los * 260, -130 + y + r * 3 + los * 300], H2 = [235 + los * 260, -150 + y - r * 3 + los * 300];
  const B = spiegelbeeld(t, { pruik: true, pruikR: r, pruikY: -y / 0.86, duister: 1, kr: r * 0.12, blink: 0 }, g(P.losseArm({ lijn: 0.6, van: 150, hand: 'greep' }), { x: H1[0], y: H1[1], s: 2 }) + g(P.losseArm({ lijn: 0.6, van: 35, hand: 'greep' }), { x: H2[0], y: H2[1], s: 2 }));
  const d = D.decorK({ spiegel: B });
  return cam(d.achter + d.tafel, 1.3 + u * 0.045, 960, 366 + u * 4);
}
// Tafelblad: eerst de hoed, dan neemt de hand de zonnebril mee
function s1c(t) {
  const u = t - M.hoedtafel, d = D.decorK({ dingen: [] }), til = smooth(prog(u, 0.45, 0.75)) * (1 - easeIn(prog(u, 1.0, 1.2))), mee = easeIn(prog(t, 7.72, 8.28));
  const hx = K.hoed[0], hy = K.hoed[1] - til * 70, hr = til * 9, bx = K.bril[0] + mee * 120, by = K.bril[1] - mee * 480;
  const hand = sl(u, [[0, [2150, 950]], [0.4, [hx + 158, K.hoed[1] - 18]], [0.75, [hx + 160, K.hoed[1] - 68]], [1.0, [hx + 160, K.hoed[1] - 68]], [1.2, [hx + 158, K.hoed[1] - 18]], [1.35, [hx + 158, K.hoed[1] - 18]], [1.85, [K.bril[0] + 92, K.bril[1] - 6]]]);
  if (mee > 0) { hand[0] = bx + 92; hand[1] = by - 6; }
  return cam(d.achter + d.tafel + f(V.veelhoek(hx + 14, 812, 170 - til * 30, 16, 0, 27), '#0b0910', 0.35) + g(V.vilthoed(), { x: hx, y: hy, s: 1.12, r: hr }) + (mee < 0.6 ? f(V.veelhoek(K.bril[0] + 14, 880, 96, 16, 0, 15), '#0b0910', 0.35 * (1 - mee)) : '') + g(V.zonnebril({ poten: true }), { x: bx, y: by, s: 0.95, r: mee * -12 }) + g(P.losseArm({ lijn: 0.8, van: 35, hand: 'greep' }), { x: hand[0], y: hand[1], s: 1.25 }),
    sl(u, [[0, 1.85], [1.2, 1.95], [2, 2.25], [2.55, 2.3]]), sl(u, [[0, 1500], [1.1, 1540], [1.9, 1425], [2.55, 1430]]), sl(u, [[0, 740], [1.1, 730], [1.9, 800], [2.55, 760]]));
}
// Kalender aan de muur; zijn schaduw met pruik schuift eroverheen
function s1d(t) {
  const u = t - M.kalender, d = D.decorK({ dingen: [] }), x = lerp(1180, 1930, smooth(prog(u, 0.55, 2.3)));
  return cam(d.achter + g(V.kalender({ krul: 0.25 + 0.3 * Math.max(0, Math.sin(u * 2.6)) }), { x: 1620, y: 100, r: Math.sin(u * 2.4) * 1.2 }) + D.schaduwOp(P.figuur({ ...P.BOKUN, pruik: true, benen: false }), { x, y: 1180, s: 1.15, op: 0.66 }), 1.9 + u * 0.16, 1560 + u * 14, 262 - u * 10);
}
// Blikje schmink: de spons dept
function s1e(t) {
  const u = t - M.blik, d = D.decorK({ dingen: ['schmink', 'kwast'] }), dep = Math.max(hob(u, 0.3, 0.55), hob(u, 0.62, 0.85)), komt = easeOut(prog(u, 0, 0.3)), weg = easeIn(prog(u, 0.95, 1.35));
  return cam(d.achter + d.tafel + d.dingen + g(P.losseArm({ lijn: 0.7, van: 40, hand: 'greep', vast: V.spons() }), { x: 815 + (1 - komt) * 260 + weg * 130 + dep * 6, y: 768 + (1 - komt) * 90 + dep * 30 - weg * 260, s: 1.3, r: dep * 5 }), 2.35 + u * 0.1, 790, 770);
}
// Spiegel: de wijnvlek verdwijnt deppend. De ogen blijven in de schaduw
function s1f(t) {
  const u = t - M.wang, slag = [0.35, 0.8, 1.25, 1.7], dep = Math.max(...slag.map((a) => hob(u, a - 0.14, a + 0.14))), klaar = slag.reduce((s, a) => s + easeOut(prog(u, a, a + 0.16)) / 4, 0), weg = easeIn(prog(u, 2.0, 2.4));
  const x = 176 - dep * 16 + weg * 330, y = lerp(168, 42, klaar) - dep * 8 + weg * 130;
  const B = spiegelbeeld(t, { pruik: true, duister: 0.79, wijnvlek: 1 - klaar, kr: -2 + dep * 1.2 + weg * 3, mond: -0.3 }, g(P.losseArm({ lijn: 0.6, van: 48, hand: 'greep', vast: V.spons() }), { x, y, s: 1.8 })), d = D.decorK({ spiegel: B });
  return cam(d.achter + d.tafel, 1.95 + u * 0.08, 1030, 478);
}
// Spiegel: het potlood trekt de snor, eerst rechts en dan links in beeld
function s1g(t) {
  const u = t - M.snor, k1 = prog(u, 0.35, 0.8), k2 = prog(u, 1.05, 1.5), snorK = (k1 + k2) / 2, weg = easeIn(prog(u, 1.62, 1.95));
  // spiegelbeeld: eerste helft van de snor loopt van x 84 naar 6, tweede van -92 naar -22
  const punt = sl(u, [[0, [300, 260]], [0.33, [84 * 0.86, 300 - 112 * 0.86]], [0.8, [6 * 0.86, 300 - 140 * 0.86]], [1.03, [-92 * 0.86, 300 - 112 * 0.86]], [1.5, [-22 * 0.86, 300 - 140 * 0.86]], [1.62, [-22 * 0.86, 300 - 140 * 0.86]]]);
  const x = punt[0] + weg * 420, y = punt[1] + weg * 90, B = spiegelbeeld(t, { pruik: true, duister: 0.79, wijnvlek: 0, snorK, mond: sl(u, [[0, -0.2], [1.6, -0.2], [1.85, 0.5, 'snel']]) }, g(V.potlood({ kleur: 'bruin' }), { x, y, s: 1.5, r: 62 }) + g(P.losseArm({ lijn: 0.6, van: 40, hand: 'schrijf' }), { x: x + 174, y: y + 10, s: 1.9 }));
  const d = D.decorK({ spiegel: B });
  return cam(d.achter + d.tafel, 2.25 + u * 0.06, 985, 530);
}
// Bril en hoed erop: de vermomming is klaar
function s1h(t) {
  const u = t - M.af, B = spiegelbeeld(t, { pruik: true, duister: 0.79 * (1 - prog(u, 0.14, 0.15)), wijnvlek: 0, snorK: 1, bril: easeOut(prog(u, -0.1, 0.14)), hoed: true, mond: 0.3 }), d = D.decorK({ kaal: true, dingen: ['pruik', 'schmink', 'kwast', 'potlood'], spiegel: g(B, { y: 20 }) });
  return cam(d.achter + d.tafel + d.dingen, 1.35 - easeOut(prog(u, 0, 0.7)) * 0.2, 960, 420);
}

// ==================== Scène 2: de hoek ====================
const AX = 620;
function auto(t, deur) {
  const x = sl(t, [[M.klok, -900], [M.stop, AX, 'snel']]), rol = ((x - AX) / (50 * 1.1)) * 57.3;
  const duik = t > M.stop - 0.25 ? Math.exp(-(t - M.stop + 0.25) * 6) * Math.sin((t - M.stop + 0.25) * 16) * 1.1 : 0;
  const kijk = sl(t, [[19.2, 0.8], [19.5, -0.9, 'snel'], [21.2, -0.9], [21.5, 0.8, 'snel']]);
  return [x, g(V.auto({ rol, deur, bestuurder: g(P.shannon({ draai: lerp(0, 0.6, (kijk + 1) / 2), benen: false, kop: { look: kijk, blink: T.knippert(t, 5) } }), { y: 302, s: 0.34 }) }), { x, y: 1000, s: 1.1, r: duik })];
}
const loper = (i, t, x0, v, s = 0.33) => { const h = [430, 440, 460, 490, 440, 360][i], st = P.STAP * (h / 430) * s, x = x0 + v * t; return g(P.buurt(i, { houding: 'loop', draai: v > 0 ? 0.8 : -0.8, fase: Math.abs(x) / st }), { x, y: 838, s }); };
// Duiven op de dakrand; op M.duiven vliegen ze vlak na elkaar op, elk vanaf zijn eigen plek
const duiven = (t) => Array.from({ length: 11 }, (_, i) => {
  const x0 = 20 + i * 104 + V.rnd(i * 3) * 40, a = M.duiven - 0.05 + V.rnd(i * 5) * 0.45, u = t - a, kant = i % 3 ? 1 : -1;
  if (u <= 0) return g(V.duif({ i, wip: Math.sin(t * 3 + i * 2), pik: Math.max(0, Math.sin(t * 1.3 + i * 2.1) * 4 - 3.2) }), { x: x0, y: D.LIJST_A, s: 0.85, sx: kant });
  const q = Math.min(1, u / 2.4), dir = i < 3 ? -1 : 1, x = x0 + dir * u * (110 + 190 * V.rnd(i * 7)) , y = D.LIJST_A - (u * 190 + u * u * (110 + 60 * V.rnd(i * 9)));
  return y < -1500 ? '' : g(V.duif({ i, vlieg: u * (4.2 + V.rnd(i * 11)) + 0.1 }), { x, y, s: lerp(0.9, 0.6, q), sx: dir, r: -dir * 16 * Math.min(1, u * 5) });
}).join('');
function s2(t) {
  const u = t - M.klok, d = D.decorA({ stoom: 1, t, klok: [12, 0, Math.floor(t) % 60] }), deur = easeOut(prog(t, 19.2, 19.6)), A = auto(t, deur); let au = A[1];
  // Hij zit in de deuropening, zet zijn voeten neer, staat op en loopt weg
  let man = '';
  const k = easeOut(prog(t, 19.4, 19.7)), op = smooth(prog(t, 19.95, M.sta)), loopt = t > 20.95;
  if (t > 19.4) {
    const kop = { look: sl(t, [[19.9, 0], [20.4, -0.8]]) };
    if (op < 1) man = g(P.bokunVermomd({ houding: 'zit', zitH: lerp(216, 400, op), draai: -0.3, leun: lerp(-4, -12, hob(op, 0, 1)), kop }), { x: lerp(510, 452, k), y: lerp(1000, 1030, k), s: lerp(0.4, 0.43, k) });
    else if (!loopt) { const tik = sl(t, [[20.35, 0], [20.6, 1, 'snel'], [20.78, 1], [20.95, 0]]); man = g(P.bokunVermomd({ draai: -0.3, r: [lerp(122, 104, tik), lerp(-470, -905, tik)], handR: 'greep', kop: { brow: 0.3 } }), { x: 452, y: 1030, s: 0.43 }); }
    else { const fase = (t - 20.95) * 1.25; man = g(P.bokunVermomd({ houding: 'loop', draai: -0.8, fase }), { x: 452 - P.STAP * 0.43 * fase, y: 1030, s: 0.43 }); }
    if (k < 1) man = V.uitsnede([[388, 712], [518, 712], [530, 1060], [330, 1060]], man);
  }
  // Camera na het uitstappen, en de onderrand van het beeld. Wat daaronder ligt niet tekenen, anders loopt resvg vast
  const cz = sl(t, [[M.sta, 1.5], [M.kantel, 1.5], [M.dak, 1.3], [23.4, 1.36], [26.5, 1.2]]), cy = sl(t, [[M.sta, 742], [M.kantel, 742], [M.dak, -640], [23.4, -655], [25.2, -860], [26.5, -925]]), onder = cy + 540 / cz, laag = onder > 500;
  if (onder < 720) au = ''; if (onder < 590) man = '';
  const stad = d.achter + (laag ? loper(1, u, 150, 62) + loper(3, u, 1120, -74) + loper(2, u, -120, 80) : '');
  const dak = t > 20.9 ? duiven(t) : '';
  const svg = stad + dak + au + man + (laag ? d.voor : '') + (t < 21.9 ? g(V.duif({ i: 0, pik: Math.max(0, Math.sin(t * 5)) }), { x: 1250, y: 1066, s: 0.8 }) + g(V.duif({ i: 1, wip: Math.sin(t * 7) }), { x: 1400, y: 1072, s: 0.8, sx: -1 }) : '');
  if (t >= M.voet && t < M.sta - 0.02) return cam(svg, 2.5, 500 - (t - M.voet) * 20, sl(t, [[M.voet, 905], [20.0, 900], [M.sta, 815]]));
  if (t < M.voet) return cam(svg, sl(t, [[M.klok, 2.1], [18.05, 2], [19.0, 1.12], [M.voet, 1.16]]), sl(t, [[M.klok, 640], [18.05, 640], [19.0, 800], [M.voet, 780]]), sl(t, [[M.klok, 300], [18.05, 320], [19.0, 600], [M.voet, 602]]));
  return cam(svg, cz, sl(t, [[M.sta, 640], [M.kantel, 660], [M.dak, 960], [23.4, 950], [26.5, 1080]]), cy);
}

// ==================== Scène 3: de verkeerde man ====================
// Arrestatie: een hand in een donkere mouw valt op een schouder van spijkerstof
function s3a(t) {
  const u = t - M.arrest, v = M.greep - M.arrest, hit = easeOut(prog(u, v - 0.22, v)), na = u > v ? Math.exp(-(u - v) * 7) * Math.cos((u - v) * 17) : 0, kant = Math.sin(t * 4.2);
  const s = 1.9, x = 800, y = 2075 + na * 26, op = smooth(prog(u, 1.55, 2.1));
  let a = rect(-100, -100, 2120, 1280, '#1a1230') + D.skyline(1000, '#2a1f47', { h: 620, zaad: 6, b: 150, raam: '#c98a3c' }) + rect(-100, 980, 2120, 300, '#0f0a1c');
  a += D.gloed(300 + kant * 120, 420, 900, 'rood', 0.35 + 0.35 * kant) + D.gloed(1650 + kant * 120, 420, 900, 'koud', 0.45 - 0.45 * kant);
  const fig = P.featherstone({ rug: true, leun: na * 1.5, kr: sl(u, [[0, 0], [v, 0], [v + 0.12, 5, 'snel'], [v + 0.7, -6]]), l: [lerp(-150, -205, op), lerp(-430, -900, op)], r: [lerp(150, 205, op), lerp(-430, -900, op)], handL: 'open', handR: 'open', benen: false });
  a += g(fig, { x, y, s }) + g(P.losseArm({ wie: 'pak', lijn: 0.8, van: 172, hand: 'plat', knik: -1 }), { x: lerp(-120, 640, hit), y: lerp(300, 622, hit) + na * 30, s: 2 });
  return cam(a, 1.02 + u * 0.03, 930, 540);
}
// Twee vingers wijzen het donker in
function s3b(t) {
  const d = D.decorD({ licht: 'donker' }), a = easeOut(prog(t, M.wijs1, M.wijs1 + 0.22)), b = easeOut(prog(t, M.wijs2, M.wijs2 + 0.22)), nog = hob(t, 30.3, 30.6) * 22, w = Math.sin(t * 9) * 3;
  const schim = g(silhouet(P.featherstone({ adem: Math.sin(t * 2), draai: sl(t, [[M.wijs1, 0], [M.wijs1 + 0.2, -0.7, 'snel'], [M.wijs2, -0.7], [M.wijs2 + 0.2, 0.7, 'snel'], [30.5, 0.7], [30.8, 0]]) }), '#0a0714'), { x: 960, y: 1030, s: 0.82 });
  return cam(d.achter + D.gloed(960, 470, 620, 'koud', 0.8) + schim + g(P.losseArm({ lijn: 0.6, wie: 'getuige0', van: 165, hand: 'wijs', knik: -1 }), { x: lerp(-320, 690, a) + nog, y: 400 + w, s: 2 }) + g(P.losseArm({ lijn: 0.6, wie: 'getuige1', van: 20, hand: 'wijs' }), { x: lerp(2250, 1235, b) - nog, y: 520 - w, s: 2.1 }), 1 + (t - M.wijzen) * 0.04, 960, 540);
}
// De jury knikt
function s3c(t) {
  const u = t - M.jury, d = D.decorD({ licht: 'donker' }), lid = (i, x, y, s, a) => { const n = hob(u, a, a + 0.28) + hob(u, a + 0.34, a + 0.6) * 0.7; return g(P.buurt(i, { benen: false, ky: n * 16, kx: 0, kop: { look: 0.3, lookY: n * 0.9, blink: n > 0.6 ? 1 : T.knippert(t, i), brow: 0.4 }, ...(i === 2 ? { hoed: undefined } : {}) }), { x, y, s }); };
  const rij1 = [3, 0, 4, 5, 1, 2].map((i, k) => lid(i, 260 + k * 280, 1000, 0.66, 0.1 + ((k * 5) % 6) * 0.06)).join(''), rij2 = [1, 5, 2, 0, 3, 4].map((i, k) => lid(i, 130 + k * 330, 1190, 0.78, 0.18 + ((k * 2) % 6) * 0.07)).join('');
  const bank = (y, c, l) => p([[-300, y], [2300, y], [2300, y + 400], [-300, y + 400]], c, 7) + rect(-300, y + 4, 2600, 16, l);
  return cam(d.achter + rect(-300, -300, 2600, 1700, '#0b0714', 0.35) + rij1 + bank(790, '#3d2a3a', '#5c4254') + rij2 + bank(915, '#2a1c2c', '#4a3444') + rect(-300, -300, 2600, 1700, '#120a24', 0.34), 1.02 + u * 0.05, 960 + u * 30, 560);
}
// De lamp zwaait aan. mode bepaalt de houding
const schrik = { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.3 };
const lampR = (t) => { const u = t - M.lamp; return u < 0 ? 0 : -15 * Math.exp(-u * 0.75) * Math.cos(u * 3.1); };
function zaal(t, houding, schaduwP = houding, { schaduwX = 1140, man = true } = {}) {
  const aan = t > M.lamp, R = lampR(t), d = D.decorD({ licht: aan ? 'spot' : 'donker', lampR: R, schaduw: aan ? D.schaduwOp(P.featherstoneSchaduw({ ...schaduwP, kop: undefined }), { x: schaduwX + R * 5, y: 960, s: 0.78, scheef: R * 0.35 }) : '' });
  const fig = P.featherstone({ adem: Math.sin(t * 2.2), ...houding });
  return d.achter + (aan ? '' : D.gloed(660, 470, 560, 'koud', 0.8)) + d.kegel + (man ? g(aan ? fig : silhouet(fig, '#0a0714'), { x: 660, y: 1000, s: 0.8 }) : '') + d.lamp;
}
const rust = { l: [-107, -439], r: [107, -439] };
function s3d(t) {
  const op = sl(t, [[M.lamp, 0], [M.lamp + 0.14, -0.12], [M.lamp + 0.4, 1, 'veer'], [34.2, 0.9], [M.dichtbij, 0.75]]), [dx, dy] = T.schok(t, M.lamp, 7);
  const h = { l: [lerp(-107, -195, op), lerp(-439, -690, op)], r: [lerp(107, 195, op), lerp(-439, -690, op)], handL: op > 0.3 ? 'open' : 'rust', handR: op > 0.3 ? 'open' : 'rust', leun: -3 * op, kop: t > M.lamp ? { ...schrik, blink: T.knipper(t, 32.58, 33.0, 33.35, 34.3), look: sl(t, [[33.5, 0], [33.65, -0.8, 'snel'], [34.05, -0.8], [34.2, 0.8, 'snel']]) } : {} };
  const weg = easeIn(prog(t, 32.65, 33.0)), vingers = t < 33.0 ? g(P.losseArm({ lijn: 0.7, wie: 'getuige0', van: 165, hand: 'wijs', knik: -1 }), { x: 395 - weg * 620, y: 470, s: 1.35 }) + g(P.losseArm({ lijn: 0.7, wie: 'getuige1', van: 62, hand: 'wijs' }), { x: 850 + weg * 300, y: 640 + weg * 700, s: 1.4 }) : '';
  return cam(zaal(t, h) + vingers, 1.08 + (t - M.donker) * 0.03, 900, 520, { dx, dy });
}
// Halfdichtbij: dit is Mickey Featherstone
function s3e(t) {
  const u = t - M.dichtbij, op = sl(t, [[M.dichtbij, 0.75], [35.5, 0.7], [35.9, 0], [36.3, 0]]);
  return cam(zaal(t, { l: [lerp(-107, -195, op), lerp(-439, -690, op)], r: [lerp(107, 195, op), lerp(-439, -690, op)], handL: op > 0.3 ? 'open' : 'rust', handR: op > 0.3 ? 'open' : 'rust', draai: sl(t, [[35.5, 0], [35.9, 0.35], [36.6, 0.35], [36.9, -0.2]]), kop: t < 35.6 ? { ...schrik, blink: T.knipper(t, 35.1, 35.5) } : { look: sl(t, [[36.0, 0.7], [36.55, 0.7], [36.7, -0.6, 'snel']]), brow: -0.2, blink: T.knipper(t, 36.0, 36.6) } }), 2.35 + u * 0.1, 690 + u * 12, 378);
}
// Hij kijkt naar de grond en wrijft over zijn nek
function s3f(t) {
  const u = t - M.spijt, k = sl(u, [[0, 0], [0.5, 0], [0.9, 1], [2.9, 1], [3.3, 0]]), wr = Math.sin(u * 7) * 10 * (k > 0.9 ? 1 : 0), zucht = hob(u, 1.5, 2.6);
  return cam(zaal(t, { l: rust.l, r: [lerp(107, 46, k), lerp(-439, -815, k) + wr], voorR: false, handR: k > 0.5 ? 'plat' : 'rust', leun: 2 * k, ky: 8 * k + zucht * 4, kr: 5 * k, kx: 4 * k, draai: -0.3 * k, adem: zucht * 3, kop: { lookY: k * 1.2, look: -0.4 * k, brow: -0.7, lid: 0.45, mond: -0.5, blink: T.knipper(t, 38.1, 39.4, 40.3) } }), 1.55 - u * 0.05, 780 + u * 10, 480);
}
// Nee: hij schudt zijn hoofd en voelt aan zijn eigen haar. De schaduw doet mee, maar die draagt een hoed
function s3g(t) {
  const u = t - M.nee, nee = u < 1.15 ? Math.sin(u * 11) * Math.min(1, u * 5) * (1 - prog(u, 0.9, 1.15)) : 0, h = sl(u, [[0, 0], [1.05, 0], [1.4, 1, 'snel'], [2.3, 1], [2.55, 1]]), tast = u > 1.4 ? Math.sin(u * 9) * 8 : 0;
  const pose = { l: rust.l, r: [lerp(107, 66, h) + tast, lerp(-439, -985, h)], handR: h > 0.3 ? 'plat' : 'rust', draai: nee * 0.55 + sl(u, [[1.5, 0], [1.9, 0.6]]), kop: { look: sl(u, [[1.5, 0], [1.8, 0.9]]), brow: -0.8, lid: 0, wallen: u < 1.4, wide: u > 1.75 ? 0.9 : 0.2, mond: -0.5, blink: T.knipper(t, 42.35) } };
  return cam(zaal(t, pose), sl(u, [[0, 1.9], [1.2, 1.95], [2.0, 1.3], [2.55, 1.33]]), sl(u, [[0, 700], [1.2, 705], [2.0, 900], [2.55, 915]]), sl(u, [[0, 430], [1.2, 430], [2.0, 480], [2.55, 480]]));
}
// Over zijn schouder: de schaduw met de hoed. Aan het eind beweegt die uit zichzelf, daarna gaat het licht uit
function s3h(t) {
  const u = t - M.rug, hoed = sl(t, [[M.zelf, 0], [M.zelf + 0.45, 1], [47.3, 1], [47.8, 0]]), uit = prog(t, M.uit, M.uit + 0.5), z = sl(u, [[0, 1.5], [2.8, 1.72], [5.8, 1.9]]), cx = sl(u, [[0, 1130], [2.8, 1160], [5.8, 1150]]), cy = sl(u, [[0, 450], [5.8, 400]]);
  const muur = cam(zaal(t, {}, { l: rust.l, r: [lerp(107, 122, hoed), lerp(-439, -938, hoed)], handR: 'greep', kr: hoed * 5 }, { man: false }), z, cx, cy);
  const schrikje = hob(t, M.zelf + 0.3, M.zelf + 0.7), fig = P.featherstone({ rug: true, benen: false, adem: Math.sin(t * 2.2), kx: 6 + sl(u, [[0, 0], [1, 5], [2.4, -4], [3.2, 4]]), kr: sl(u, [[0, -2], [1.1, 4], [2.4, -3], [3.4, 3]]), ky: -schrikje * 10, leun: -schrikje * 2 });
  return muur + g(fig, { x: 360 - u * 26, y: 2330 + u * 16, s: 2 }) + (uit > 0 ? rect(-50, -50, 2020, 1180, '#0b0714', 0.8 * smooth(uit)) : '');
}

function beeld(t) {
  if (t < M.spiegel) return s1a(t);
  if (t < M.hoedtafel) return s1b(t);
  if (t < M.kalender) return s1c(t);
  if (t < M.blik) return s1d(t);
  if (t < M.wang) return s1e(t);
  if (t < M.snor) return s1f(t);
  if (t < M.af) return s1g(t);
  if (t < M.klok) return s1h(t);
  if (t < M.arrest) return s2(t);
  if (t < M.wijzen) return s3a(t);
  if (t < M.jury) return s3b(t);
  if (t < M.donker) return s3c(t);
  if (t < M.dichtbij) return s3d(t);
  if (t < M.spijt) return s3e(t);
  if (t < M.nee) return s3f(t);
  if (t < M.rug) return s3g(t);
  return s3h(t);
}
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels), D.DEFS_WEST, FORMAAT);
