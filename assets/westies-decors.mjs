// Decors voor de video over de Westies, ontworpen voor 1920x1080 met marge (x -200..2120, y -120..1200; decor A en C veel hoger) voor camerabeweging.
// Elke locatie geeft lagen terug. Gewone volgorde: achter, personages, meubel/balie, voorwerpen, voor, VIGNET.
import { p, f, o, line, ell, rect, g, text, lerp, clamp, prog, smooth, easeOut, backOut, silhouet, INK } from './teken.mjs';
import { grad } from './decors.mjs';
import { KW, rnd, blok, veelhoek, uitsnede, peertje, hanglamp, pruikstandaard, vilthoed, zonnebril, schmink, kwast, potlood, kalender, straatbord, klok, duif, waslijn, buurtbord } from './westies-voorwerpen.mjs';

const rad = (id, c, a) => `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
// Zet dit in kader(inhoud, DEFS_WEST, FORMAAT); gebruik er geen andere DEFS bij
export const DEFS_WEST =
  grad('wMiddag', [[0, '#1c5f7c'], [0.55, '#6fb0ae'], [1, '#f6d98e']]) + grad('wGrijs', [[0, '#24324c'], [0.6, '#5c7390'], [1, '#a9b6bf']]) + grad('wDag', [[0, '#3f8ba0'], [0.6, '#a9c9ae'], [1, '#f8dc9a']]) +
  grad('wAvond', [[0, '#1f1440'], [0.5, '#8a3550'], [1, '#ffab58']]) + grad('wNacht', [[0, '#060a1c'], [0.6, '#16264a'], [1, '#33507e']]) +
  grad('wKamer', [[0, '#140f24'], [1, '#33223c']]) + grad('wZaal', [[0, '#2c1620'], [1, '#6b3a2c']]) + grad('wZaalDonker', [[0, '#0c0916'], [1, '#1d1526']]) + grad('wTafel', [[0, '#21161f'], [1, '#3c2428']]) +
  rad('gWarm', '#ffb84e', 0.6) + rad('gKoud', '#a9d2ff', 0.45) + rad('gWit', '#fff2c8', 0.75) + rad('gRood', '#ff4a3c', 0.7) +
  '<radialGradient id="wvig" cx="0.5" cy="0.48" r="0.78"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.7"/></radialGradient>';
export const VIGNET = rect(0, 0, 1920, 1080, 'url(#wvig)');
// Zachte lichtkring: 'warm' | 'koud' | 'wit' | 'rood'
export const gloed = (x, y, r, soort = 'warm', op = 1) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r}" ry="${r}" fill="url(#g${soort[0].toUpperCase()}${soort.slice(1)})" fill-opacity="${op}"/>`;
// Harde art-decostralen vanuit een punt
export const stralen = (x, y, c, op = 0.12, n = 18, draai = 0) => Array.from({ length: n }, (_, i) => { const a = ((i / n) * 360 + draai) * (Math.PI / 180), b = a + (360 / n) * 0.42 * (Math.PI / 180); return f([[x, y], [x + Math.cos(a) * 2900, y + Math.sin(a) * 2900], [x + Math.cos(b) * 2900, y + Math.sin(b) * 2900]], c, op); }).join('');
const q4 = (x, y, b, h) => [[x, y], [x + b, y], [x + b, y + h], [x, y + h]];

// Stad in de verte: hoekige torens, watertanks en antennes
export function skyline(y, c, { x0 = -300, x1 = 2220, h = 300, zaad = 1, raam = '', b = 110 } = {}) {
  let s = '';
  for (let x = x0, i = 0; x < x1; i++) {
    const w = b * (0.6 + rnd(zaad * 11 + i) * 0.8), hh = h * (0.35 + rnd(zaad * 23 + i) * 0.7), k = Math.floor(rnd(zaad * 31 + i) * 5), t = y - hh;
    s += f(k === 0 ? [[x, y], [x, t], [x + w * 0.24, t], [x + w * 0.24, t - 34], [x + w * 0.4, t - 34], [x + w * 0.46, t - 90], [x + w * 0.54, t - 90], [x + w * 0.6, t - 34], [x + w * 0.76, t - 34], [x + w * 0.76, t], [x + w, t], [x + w, y]] : k === 1 ? [[x, y], [x, t + 40], [x + w * 0.18, t + 40], [x + w * 0.18, t], [x + w * 0.82, t], [x + w * 0.82, t + 40], [x + w, t + 40], [x + w, y]] : [[x, y], [x, t], [x + w, t], [x + w, y]], c);
    if (k === 2) s += f([[x + w * 0.3, t - 20], [x + w * 0.34, t - 52], [x + w * 0.5, t - 70], [x + w * 0.66, t - 52], [x + w * 0.7, t - 20]], c) + f(q4(x + w * 0.36, t - 22, 6, 24), c) + f(q4(x + w * 0.6, t - 22, 6, 24), c);
    if (k === 3) s += line([[x + w * 0.5, t], [x + w * 0.5, t - 44]], 5, c) + line([[x + w * 0.34, t - 34], [x + w * 0.66, t - 34]], 4, c);
    if (raam) for (let r = 0; r < Math.floor(hh / 46); r++) for (let q = 0; q < Math.floor(w / 30); q++) if (rnd(zaad * 91 + i * 17 + r * 5 + q) > 0.6) s += f(q4(x + 11 + q * 30, t + 18 + r * 44, 11, 18), raam, 0.85);
    x += w + 3;
  }
  return s;
}

