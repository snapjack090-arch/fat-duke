// De zes locaties voor de video over Vrain-Lucas, ontworpen voor 1920x1080 met marge (x -200..2120, y -120..1200) voor camerabeweging.
// Elke locatie geeft lagen terug: { achter, meubel, voor }. Teken: achter, dan personages, dan meubel (tafel of bank), dan voorwerpen, dan voor.
import { p, f, o, line, ell, rect, g, text, lerp, clamp, INK } from './teken.mjs';
import { grad, zon } from './decors.mjs';
import { brief, prijskaartje, stapel, boekrug, kaars, inktpot, bordje, GOUD, GOUD_S } from './vrain-voorwerpen.mjs';

const rad = (id, c, o0, r = 0.5) => `<radialGradient id="${id}" cx="0.5" cy="0.5" r="${r}"><stop offset="0" stop-color="${c}" stop-opacity="${o0}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
// Zet dit in kader(inhoud, DEFS_VRAIN, FORMAAT)
export const DEFS_VRAIN =
  grad('vA', [[0, '#1d1440'], [0.3, '#7a2f55'], [0.5, '#e07a3c'], [0.62, '#ffd07a'], [1, '#ffd07a']]) +
  grad('vB', [[0, '#0f0c18'], [1, '#3a2632']]) + grad('vNacht', [[0, '#0a1430'], [1, '#2b4a78']]) +
  grad('vC', [[0, '#0d1f2b'], [1, '#1f4350']]) + grad('vCnacht', [[0, '#05070f'], [1, '#0f1826']]) + grad('vCleeg', [[0, '#3b5358'], [1, '#7c8c85']]) +
  grad('vD', [[0, '#3a1f22'], [1, '#8a5134']]) + grad('vDavond', [[0, '#080a1c'], [1, '#232a52']]) +
  grad('vE', [[0, '#0c1412'], [1, '#26352f']]) + grad('vF', [[0, '#5a3a2c'], [1, '#a8713f']]) +
  grad('vDag', [[0, '#3d7f9c'], [1, '#f6dfa6']]) + grad('vParijs', [[0, '#1f3f66'], [0.55, '#c9785a'], [1, '#ffd58c']]) +
  rad('gloed', '#ffb04a', 0.55) + rad('gloedKoud', '#a9d2ff', 0.4) +
  '<radialGradient id="vignet" cx="0.5" cy="0.48" r="0.78"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.7"/></radialGradient>';
export const VIGNET = rect(0, 0, 1920, 1080, 'url(#vignet)');
// Zachte lichtkring rond kaars of lamp
export const gloed = (x, y, r, koud = false, op = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="url(#${koud ? 'gloedKoud' : 'gloed'})" fill-opacity="${op}"/>`;
const vul = (id) => rect(-400, -300, 2720, 1700, `url(#${id})`);
const rnd = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };
const blok = (x, y, b, h, c, sw = 6) => p([[x, y], [x + b, y], [x + b, y + h], [x, y + h]], c, sw);
const vlak = (x, y, b, h, c, op = 1) => rect(x, y, b, h, c, op);

const BOEK = { warm: ['#8d3a34', '#3f5a4a', '#b5803a', '#3f4c78', '#6a3d5a', '#a08a5a'], koud: ['#4a2f3c', '#24434a', '#6b5638', '#27365a', '#3c2c4c', '#54604a'], bleek: ['#a5685a', '#6d8272', '#c7a068', '#6c7694', '#8c6a80', '#b5a684'] };
// Rij boeken op een plank; y is de plank. vol 0..1: hoeveel er nog staat
export function boekenrij(x, y, b, { zaad = 1, h = 110, palet = 'warm', vol = 1 } = {}) {
  let s = '';
  for (let i = 0, q = x; q < x + b - 18; i++) {
    const w = 18 + rnd(zaad * 13 + i) * 20, hh = h * (0.7 + rnd(zaad * 29 + i) * 0.28), c = BOEK[palet][Math.floor(rnd(zaad * 41 + i) * 6)];
    if (q + w > x + b) break;
    if (rnd(zaad * 5 + i) < vol) s += p([[q, y], [q, y - hh], [q + w, y - hh], [q + w, y]], c, 3) + vlak(q + w * 0.62, y - hh + 2, w * 0.34, hh - 3, INK, 0.35) + (i % 3 ? vlak(q + 2, y - hh * 0.8, w - 4, 5, GOUD, 0.75) : '');
    q += w + (rnd(zaad * 3 + i) > 0.86 ? 14 : 1);
  }
  return s;
}
// Boekenkast. x,y = linksboven; n planken
export function kast(x, y, b, h, n, { palet = 'warm', c = '#5e3a24', cs = '#331d12', binnen = '#1c100c', zaad = 1, vol = 1 } = {}) {
  let s = blok(x, y, b, h, c, 7) + vlak(x + 20, y + 20, b - 40, h - 36, binnen);
  const st = (h - 40) / n;
  for (let i = 0; i < n; i++) s += boekenrij(x + 24, y + 20 + st * (i + 1) - 14, b - 48, { zaad: zaad * 7 + i, h: st - 26, palet, vol }) + vlak(x + 18, y + 20 + st * (i + 1) - 14, b - 36, 14, c) + line([[x + 18, y + 20 + st * (i + 1) - 14], [x + b - 18, y + 20 + st * (i + 1) - 14]], 4) + line([[x + 18, y + 20 + st * (i + 1)], [x + b - 18, y + 20 + st * (i + 1)]], 4);
  return s + vlak(x + b - 20, y + 3, 17, h - 6, cs) + p([[x - 16, y - 26], [x + b + 16, y - 26], [x + b + 6, y + 6], [x - 6, y + 6]], c, 6) + f([[x + b * 0.6, y - 23], [x + b + 12, y - 23], [x + b + 4, y + 3], [x + b * 0.56, y + 3]], cs);
}
// Vloer met planken die naar het midden wijken
function planken(y, a, b, sw = 4) {
  let s = f([[-400, y], [2320, y], [2320, 1400], [-400, 1400]], a);
  for (let i = -9; i <= 9; i++) s += line([[960 + i * 130, y], [960 + i * 330, 1400]], sw, b);
  return s + line([[-400, y], [2320, y]], 7);
}
const lichtbaan = (pt, c, op) => f(pt, c, op);