// ==================== Gevels ====================
// licht: dag | grijs | avond | nacht bepaalt alle kleuren van steen, ramen en schaduw
const GEVEL = {
  dag: { steen: [['#b0553f', '#7a3230'], ['#c07a4c', '#854a34'], ['#8f4a48', '#5e2a34'], ['#a98a68', '#70543f']], raam: '#31506a', glans: '#7fa9b8', lijst: '#e0c596', lijstS: '#9a7a52', voeg: 0.5, staal: '#2a2536', staalL: '#5b5570' },
  grijs: { steen: [['#6c6076', '#443a54'], ['#75707f', '#4b485c'], ['#5a5470', '#38334c'], ['#7c7a80', '#525060']], raam: '#2a3a52', glans: '#6d86a0', lijst: '#a4a8b4', lijstS: '#6c7184', voeg: 0.5, staal: '#1d1b2c', staalL: '#4a4a62' },
  avond: { steen: [['#7c3644', '#4a1e34'], ['#8a4a40', '#542838'], ['#64304a', '#3c1a34'], ['#80564c', '#4e3038']], raam: '#2a1f3c', glans: '#8a4a5c', lijst: '#c88a62', lijstS: '#7a4644', voeg: 0.45, staal: '#170f20', staalL: '#4f3446' },
  nacht: { steen: [['#35385a', '#1e1f3c'], ['#3c4262', '#232642'], ['#2e3052', '#191a34'], ['#454b66', '#292c46']], raam: '#131a30', glans: '#3e5478', lijst: '#5b6688', lijstS: '#343c5a', voeg: 0.4, staal: '#0b0b18', staalL: '#33385a' },
};
const LAMPRAAM = { dag: '#ffd98a', grijs: '#e6c98e', avond: '#ffc65e', nacht: '#ffc65e' };
// Eén raam, oorsprong midden onder op de dorpel. 82 breed, 128 hoog. aan: licht brandt; open 0..1: onderraam omhoog; gordijn; airco
export function raam({ licht = 'dag', aan = false, open = 0, gordijn = 0, airco = false, binnen = '', b = 82, h = 128 } = {}) {
  const G = GEVEL[licht], c = aan ? LAMPRAAM[licht] : G.raam, x = -b / 2;
  let s = p(q4(x - 7, -h - 7, b + 14, h + 7), G.lijstS, 5) + f(q4(x, -h, b, h), open ? (aan ? c : '#15101f') : c);
  if (binnen) s += uitsnede(q4(x, -h, b, h), binnen);
  if (!aan) s += f([[x + 6, -h + 4], [x + 30, -h + 4], [x + 8, -h / 2 - 4], [x + 2, -h / 2 - 4]], G.glans) + (open > 0.3 ? '' : f([[x + 34, -h / 2 + 8], [x + 58, -h / 2 + 8], [x + 26, -4], [x + 6, -4]], G.glans, 0.7));
  if (gordijn) s += [-1, 1].map((z) => f([[z * b / 2, -h], [z * b * 0.14, -h], [z * b * 0.3, -h * 0.5], [z * b * 0.34, -2], [z * b / 2, -2]], aan ? '#c9683f' : z < 0 ? G.lijst : G.lijstS)).join('');
  const m = lerp(-h / 2, -h + 14, open); s += line([[x, m], [x + b, m]], 7) + line([[x, m]], 1) + line([[0, -h], [0, m]], 4) + (open > 0.3 ? '' : line([[0, m], [0, 0]], 4)) + o(q4(x, -h, b, h), 5);
  if (airco) s += p(q4(-32, -44, 64, 42), '#9aa1ae', 5) + f(q4(10, -41, 19, 36), '#5d6476') + [-34, -26, -18].map((y) => line([[-25, y], [4, y]], 3.5, '#5d6476')).join('');
  return s + p([[x - 14, 0], [x + b + 14, 0], [x + b + 8, 13], [x - 8, 13]], G.lijst, 5) + p([[x - 12, -h - 26], [x + b + 12, -h - 26], [x + b + 7, -h - 7], [x - 7, -h - 7]], G.lijst, 5);
}
// IJzeren brandtrap over n verdiepingen. x = midden, y = onderkant van de eerste vloer, hv = hoogte per verdieping
export function brandtrap(x, y, n, hv, { licht = 'dag', b = 250 } = {}) {
  const G = GEVEL[licht]; let s = '';
  for (let i = 0; i < n; i++) {
    const Y = y - i * hv, d = i % 2 ? -1 : 1;
    if (i < n - 1) s += [0, 26].map((a) => line([[x + d * (-b * 0.3) + a, Y - 8], [x + d * (b * 0.26) + a, Y - hv + 6]], 7, G.staal)).join('') + Array.from({ length: 8 }, (_, k) => { const u = (k + 0.5) / 8, X = lerp(x - d * b * 0.3, x + d * b * 0.26, u), yy = lerp(Y - 8, Y - hv + 6, u); return line([[X, yy], [X + 26, yy]], 5, G.staalL); }).join('');
    s += p(q4(x - b / 2, Y - 6, b, 12), G.staal, 3) + line([[x - b / 2, Y - 58], [x + b / 2, Y - 58]], 7, G.staal) + Array.from({ length: 15 }, (_, k) => line([[x - b / 2 + (k * b) / 14, Y - 58], [x - b / 2 + (k * b) / 14, Y - 4]], k % 14 ? 3.5 : 7, G.staal)).join('') + line([[x - b / 2, Y - 61], [x + b / 2, Y - 61]], 2.5, G.staalL) + [-1, 1].map((z) => line([[x + z * b * 0.46, Y + 4], [x + z * b * 0.4, Y + 34]], 6, G.staal)).join('');
  }
  return s;
}
// Huurkazerne of pakhuis. x = linkerkant, b = breedte, y = straatniveau, verd = verdiepingen boven de begane grond, hv = hoogte per verdieping, bg = hoogte begane grond
// k: kleurnummer 0..3, aan: kans op verlichte ramen, tank: watertank op het dak, trap: brandtrap(pen) op deze plek(ken) (0..1), airco (jaren tachtig)
export function gevel({ x = 0, b = 560, y = 800, verd = 4, hv = 210, bg = 250, licht = 'dag', k = 0, zaad = 1, aan, ramen, trap = [], trapVan = 0, tank = false, airco = false, plat = false, binnen = {} } = {}) {
  const G = GEVEL[licht], [c, cs] = G.steen[k % 4], top = y - bg - verd * hv - 40, kans = aan ?? { dag: 0, grijs: 0.06, avond: 0.45, nacht: 0.3 }[licht], n = ramen ?? Math.max(2, Math.round(b / 150));
  let s = '';
  if (tank) s += g([-54, 54, -18, 18].map((q) => line([[q, 0], [q * 0.9, -76]], 8, G.staal)).join('') + line([[-54, -10], [50, -66]], 5, G.staal) + line([[54, -10], [-50, -66]], 5, G.staal) + p(q4(-68, -196, 136, 122), licht === 'nacht' ? '#3a3550' : '#8a5a3c', 6) + f([[18, -193], [65, -193], [65, -77], [28, -77]], licht === 'nacht' ? '#201c36' : '#57342a') + [-160, -112].map((q) => line([[-66, q], [66, q]], 4, INK)).join('') + p([[-80, -194], [0, -250], [80, -194]], licht === 'nacht' ? '#2a2744' : '#6d4634', 6), { x: x + b * 0.68, y: top });
  s += p(q4(x, top, b, y - top), c, 7) + f([[x + b * 0.8, top + 4], [x + b - 4, top + 4], [x + b - 4, y - 3], [x + b * 0.72, y - 3]], cs);
  for (let i = 0; i < b * verd * 0.035; i++) { const X = x + 14 + rnd(zaad * 7 + i) * (b - 60), Y = top + 50 + rnd(zaad * 13 + i) * (y - top - 70); s += line([[X, Y], [X + 20 + rnd(i) * 18, Y]], 4, cs); }
  for (let r = 0; r < verd; r++) {
    const Y = y - bg - r * hv - 34;
    if (r) s += f(q4(x + 4, Y + 46, b - 8, 9), G.lijstS, 0.55);
    for (let i = 0; i < n; i++) { const z = zaad * 97 + r * 13 + i * 7, bi = binnen[`${r},${i}`]; s += g(raam({ licht, aan: bi?.aan ?? rnd(z) < kans, gordijn: rnd(z + 3) > 0.45, airco: airco && rnd(z + 5) > 0.72, open: bi?.open ?? (rnd(z + 9) > 0.86 ? 0.7 : 0), binnen: bi?.svg }), { x: x + (b * (i + 0.5)) / n, y: Y }); }
  }
  for (const t of trap) s += brandtrap(x + b * t, y - bg - 16 - trapVan * hv, verd - trapVan, hv, { licht });
  // kroonlijst
  if (plat) s += p(q4(x - 6, top - 10, b + 12, 30), G.lijst, 6);
  else s += p([[x - 22, top - 34], [x + b + 22, top - 34], [x + b + 6, top + 22], [x - 6, top + 22]], G.lijst, 7) + f([[x + b * 0.74, top - 31], [x + b + 17, top - 31], [x + b + 4, top + 18], [x + b * 0.7, top + 18]], G.lijstS) + Array.from({ length: Math.round(b / 62) }, (_, i) => p([[x + 18 + i * 62, top + 20], [x + 38 + i * 62, top + 20], [x + 34 + i * 62, top + 46], [x + 22 + i * 62, top + 46]], G.lijstS, 4)).join('');
  return s;
}
// Stoep met bordes (stoop): deur en treden. Oorsprong: midden onder op de stoep. Zitplekken op de treden: zie TREDE
export const TREDE = [[0, -38], [0, -76], [0, -114], [0, -152]];
export function bordes({ licht = 'dag', deur = '#3c5a4c', nr = '' } = {}) {
  const G = GEVEL[licht], don = licht === 'nacht' ? '#1a2a30' : licht === 'avond' ? '#3a2a38' : deur;
  let s = p(q4(-92, -470, 184, 320), G.lijst, 6) + f(q4(40, -467, 49, 314), G.lijstS) + p(q4(-66, -388, 132, 236), don, 6) + f([[18, -385], [63, -385], [63, -155], [30, -155]], INK, 0.3) + blok(-48, -368, 96, 84, licht === 'dag' ? '#31506a' : '#ffc65e', 5) + blok(-48, -262, 96, 84, 'none', 4) + ell(46, -228, 7, 7, KW.goud, 3) + blok(-66, -448, 132, 46, licht === 'dag' ? '#4a6a80' : '#ffc65e', 5) + (nr ? text(nr, 0, -411, 36, { fill: '#1b1422', sw: 0 }) : '');
  for (let i = 3; i >= 0; i--) { const b = 118 + (3 - i) * 20, y = -38 * (i + 1); s += p(q4(-b, y, b * 2, 40), G.lijst, 5) + f(q4(-b + 3, y + 14, b * 2 - 6, 23), G.lijstS) + f(q4(-b + 3, y + 3, b * 2 - 6, 7), '#ffffff', licht === 'nacht' ? 0.08 : 0.2); }
  return s + [-1, 1].map((z) => p([[z * 128, -152], [z * 152, -152], [z * 220, 0], [z * 190, 0]], G.lijstS, 5) + line([[z * 140, -236], [z * 212, -86]], 9, G.staal) + [0, 0.5, 1].map((k) => line([[z * lerp(140, 212, k), lerp(-236, -86, k)], [z * lerp(140, 212, k), lerp(-152, 0, k)]], 7, G.staal)).join('')).join('');
}
// Lantaarnpaal, oorsprong onder. hoog 620
export const lantaarn = ({ aan = false, h = 620, dir = 1 } = {}) => p([[-11, 0], [-7, -h], [7, -h], [11, 0]], '#4b5a55', 6) + f([[1, -4], [1, -h + 4], [5, -h + 4], [8, -4]], '#26332f') + p([[-24, 0], [-18, -46], [18, -46], [24, 0]], '#4b5a55', 6) + line([[0, -h + 10], [dir * 30, -h - 34], [dir * 110, -h - 46]], 15) + line([[0, -h + 10], [dir * 30, -h - 34], [dir * 110, -h - 46]], 6, '#6d807a') + p([[dir * 92, -h - 60], [dir * 178, -h - 54], [dir * 186, -h - 34], [dir * 96, -h - 34]], '#4b5a55', 6) + (aan ? f([[dir * 104, -h - 32], [dir * 180, -h - 32], [dir * 172, -h - 20], [dir * 112, -h - 20]], '#ffe9a8') : '');
const brandkraan = (c = KW.rood, s = KW.roodS) => p(q4(-26, -12, 52, 12), c, 5) + p(q4(-19, -84, 38, 74), c, 5) + f(q4(5, -81, 11, 68), s) + p([[-24, -84], [-14, -106], [14, -106], [24, -84]], c, 5) + p(q4(-34, -66, 16, 24), c, 5) + p(q4(18, -66, 16, 24), s, 5) + ell(0, -54, 10, 10, s, 4);
const vuilnisbak = () => p([[-36, -84], [36, -84], [30, 0], [-30, 0]], '#8d97aa', 6) + f([[10, -81], [33, -81], [27, -3], [12, -3]], '#4a5268') + [-20, -4, 12].map((x) => line([[x, -76], [x * 0.9, -8]], 4, '#4a5268')).join('') + p([[-44, -84], [-20, -104], [20, -104], [44, -84]], '#a8b1c0', 6);