// ---------- A: het schrijfvertrek van Cleopatra ----------
function zuil(x, s = 1, donker = false) {
  const [a, b, c] = donker ? ['#5c2f42', '#2d1530', '#7f4a4c'] : ['#c98350', '#6e3540', '#f0b56a'];
  const v = [[-62, 760], [-54, -30], [54, -30], [62, 760]];
  return g(f(v, a) + f([[14, -30], [54, -30], [62, 760], [18, 760]], b) + f([[-46, -26], [-30, -26], [-36, 756], [-54, 756]], c) + o(v, 7) +
    p([[-54, -30], [-104, -180], [104, -180], [54, -30]], a, 7) + f([[16, -33], [40, -177], [101, -177], [52, -33]], b) + [-60, -20, 20, 60].map((q) => line([[q * 0.7, -34], [q * 1.35, -176]], 5)).join('') + blok(-84, -214, 168, 34, c, 6) +
    [[-24, '#2a9a94'], [6, '#c23a32'], [36, GOUD]].map(([y, k]) => blok(-57, y, 114, 26, k, 5) + vlak(16, y + 3, 38, 20, INK, 0.35)).join('') + blok(-84, 740, 168, 50, a, 7) + vlak(20, 743, 60, 44, b), { x, y: 170, s });
}
export function decorA({ t = 0 } = {}) {
  let golf = '';
  for (let i = 0; i < 7; i++) golf += line([[1120 + (i % 3) * 60 - i * 16, 622 + i * 20], [1540 - (i % 2) * 90 + i * 18, 622 + i * 20]], 5, '#ffe2a0');
  const toren = (c) => f([[-70, 0], [-58, -120], [58, -120], [70, 0]], c) + f([[-40, -120], [-32, -210], [32, -210], [40, -120]], c) + f([[-20, -210], [-16, -262], [16, -262], [20, -210]], c) + f([[-28, -262], [0, -300], [28, -262]], c);
  const achter = vul('vA') + zon(1330, 560, 118, '#fff0b8', '#ffd98a', t * 1.5) + f([[-400, 606], [2320, 606], [2320, 900], [-400, 900]], '#8a3f50') + f([[-400, 690], [2320, 660], [2320, 900], [-400, 900]], '#5d2948') + golf +
    f([[420, 612], [600, 590], [1000, 584], [1190, 610]], '#4a2142') + g(toren('#4a2142') + f([[-90, -272], [-20, -284], [-20, -272]], '#ffe38a', 0.7) + ell(0, -272, 10, 10, '#ffe38a'), { x: 1050, y: 594 }) +
    [0, 1, 2].map((i) => f([[620 + i * 34, 598], [620 + i * 34, 570 - i * 6], [646 + i * 34, 570 - i * 6], [646 + i * 34, 598]], '#4a2142')).join('') +
    // balustrade
    blok(-400, 700, 2720, 26, '#b36a48', 6) + Array.from({ length: 22 }, (_, i) => p([[-380 + i * 124, 726], [-340 + i * 124, 726], [-350 + i * 124, 760], [-336 + i * 124, 800], [-384 + i * 124, 800], [-370 + i * 124, 760]], '#8a4a42', 5)).join('') +
    f([[-400, 800], [2320, 800], [2320, 1400], [-400, 1400]], '#7a4038') + [860, 950, 1070].map((y) => line([[-400, y], [2320, y]], 5, '#4d2430')).join('') + [-6, -4, -2, 0, 2, 4, 6].map((i) => line([[960 + i * 150, 800], [960 + i * 380, 1400]], 5, '#4d2430')).join('') + line([[-400, 800], [2320, 800]], 7) +
    // bovenbalk
    blok(-400, -300, 2720, 262, '#a3604a', 7) + vlak(-400, -96, 2720, 52, '#5c2f42') + Array.from({ length: 34 }, (_, i) => f([[-380 + i * 80, -90], [-340 + i * 80, -90], [-360 + i * 80, -52]], i % 2 ? '#2a9a94' : GOUD)).join('') + line([[-400, -38], [2320, -38]], 7) +
    zuil(500, 1.02, true) + zuil(1560, 1.02, true) + zuil(140, 1.08) + zuil(1850, 1.08);
  const voor = p([[-400, -300], [-60, -300], [30, 300], [-40, 900], [-10, 1400], [-400, 1400]], '#3a1530', 7) + f([[-170, -300], [-110, -300], [-40, 320], [-100, 920], [-70, 1400], [-130, 1400], [-150, 900], [-100, 300]], '#5c2342');
  return { achter, meubel: tafelA(), voor };
}
// Schrijftafel van Cleopatra: blad op y = 790, van x tot x + b
export function tafelA(x = 420, b = 1080) {
  const e = x + b;
  return p([[x + 30, 838], [e - 30, 838], [e - 54, 1300], [x + 54, 1300]], '#7a3a34', 7) + f([[x + b * 0.62, 841], [e - 33, 841], [e - 56, 1300], [x + b * 0.56, 1300]], '#431c28') + Array.from({ length: Math.floor((b - 110) / 78) }, (_, i) => p([[x + 60 + i * 78, 862], [x + 118 + i * 78, 862], [x + 89 + i * 78, 914]], i % 3 === 0 ? '#c23a32' : i % 3 === 1 ? '#2a9a94' : GOUD, 4)).join('') +
    p([[x + 24, 780], [e - 24, 780], [e, 812], [x, 812]], '#e0a05a', 6) + blok(x, 812, b, 34, '#b36a3c', 6) + vlak(x + b * 0.6, 815, b * 0.4 - 3, 28, '#743f2c');
}
// Grafsteen of open graf voor Lazarus. Oorsprong midden onder. steen 0..1: hoe ver de steen opzij staat
export const graf = (steen = 1) => p([[-230, 0], [-220, -250], [-150, -350], [150, -350], [220, -250], [230, 0]], '#8a6a68', 7) + f([[70, -347], [150, -347], [217, -249], [227, -3], [130, -3], [140, -230]], '#4d3540') + p([[-130, 0], [-126, -190], [-70, -262], [70, -262], [126, -190], [130, 0]], '#160b14', 7) +
  g(p([[-120, 0], [-160, -90], [-126, -210], [-30, -260], [80, -236], [150, -140], [134, -30], [90, 0]], '#a5857c', 7) + f([[80, -236], [150, -140], [134, -30], [90, 0], [20, 0], [70, -110]], '#5f4550') + line([[-70, -160], [-20, -190]], 6, '#c9aa9a'), { x: steen * 270, r: 0 });

// ---------- B: de zolder ----------
export function decorB({ t = 0, kaarsAan = true, deurlicht = 0, klachten = false } = {}) {
  let st = '';
  for (let i = 0; i < 13; i++) st += line([[-400 + i * 220, -300], [-400 + i * 220, 830]], 5, '#120d18');
  const dak = '#1c1420', balk = '#5a3a2a', balkS = '#2e1a18';
  const raam = ell(1010, 330, 168, 168, balk, 8) + ell(1010, 330, 140, 140, 'url(#vNacht)', 6) +
    `<clipPath id="rondraam"><circle cx="1010" cy="330" r="137"/></clipPath><g clip-path="url(#rondraam)">${ell(1070, 270, 34, 34, '#f4ead2')}${f([[860, 480], [860, 392], [900, 360], [940, 392], [940, 380], [990, 380], [990, 340], [1006, 340], [1006, 380], [1040, 380], [1070, 352], [1100, 380], [1160, 380], [1160, 480]], '#0b1022')}${[[905, 410], [960, 404], [1080, 402], [1115, 412]].map(([x, y]) => vlak(x, y, 14, 20, '#ffb35c')).join('')}</g>` + line([[1010, 190], [1010, 470]], 11, balkS) + line([[870, 330], [1150, 330]], 11, balkS);
  const deur = blok(1500, 330, 310, 500, '#3a2420', 8) + blok(1526, 356, 258, 474, '#6b4228', 6) + [0, 1, 2].map((i) => line([[1590 + i * 64, 358], [1590 + i * 64, 828]], 5)).join('') + blok(1526, 440, 258, 38, '#4a2a1c', 5) + blok(1526, 700, 258, 38, '#4a2a1c', 5) + ell(1756, 600, 12, 12, GOUD, 5) +
    (deurlicht ? vlak(1528, 816, 254, 14, '#ffd98a', deurlicht) + f([[1528, 832], [1782, 832], [1860, 1010], [1380, 1010]], '#ffd98a', 0.4 * deurlicht) : '') + (klachten ? g(bordje(), { x: 1655, y: 370 }) : '');
  const plank = (x, y, b) => blok(x, y, b, 18, balk, 5) + p([[x + 30, y + 18], [x + 50, y + 18], [x + 30, y + 50]], balkS, 4) + p([[x + b - 30, y + 18], [x + b - 50, y + 18], [x + b - 30, y + 50]], balkS, 4);
  const achter = vul('vB') + st + raam + plank(300, 470, 380) + boekenrij(320, 470, 170, { zaad: 4, h: 92, palet: 'koud' }) + g(inktpot(), { x: 540, y: 470, s: 0.9 }) + g(inktpot(), { x: 620, y: 470, s: 0.9 }) + deur + planken(830, '#33201f', '#1a0f14') +
    // schuine dakbalken
    f([[-400, -300], [620, -300], [-30, 560], [-400, 1050]], dak) + p([[560, -300], [660, -300], [10, 560], [-400, 1090], [-400, 960], [-80, 520]], balk, 7) + f([[620, -300], [657, -300], [8, 558], [-400, 1086], [-400, 1046], [-30, 550]], balkS) +
    f([[1500, -300], [2320, -300], [2320, 1050], [2100, 760]], dak) + p([[1440, -300], [1540, -300], [2180, 760], [2320, 960], [2320, 1090], [2080, 760]], balk, 7) + f([[1440, -300], [1470, -300], [2110, 760], [2320, 1060], [2320, 1090], [2080, 760]], balkS) + blok(-400, 60, 2720, 62, balk, 7) + vlak(-400, 94, 2720, 25, balkS) +
    // kist met papier
    g(stapel(130, { zaad: 9, b: 150 }), { x: 1390, y: 868 }) + blok(1290, 800, 200, 120, '#5e3a24', 6) + line([[1290, 840], [1490, 840]], 5) + line([[1290, 880], [1490, 880]], 5) + vlak(1420, 803, 67, 114, INK, 0.35) +
    (kaarsAan ? gloed(1120, 640, 640 + Math.sin(t * 9) * 12) : '');
  const meubel = tafelB();
  return { achter, meubel, voor: '' };
}
// Werktafel van Vrain-Lucas: blad op y = 800. Zet kaars, inktpot en woordenboek op y = 806
export function tafelB(x = 260, b = 960) {
  const e = x + b;
  return p([[x + 40, 850], [x + 100, 850], [x + 84, 1300], [x + 44, 1300]], '#4a2a1c', 6) + p([[e - 40, 850], [e - 100, 850], [e - 84, 1300], [e - 44, 1300]], '#2e1a18', 6) + blok(x + 60, 846, b - 120, 70, '#6b4228', 6) + vlak(x + b * 0.6, 849, b * 0.4 - 63, 64, '#3a2420') + blok(x + b * 0.4, 858, 190, 46, '#7d4f30', 5) + ell(x + b * 0.4 + 95, 881, 9, 9, GOUD, 4) +
    p([[x + 28, 786], [e - 28, 786], [e, 822], [x, 822]], '#a5713f', 6) + blok(x, 822, b, 28, '#7d4f30', 6) + vlak(x + b * 0.62, 825, b * 0.38 - 3, 22, '#4a2a1c') + f([[x + 130, 800], [x + 180, 794], [x + 214, 804], [x + 160, 812]], '#1d2350') + f([[e - 220, 806], [e - 190, 800], [e - 176, 808], [e - 200, 814]], '#1d2350');
}
// Waslijn met brieven. brieven: [{ naam, kaartje, tekst, op }] ; op 0..1 laat een brief of kaartje verschijnen (schaal). Geeft svg
export function waslijn({ x0 = 60, y0 = 240, x1 = 1480, y1 = 220, zak = 60, t = 0, s = 0.9, brieven = ['GALILEO', 'PASCAL', 'CLEOPATRA', 'LAZARUS'].map((naam) => ({ naam })) } = {}) {
  const P = (k) => [lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(k * Math.PI) * zak];
  return line(Array.from({ length: 21 }, (_, i) => P(i / 20)), 6, INK) + line(Array.from({ length: 21 }, (_, i) => P(i / 20)), 3, '#d9c391') + brieven.map((q, i) => {
    const [x, y] = P(q.k ?? (i + 0.7) / (brieven.length + 0.4)), z = Math.sin(t * 1.7 + i * 1.3) * 2.2, op = q.op ?? 1;
    return op <= 0 ? '' : g(g(brief({ naam: q.naam, zaad: i + 2, vol: q.vol ?? 1 }), { y: 118 }) + [-44, 44].map((u) => p([[u - 7, -14], [u + 7, -14], [u + 6, 24], [u - 6, 24]], '#c98f4c', 4)).join('') + (q.kaartje ? g(prijskaartje({ tekst: q.tekst ?? '5 FR.', zwaai: z * 3 + (q.zwaai ?? 0), touw: 24 }), { x: 0, y: 218, s: 0.9 * (q.kaartje === true ? 1 : q.kaartje) }) : ''), { x, y, r: z, s: s * op });
  }).join('');
}