// ==================== A. De hoek van 35th Street en 10th Avenue ====================
export const KLOK_A = { x: 610, y: 262 }; // klok boven de winkel
export const LIJST_A = -684; // y van de dakrand waar duiven op zitten (x -150..1120)
export const PAAL_A = { x: 1196, y: 842 }; // paal met de straatnaamborden
const LUCHT_A = { middag: 'wMiddag', grijs: 'wGrijs', avond: 'wAvond' };
// licht: 'middag' (1985) | 'grijs' (1977, blauwgrijs) | 'avond'. klok: [uur, minuut, seconde]. Bruikbaar van y -1500 (lucht) tot 1200.
// Straat: stoep aan de overkant y 790-850, rijweg 850-1046, onze stoeprand 1046. Auto op y 985. Voetgangers overkant y 838, s 0.5
// lagen: lucht, stad (gebouwen), achter (= lucht + stad), voor (onze stoep met brandkraan)
export function decorA({ licht = 'middag', klok: kl = [12, 0], stoom = 0, t = 0, borden = true, winkel = 'LUNCH' } = {}) {
  const L = licht === 'middag' ? 'dag' : licht, D = licht === 'middag', zx = 1400, zy = 380;
  const lucht = rect(-500, -1700, 2920, 2600, `url(#${LUCHT_A[licht]})`) + (D ? stralen(zx, zy, '#ffe9a8', 0.13, 22, 4) + ell(zx, zy - 700, 0.1, 0.1, '#fff') : stralen(zx, zy, '#cfd8e6', 0.06, 18, 4)) +
    [[260, -1120, 1.2], [1500, -1000, 1], [900, -1330, 0.8], [1760, -560, 0.9]].map(([x, y, s]) => g(f([[-190, 0], [-120, -34], [-60, -30], [-10, -62], [60, -50], [120, -20], [200, 0]], D ? '#fff0c8' : '#c3ccd6', 0.4), { x: x + t * 6, y, s })).join('');
  const verte = D ? '#7ba59c' : licht === 'grijs' ? '#8392a6' : '#7a3a58', ver2 = D ? '#4f7f86' : licht === 'grijs' ? '#64748c' : '#5a2848';
  let s = skyline(800, verte, { x0: 1000, x1: 1700, h: 560, zaad: 4, b: 84 });
  // dwarsstraat in perspectief: links en rechts gevels die naar het verdwijnpunt lopen
  const vp = [1362, 742], wand = (x0, yT, x1, yT1, c) => p([[x0, yT], [x1, yT1], [x1, lerp(800, vp[1], 0.82)], [x0, 800]], c, 5);
  s += wand(1150, -20, 1318, 560, ver2) + wand(1580, 60, 1406, 580, D ? '#3c6670' : '#465470') + [0.12, 0.34, 0.54, 0.72].map((k) => [0.16, 0.36, 0.56, 0.74].map((r) => { const X = lerp(1150, 1318, k), X2 = lerp(1150, 1318, k + 0.1), yT = lerp(-20, 560, k), yT2 = lerp(-20, 560, k + 0.1); return f([[X, lerp(yT, 800, r)], [X2, lerp(yT2, 795, r)], [X2, lerp(yT2, 795, r + 0.09)], [X, lerp(yT, 800, r + 0.09)]], D ? '#2f5660' : '#36425c') + f([[lerp(1580, 1406, k), lerp(lerp(60, 580, k), 800, r)], [lerp(1580, 1406, k + 0.1), lerp(lerp(60, 580, k + 0.1), 795, r)], [lerp(1580, 1406, k + 0.1), lerp(lerp(60, 580, k + 0.1), 795, r + 0.09)], [lerp(1580, 1406, k), lerp(lerp(60, 580, k), 800, r + 0.09)]], D ? '#264852' : '#2c3750'); }).join('')).join('');
  s += f([[1150, 800], [1318, 750], [1406, 750], [1580, 800], [1660, 860], [1070, 860]], D ? '#8b8a86' : '#5b6274') + line([[1362, 760], [1364, 850]], 6, '#e6d8b0');
  s += gevel({ x: 1580, b: 760, y: 800, verd: 3, hv: 235, bg: 370, licht: L, k: 3, zaad: 8, plat: true, airco: true }) + gevel({ x: -230, b: 1380, y: 800, verd: 5, hv: 210, bg: 390, licht: L, k: 0, zaad: 3, ramen: 9, trap: [0.3, 0.77], tank: true, airco: true });
  // winkel op de hoek
  const G = GEVEL[L], W = D ? '#31506a' : '#232f48';
  s += p(q4(-234, 392, 1388, 410), D ? '#3a5a54' : '#333c50', 7) + f([[900, 396], [1150, 396], [1150, 798], [840, 798]], D ? '#213a3a' : '#20283a') + [[-200, 300], [140, 300], [700, 260]].map(([x, b]) => p(q4(x, 510, b, 240), W, 6) + f([[x + 20, 514], [x + 100, 514], [x + 30, 746], [x + 4, 746], [x + 4, 590]], G.glans) + f([[x + 130, 514], [x + 160, 514], [x + 90, 746], [x + 60, 746]], G.glans, 0.7)).join('') + p(q4(496, 492, 158, 308), D ? '#6d3a2c' : '#3a3044', 6) + p(q4(518, 514, 114, 168), W, 5) + f([[524, 518], [562, 518], [530, 676], [524, 676]], G.glans) + ell(634, 716, 7, 7, KW.goud, 3);
  s += p([[120, 408], [460, 408], [486, 510], [94, 510]], KW.rood, 6) + Array.from({ length: 5 }, (_, i) => f([[154 + i * 68, 411], [188 + i * 68, 411], [190 + (i - 1.4) * 78, 507], [151 + (i - 1.4) * 78, 507]].map(([x, y], j) => [clamp(j < 2 ? x : 132 + i * 78 + (j === 2 ? 39 : 0), 97, 483), y]), '#f0e2c0')).join('') + p(q4(520, 412, 420, 64), '#1b1422', 6) + text(winkel, 730, 461, 46, { fill: '#ffd24a', sw: 0, ls: 8 });
  s += line([[KLOK_A.x, KLOK_A.y - 94], [KLOK_A.x, KLOK_A.y - 64]], 12) + g(klok({ uur: kl[0], minuut: kl[1], sec: kl[2] }), { x: KLOK_A.x, y: KLOK_A.y });
  // pakhuis rechts: rolluik en laadplatform
  s += p(q4(1660, 500, 300, 302), D ? '#8d97aa' : '#5b6478', 6) + Array.from({ length: 10 }, (_, i) => line([[1664, 528 + i * 27], [1956, 528 + i * 27]], 4, D ? '#5f6a80' : '#3e465a')).join('') + p(q4(1630, 452, 360, 48), '#1b1422', 6) + text('STORAGE', 1810, 491, 36, { fill: '#f4ead2', sw: 0, ls: 8 });
  // overkant: stoep, rijweg
  const weg = D ? '#5c5b68' : '#3c4258', stoep = D ? '#c9b894' : '#7f8798', stS = D ? '#96866a' : '#59617a';
  s += p([[-300, 800], [1110, 800], [1046, 842], [1046, 862], [-300, 862]], stoep, 6) + f([[-300, 846], [1046, 846], [1046, 859], [-300, 859]], stS) + p([[1612, 800], [2300, 800], [2300, 862], [1690, 862], [1690, 842]], stoep, 6) + f([[1690, 846], [2300, 846], [2300, 859], [1690, 859]], stS) + [-60, 200, 460, 720, 960].map((x) => line([[x, 804], [x - 20, 842]], 4, stS)).join('');
  s += f([[-300, 865], [1046, 865], [1110, 858], [1630, 858], [1690, 865], [2300, 865], [2300, 1300], [-300, 1300]], weg) + line([[-300, 865], [1046, 865]], 5) + line([[1690, 865], [2300, 865]], 5) + [1110, 1190, 1270, 1350, 1430, 1510, 1590].map((x) => f([[x, 874], [x + 46, 874], [x + 58 + (x - 1350) * 0.06, 912], [x + 6 + (x - 1350) * 0.06, 912]], '#e9dec0', 0.9)).join('') + [-200, 120, 440, 760].map((x) => f([[x, 952], [x + 170, 952], [x + 164, 964], [x - 8, 964]], '#e9dec0', 0.55)).join('') + f([[300, 1006], [700, 998], [760, 1018], [420, 1030]], INK, 0.12);
  if (stoom) s += g(ell(0, 0, 46, 11, '#2b2836', 5) + [0, 1, 2, 3, 4, 5].map((i) => { const k = (t * 0.3 + i / 6) % 1; return p(veelhoek(Math.sin(k * 7 + i) * 24 + k * 46, -k * 230, 18 + k * 44, 7, i), '#fff6e0', 0.01).replace('fill=', `fill-opacity="${((1 - k) * 0.3 * stoom).toFixed(2)}" fill=`); }).join(''), { x: 860, y: 928 });
  if (borden) s += g(p(q4(-9, -520, 18, 520), '#4b5a55', 6) + f(q4(1, -517, 5, 512), '#26332f') + p(q4(-20, -26, 40, 26), '#4b5a55', 5) + g(straatbord('W 35 ST', { maat: 40, h: 28, b: 118 }), { x: 96, y: -478 }) + g(straatbord('10 AVE', { maat: 40, h: 28, b: 104 }), { x: -62, y: -416 }) + p(q4(-26, -360, 52, 128), '#d9a02c', 6) + [[-336, '#7c1628'], [-296, '#8a5a1c'], [-256, '#3fd07c']].map(([y, c]) => ell(0, y, 14, 14, c, 4)).join(''), PAAL_A);
  const voor = p([[-300, 1046], [2300, 1046], [2300, 1300], [-300, 1300]], stoep, 7) + f([[-300, 1050], [2300, 1050], [2300, 1066], [-300, 1066]], '#ffffff', 0.2) + [-40, 420, 880, 1340, 1800].map((x) => line([[x, 1068], [x - 60, 1300]], 5, stS)).join('');
  return { lucht, stad: s, achter: lucht + s, voor };
}
// Duiven op de dakrand of een draad: n stuks tussen x0 en x1 op hoogte y
export const duivenrij = ({ n = 6, x0 = 100, x1 = 1000, y = 0, t = 0, s = 0.7, egaal } = {}) => Array.from({ length: n }, (_, i) => g(duif({ i, egaal, wip: Math.sin(t * 3 + i * 2), pik: Math.max(0, Math.sin(t * 1.3 + i * 2.1) * 4 - 3.2) }), { x: lerp(x0, x1, (i + rnd(i * 3) * 0.5) / n), y, s, sx: i % 3 ? 1 : -1 })).join('');