// ---------- C: de studeerkamer van Chasles ----------
// Boogvenster; buiten: 'nacht', 'dag' of eigen svg. Oorsprong midden onder, 320 breed, 520 hoog
export function boograam({ buiten = 'nacht', lijst = '#7a5030', lijstS = '#40261a' } = {}) {
  const v = (d) => [[-160 + d, 0 - d], [-160 + d, -360], [-120 + d * 0.8, -460 + d * 0.5], [-50, -520 + d], [50, -520 + d], [120 - d * 0.8, -460 + d * 0.5], [160 - d, -360], [160 - d, 0 - d]];
  const lucht = buiten === 'dag' ? 'url(#vDag)' : buiten === 'avond' ? 'url(#vParijs)' : 'url(#vNacht)';
  const huis = buiten === 'nacht' ? ['#0b1022', '#ffb35c'] : buiten === 'avond' ? ['#5a3350', '#ffe38a'] : ['#6f7f86', '#f6efdf'];
  return p(v(-26), lijst, 8) + f([[60, -546], [146, -476], [186, -360], [186, 23], [130, 23], [130, -360]], lijstS) + p(v(0), lucht, 6) + f([[-140, -4], [-140, -130], [-90, -170], [-40, -130], [-40, -110], [30, -110], [30, -180], [50, -180], [50, -150], [90, -190], [140, -150], [140, -4]], huis[0]) + [[-110, -110], [-70, -80], [0, -80], [70, -120], [105, -80]].map(([x, y]) => vlak(x, y, 14, 20, huis[1])).join('') +
    line([[0, -2], [0, -518]], 12, lijst) + line([[-158, -180], [158, -180]], 12, lijst) + line([[-158, -360], [158, -360]], 12, lijst) + o(v(0), 7) + p([[-200, 26], [200, 26], [186, 54], [-186, 54]], lijst, 6);
}
// hoogte 0..1: stapels brieven groeien; leeg: ontruimd met lichte plekken; donker 0..1: kamer in het donker
export function decorC({ hoogte = 0.2, leeg = false, donker = 0, buiten = 'nacht', portret = true, raam = true } = {}) {
  let s = vul(leeg ? 'vCleeg' : 'vC');
  const pan = leeg ? '#5e7472' : '#17333f', panL = leeg ? '#8a9b94' : '#2b5560';
  for (let i = 0; i < 9; i++) s += p([[-360 + i * 300, 560], [-100 + i * 300, 560], [-100 + i * 300, 760], [-360 + i * 300, 760]], pan, 5) + line([[-352 + i * 300, 752], [-352 + i * 300, 568], [-108 + i * 300, 568]], 4, panL);
  s += blok(-400, 520, 2720, 22, leeg ? '#8b7a62' : '#5e3a24', 6) + blok(-400, 790, 2720, 40, leeg ? '#7a6a54' : '#4a2c1e', 6) + blok(-400, -60, 2720, 44, leeg ? '#8b7a62' : '#5e3a24', 6);
  const pal = leeg ? 'bleek' : 'koud', K = leeg ? { c: '#8b6f52', cs: '#5d4835', binnen: '#4a3a30' } : { c: '#5e3a24', cs: '#331d12', binnen: '#160d10' };
  s += kast(-90, 60, 470, 770, 5, { palet: pal, vol: leeg ? 0.12 : 0.95, zaad: 2, ...K }) + kast(1640, 60, 470, 770, 5, { palet: pal, vol: leeg ? 0.08 : 0.95, zaad: 5, ...K });
  if (raam) s += g(boograam({ buiten: leeg ? 'dag' : buiten }), { x: 1290, y: 600, s: 0.98 });
  if (portret && !leeg) s += g(p([[-130, -160], [130, -160], [130, 160], [-130, 160]], GOUD, 7) + f([[60, -157], [127, -157], [127, 157], [-127, 157], [-100, 130], [100, 130]], GOUD_S) + p([[-104, -134], [104, -134], [104, 134], [-104, 134]], '#1b2a38', 5) + `<circle cx="0" cy="0" r="56" fill="none" stroke="#e8dcb8" stroke-width="5"/>` + line([[-88, -62], [74, -92], [90, 58], [-66, 96], [-88, -62]], 5, '#c98f3c') + line([[-88, -62], [90, 58]], 3, '#e8dcb8') + line([[74, -92], [-66, 96]], 3, '#e8dcb8') + [[-88, -62], [74, -92], [90, 58], [-66, 96]].map(([x, y]) => ell(x, y, 7, 7, '#c23a32', 3)).join(''), { x: 700, y: 300 });
  s += planken(830, leeg ? '#9a8468' : '#3a2620', leeg ? '#6e5c48' : '#1e1214');
  if (!leeg) s += p([[420, 900], [1500, 900], [1760, 1300], [160, 1300]], '#7a2f35', 6) + line([[470, 930], [1450, 930], [1650, 1260]], 6, GOUD_S) + line([[470, 930], [270, 1260]], 6, GOUD_S);
  if (leeg) {
    // lichte plekken waar portret en stapels waren
    s += f([[590, 150], [810, 150], [810, 460], [590, 460]], '#aebbb0') + line([[700, 130], [700, 146]], 7) + [[430, 380, 130], [585, 480, 120], [960, 520, 110], [1480, 420, 120]].map(([x, y, b]) => f([[x, y], [x + b, y + 6], [x + b, 786], [x, 786]], '#aebbb0', 0.75)).join('') +
      [[400, 190], [620, 170], [900, 230], [1240, 190], [1470, 160]].map(([x, b], i) => f([[x, 870 + (i % 2) * 60], [x + b, 870 + (i % 2) * 60], [x + b * 1.12, 920 + (i % 2) * 70], [x - b * 0.12, 920 + (i % 2) * 70]], '#c4ae8a')).join('') +
      f([[1150, 830], [1430, 830], [1130, 1300], [560, 1300]], '#ffeec0', 0.35) + f([[1140, 656], [1440, 656], [1430, 830], [1150, 830]], '#ffeec0', 0.16);
  } else {
    if (buiten === 'nacht') s += f([[1140, 656], [1440, 656], [1240, 1300], [500, 1300]], '#8fc0ff', 0.1);
    // stapels tegen de muur
    const H = clamp(hoogte, 0, 1);
    s += [[470, 0.9, 1], [640, 0.55, 2], [1010, 0.45, 3], [1190, 0.35, 6], [1560, 1, 4], [820, 0.35, 5], [1440, 0.65, 7]].map(([x, q, z]) => g(stapel(Math.max(0, (40 + 690 * H) * q * (H > 0.02 ? 1 : 0)), { zaad: z, b: 150 }), { x, y: 850 + (z % 3) * 12 })).join('');
  }
  if (donker) s += rect(-400, -300, 2720, 1700, '#03050c', 0.8 * donker);
  return { achter: s, meubel: leeg ? '' : tafelC() + (donker ? '' : ''), voor: leeg ? '' : stapelsVoor(hoogte) };
}
// Bureau van Chasles: blad op y = 800
export function tafelC(x = 470, b = 980) {
  const e = x + b;
  return blok(x + 30, 846, 280, 460, '#6b3f26', 7) + blok(e - 310, 846, 280, 460, '#4a2a1c', 7) + vlak(x + 310, 850, b - 620, 460, '#1c1014') + [0, 1].map((k) => [870, 970, 1070].map((y) => blok((k ? e - 290 : x + 50), y, 240, 80, k ? '#5a3422' : '#80502f', 5) + ell((k ? e - 170 : x + 170), y + 40, 10, 10, GOUD, 4)).join('')).join('') +
    p([[x + 28, 782], [e - 28, 782], [e, 820], [x, 820]], '#a86a3c', 6) + p([[x + 150, 789], [e - 150, 789], [e - 138, 812], [x + 138, 812]], '#2f6a52', 4) + blok(x - 6, 820, b + 12, 34, '#80502f', 6) + vlak(x + b * 0.62, 823, b * 0.38 + 3, 28, '#4a2a1c');
}
// Stapels vóór het bureau die Chasles insluiten; pas zichtbaar vanaf hoogte 0.35
export const stapelsVoor = (h = 0) => { const q = clamp((h - 0.35) / 0.65); return q <= 0 ? '' : [[90, 1, 11], [270, 0.62, 12], [1840, 1, 13], [1660, 0.7, 14]].map(([x, k, z]) => g(stapel(720 * q * k, { zaad: z, b: 210 }), { x, y: 1130 })).join(''); };