// ==================== C. De straat met huurkazernes ====================
export const BORD_C = { x: 1352, y: 442, s: 0.84 }; // midden van het bord HELL'S KITCHEN
export const BORDES_C = { x: 405, y: 846, s: 1.28 }; // bordes met zitplekken (zie TREDE)
export const WAS_C = { x: 952, y: 256 }; // raam waar de wasvrouw uit hangt (midden op de dorpel)
// licht: 'dag' | 'avond' | 'nacht'. tijd: '1959' | '1985'. was: waslijnen; bord: svg bovenop het buurtbord (sticker, in bordmaten rond 0,0) of false = geen bord
// Stoep y 800-905, stoeprand 930. Mensen op y 880, s 0.55. Bruikbaar van y -500. lagen: achter, bord, voor
export function decorC({ licht = 'dag', tijd = '1959', t = 0, was = true, bord = '', raamvrouw = '', bordR = 0 } = {}) {
  const ach = { dag: ['wDag', '#8fae9c', '#6e9490'], avond: ['wAvond', '#5c2a50', '#43204a'], nacht: ['wNacht', '#1b2a4e', '#131f3e'], grijs: ['wGrijs', '#7e8ea4', '#617088'] }[licht], a80 = tijd === '1985', dag = licht === 'dag' || licht === 'grijs', ac = licht;
  let s = rect(-500, -900, 2920, 1900, `url(#${ach[0]})`) + stralen(1000, 260, dag ? '#fff0c0' : licht === 'avond' ? '#ffcf8a' : '#9cb8e6', licht === 'nacht' ? 0.05 : 0.12, 20, 3) + skyline(800, ach[1], { h: 620, zaad: 7, b: 130 }) + skyline(800, ach[2], { h: 420, zaad: 12, b: 100, raam: licht === 'nacht' ? '#ffc65e' : '' });
  s += gevel({ x: 1640, b: 520, verd: 4, hv: 190, bg: 320, licht: ac, k: 1, zaad: 21, trap: [0.5], ramen: 3, airco: a80 });
  // steeg met schutting tussen de huizen
  s += p([[1040, 800], [1040, 560], [1640, 560], [1640, 800]], licht === 'nacht' ? '#2c2440' : licht === 'avond' ? '#5c3040' : '#8a5c40', 6) + Array.from({ length: 14 }, (_, i) => line([[1082 + i * 42, 562], [1082 + i * 42, 798]], 4, licht === 'nacht' ? '#1a1530' : licht === 'avond' ? '#3c1e34' : '#5c3a2e')).join('');
  if (was) s += waslijn([1040, -150], [1640, -96], { t, zaad: 2, nacht: licht === 'nacht', s: 0.8 });
  s += gevel({ x: 690, b: 350, verd: 4, hv: 190, bg: 320, licht: ac, k: 2, zaad: 14, ramen: 2, airco: a80, binnen: { '1,1': { open: 1, aan: false, svg: raamvrouw } } });
  s += gevel({ x: 120, b: 570, verd: 4, hv: 190, bg: 320, licht: ac, k: 0, zaad: 5, ramen: 3, trap: [0.5], trapVan: 1, airco: a80, tank: true }) + gevel({ x: -360, b: 480, verd: 3, hv: 190, bg: 320, licht: ac, k: 3, zaad: 9, ramen: 3, airco: a80 });
  if (was) s += waslijn([992, 226], [1644, 196], { t: t + 1, zaad: 5, nacht: licht === 'nacht', s: 0.8, zak: 40 });
  // begane grond: kelderramen en deuren
  const G = GEVEL[ac];
  s += g(bordes({ licht: ac === 'grijs' ? 'dag' : ac }), BORDES_C) + [[778, 0], [952, 1]].map(([x]) => g(raam({ licht: ac, aan: !dag, gordijn: 1, h: 120, b: 96 }), { x, y: 744 })).join('') + [[-200, 0], [10, 1]].map(([x]) => g(raam({ licht: ac, aan: licht === 'avond', gordijn: 1, h: 120, b: 96 }), { x, y: 744 })).join('') + [[1730], [1900], [2060]].map(([x]) => g(raam({ licht: ac, gordijn: 1, h: 120, b: 96 }), { x, y: 744 })).join('');
  const st = { dag: ['#cdbb94', '#9a8868', '#6a6570'], grijs: ['#8b93a2', '#626b80', '#474e62'], avond: ['#8a5458', '#5c3444', '#3e2a40'], nacht: ['#434a6c', '#2a3050', '#1c2038'] }[licht];
  s += f([[-300, 800], [2300, 800], [2300, 930], [-300, 930]], st[0]) + line([[-300, 800], [2300, 800]], 6) + [-160, 120, 400, 680, 960, 1240, 1520, 1800, 2080].map((x) => line([[960 + (x - 960) * 0.94, 804], [x + (x - 960) * 0.06, 904]], 4, st[1])).join('') + p([[-300, 904], [2300, 904], [2300, 934], [-300, 934]], st[1], 6) + rect(-300, 937, 2600, 400, st[2]) + f([[-300, 1040], [2300, 1020], [2300, 1034], [-300, 1054]], INK, 0.14);
  s += g(bordes({ licht: ac === 'grijs' ? 'dag' : ac }), BORDES_C);
  if (licht !== 'dag' && licht !== 'grijs') s += g(lantaarn({ aan: true, dir: -1, h: 560 }), { x: 1130, y: 890 }) + gloed(990, 290, 300, 'warm', 0.7);
  const B = bord === false ? '' : g(buurtbord({ r: bordR, paal: 520 }) + bord, BORD_C);
  const voor = g(brandkraan(), { x: 1690, y: 922, s: 1.1 }) + g(vuilnisbak(), { x: 86, y: 916, s: 1.1 }) + (a80 ? g(p([[-40, 0], [-50, -40], [-26, -78], [20, -74], [46, -36], [38, 0]], '#2b2836', 5) + line([[-20, -76], [-6, -92], [4, -74]], 7), { x: 190, y: 920 }) : '');
  return { achter: s, bord: B, voor };
}