// ---------- D: de zaal van de Academie ----------
// doek: svg op het projectiedoek, oorsprong midden van het doek (vlak van 640 x 440). licht 0..1: doek verlicht. papier 0..1: zaal raakt vol
export function decorD({ avond = false, doek = '', licht = 1, papier = 0, toonDoek = true } = {}) {
  const k = avond ? { a: '#1d2450', b: '#131838', c: '#33407c', hout: '#3f3350', houtS: '#1f1830', vl: '#1a1730', vls: '#0d0b1c', goud: '#c9973a', wand: 'vDavond' } : { a: '#7a4632', b: '#4d2a26', c: '#a5653f', hout: '#8a5530', houtS: '#4a2a1c', vl: '#5a3428', vls: '#34191a', goud: GOUD, wand: 'vD' };
  let s = vul(k.wand);
  // pilasters met deco-kapitelen, nissen
  for (const x of [-60, 330, 1590, 1980]) s += blok(x - 46, -200, 92, 1000, k.a, 7) + vlak(x + 10, -200, 33, 1000, k.b) + line([[x - 26, 80], [x - 26, 700]], 6, k.c) + p([[x - 70, 20], [x + 70, 20], [x + 48, 74], [x - 48, 74]], k.goud, 6) + vlak(x + 10, 24, 40, 46, INK, 0.35);
  for (const x of [135, 1785]) s += p([[x - 92, 520], [x - 92, 220], [x - 50, 140], [x, 116], [x + 50, 140], [x + 92, 220], [x + 92, 520]], k.b, 7) + (avond ? p([[x - 72, 520], [x - 72, 226], [x - 38, 158], [x, 138], [x + 38, 158], [x + 72, 226], [x + 72, 520]], '#0c1838', 5) + line([[x, 140], [x, 520]], 7, k.a) + line([[x - 72, 330], [x + 72, 330]], 7, k.a) : p([[x - 72, 520], [x - 72, 226], [x - 38, 158], [x, 138], [x + 38, 158], [x + 72, 226], [x + 72, 520]], 'url(#vDag)', 5) + line([[x, 140], [x, 520]], 7, k.a) + line([[x - 72, 330], [x + 72, 330]], 7, k.a));
  s += blok(-400, -200, 2720, 176, k.b, 7) + Array.from({ length: 20 }, (_, i) => p([[-380 + i * 136, -24], [-262 + i * 136, -24], [-290 + i * 136, 14], [-352 + i * 136, 14]], i % 2 ? k.a : k.goud, 5)).join('');
  // doek
  if (toonDoek) s += line([[560, 60], [1360, 60]], 20) + line([[560, 60], [1360, 60]], 10, k.goud) + p([[620, 70], [1300, 70], [1290, 530], [630, 530]], licht > 0.5 ? '#f2e3bb' : avond ? '#3a4068' : '#9a7c5e', 7) + `<clipPath id="doekvlak"><polygon points="624,74 1296,74 1286,526 634,526"/></clipPath><g clip-path="url(#doekvlak)">${g(doek, { x: 960, y: 300 })}</g>` + f([[1240, 74], [1296, 74], [1286, 526], [1236, 526]], INK, 0.2) + o([[620, 70], [1300, 70], [1290, 530], [630, 530]], 7) + blok(610, 526, 700, 20, k.goud, 6) + (licht > 0.5 && avond ? gloed(960, 300, 620, false, 0.28) : '');
  // oplopende banken links en rechts (achterste rij eerst); leden komen uit bankRijen
  const lagen = [[520, 0], [620, 1], [730, 2]].map(([y, i]) => {
    const L = [[-400, y], [520 - i * 40, y], [560 - i * 40, y + 130], [-400, y + 130]], R = L.map(([x, yy]) => [1920 - x, yy]);
    return { y, svg: p(L, k.hout, 7) + p(R, k.houtS, 7) + vlak(-400, y, 900 - i * 40, 16, k.goud, 0.85) + vlak(1420 + i * 40, y, 900, 16, k.goud, 0.5) + [-1, 0, 1, 2, 3].map((q) => line([[q * 130 + 30, y + 24], [q * 130 + 30, y + 126]], 5, k.houtS) + line([[1890 - q * 130, y + 24], [1890 - q * 130, y + 126]], 5, INK)).join('') };
  });
  const vloer = planken(800, k.vl, k.vls) + p([[560, 800], [1360, 800], [1460, 880], [460, 880]], k.a, 6) + blok(460, 880, 1000, 34, k.b, 6);
  const lamp = (x) => line([[x, -40], [x, 150]], 8) + p([[x - 34, 150], [x + 34, 150], [x + 22, 214], [x - 22, 214]], '#ffe38a', 6) + p([[x - 46, 150], [x + 46, 150], [x + 20, 122], [x - 20, 122]], k.goud, 5) + gloed(x, 190, 320, false, 0.8);
  const pap = (x, y, h, z) => (papier * h < 14 ? '' : g(stapel(papier * h, { zaad: z, b: 140 }), { x, y }));
  const papL = pap(90, 860, 420, 21) + pap(270, 880, 300, 22) + pap(1650, 880, 330, 23) + pap(1830, 860, 460, 24) + pap(480, 900, 240, 25) + pap(1450, 900, 260, 26);
  return { achter: s, banken: lagen, vloer: vloer + papL, lampen: avond ? lamp(470) + lamp(1450) : '', meubel: gestoelte(960, k), voor: voorbank(k, avond) };
}
// Tekent de hele zaal achter het spreekgestoelte, met leden op de banken. Volgorde: zaalD(d, ...) , spreker, d.meubel, d.voor
export function zaalD(d, lid, { perRij = 2 } = {}) {
  let n = 0;
  return d.achter + d.banken.map((b, i) => Array.from({ length: perRij * 2 }, (_, q) => { const links = q < perRij, j = q % perRij, x = links ? 60 + j * 185 + i * 22 : 1860 - j * 185 - i * 22; return lid ? g(lid(i * 3 + q * 2 + (links ? 0 : 1) + (n++ > 5 ? 1 : 0), links), { x, y: b.y + 8, s: 0.52 + i * 0.05 }) : ''; }).join('') + b.svg).join('') + d.vloer + d.lampen;
}
// Spreekgestoelte: bovenblad op y = 690, 300 breed
export function gestoelte(x = 960, k = { hout: '#8a5530', houtS: '#4a2a1c', goud: GOUD }) {
  return g(p([[-110, 730], [110, 730], [130, 1020], [-130, 1020]], k.hout, 7) + f([[36, 733], [107, 733], [127, 1017], [46, 1017]], k.houtS) + p([[-60, 780], [60, 780], [70, 960], [-70, 960]], k.houtS, 5) + p([[0, 806], [34, 870], [0, 934], [-34, 870]], k.goud, 5) + p([[-134, 682], [134, 682], [156, 716], [-156, 716]], k.hout, 6) + blok(-156, 716, 312, 26, k.goud, 6) + vlak(50, 719, 103, 20, INK, 0.35) + blok(-156, 1016, 312, 40, k.hout, 6), { x });
}
// Voorste bank, op de rug gezien: rand op y = 1010. Zet er academierij(...) vlak achter
const voorbank = (k, avond) => blok(-400, 1010, 2720, 300, avond ? '#120f22' : '#2c1718', 7) + vlak(-400, 1013, 2720, 14, k.goud, 0.8);
// Losse lessenaar voor het pamflettengevecht. Oorsprong midden onder; blad op y = -330
export const lessenaar = (avond = false) => { const [a, b] = avond ? ['#54436a', '#2a2040'] : ['#8a5530', '#4a2a1c']; return p([[-34, -300], [34, -300], [40, -30], [-40, -30]], a, 6) + f([[8, -300], [32, -300], [37, -32], [10, -32]], b) + p([[-110, -30], [110, -30], [130, 0], [-130, 0]], a, 6) + p([[-150, -350], [150, -350], [170, -300], [-170, -300]], a, 6) + f([[50, -347], [148, -347], [167, -303], [60, -303]], b) + blok(-170, -300, 340, 22, GOUD, 5); };