// ==================== D. De rechtszaal ====================
export const DEUR_D = { x: 1497, y: 860, b: 220, h: 430 }; // midden onder van de deur NOT GUILTY
// De deur los, oorsprong midden onder. open 0..1, teller: getal erboven (null = geen teller), slot: hangslot, licht: 'zaal' | 'donker'; erachter: svg in de deuropening
export function deurNG({ open = 0, teller = null, tellerVorig, rol = 1, slot = false, donker = false, erachter = '' } = {}) {
  const c = donker ? ['#3b2530', '#22151f'] : ['#8a4f32', '#55301f'], l = donker ? ['#544050', '#33253a'] : ['#c08a4c', '#7c5230'], w = 110, h = 430, k = clamp(open);
  let s = p([[-w - 34, 0], [-w - 34, -h - 30], [-w - 12, -h - 52], [w + 12, -h - 52], [w + 34, -h - 30], [w + 34, 0]], l[0], 7) + f([[w * 0.7, -h - 49], [w + 11, -h - 49], [w + 30, -h - 28], [w + 30, -3], [w, -3], [w, -h]], l[1]);
  s += f(q4(-w, -h, w * 2, h), '#ffe6a0') + f([[-w, -h], [w, -h], [w * 0.2, 0], [-w, 0]], '#fff6d4') + (erachter ? uitsnede(q4(-w, -h, w * 2, h), erachter) : '');
  const X = lerp(w, -w * 0.72, k), dy = 34 * k; // deur draait naar links open, naar ons toe
  s += p([[-w, -h], [X, -h - dy * 0.5], [X, dy], [-w, 0]], c[0], 7);
  const pt = (u, v) => [lerp(-w, X, u), lerp(-h, 0, v) + lerp(0, lerp(-dy * 0.5, dy, v), u)], pan = (u0, v0, u1, v1, kl, sw) => p([pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], kl, sw);
  s += f([pt(0.72, 0.01), pt(0.98, 0.01), pt(0.98, 0.99), pt(0.6, 0.99)], c[1]) + pan(0.14, 0.07, 0.86, 0.4, donker ? '#4a3a52' : '#dfe9df', 5) + (k < 0.6 ? f([pt(0.2, 0.09), pt(0.42, 0.09), pt(0.26, 0.38), pt(0.17, 0.38)], '#ffffff', donker ? 0.08 : 0.6) : '') + pan(0.14, 0.5, 0.86, 0.92, c[1], 5) + ell(...pt(0.9, 0.53), 11 * (1 - k * 0.5), 11, KW.goud, 4) + o([[-w, -h], [X, -h - dy * 0.5], [X, dy], [-w, 0]], 7);
  if (slot) s += g(`<path d="M-17 -8 v-20 a17 17 0 0 1 34 0 v20" fill="none" stroke="${INK}" stroke-width="15"/><path d="M-17 -8 v-20 a17 17 0 0 1 34 0 v20" fill="none" stroke="#a8b1c0" stroke-width="7"/>` + p(q4(-29, -8, 58, 50), KW.goud, 6) + f(q4(8, -5, 18, 44), KW.goudS) + ell(0, 12, 6, 6, INK) + line([[0, 14], [0, 28]], 5), { x: w * 0.78, y: -h * 0.47 });
  s += p([[-142, -h - 112], [142, -h - 112], [142, -h - 50], [-142, -h - 50]], '#173f34', 7) + f([[60, -h - 109], [139, -h - 109], [139, -h - 53], [36, -h - 53]], '#0d2a26') + text('NOT GUILTY', 0, -h - 62, 46, { fill: donker ? '#5f8a72' : '#9df0b4', sw: 0, ls: 3 });
  if (teller !== null) { // klepjesteller: rol 0..1 klapt van tellerVorig naar teller
    const cijfer = (n) => text(String(n), 0, 27, 78, { fill: '#ffd24a', sw: 0 }), T = -h - 176, oud = tellerVorig !== undefined && rol < 1;
    s += g(p([[-56, -60], [56, -60], [56, 58], [-56, 58]], '#1b1422', 7) + blok(-42, -47, 84, 92, '#2c2438', 4) + (oud ? uitsnede(q4(-42, -47, 84, 92), g(cijfer(tellerVorig), { y: 100 * rol }) + g(cijfer(teller), { y: -100 * (1 - rol) })) : cijfer(teller)) + line([[-42, -1], [42, -1]], 4) + [-1, 1].map((z) => ell(z * 49, -1, 5, 5, KW.goud, 2)).join(''), { y: T });
  }
  return s;
}
// licht: 'zaal' (alles zichtbaar) | 'donker' (voor de lamp aangaat) | 'spot' (één hanglamp). lampR: stand van de lamp in graden; lamp op LAMP_D
// schaduw: svg van een figuur, op de muur, al in muurplaats gezet: gebruik schaduwOp(). teller, tellerVorig, rol, deur (0..1), slot, erachter: zie deurNG
// lagen: achter (muur, deur, schaduw), balie (rechterstafel), stoel (getuigenstoel), hek (balustrade vooraan), kegel (licht over de personages, alleen bij spot)
export const LAMP_D = { x: 760, y: -180, L: 290 };
export const GETUIGE_D = { x: 1180, y: 900 };
export function decorD({ licht = 'zaal', lampR = 0, schaduw = '', teller, tellerVorig, rol, deur = 0, slot = false, erachter = '' } = {}) {
  const Z = licht === 'zaal', h = Z ? ['#8a4a34', '#5c2e26', '#b4713f', '#3b1d1c'] : ['#2a1c2c', '#1a111f', '#3d2a3a', '#0e0a15'];
  let s = rect(-400, -400, 2720, 1700, `url(#${Z ? 'wZaal' : 'wZaalDonker'})`);
  // lambrisering met smalle art-decopilasters
  for (let i = -1; i < 8; i++) { const x = -120 + i * 300; s += p(q4(x, 120, 236, 740), h[0], 6) + f([[x + 170, 123], [x + 233, 123], [x + 233, 857], [x + 140, 857]], h[1]) + p(q4(x + 30, 160, 176, 360), h[1], 5) + p(q4(x + 30, 560, 176, 250), h[1], 5) + line([[x + 44, 506], [x + 44, 174], [x + 192, 174]], 4, h[2]) + line([[x + 44, 796], [x + 44, 574], [x + 192, 574]], 4, h[2]) + p([[x + 238, 860], [x + 238, 60], [x + 250, 40], [x + 284, 40], [x + 296, 60], [x + 296, 860]], h[2], 6) + [254, 268, 282].map((q) => line([[x + q, 70], [x + q, 856]], 4, h[1])).join(''); }
  s += p(q4(-400, 66, 2720, 44), h[2], 6) + p(q4(-400, 20, 2720, 30), h[0], 5) + Array.from({ length: 34 }, (_, i) => f([[-360 + i * 80, 106], [-320 + i * 80, 70], [-280 + i * 80, 106]], h[1])).join('');
  // weegschaal boven de rechter
  s += g(p([[-170, 40], [-170, -60], [-90, -120], [90, -120], [170, -60], [170, 40]], h[3], 7) + Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.105); return f([[0, 36], [Math.cos(a) * 150, 36 + Math.sin(a) * 150], [Math.cos(a + 0.05) * 150, 36 + Math.sin(a + 0.05) * 150]], h[0]); }).join('') + g(line([[0, -84], [0, 30]], 9, Z ? KW.goud : '#5c4a3a') + line([[-84, -58], [84, -58]], 8, Z ? KW.goud : '#5c4a3a') + [-1, 1].map((z) => line([[z * 84, -58], [z * 112, -6], [z * 56, -6], [z * 84, -58]], 4, Z ? KW.goud : '#5c4a3a') + f([[z * 84 - 34, -6], [z * 84 + 34, -6], [z * 84 + 20, 12], [z * 84 - 20, 12]], Z ? KW.goud : '#5c4a3a')).join('') + f([[-30, 24], [30, 24], [40, 38], [-40, 38]], Z ? KW.goud : '#5c4a3a')), { x: 660, y: 250 });
  const a = (lampR * Math.PI) / 180, lx = LAMP_D.x - Math.sin(a) * LAMP_D.L, ly = LAMP_D.y + Math.cos(a) * LAMP_D.L, D = deurNG({ open: deur, teller, tellerVorig, rol, slot, donker: !Z, erachter });
  if (licht === 'spot') { // lichtvlek op de muur
    const mx = lx - Math.sin(a) * 330 + 190, my = 520; s += g(p(veelhoek(0, 0, 640, 26, 0.5, 470), '#8a5638', 0.01) + p(veelhoek(0, 0, 540, 26, 0.5, 395), '#c08450', 0.01), { x: mx, y: my }) + uitsnede(veelhoek(mx, my, 640, 26, 0.5, 470), Array.from({ length: 9 }, (_, i) => f(q4(118 + (i - 1) * 300, 40, 58, 820), '#6d3f30', 0.55) + f(q4(-90 + (i - 1) * 300, 540, 176, 10), '#6d3f30', 0.6) + f(q4(-90 + (i - 1) * 300, 160, 176, 10), '#6d3f30', 0.6)).join(''));
  }
  if (licht === 'spot') s += f([[lx - 90 * Math.cos(a), ly], [lx + 90 * Math.cos(a), ly], [lx - Math.sin(a) * 640 + 420, 862], [lx - Math.sin(a) * 640 - 380, 862]], '#ffe9a8', 0.16);
  s += schaduw + g(D, { x: DEUR_D.x, y: DEUR_D.y });
  // vloer
  s += rect(-400, 860, 2720, 600, Z ? '#6b4632' : '#171020') + line([[-400, 860], [2320, 860]], 7) + Array.from({ length: 20 }, (_, i) => { const x = -900 + i * 190; return line([[960 + (x - 960) * 0.7, 864], [x, 1300]], 4, Z ? '#4a2e26' : '#0e0a15'); }).join('') + (licht === 'spot' ? p(veelhoek(lx - Math.sin(a) * 300 + 20, 985, 560, 24, 0.5, 92), '#8a5a3e', 0.01) + p(veelhoek(lx - Math.sin(a) * 300 + 20, 985, 430, 24, 0.5, 66), '#b57d4e', 0.01) : '');
  const B = (x, y, b, hh) => p(q4(x, y, b, hh), h[0], 7) + f([[x + b * 0.8, y + 3], [x + b - 3, y + 3], [x + b - 3, y + hh - 3], [x + b * 0.72, y + hh - 3]], h[1]);
  const balie = B(330, 560, 660, 330) + Array.from({ length: 4 }, (_, i) => p(q4(366 + i * 150, 626, 120, 226), h[1], 5) + line([[380 + i * 150, 840], [380 + i * 150, 640], [474 + i * 150, 640]], 4, h[2])).join('') + p([[300, 528], [1020, 528], [1004, 574], [316, 574]], h[2], 7) + f([[820, 531], [1014, 531], [1001, 570], [790, 570]], h[0]);
  const stoel = g(p([[-130, -250], [130, -250], [130, 0], [-130, 0]], h[0], 7) + f([[70, -247], [127, -247], [127, -3], [50, -3]], h[1]) + p(q4(-96, -214, 192, 170), h[1], 5) + p(q4(-148, -276, 296, 34), h[2], 6) + (Z ? line([[92, -276], [92, -330], [74, -356]], 7, '#3a3a4c') + p(veelhoek(70, -362, 13, 8), '#4a5268', 5) : ''), GETUIGE_D);
  const hek = p(q4(-300, 916, 2520, 30), h[2], 6) + Array.from({ length: 30 }, (_, i) => p([[-250 + i * 84, 946], [-226 + i * 84, 946], [-230 + i * 84, 1000], [-222 + i * 84, 1060], [-254 + i * 84, 1060], [-246 + i * 84, 1000]], h[0], 5)).join('') + p(q4(-300, 1060, 2520, 200), h[1], 6);
  const kegel = licht === 'spot' ? gloed(lx, ly + 20, 230, 'wit', 0.6) : '';
  const lamp = Z ? '' : g(hanglamp({ L: LAMP_D.L, aan: licht === 'spot' ? 1 : 0 }), { x: LAMP_D.x, y: LAMP_D.y, r: lampR });
  return { achter: s, balie, stoel, hek, kegel, lamp, licht: [lx, ly] };
}
// Maakt van een figuur een harde slagschaduw op de muur
export const schaduwOp = (fig, { x = 1200, y = 1000, s = 1.2, kleur = '#1d1020', scheef = 0, op = 1 } = {}) => `<g transform="translate(${x} ${y}) skewX(${scheef}) scale(${s})" opacity="${op}">${silhouet(fig, kleur).replace(/fill-opacity="[^"]*"/g, '')}</g>`;