// ---------- E: de rechtszaal ----------
// deur 0..1: de deur links draait open
export function decorE({ deur = 0, licht = 1 } = {}) {
  let s = vul('vE');
  for (let i = 0; i < 10; i++) s += blok(-380 + i * 270, 250, 230, 520, '#1d2b27', 6) + line([[-368 + i * 270, 758], [-368 + i * 270, 262], [-162 + i * 270, 262]], 4, '#3d5249');
  s += blok(-400, 200, 2720, 30, '#3f3324', 6) + blok(-400, 780, 2720, 40, '#33281e', 6);
  // hoge ramen
  for (const x of [470, 800, 1130]) s += p([[x - 80, 560], [x - 80, 60], [x, -40], [x + 80, 60], [x + 80, 560]], '#3f3324', 7) + p([[x - 60, 540], [x - 60, 66], [x, -10], [x + 60, 66], [x + 60, 540]], '#f3e3a8', 6) + line([[x, -8], [x, 540]], 10, '#3f3324') + [150, 290, 420].map((y) => line([[x - 60, y], [x + 60, y]], 10, '#3f3324')).join('') + f([[x + 20, 24], [x + 57, 67], [x + 57, 537], [x + 20, 537]], '#c9a860', 0.5);
  // deur links
  s += blok(20, 300, 290, 524, '#5a4530', 8) + blok(50, 330, 230, 494, deur > 0.02 ? '#ffe2a0' : '#1a1210', 6);
  const q = Math.cos(deur * 1.35), vleugel = (x, zij) => { const b = 115 * q * zij, h = (1 - q) * 44 ; return p([[x, 330], [x + b, 330 - h], [x + b, 824 + h], [x, 824]], '#7a5232', 6) + p([[x + b * 0.2, 372], [x + b * 0.8, 372 - h * 0.6], [x + b * 0.8, 560], [x + b * 0.2, 560]], '#4d311e', 4) + p([[x + b * 0.2, 600], [x + b * 0.8, 600], [x + b * 0.8, 780 + h * 0.6], [x + b * 0.2, 780]], '#4d311e', 4); };
  s += vleugel(50, 1) + vleugel(280, -1);
  s += planken(820, '#2e2a22', '#171410') + (licht ? [470, 800, 1130].map((x) => f([[x - 60, 66], [x + 60, 66], [x + 620, 1300], [x + 230, 1300]], '#ffe9a8', 0.13 * licht) + f([[x + 170, 860], [x + 300, 860], [x + 560, 1300], [x + 330, 1300]], '#ffe9a8', 0.12 * licht)).join('') : '');
  return { achter: s, balie: balieE(), meubel: getuigenbank(), voor: hekE() };
}
// Hoge balie van de rechter: rand op y = 470, van x 1330 tot 1890. De rechter zit erachter: g(rechter(), {x: 1610, y: 474, s: 0.8}) vóór deze laag tekenen
export const balieE = () => p([[1350, 520], [1870, 520], [1890, 1010], [1330, 1010]], '#6b4528', 8) + f([[1640, 523], [1867, 523], [1887, 1007], [1660, 1007]], '#38220f') + [0, 1, 2].map((i) => p([[1380 + i * 166, 570], [1514 + i * 166, 570], [1516 + i * 166, 940], [1378 + i * 166, 940]], i > 1 ? '#2a190c' : '#4d3018', 5)).join('') + g(p([[0, -80], [26, -26], [80, 0], [26, 26], [0, 80], [-26, 26], [-80, 0], [-26, -26]], GOUD, 5) + f([[0, -76], [26, -26], [76, 0], [26, 26], [0, 76]], GOUD_S), { x: 1613, y: 760 }) + p([[1316, 462], [1904, 462], [1884, 500], [1336, 500]], '#a5713f', 6) + blok(1336, 500, 548, 24, '#80502f', 6) + vlak(1650, 503, 231, 18, '#4a2a1c') + p([[1310, 1010], [1910, 1010], [1930, 1060], [1290, 1060]], '#4d3018', 7);
// Lange bank waarop vier mensen naast elkaar kunnen zitten. Zitting op y = 800; x van 330 tot 1270. Zet deze laag ACHTER de personages
export const getuigenbank = (x = 330, b = 940) => blok(x, 610, b, 60, '#80502f', 7) + vlak(x + b * 0.62, 613, b * 0.38 - 3, 54, '#4a2a1c') + Array.from({ length: Math.floor(b / 94) }, (_, i) => blok(x + 24 + i * 94, 670, 44, 130, '#5e3a22', 5)).join('') + blok(x - 10, 796, b + 20, 44, '#a5713f', 7) + vlak(x + b * 0.62, 799, b * 0.38 + 7, 38, '#6b4528') + [x + 10, x + b - 60].map((q) => blok(q, 840, 50, 180, '#5e3a22', 6)).join('') + blok(x + 60, 940, b - 120, 24, '#4a2a1c', 5);
// Laag hek op de voorgrond, op y = 930
export const hekE = () => blok(-400, 930, 2720, 40, '#4d3018', 7) + vlak(-400, 933, 2720, 10, '#8a5f38') + Array.from({ length: 30 }, (_, i) => p([[-380 + i * 92, 970], [-346 + i * 92, 970], [-352 + i * 92, 1040], [-340 + i * 92, 1200], [-386 + i * 92, 1200], [-374 + i * 92, 1040]], '#38220f', 6)).join('');
// Getuigenhokje voor staand getuigen. Oorsprong midden onder; rand op y = -400, 360 breed. VÓÓR het personage tekenen
export const getuigenhok = () => p([[-160, -360], [160, -360], [170, 0], [-170, 0]], '#6b4528', 7) + f([[50, -357], [157, -357], [167, -3], [56, -3]], '#38220f') + [-1, 0, 1].map((i) => p([[i * 100 - 38, -320], [i * 100 + 38, -320], [i * 104 + 40, -50], [i * 104 - 40, -50]], i > 0 ? '#2a190c' : '#4d3018', 5)).join('') + p([[-186, -404], [186, -404], [174, -360], [-174, -360]], '#a5713f', 6) + f([[60, -401], [183, -401], [171, -363], [64, -363]], '#5e3a22');