// ==================== K. De kaptafel ====================
export const SPIEGEL_K = { x: 960, y: 356, b: 800, h: 640 }; // midden en maat van het glas
export const PLEK_K = { pruik: [356, 800], hoed: [1562, 812], bril: [1392, 858], schmink: [800, 856], kwast: [640, 806], potlood: [960, 900], kalender: [1620, 250] };
const LAMPJES = [...[0, 1, 2, 3, 4].map((i) => [492, 66 + i * 145]), ...[0, 1, 2, 3, 4].map((i) => [1428, 66 + i * 145])];
// spiegel: svg van wat je in het glas ziet, oorsprong (0,0) = midden van het glas. Voor Bokun: g(P.bokunGroot({...}), { y: 250, s: 0.86 })
// lampen: 0..1, of functie (i) => 0..1 per lampje (0..9). dingen: welke voorwerpen er op tafel staan. lagen: achter (muur, spiegel, lampjes), tafel, dingen (los per naam in d.ding)
export function decorK({ spiegel = '', lampen = 1, dingen = ['pruik', 'hoed', 'bril', 'schmink', 'kwast', 'potlood'], kaal = false } = {}) {
  const aan = (i) => (typeof lampen === 'function' ? lampen(i) : lampen), gem = LAMPJES.reduce((s, _, i) => s + aan(i), 0) / 10;
  let s = rect(-400, -400, 2720, 1700, 'url(#wKamer)');
  for (let r = 0; r < 20; r++) for (let i = 0; i < 16; i++) if (rnd(r * 31 + i * 7) > 0.55) s += line([[-380 + i * 170 + (r % 2) * 80, -300 + r * 56], [-300 + i * 170 + (r % 2) * 80 + rnd(i + r) * 40, -300 + r * 56]], 5, '#3f2c48');
  s += line([[-200, 110], [330, 110]], 12) + line([[-200, 108], [330, 108]], 5, '#6d6480') + [[-60, '#2c2944', 1], [60, '#3a2440', 0.94], [170, '#232a44', 1.04], [270, '#33263c', 0.96]].map(([x, c, z]) => g(line([[0, -26], [0, -8], [-44, 14]], 6, '#6d6480') + line([[0, -8], [44, 14]], 6, '#6d6480') + p([[-50, 14], [-20, 4], [20, 4], [50, 14], [66, 190], [48, 196], [44, 330], [-44, 330], [-48, 196], [-66, 190]], c, 6) + f([[16, 7], [48, 16], [62, 188], [46, 192], [41, 326], [22, 326]], INK, 0.35) + line([[0, 10], [2, 326]], 4), { x, y: 128, s: z })).join('');
  s += g(kalender(), { x: PLEK_K.kalender[0], y: PLEK_K.kalender[1] - 150 });
  s += gloed(960, 330, 900, 'warm', 0.55 * gem);
  // lijst met trapvormige bovenkant
  const { x, y, b, h } = SPIEGEL_K, L = x - b / 2, T = y - h / 2;
  s += p([[L - 118, T + h + 74], [L - 118, T - 30], [L - 40, T - 76], [L + 150, T - 76], [L + 210, T - 116], [L + b - 210, T - 116], [L + b - 150, T - 76], [L + b + 40, T - 76], [L + b + 118, T - 30], [L + b + 118, T + h + 74]], '#7a4630', 9) + f([[L + b + 20, T - 72], [L + b + 38, T - 72], [L + b + 113, T - 28], [L + b + 113, T + h + 70], [L + b + 20, T + h + 70]], '#4a261f') + p(q4(L - 24, T - 24, b + 48, h + 48), KW.goud, 7) + f(q4(L + b, T - 21, 21, h + 42), KW.goudS) + f(q4(L - 20, T + h, b + 40, 21), KW.goudS);
  s += uitsnede(q4(L, T, b, h), rect(L, T, b, h, '#2c3550') + f([[L, T], [L + 260, T], [L - 20, T + h]], '#3b4768') + g(spiegel, { x, y })) + uitsnede(q4(L, T, b, h), f([[L + 30, T], [L + 96, T], [L - 20, T + 260], [L - 20, T + 110]], '#ffffff', 0.13) + f([[L + b - 130, T + h], [L + b - 96, T + h], [L + b + 20, T + h - 260], [L + b + 20, T + h - 330]], '#ffffff', 0.1)) + o(q4(L, T, b, h), 7);
  s += LAMPJES.map(([X, Y], i) => gloed(X, Y, 130, 'warm', 0.75 * aan(i)) + p(veelhoek(X, Y, 27, 8, 0.5), KW.goudS, 5) + g(peertje(aan(i)), { x: X, y: Y })).join('');
  const tafel = p([[-300, 760], [2220, 760], [2300, 1300], [-380, 1300]], '#9a5638', 9) + f([[-300, 764], [2216, 764], [2226, 800], [-306, 800]], '#c47c4c') + [[300, 860, 420], [1100, 840, 300], [1500, 950, 380], [200, 1010, 300], [800, 960, 360]].map(([X, Y, B]) => line([[X, Y], [X + B, Y + 3]], 5, '#6d3526')).join('') + f([[1480, 764], [2216, 764], [2290, 1300], [1700, 1300]], '#6d3526', 0.6) + gloed(960, 780, 620, 'warm', 0.5 * gem);
  const sch = (X, Y, B) => f(veelhoek(X + 14, Y, B, 16, 0, B * 0.16), INK, 0.35), ding = {
    pruik: sch(356, 800, 84) + g(pruikstandaard({ pruik: !kaal }), { x: 356, y: 800, s: 1.15 }), hoed: sch(1562, 812, 170) + g(vilthoed(), { x: 1562, y: 812, s: 1.12 }), bril: sch(1392, 880, 96) + g(zonnebril({ poten: true }), { x: 1392, y: 858, s: 0.95 }),
    schmink: sch(800, 856, 74) + g(schmink(), { x: 800, y: 856, s: 1.15 }), kwast: sch(640, 806, 50) + g(kwast(), { x: 640, y: 806 }), potlood: g(g(potlood({ kleur: 'bruin' }), { r: 52 }), { x: 960, y: 900 }),
  };
  return { achter: s, tafel, ding, dingen: dingen.map((n) => ding[n]).join('') };
}

// ==================== E. De kaart ====================
// Coördinaten: u = meters langs de avenues naar uptown, 0 = 34th Street; v = meters naar het westen, 0 = Eighth Avenue. De kust is uit echte breedte- en lengtegraden berekend.
// De kaart ligt op zijn kant: uptown is RECHTS, de Hudson BOVEN. Het noorden wijst dus naar rechtsboven (29 graden), zie kompas.
const graad = (la, lo) => { const n = (la - 40.752) * 111050, e = (lo + 73.9935) * 84390, c = Math.cos((29 * Math.PI) / 180), s = Math.sin((29 * Math.PI) / 180); return [n * c + e * s, n * s - e * c]; };
const WEST = [[40.7005, -74.015], [40.706, -74.019], [40.7185, -74.0165], [40.7262, -74.0115], [40.733, -74.011], [40.74, -74.01], [40.748, -74.009], [40.7565, -74.0055], [40.7625, -74.0015], [40.7722, -73.9945], [40.78, -73.9885], [40.7965, -73.976], [40.8185, -73.961], [40.831, -73.9535], [40.8445, -73.946], [40.851, -73.9475], [40.869, -73.9335], [40.8785, -73.9265]].map((q) => graad(...q));
const OOST = [[40.8735, -73.911], [40.861, -73.9195], [40.8425, -73.9305], [40.832, -73.9345], [40.8195, -73.9335], [40.8065, -73.933], [40.802, -73.929], [40.795, -73.93], [40.7885, -73.9375], [40.7835, -73.943], [40.7765, -73.9425], [40.7705, -73.948], [40.758, -73.958], [40.7485, -73.968], [40.7435, -73.971], [40.7365, -73.9745], [40.728, -73.9715], [40.719, -73.9735], [40.71, -73.978], [40.7095, -73.99], [40.707, -73.9985], [40.705, -74.002], [40.701, -74.011]].map((q) => graad(...q));
const NJ = [[40.66, -74.07], [40.7, -74.036], [40.735, -74.0275], [40.76, -74.021], [40.8, -73.99], [40.85, -73.958], [40.9, -73.93], [40.95, -73.9]].map((q) => graad(...q));
const BQ = [[40.66, -74.02], [40.677, -74.018], [40.6985, -74.0005], [40.7035, -73.9955], [40.7052, -73.976], [40.715, -73.9685], [40.73, -73.9615], [40.745, -73.958], [40.757, -73.949], [40.775, -73.936], [40.781, -73.921], [40.8, -73.917], [40.809, -73.927], [40.82, -73.929], [40.833, -73.9285], [40.843, -73.926], [40.862, -73.914], [40.8755, -73.905], [40.8815, -73.9235], [40.92, -73.909], [40.95, -73.895]].map((q) => graad(...q));
export const STRAAT = (n) => (n - 34) * 81.6; // u van een straatnummer
export const LAAN = { 8: 0, 9: 274, 10: 548, 11: 822, 12: 1085 }; // v van een avenue
const kust = (u) => { for (let i = 1; i < WEST.length; i++) if (u <= WEST[i][0]) return lerp(WEST[i - 1][1], WEST[i][1], (u - WEST[i - 1][0]) / (WEST[i][0] - WEST[i - 1][0])); return WEST.at(-1)[1]; };
export const U59 = STRAAT(59);
const GR = [[[0, -120], [0, kust(0)]], [[U59, -120], [U59, kust(U59)]], [[0, 0], [U59, 0]], Array.from({ length: 9 }, (_, i) => [(U59 * i) / 8, kust((U59 * i) / 8)])].map((l, i) => (i < 2 ? [[l[0][0], 0], l[1]] : l)); // 34th, 59th, Eighth Avenue, Hudson
// Standaard uitsneden [u, v, schaal in beeldpunten per meter]
export const ZICHT = { eiland: [4600, -350, 0.0775], wijk: [1020, 690, 0.55], straat: [1020, 548, 1.5] };
export const zichtMix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * (b[2] / a[2]) ** k];
// zicht: [u, v, schaal]; uitrol 0..1 (van links naar rechts, alleen zinvol bij 'eiland'); grens: [34th, 59th, Eighth, Hudson] elk 0..1
// huizen 0..1: klappen om de beurt omhoog; namen: 0..1 straatnamen; naam: svg midden op de wijk (zie kaartnaam), vul 0..1: rode gloed over de wijk
// geeft achter, xy(u, v) → beeldpunt en punt(i, k) → plek van de potloodpunt op grenslijn i
export function decorE({ zicht = ZICHT.wijk, uitrol = 1, grens = [0, 0, 0, 0], huizen = 0, namen = 1, vul = 0, lampjes = null, t = 0 } = {}) {
  const [u0, v0, S] = zicht, xy = (u, v) => [960 + (u - u0) * S, 500 - (v - v0) * S], vlak = (l) => l.map(([u, v]) => xy(u, v)), dicht = clamp((S - 0.14) / 0.3), ver = 1 - clamp((S - 0.1) / 0.12);
  const land = '#ecd9a6', landS = '#c9ad74', water = '#4f8f9e', waterL = '#79b0b4', papier = '#e6d2a0';
  const langs = (i, k) => { const l = GR[i], L = l.slice(1).map((q, j) => Math.hypot(q[0] - l[j][0], q[1] - l[j][1])), tot = L.reduce((a, b) => a + b, 0); let d = clamp(k) * tot; const uit = [l[0]]; for (let j = 0; j < L.length; j++) { if (d <= L[j]) { const r = d / L[j]; uit.push([lerp(l[j][0], l[j + 1][0], r), lerp(l[j][1], l[j + 1][1], r)]); break; } uit.push(l[j + 1]); d -= L[j]; } return uit; };
  // rand van het papier in kaartmeters
  const [x0, y0] = xy(-7400, 4700), [x1, y1] = xy(16600, -5400), xr = lerp(x0 + 60, x1, uitrol);
  let K = rect(x0, y0, x1 - x0, y1 - y0, water);
  for (let i = 0; i < 26; i++) { const [a, b] = xy(-7800 + rnd(i * 3) * 22000, (i % 2 ? 1500 + rnd(i * 5) * 2600 : -2600 - rnd(i * 5) * 2200)); if (S < 0.3) K += line([[a, b], [a + 22, b - 7], [a + 44, b], [a + 66, b - 7]], 4, waterL); }
  if (dicht > 0) for (let i = 0; i < 16; i++) { const [a, b] = xy(-500 + i * 210 + rnd(i) * 90, i % 2 ? 1530 + rnd(i * 7) * 200 : 1330); if (i % 2 || i < 3 || i > 9) K += g(line([[0, 0], [26, -9], [52, 0], [78, -9]], 5, waterL), { x: a, y: b, op: dicht }); }
  // New Jersey en de overkant
  K += p(vlak([[-9000, 5400], ...NJ, [18500, 5400]]), landS, 5) + p(vlak([[-9000, -7000], ...BQ, [18500, -7000]]), landS, 5);
  const eiland = [...WEST, ...OOST]; K += f(vlak(eiland).map(([a, b]) => [a + 7, b + 9]), INK, 0.3) + p(vlak(eiland), land, 6);
  // raster van straten en avenues, geknipt op het eiland
  let R = f(vlak([[U59, 0], [U59, -880], [STRAAT(110), -880], [STRAAT(110), 0]]), '#8fae6a');
  if (S < 0.35) for (let v = -2400; v < 1400; v += 274) R += line(vlak([[-1700, v], [9500, v]]), 2.2, landS); if (S < 0.35) for (let n = 14; n < 150; n += 6) R += line(vlak([[STRAAT(n), -2600], [STRAAT(n), 1500]]), 1.6, landS);
  if (dicht > 0) { let d = ''; for (let n = 24; n <= 70; n++) for (const [a, b] of [[8, 9], [9, 10], [10, 11], [11, 12]]) { const v1 = LAAN[a] + 15, v2 = LAAN[b] - 15; d += f(vlak([[STRAAT(n) + 9, v1], [STRAAT(n + 1) - 9, v1], [STRAAT(n + 1) - 9, v2], [STRAAT(n) + 9, v2]]), rnd(n * 9 + a) > 0.5 ? '#dcc088' : '#d3b47a'); } for (let n = 24; n <= 58; n++) for (let k = 0; k < 3; k++) d += f(vlak([[STRAAT(n) + 9, -15 - k * 274], [STRAAT(n + 1) - 9, -15 - k * 274], [STRAAT(n + 1) - 9, -259 - k * 274], [STRAAT(n) + 9, -259 - k * 274]]), '#dfc896'); R += `<g opacity="${dicht.toFixed(2)}">${d}</g>`; }
  R += line(vlak([[STRAAT(23), -830], [0, -560], [STRAAT(42), -290], [U59, 0], [STRAAT(72), 548], [STRAAT(100), 560]]), Math.max(3, 11 * S ** 0.6), '#f4e6bd');
  K += uitsnede(vlak(eiland), R);
  if (dicht > 0) { let pier = ''; for (let n = 35; n <= 57; n += 2) if (n !== 43) { const u = STRAAT(n), v = kust(u); pier += p(vlak([[u - 16, v - 20], [u + 16, v - 20], [u + 16, v + 190], [u - 16, v + 190]]), '#b08a58', 4); } K += `<g opacity="${dicht.toFixed(2)}">${pier}</g>`; }
  if (vul) K += f(vlak([[0, 0], ...GR[3], [U59, 0]]), KW.rood, 0.3 * vul);
  K += f(vlak([[3300, 4700], [3420, 4700], [3420, -5300], [3300, -5300]]), INK, 0.06) + f(vlak([[-2500, 4700], [-2400, 4700], [-2400, -5300], [-2500, -5300]]), INK, 0.06) + f(vlak([[9000, 4700], [9100, 4700], [9100, -5300], [9000, -5300]]), INK, 0.06);
  // namen
  const T = (s, u, v, m, c, ex = {}) => { const [a, b] = xy(u, v); return text(s, a, b, m, { fill: c, sw: 0, ls: m * 0.16, ...ex }); };
  if (ver > 0) K += `<g opacity="${ver.toFixed(2)}">${T('MANHATTAN', 3900, -1720, 58, '#6d4a2c', { ls: 16 }) + T('HUDSON RIVER', 1500, 1620, 40, '#e4efdf', { ls: 14 }) + T('NEW JERSEY', 4600, 3500, 50, '#7a5c34', { ls: 16 }) + T('CENTRAL PARK', 4100, -560, 22, '#3f5f34', { ls: 2 }) + T('BROOKLYN', -3300, -4600, 44, '#7a5c34', { ls: 12 }) + T('QUEENS', 4300, -4200, 44, '#7a5c34', { ls: 12 }) + T('THE BRONX', 13200, -2900, 44, '#7a5c34', { ls: 8 })}</g>`;
  if (S > 0.36 && namen > 0) K += `<g opacity="${(clamp((S - 0.36) / 0.12) * namen).toFixed(2)}">${T('HUDSON RIVER', 1020, 1430, 62, '#dff0e4', { ls: 22 })}</g>`;
  const rood = (i) => (grens[i] > 0 ? line(vlak(langs(i, grens[i])), 15, KW.roodS) + line(vlak(langs(i, grens[i])).map(([a, b]) => [a - 1.5, b - 2]), 9, '#f0424c') : ''); K += [0, 1, 2, 3].map(rood).join('');
  // uitklaphuizen: van de Hudson naar Eighth Avenue, dus van achter naar voren
  if (huizen > 0 && dicht > 0) { let H = ''; for (const [r, v] of [[3, 850], [2, 590], [1, 320], [0, 50]]) for (let i = 0; i < 10; i++) { const k0 = clamp(huizen * 2.2 - 0.035 * i - (3 - r) * 0.22 - rnd(r * 11 + i) * 0.12), k = k0 <= 0 ? 0 : Math.min(1.12, backOut(clamp(k0 * 1.6))), [a, b] = xy(118 + i * 200 + (r % 2) * 20 + rnd(i + r * 5) * 26, v); if (k > 0.01) H += uitklaphuis({ k, i: i + r * 10, s: S / 0.55 * 0.82, lamp: lampjes?.(i, r) ?? 0, x: a, y: b }); } K += H; }
  if (namen > 0) { const bord = (s, u, v, i, dx, dy, r = 0) => { const [a, b] = xy(u, v), k = easeOut(clamp(grens[i] * 2.5)) * namen; return k > 0 && dicht > 0.4 ? g(g(straatbord(s), { s: 0.92 * k }), { x: a + dx, y: b + dy, r }) : ''; }; K += bord('34TH ST', 0, 548, 0, -112, 0) + bord('59TH ST', U59, 548, 1, 112, 0) + bord('8TH AVE', 1020, 0, 2, 0, 32); }
  // alles knippen op het uitgerolde deel, met de rol ernaast
  let s = rect(-400, -400, 2720, 1700, 'url(#wTafel)') + Array.from({ length: 9 }, (_, i) => line([[-300, -60 + i * 150], [2300, -60 + i * 150]], 6, '#1a1018')).join('');
  if (uitrol > 0) { const bov = y0 - 0, bin = uitrol < 1 ? xr : x1; s += f([[x0 + 22, bov + 26], [bin + 20, bov + 26], [bin + 20, y1 + 26], [x0 + 22, y1 + 26]], '#07060c', 0.5) + (x0 < -40 && bin > 1960 && bov < -40 && y1 > 1120 ? K : ((X0, Y0, X1, Y1) => uitsnede([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], K))(Math.max(-150, x0), Math.max(-150, bov), Math.min(2070, bin), Math.min(1230, y1))) + `<rect x="${x0.toFixed(1)}" y="${bov.toFixed(1)}" width="${(bin - x0).toFixed(1)}" height="${(y1 - bov).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="8"/>` + `<rect x="${(x0 + 16).toFixed(1)}" y="${(bov + 16).toFixed(1)}" width="${(Math.max(1, bin - x0 - 32)).toFixed(1)}" height="${(y1 - bov - 32).toFixed(1)}" fill="none" stroke="${papier}" stroke-width="9"/>`;
    if (uitrol < 1) { const R2 = lerp(74, 26, uitrol); s += p([[xr - R2 * 0.3, bov - 8], [xr + R2 * 1.7, bov - 8], [xr + R2 * 1.7, y1 + 8], [xr - R2 * 0.3, y1 + 8]], '#dcc491', 8) + f([[xr + R2 * 0.7, bov - 4], [xr + R2 * 1.6, bov - 4], [xr + R2 * 1.6, y1 + 4], [xr + R2 * 0.7, y1 + 4]], '#a5874e') + line([[xr + R2 * 0.1, bov], [xr + R2 * 0.1, y1]], 6, '#f8ecc6') + [bov - 8, y1 + 8].map((y) => p(veelhoek(xr + R2 * 0.7, y, R2, 14, 0, R2 * 0.34), '#c3a868', 7) + ell(xr + R2 * 0.7, y, R2 * 0.5, R2 * 0.16, '#6d5530', 4)).join(''); } }
  return { achter: s, xy, punt: (i, k) => xy(...langs(i, k).at(-1)) };
}
// Kompas: N wijst naar rechtsboven, want de kaart ligt op zijn kant. Oorsprong midden
export const kompas = () => p(veelhoek(0, 0, 62, 16, 0.5), '#ecd9a6', 6) + g(p([[0, -50], [13, 0], [-13, 0]], KW.rood, 4) + p([[0, 50], [13, 0], [-13, 0]], '#4a3a30', 4) , { r: 61 }) + text('N', 88, -36, 52, { sw: 11 }) + ell(0, 0, 7, 7, KW.goud, 4);
// Papieren huurkazerne die uit de kaart omhoog klapt. k 0..1(,1). 110 breed, 150 hoog bij s 1. lamp: 0 uit, 1 geel, 2 rood
export function uitklaphuis({ k = 1, i = 0, s = 1, x = 0, y = 0, lamp = 0 } = {}) {
  const [c, cs] = [['#b0553f', '#7a3230'], ['#c98a52', '#8a5436'], ['#8f4a58', '#5e2a3c'], ['#5f8a86', '#35595a'], ['#d0a860', '#93703a']][i % 5], h = 108 + rnd(i * 3) * 52, b = 46 + rnd(i * 7) * 12, v = Math.round(h / 40), geel = '#ffdc7a';
  const w = Array.from({ length: v }, (_, r) => [-0.56, 0, 0.56].map((q, j) => { const L = lamp && r === 1 && j === 1; return f(q4(q * b - 7, -h + 18 + r * 36, 14, 21), L ? (lamp === 2 ? '#ff4a3c' : geel) : rnd(i * 13 + r * 3 + j) > 0.8 ? geel : '#2c2438'); }).join('')).join('');
  const huis = p([[-b, 0], [-b, -h], [b, -h], [b, 0]], c, 5) + f([[b * 0.5, -h + 3], [b - 3, -h + 3], [b - 3, -3], [b * 0.36, -3]], cs) + w + p([[-b - 7, -h - 12], [b + 7, -h - 12], [b + 2, -h + 6], [-b - 2, -h + 6]], '#ecd9a6', 4);
  return g(f([[-b, 2], [b, 2], [b + 46 * Math.min(1, k), 28], [-b + 46 * Math.min(1, k), 28]], INK, 0.32) + p([[-b - 6, -3], [b + 6, -3], [b + 10, 12], [-b - 10, 12]], '#f4e6bd', 4) + g(huis, { sy: Math.max(0.02, k) }), { x, y, s });
}
// Naamstrook op de kaart: HELL'S KITCHEN, en daaroverheen het strookje CLINTON. Oorsprong midden; k 0..1 plakt op
export const kaartnaam = (tekst, { k = 1, kleur = 'rood', r = -2 } = {}) => { const b = tekst.length * 27 + 44, [c, s, t] = kleur === 'rood' ? ['#a82434', '#641226', '#fff0d0'] : ['#f4ead2', '#cbb88e', '#24466a']; return k <= 0 ? '' : g(f([[-b + 8, -50], [b + 10, -50], [b + 10, 66], [-b + 8, 66]], INK, 0.35) + p([[-b, -58], [b, -58], [b - 14, 0], [b, 58], [-b, 58], [-b + 14, 0]], c, 7) + f([[b * 0.5, -54], [b - 6, -54], [b - 18, 0], [b - 6, 54], [b * 0.38, 54]], s) + text(tekst, 0, 33, 90, { fill: t, sw: 0, ls: 5 }), { r, s: lerp(1.5, 1, easeOut(clamp(k))), op: clamp(k * 3) }); };