// ---------- F: de boekwinkel in Châteaudun ----------
export function decorF({ t = 0, bel = 0, stof = true } = {}) {
  let s = vul('vF') + Array.from({ length: 24 }, (_, i) => vlak(-400 + i * 116, -300, 26, 1130, '#6b4630', 0.35)).join('') + blok(-400, -70, 2720, 50, '#6b4228', 6);
  // etalageraam met stadje
  s += blok(690, 130, 560, 470, '#6b4228', 8) + vlak(714, 154, 512, 422, 'url(#vDag)') + `<clipPath id="etalage"><rect x="714" y="154" width="512" height="422"/></clipPath><g clip-path="url(#etalage)">` + ell(1110, 260, 44, 44, '#fff6d0') + f([[714, 470], [840, 400], [960, 430], [1100, 380], [1226, 420], [1226, 576], [714, 576]], '#8fae8a') +
    f([[730, 576], [730, 400], [800, 340], [870, 400], [870, 576]], '#b98a6a') + f([[724, 404], [800, 330], [876, 404]], '#6a4a52') + f([[1000, 576], [1000, 420], [1070, 366], [1140, 420], [1140, 576]], '#c99a72') + f([[994, 424], [1070, 356], [1146, 424]], '#7a4a48') + f([[900, 576], [900, 330], [936, 210], [972, 330], [972, 576]], '#9a7a72') + f([[894, 334], [936, 190], [978, 334]], '#5a4a60') + [[765, 450], [815, 450], [1035, 470], [1085, 470], [928, 380]].map(([x, y]) => vlak(x, y, 20, 32, '#5a4040')).join('') + '</g>' + line([[970, 154], [970, 576]], 12, '#6b4228') + line([[714, 300], [1226, 300]], 12, '#6b4228') + o([[714, 154], [1226, 154], [1226, 576], [714, 576]], 6) + blok(670, 596, 600, 26, '#8a5a34', 6) + boekenrij(760, 598, 200, { zaad: 31, h: 74 }) + boekenrij(1010, 598, 160, { zaad: 33, h: 66 });
  s += kast(120, 40, 500, 790, 6, { zaad: 8, vol: 0.93, c: '#80502f', cs: '#4a2a1c', binnen: '#2c1812' });
  // deur met belletje
  s += blok(1370, 150, 350, 680, '#5e3a24', 8) + blok(1400, 180, 290, 650, '#3f6a5a', 6) + blok(1436, 220, 218, 300, 'url(#vDag)', 6) + line([[1545, 220], [1545, 520]], 9, '#3f6a5a') + blok(1436, 570, 218, 210, '#2a4a40', 5) + ell(1424, 556, 12, 12, GOUD, 5) + vlak(1640, 183, 47, 644, INK, 0.25) +
    line([[1380, 128], [1450, 128]], 9) + g(p([[-6, 0], [6, 0], [10, 14], [22, 44], [-22, 44], [-10, 14]], GOUD, 5) + f([[3, 3], [8, 16], [19, 42], [4, 42]], GOUD_S) + ell(0, 48, 7, 7, GOUD_S, 3), { x: 1450, y: 128, r: Math.sin(t * 26) * 26 * bel });
  s += kast(1770, 40, 460, 790, 6, { zaad: 12, vol: 0.9, c: '#80502f', cs: '#4a2a1c', binnen: '#2c1812' }) + planken(830, '#7a4d30', '#4d2e20') + f([[720, 830], [1230, 830], [1000, 1300], [120, 1300]], '#ffe9b0', 0.22) + f([[700, 624], [1240, 624], [1230, 830], [720, 830]], '#ffe9b0', 0.14) + kachel(20, 900);
  if (stof) for (let i = 0; i < 34; i++) { const x = 420 + rnd(i) * 800 - rnd(i + 50) * 200 + Math.sin(t * 0.5 + i) * 26, y = 220 + ((rnd(i + 90) * 760 + t * (6 + rnd(i + 7) * 9)) % 760); s += f([[x - 3, y], [x, y - 4], [x + 3, y], [x, y + 4]], '#fff3c8', 0.35 + rnd(i + 20) * 0.35); }
  return { achter: s, meubel: toonbank(), voor: '' };
}
// Toonbank: blad op y = 800
export function toonbank(x = 640, b = 960) {
  const e = x + b;
  return p([[x + 24, 846], [e - 24, 846], [e - 24, 1300], [x + 24, 1300]], '#80502f', 7) + vlak(x + b * 0.64, 849, b * 0.36 - 27, 460, '#4a2a1c') + Array.from({ length: 4 }, (_, i) => blok(x + 60 + i * (b - 100) / 4, 882, (b - 100) / 4 - 36, 300, i > 2 ? '#38200f' : i > 1 ? '#6b4228' : '#6b4228', 5)).join('') + p([[x + 26, 782], [e - 26, 782], [e, 820], [x, 820]], '#c98f4c', 6) + blok(x, 820, b, 30, '#a5713f', 6) + vlak(x + b * 0.62, 823, b * 0.38 - 3, 24, '#5e3a24');
}
export const kachel = (x, y) => g(p([[-26, -330], [26, -330], [26, -1300], [-26, -1300]], '#2f2f3a', 6) + vlak(4, -1300, 19, 968, '#17171f') + p([[-90, -40], [-104, -300], [-70, -336], [70, -336], [104, -300], [90, -40]], '#3a3a48', 7) + f([[24, -333], [69, -333], [101, -299], [87, -43], [36, -43]], '#1c1c26') + p([[-50, -230], [50, -230], [46, -120], [-46, -120]], '#e8751f', 6) + [-24, 0, 24].map((q) => line([[q, -228], [q, -122]], 8)).join('') + p([[-116, -40], [116, -40], [104, -10], [-104, -10]], '#2f2f3a', 6) + line([[-80, -8], [-90, 20]], 16) + line([[80, -8], [90, 20]], 16), { x, y });

// ---------- Losse beelden ----------
// Uitzicht op de Eiffeltoren; de naam staat op een band op de toren. zoom 0..1: van hele toren naar de naam. Vult het hele beeld (1920x1080)
export function eiffel({ naam = 'CHASLES', zoom = 0, t = 0 } = {}) {
  const ijzer = '#4a3040', ijzerS = '#2a1728', licht = '#8a5a56';
  const Y = (y) => y, B = (y) => (y > 300 ? lerp(118, 330, (y - 300) / 520) : lerp(16, 118, Math.max(0, (y + 330) / 630) ** 1.9));
  let v = '';
  const N = 26, L = [], R = [];
  for (let i = 0; i <= N; i++) { const y = -330 + (i / N) * 630; L.push([-B(y), y]); R.push([B(y), y]); }
  const lijf = [...L, ...R.slice().reverse()];
  v += p(lijf, ijzer, 7) + f([...R.map(([x, y]) => [x * 0.3, y]), ...R.slice().reverse()], ijzerS);
  for (let i = 0; i < N; i++) { const [a, y] = R[i], [b, z] = R[i + 1]; v += line([[-a, y], [b, z]], 4, licht) + line([[a, y], [-b, z]], 4, licht) + line([[-b, z], [b, z]], 4, licht); }
  v += o(lijf, 7);
  // poten met boog
  const poot = (s) => p([[s * 118, 300], [s * 60, 300], [s * 118, 470], [s * 200, 820], [s * 330, 820], [s * 200, 520]], s < 0 ? ijzer : ijzerS, 7) + [0, 1, 2, 3, 4, 5].map((i) => { const y = 330 + i * 80, a = lerp(74, 196, i / 5.6), b = lerp(128, 316, i / 5.6), y2 = y + 80; return line([[s * a, y], [s * (b + 30), y2]], 5, licht) + line([[s * b, y], [s * (a + 24), y2]], 5, licht); }).join('');
  v += poot(-1) + poot(1) + line(Array.from({ length: 13 }, (_, i) => { const h = Math.PI * (i / 12); return [Math.cos(h) * 196, 700 - Math.sin(h) * 190]; }), 24) + line(Array.from({ length: 13 }, (_, i) => { const h = Math.PI * (i / 12); return [Math.cos(h) * 196, 700 - Math.sin(h) * 190]; }), 13, licht);
  // eerste verdieping met de naam
  v += p([[-262, 450], [262, 450], [250, 540], [-250, 540]], '#6b4450', 7) + f([[90, 453], [258, 453], [247, 537], [84, 537]], ijzerS) + p([[-280, 430], [280, 430], [274, 456], [-274, 456]], licht, 6) + text(naam, 0, 525, 66, { fill: '#ffd98a', sw: 8, ls: 6 }) + [-1, 1].map((s) => p([[s * 200, 496], [s * 214, 482], [s * 228, 496], [s * 214, 510]], GOUD, 4)).join('');
  v += p([[-150, 280], [150, 280], [140, 316], [-140, 316]], licht, 6) + p([[-34, -350], [34, -350], [28, -318], [-28, -318]], licht, 5) + p([[-14, -350], [-10, -390], [10, -390], [14, -350]], ijzer, 5) + line([[0, -390], [0, -450]], 6);
  const z = lerp(0.76, 3.1, zoom), cy = lerp(620, 480, zoom), ty = lerp(300, 495, zoom);
  let daken = '';
  for (let i = -3; i < 14; i++) { const x = i * 190, h = 60 + rnd(i + 5) * 90; daken += f([[x, 1300], [x, 1000 - h], [x + 30, 960 - h], [x + 160, 960 - h], [x + 190, 1000 - h], [x + 190, 1300]], i % 2 ? '#3a2440' : '#2d1a34') + f([[x + 40, 962 - h], [x + 40, 920 - h], [x + 60, 920 - h], [x + 60, 962 - h]], '#2d1a34') + [40, 90, 140].map((q) => vlak(x + q, 1020 - h, 16, 26, '#ffb35c', rnd(i * 9 + q) > 0.45 ? 0.9 : 0.12)).join(''); }
  return vul('vParijs') + zon(1420, 640, 110, '#fff0b8', '#ffd98a', t * 1.5) + g(g(v, { y: -ty }), { x: 960, y: cy, s: z }) + g(daken, { y: zoom * 900 });
}
// Bibliotheekkast voor de wandeling van Vrain-Lucas: één lange kast van 2320 breed. weg: hoeveel boeken er van links af ontbreken (0..n)
export function bibliotheek({ weg = 0, n = 7, boek0 = 260, stap = 220 } = {}) {
  let s = vul('vCnacht') + blok(-400, 40, 2720, 780, '#4d3020', 8);
  [250, 440, 630, 800].forEach((y, r) => { s += vlak(-400, y - 164, 2720, 164, '#140c12') + boekenrij(-380, y, 2660, { zaad: 60 + r, h: 138, palet: 'koud' }) + blok(-400, y, 2720, 22, '#6b4228', 5); });
  // de zeldzame boeken op grijphoogte
  for (let i = 0; i < n; i++) { const x = boek0 + i * stap; s += vlak(x - 34, 442 + 24, 68, 164, '#07050a') + (i < weg ? '' : g(boekrug(i, 54, 152) + gloed(0, -80, 90, false, 0.5), { x, y: 630 })); }
  return s + planken(820, '#2a1c22', '#140c12') + [300, 960, 1620].map((x) => gloed(x, 200, 420, false, 0.35)).join('');
}
// Celdeur in een stenen muur. open 0..1; licht valt naar binnen. Opening: x 790..1130, y 260..860
export function celdeur({ open = 0 } = {}) {
  let s = rect(-400, -300, 2720, 1700, '#2a3140');
  for (let r = 0; r < 10; r++) for (let i = 0; i < 13; i++) s += p([[-400 + i * 220 + (r % 2) * 110, -100 + r * 96], [-190 + i * 220 + (r % 2) * 110, -100 + r * 96], [-190 + i * 220 + (r % 2) * 110, -12 + r * 96], [-400 + i * 220 + (r % 2) * 110, -12 + r * 96]], ['#39435a', '#323b50', '#404b62'][Math.floor(rnd(r * 13 + i) * 3)], 5);
  s += f([[-400, 860], [2320, 860], [2320, 1400], [-400, 1400]], '#1c2230') + line([[-400, 860], [2320, 860]], 7);
  s += blok(750, 220, 420, 640, '#5b667e', 8) + blok(790, 260, 340, 600, open > 0.02 ? '#ffe2a0' : '#0b0d14', 7) + (open > 0.02 ? f([[790, 863], [1130, 863], [1420, 1300], [500, 1300]], '#ffe2a0', 0.55 * open) : '');
  const q = Math.cos(open * 1.4), b = 340 * q, h = (1 - q) * 60, X = (k) => 790 + b * k, T = (k) => 260 - h * k, O = (k) => 860 + h * k;
  return { achter: s, deur: p([[790, 260], [X(1), T(1)], [X(1), O(1)], [790, 860]], '#4a4f5c', 7) + f([[X(0.6), T(0.6)], [X(1), T(1)], [X(1), O(1)], [X(0.6), O(0.6)]], '#262a35') + p([[X(0.28), 330 - h * 0.28], [X(0.72), 330 - h * 0.72], [X(0.72), 450], [X(0.28), 450]], '#0b0d14', 5) + [0.4, 0.5, 0.6].map((k) => line([[X(k), 334 - h * k], [X(k), 448]], 9, '#8a93a5')).join('') + [510, 760].map((y) => p([[790, y], [X(1), y + (y > 560 ? h * 0.6 : -h * 0.2)], [X(1), y + 34 + (y > 560 ? h * 0.6 : -h * 0.2)], [790, y + 34]], '#8a93a5', 5)).join('') };
}
