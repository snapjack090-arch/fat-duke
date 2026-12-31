// Voorwerpen voor de video over de spoorwegoorlog van 1869. Tenzij anders vermeld is de oorsprong het midden onder.
import { p, f, o, line, ell, rect, g, text, lerp, clamp, prog, INK } from './teken.mjs';

export const K = {
  papier: '#efe2bd', papierS: '#b39a66', kras: '#6d5a3a', goud: '#e0a93c', goudS: '#8a5a1c', rood: '#b3263a', roodS: '#641226', groen: '#3f7a56', groenS: '#1d4434',
  blauw: '#2f5fc4', blauwS: '#17317c', hout: '#a8703c', houtS: '#68401f', houtD: '#432716', ijzer: '#4a5164', ijzerS: '#20232f', kool: '#2b2b3a', koolS: '#0f0f18', koolL: '#6d728c', wit: '#f4ead2',
};
export const rnd = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };
export const blok = (x, y, b, h, c, sw = 6) => p([[x, y], [x + b, y], [x + b, y + h], [x, y + h]], c, sw);
const veelhoek = (x, y, r, n = 14, d = 0) => Array.from({ length: n }, (_, i) => { const a = ((i + d) / n) * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
// Onleesbare regel handschrift
export const krabbel = (x, y, b, zaad = 1, c = K.kras, sw = 3.5) => { const l = []; for (let i = 0; i <= Math.round(b / 13); i++) l.push([x + Math.min(b, i * 13), y + (rnd(zaad * 17 + i) - 0.5) * 9]); return line(l, sw, c); };

// ---------- De mand en de boeken (hoofdstuk 1, 5 en 19) ----------
// Dik rood boek. stand: 'rug' (rug naar ons toe, staand, 64 x 200), 'plat' (liggend, 210 x 58) of 'voor' (kaft, 170 x 215)
export function boek({ stand = 'rug', stoffig = 0, nr = 1 } = {}) {
  const R = K.rood, S = K.roodS;
  if (stand === 'plat') return p([[-105, 0], [-105, -58], [105, -58], [105, 0]], R, 6) + f([[-102, -12], [102, -12], [102, -3], [-102, -3]], S) + p([[-92, -48], [108, -48], [108, -10], [-92, -10]], K.papier, 4) + f([[-90, -22], [106, -22], [106, -12], [-90, -12]], K.papierS) + line([[-88, -35], [104, -35]], 2.5, K.papierS) +
    p([[-105, 0], [-116, -8], [-116, -50], [-105, -58], [-84, -58], [-84, 0]], R, 5) + f([[-106, -44], [-87, -44], [-87, -38], [-106, -38]], K.goud) + f([[-106, -20], [-87, -20], [-87, -14], [-106, -14]], K.goud) + (stoffig ? f([[-104, -66], [-60, -72], [-10, -66], [50, -74], [104, -66], [106, -56], [-106, -56]], '#b9b2a2', 0.95) : '');
  if (stand === 'voor') return p([[-85, 0], [-85, -215], [85, -215], [85, 0]], R, 7) + f([[24, -212], [82, -212], [82, -3], [56, -3]], S) + f([[-82, -212], [-60, -212], [-60, -3], [-82, -3]], S) + line([[-60, -212], [-60, -3]], 4) +
    [[85, -215, -1, 1], [85, 0, -1, -1]].map(([x, y, a, b]) => p([[x, y], [x + a * 34, y], [x, y + b * 34]], K.goud, 4)).join('') + p([[-36, -166], [60, -166], [60, -96], [-36, -96]], K.papier, 5) + krabbel(-24, -144, 72, nr) + krabbel(-24, -120, 54, nr + 4) + (stoffig ? f([[-85, -215], [85, -215], [85, -196], [40, -204], [0, -194], [-50, -206], [-85, -190]], '#b9b2a2') : '');
  return p([[-32, 0], [-32, -196], [-22, -204], [22, -204], [32, -196], [32, 0]], R, 6) + f([[6, -201], [21, -201], [29, -194], [29, -3], [6, -3]], S) + [-178, -150, -46, -18].map((y) => f([[-30, y], [30, y], [30, y + 7], [-30, y + 7]], K.goud) + f([[6, y], [30, y], [30, y + 7], [6, y + 7]], K.goudS)).join('') + p([[-22, -128], [22, -128], [22, -66], [-22, -66]], '#2a1018', 3.5) + text(String(nr), 0, -82, 40, { fill: K.goud, sw: 0 }) +
    (stoffig ? f([[-32, -196], [-22, -206], [22, -206], [32, -196], [30, -184], [10, -192], [-8, -184], [-32, -188]], '#b9b2a2') : '');
}
// Drie boeken schuin in de mand
const mandBoeken = (n = 3, stoffig = 1) => [[-62, -40, -9], [0, -56, 2], [64, -38, 11]].slice(0, n).map(([x, y, r], i) => g(boek({ nr: i + 1, stoffig }), { x, y, r })).join('');
// Rieten mand, 260 breed, 170 hoog zonder hengsel. boeken 0..3. Het touw komt op (0, -300)
export function mand({ boeken = 3, stoffig = 1 } = {}) {
  const v = [[-130, -150], [130, -150], [104, 0], [-104, 0]];
  let vl = '';
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const y = -134 + r * 33, w = 124 - r * 6.2, a = -w + (i / 9) * w * 2, b = -w + ((i + 1) / 9) * w * 2; if ((i + r) % 2) vl += f([[a, y], [b, y], [b - 1, y + 31], [a + 1, y + 31]], '#7d5426'); }
  return line([[-122, -150], [-96, -238], [0, -286], [96, -238], [122, -150]], 20) + line([[-122, -150], [-96, -238], [0, -286], [96, -238], [122, -150]], 9, '#b98544') + p([[-130, -150], [-118, -172], [118, -172], [130, -150]], '#3a2413', 5) + mandBoeken(boeken, stoffig) +
    f(v, '#c08c48') + vl + f([[40, -148], [128, -148], [102, -2], [62, -2]], '#4a2d12', 0.5) + o(v, 7) + p([[-140, -162], [140, -162], [136, -136], [-136, -136]], '#d8a558', 6) + f([[40, -159], [137, -159], [134, -139], [40, -139]], '#8a5f2c') + Array.from({ length: 13 }, (_, i) => line([[-126 + i * 20, -158], [-116 + i * 20, -140]], 3)).join('') + p([[-106, -14], [106, -14], [102, 2], [-102, 2]], '#8a5f2c', 5);
}
// Touw tussen twee punten; slap: doorhang
export const touw = ([x0, y0], [x1, y1], { sw = 9, slap = 0, kleur = '#c9a263' } = {}) => { const m = Array.from({ length: 9 }, (_, i) => { const k = i / 8; return [lerp(x0, x1, k) + Math.sin(k * Math.PI) * slap, lerp(y0, y1, k)]; }); return line(m, sw + 7) + line(m, sw, kleur); };
// Dor blaadje van een grafkrans, 90 lang, oorsprong bij de steel. kleur mee te geven
export const kransblad = ({ kleur = '#8b8445', kleurS = '#4d4a22' } = {}) => p([[0, 0], [14, -26], [40, -40], [70, -34], [94, -44], [78, -14], [50, 4], [20, 6]], kleur, 5) + f([[0, 0], [40, -14], [94, -44], [78, -14], [50, 4], [20, 6]], kleurS) + line([[-16, 8], [0, 0], [44, -16], [86, -38]], 4);
// Hele grafkrans (voor hoofdstuk 5 en 19), straal 110, midden
export const krans = () => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 360; return g(g(kransblad({ kleur: i % 2 ? '#5f7a45' : '#7c8445', kleurS: '#2f4426' }), { x: 84, y: 0, r: 64, s: 0.9 }), { r: a }); }).join('') + p([[-20, 80], [20, 80], [44, 170], [12, 150], [-8, 176], [-40, 164]], K.rood, 5);
// Spin aan een draad: oorsprong is het ophangpunt, lengte: draad. loop: beweging van de poten (tijd)
export const spin = ({ lengte = 120, loop = 0, draad = true } = {}) => (draad ? line([[0, 0], [0, lengte - 18]], 3, '#d8d2c4') : '') + g([-1, 1].map((s) => [0, 1, 2, 3].map((i) => { const a = (-46 + i * 32 + Math.sin(loop * 11 + i * 2) * 7) * (Math.PI / 180), x = Math.cos(a), y = Math.sin(a); return line([[s * 8, i * 4 - 6], [s * (12 + x * 24), y * 24 - 12], [s * (14 + x * 40), y * 40 + 4]], 5); }).join('')).join('') + ell(0, 8, 16, 19, '#2b2433', 4) + ell(0, -12, 11, 10, '#4a3d58', 4) + ell(-4, -14, 3, 3, '#f4ead2') + ell(5, -14, 3, 3, '#f4ead2'), { y: lengte });
// Stofwolk na het blazen. k 0..1 verloop, richting in graden, groot: schaal
export function stofwolk(k, { richting = 0, zaad = 1, kleur = '#c9c0aa' } = {}) {
  if (k <= 0 || k >= 1) return '';
  let s = '';
  for (let i = 0; i < 15; i++) {
    const a = ((richting + (rnd(zaad + i) - 0.5) * 78) * Math.PI) / 180, v = 90 + rnd(zaad * 3 + i) * 330, e = 1 - (1 - k) ** 2.4, x = Math.cos(a) * v * e, y = Math.sin(a) * v * e - k * 46, r = (22 + rnd(zaad * 7 + i) * 44) * (0.4 + e);
    s += f(veelhoek(x, y, r, 7, rnd(i)), i % 3 ? kleur : '#8f8672', 0.62 * (1 - k) ** 0.8);
  }
  for (let i = 0; i < 12; i++) { const a = ((richting + (rnd(zaad * 5 + i) - 0.5) * 100) * Math.PI) / 180, v = 130 + rnd(i * 3) * 380; s += f(veelhoek(Math.cos(a) * v * k, Math.sin(a) * v * k + k * k * 60, 5, 5), kleur, 1 - k); }
  return s;
}

// ---------- Kaarttafel ----------
// Klomp kool, ongeveer 110 x 90, midden
export const kool = (i = 0) => { const c = [[[-52, 10], [-40, -28], [-6, -46], [34, -38], [54, -4], [36, 36], [-20, 42]], [[-46, 20], [-50, -16], [-16, -44], [28, -42], [52, -8], [46, 28], [4, 42]]][i % 2]; return f(c, K.kool) + f([c[3], c[4], c[5], c[6], [6, 10], [10, -14]], K.koolS) + f([[-34, -18], [-8, -36], [8, -16], [-14, -2]], K.koolL) + f([[12, 0], [28, -10], [36, 6], [20, 18]], '#454a63') + o(c, 6); };
// Potkacheltje, 150 breed, 230 hoog zonder pijp. vuur 0..1, t voor flakkeren
export const kachel = ({ vuur = 1, t = 0, pijp = 120 } = {}) => p([[-20, -200], [20, -200], [20, -200 - pijp], [-20, -200 - pijp]], K.ijzer, 5) + f([[4, -200], [18, -200], [18, -198 - pijp], [4, -198 - pijp]], K.ijzerS) + [-1, 1].map((s) => p([[s * 40, -26], [s * 62, -26], [s * 70, 0], [s * 52, 0]], K.ijzerS, 5)).join('') + p([[-62, -20], [-78, -96], [-58, -180], [58, -180], [78, -96], [62, -20]], K.ijzer, 7) + f([[18, -178], [57, -178], [75, -96], [60, -23], [24, -23]], K.ijzerS) + p([[-68, -180], [68, -180], [56, -204], [-56, -204]], '#636b82', 6) + p([[-40, -140], [40, -140], [44, -56], [-44, -56]], '#1a1420', 5) +
  (vuur ? [0, 1, 2].map((i) => { const h = (40 + 14 * Math.sin(t * 11 + i * 2)) * vuur, x = -24 + i * 24; return f([[x - 13, -60], [x - 5, -60 - h * 0.6], [x + 3 * Math.sin(t * 9 + i), -62 - h], [x + 7, -60 - h * 0.5], [x + 13, -60]], i % 2 ? '#ffc24a' : '#ee6a24'); }).join('') : '') + [-14, 14].map((x) => line([[x, -138], [x, -58]], 5)).join('');
// Houten treintje van opzij, rijdt naar rechts, ongeveer 210 lang, wielen op y = 0. kleur 'groen' (Ramsey), 'rood' (Erie), 'geel'. rol: graden
export function houtentrein({ kleur = 'groen', rol = 0, wagens = 1 } = {}) {
  const [c, cs] = { groen: [K.groen, K.groenS], rood: [K.rood, K.roodS], geel: [K.goud, K.goudS] }[kleur];
  const wiel = (x, r = 17) => ell(x, -r, r, r, '#d9a45c', 5) + g(line([[-r * 0.55, 0], [r * 0.55, 0]], 4, K.houtS) + line([[0, -r * 0.55], [0, r * 0.55]], 4, K.houtS), { x, y: -r, r: rol }) + ell(x, -r, 4, 4, INK);
  const wagen = (x) => line([[x + 48, -26], [x + 78, -26]], 8) + p([[x - 50, -22], [x - 50, -66], [x + 50, -66], [x + 50, -22]], c, 5) + f([[x - 47, -36], [x + 47, -36], [x + 47, -25], [x - 47, -25]], cs) + p([[x - 56, -66], [x + 56, -66], [x + 50, -78], [x - 50, -78]], K.hout, 5) + [-26, 0, 26].map((q) => f([[x + q - 8, -58], [x + q + 8, -58], [x + q + 8, -42], [x + q - 8, -42]], '#ffe0a0')).join('') + wiel(x - 28, 14) + wiel(x + 28, 14);
  return f([[-60 - wagens * 118, 4], [110, 4], [90, 14], [-40 - wagens * 118, 14]], INK, 0.3) + Array.from({ length: wagens }, (_, i) => wagen(-118 - i * 118)).join('') + p([[-62, -24], [-62, -96], [-14, -96], [-14, -66], [74, -66], [84, -46], [84, -24]], c, 6) + f([[-59, -38], [81, -38], [81, -27], [-59, -27]], cs) + p([[-70, -96], [-6, -96], [-10, -110], [-66, -110]], K.hout, 5) + f([[-50, -84], [-28, -84], [-28, -62], [-50, -62]], '#ffe0a0') + p([[40, -66], [34, -104], [66, -104], [60, -66]], K.houtS, 5) + ell(12, -66, 13, 12, K.goud, 5) + p([[84, -30], [106, -6], [80, -6]], K.hout, 5) + wiel(-38, 20) + wiel(12) + wiel(56);
}
// Potlood: punt op (0, 0), schuin naar rechtsboven te draaien met r. 210 lang
export const potlood = ({ kleur = K.rood } = {}) => p([[0, 0], [-13, -34], [13, -34]], '#e6c896', 4) + f([[0, 0], [-5, -13], [5, -13]], INK) + p([[-13, -34], [13, -34], [13, -180], [-13, -180]], kleur, 5) + f([[4, -36], [11, -36], [11, -178], [4, -178]], INK, 0.35) + p([[-13, -180], [13, -180], [13, -196], [-13, -196]], K.goud, 4) + p([[-12, -196], [12, -196], [10, -212], [-10, -212]], '#d98a80', 4);
// Stopwatch, straal 100, midden van de wijzerplaat. sec: wijzer; druk 0..1: knop ingedrukt
export const stopwatch = ({ sec = 0, druk = 0 } = {}) => p([[-13, -118 + druk * 9], [13, -118 + druk * 9], [13, -140 + druk * 9], [-13, -140 + druk * 9]], K.goudS, 5) + p([[-24, -140 + druk * 9], [24, -140 + druk * 9], [20, -158 + druk * 9], [-20, -158 + druk * 9]], K.goud, 5) + p(veelhoek(0, 0, 116, 20, 0.5), K.goud, 7) + f(veelhoek(0, 0, 116, 20, 0.5).filter(([x, y]) => x + y > -30), K.goudS) + p(veelhoek(0, 0, 92, 20, 0.5), '#f6edd2', 5) +
  Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, r = i % 3 ? 74 : 66; return line([[Math.sin(a) * 84, -Math.cos(a) * 84], [Math.sin(a) * r, -Math.cos(a) * r]], i % 3 ? 4 : 7); }).join('') + [[0, 60], [1, 5], [2, 10], [3, 15]].slice(1).map(() => '').join('') + f([[0, 0], ...Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * (sec / 60) * 12 * (Math.PI / 6); return [Math.sin(a) * 60, -Math.cos(a) * 60]; })], K.rood, 0.35) + g(p([[-5, 16], [5, 16], [2, -78], [-2, -78]], K.rood, 4), { r: sec * 6 }) + ell(0, 0, 9, 9, INK);

// ---------- Papier ----------
// Wetsvoorstel, 200 x 260, midden. veto 0..1: inkt van het stempel (0 = geen); nr: nummer bovenaan
export const wetsvoorstel = ({ nr = 1, veto = 0, goed = 0 } = {}) => p([[-100, -130], [100, -130], [100, 130], [-100, 130]], K.papier, 6) + f([[70, -127], [97, -127], [97, 127], [44, 127]], K.papierS, 0.55) + text('BILL ' + nr, 0, -84, 40, { fill: '#3a2a1c', sw: 0, ls: 2 }) + line([[-70, -70], [70, -70]], 4, '#3a2a1c') + [0, 1, 2, 3, 4, 5].map((i) => krabbel(-72, -44 + i * 24, i === 5 ? 80 : 142, nr * 7 + i)).join('') + p(veelhoek(56, 100, 17, 10), K.goud, 4) + (veto ? g(afdruk({ tekst: 'VETO' }), { r: -14, s: 1.02, op: veto }) : '') + (goed ? g(afdruk({ tekst: 'PASSED', kleur: '#2f7a4a', maat: 52 }), { r: -10, op: goed }) : '');
// Inktafdruk van een stempel, midden
export const afdruk = ({ tekst = 'VETO', kleur = '#c22436', maat = 74 } = {}) => { const b = tekst.length * maat * 0.25 + 24, h = maat * 0.68; return `<polygon points="${-b},${-h} ${b},${-h} ${b},${h} ${-b},${h}" fill="none" stroke="${kleur}" stroke-width="10" stroke-linejoin="round"/>` + text(tekst, 0, maat * 0.4, maat, { fill: kleur, sw: 0, ls: 3 }); };
// Stempel. Oorsprong: midden van de knop (de greep); de zool zit op y = 118. tekst op de voet; kleur van de zool
export const stempel = ({ tekst = 'VETO', kleur = K.rood, kleurS = K.roodS, b = 108 } = {}) => p([[-17, 14], [17, 14], [24, 66], [-24, 66]], K.houtS, 6) + p([[-32, -22], [-16, -40], [16, -40], [32, -22], [32, 6], [17, 22], [-17, 22], [-32, 6]], K.hout, 6) + f([[6, -38], [15, -38], [29, -21], [29, 5], [16, 19], [4, 19]], K.houtS) + p([[-b + 10, 62], [b - 10, 62], [b, 108], [-b, 108]], K.goud, 6) + f([[b * 0.3, 65], [b - 12, 65], [b - 4, 105], [b * 0.38, 105]], K.goudS) + p([[-b, 106], [b, 106], [b, 120], [-b, 120]], kleur, 5) + text(tekst, 0, 99, 36, { sw: 6, ls: 3 });
// Aandeel van de spoorlijn, 230 x 150, midden. groot: met leesbare kop
export const aandeel = ({ kleur = K.groen, kleurS = K.groenS } = {}) => p([[-115, -75], [115, -75], [115, 75], [-115, 75]], '#f1e6c4', 5) + `<rect x="-103" y="-63" width="206" height="126" fill="none" stroke="${kleur}" stroke-width="7"/>` + [[-103, -63], [103, -63], [-103, 63], [103, 63]].map(([x, y]) => p([[x, y - 13], [x + 13, y], [x, y + 13], [x - 13, y]], kleurS, 3)).join('') + text('ONE SHARE', 0, -24, 36, { fill: kleurS, sw: 0, ls: 2 }) + krabbel(-78, 0, 110, 3) + krabbel(-78, 22, 90, 5) + krabbel(-78, 42, 60, 8) + p(veelhoek(62, 20, 25, 12), K.goud, 4) + f(veelhoek(62, 20, 15, 12), K.goudS);
// Rol tekeningen, liggend langs x, 260 lang, midden (Ramsey draagt hem onder de arm)
export const papierrol = ({ L = 260 } = {}) => p([[-L / 2, -22], [L / 2, -22], [L / 2, 22], [-L / 2, 22]], K.papier, 6) + f([[-L / 2 + 3, 4], [L / 2 - 3, 4], [L / 2 - 3, 19], [-L / 2 + 3, 19]], K.papierS) + ell(L / 2, 0, 11, 22, '#cdb988', 5) + line([[L / 2 + 3, -8], [L / 2 - 3, 0], [L / 2 + 2, 8]], 3.5) + p([[-12, -24], [12, -24], [12, 24], [-12, 24]], K.rood, 4) + f([[-10, 4], [10, 4], [10, 22], [-10, 22]], K.roodS);
// Schoon vel met één woord, 190 x 240, midden: STOP (hoofdstuk 6 en verder), ? enzovoort
export const vel = ({ tekst = 'STOP', kleur = '#c22436', maat, zaad = 1 } = {}) => p([[-95, -120], [95, -120], [95, 120], [-95, 120]], K.papier, 6) + f([[64, -117], [92, -117], [92, 117], [40, 117]], K.papierS, 0.55) + krabbel(-70, -92, 90, zaad) + text(tekst, 0, 24, maat ?? Math.min(92, 330 / Math.max(1, tekst.length)), { fill: kleur, sw: 0 }) + krabbel(-70, 58, 136, zaad + 2) + krabbel(-70, 80, 118, zaad + 3);
// Stapel bevelen, h hoog. Oorsprong midden onder. Groeit per hoofdstuk
export function stapel(h = 120, { b = 200, zaad = 1 } = {}) {
  const v = 15, n = Math.max(1, Math.round(h / v)); let s = '', y = 0;
  for (let i = 0; i < n; i++, y -= v) { const dx = (rnd(zaad * 53 + i) - 0.5) * 24, w = b / 2 - rnd(zaad * 19 + i) * 12, c = rnd(zaad * 7 + i) < 0.25 ? '#d9c391' : K.papier; s += p([[dx - w, y], [dx - w, y - v], [dx + w, y - v], [dx + w, y]], c, 3.5) + f([[dx + w * 0.4, y - 1], [dx + w * 0.4, y - v + 1], [dx + w - 2, y - v + 1], [dx + w - 2, y - 1]], K.papierS); if (i % 8 === 4) s += p([[dx - 40, y - 2], [dx - 14, y - 2], [dx - 14, y + 32], [dx - 27, y + 23], [dx - 40, y + 32]], K.rood, 3); }
  return s + p([[-b / 2 + 4, y], [-b / 2 + 30, y - 20], [b / 2 + 16, y - 20], [b / 2 - 8, y]], '#f8ecca', 5);
}

// ---------- Bord IN CHARGE ----------
// Naamplankje. Oorsprong: het gat waar de haak doorheen gaat. Breedte past zich aan. maatregels: tekst met \n geeft twee regels
export function plankje({ tekst = 'RAMSEY', kleur = '#e2c48c', kleurS = '#a57a42', r = 0, op = 1 } = {}) {
  const regels = tekst.split('\n'), lang = Math.max(...regels.map((q) => q.length)), m = regels.length > 1 ? 54 : Math.min(88, 640 / Math.max(5, lang) + 22), b = Math.max(150, lang * m * 0.245 + 38), h = regels.length > 1 ? 146 : 112;
  return g(line([[0, 0], [-b * 0.55, 40]], 11) + line([[0, 0], [b * 0.55, 40]], 11) + line([[0, 0], [-b * 0.55, 40]], 4, '#c9a263') + line([[0, 0], [b * 0.55, 40]], 4, '#c9a263') + p([[-b, 34], [b, 34], [b, 34 + h], [-b, 34 + h]], kleur, 7) + f([[-b + 4, 24 + h], [b - 4, 24 + h], [b - 4, 30 + h], [-b + 4, 30 + h]], kleurS) + f([[b * 0.55, 38], [b - 4, 38], [b - 4, 30 + h], [b * 0.35, 30 + h]], kleurS, 0.55) + line([[-b + 18, 56], [-b * 0.4, 52]], 3, kleurS) + line([[-b * 0.1, h + 18], [b * 0.4, h + 22]], 3, kleurS) + [-1, 1].map((s) => ell(s * b * 0.55, 44, 6, 6, INK)).join('') + regels.map((q, i) => text(q, 0, (regels.length > 1 ? 92 : 34 + h / 2 + m * 0.4) + i * 60, m, { fill: '#2a1a14', sw: 0, ls: 2 })).join(''), { r, op });
}
export const HAAK = [0, -34]; // plek van de haakpunt op het bord, gerekend vanaf het midden van het bord
// Het bord aan de muur, 620 x 400, oorsprong in het midden. plankjes: [{ tekst, r }] van onder naar boven, allemaal aan dezelfde haak. haak: graden dat het haakje zwaait
export function bordInCharge({ plankjes = [], haak = 0 } = {}) {
  const v = [[-310, -170], [-280, -200], [280, -200], [310, -170], [310, 170], [280, 200], [-280, 200], [-310, 170]];
  return f(v.map(([x, y]) => [x + 16, y + 18]), INK, 0.45) + f(v, '#6b3a24') + f([[120, -197], [279, -197], [307, -169], [307, 169], [279, 197], [200, 197]], '#46230f') + o(v, 9) +
    `<polygon points="-288,-162 -272,-178 272,-178 288,-162 288,162 272,178 -272,178 -288,162" fill="none" stroke="${K.goud}" stroke-width="6"/>` + p([[-236, -168], [236, -168], [218, -84], [-218, -84]], '#1c1220', 6) + text('IN CHARGE', 0, -100, 76, { fill: '#ffd24a', sw: 0, ls: 6 }) + [-1, 1].map((s) => p([[s * 262, -130], [s * 274, -118], [s * 262, -106], [s * 250, -118]], K.goud, 3)).join('') +
    f([[-150, 134], [150, 134], [190, 160], [-190, 160]], INK, 0.2) +
    p([[-26, -72], [26, -72], [18, -48], [-18, -48]], K.goud, 5) + g(line([[0, 0], [0, 12], [9, 22], [4, 32], [-9, 30]], 15) + line([[0, 0], [0, 12], [9, 22], [4, 32], [-9, 30]], 7, '#ffd97a'), { y: -58, r: haak }) + plankjes.map((q) => g(plankje(q), { x: q.x ?? HAAK[0], y: q.y ?? HAAK[1] })).join('') + (plankjes.length ? line([[-7, -36], [-9, -29], [2, -27]], 7, '#ffd97a') : '');
}

// ---------- Opening van de lijn ----------
// Lint tussen twee punten, met strik in het midden. knip 0..1: de helften vallen weg
export function lint([x0, y0], [x1, y1], { knip = 0, t = 0, b = 34 } = {}) {
  const mx = (x0 + x1) / 2, helft = (xa, ya, s) => { const L = Math.abs(mx - xa), a = knip * 1.25, pt = Array.from({ length: 7 }, (_, i) => { const q = i / 6, h = Math.sin(q * Math.PI) * 14 + knip * Math.sin(q * 6 + t * 5) * 12; return [xa + s * L * q * Math.cos(a * q), ya + (y1 - y0) * 0 + h + L * q * Math.sin(a * q)]; }); const onder = [...pt].reverse().map(([x, y]) => [x, y + b]); return p([...pt, ...onder], K.rood, 6) + f([...pt.map(([x, y]) => [x, y + b * 0.62]), ...onder], K.roodS); };
  const strik = (s) => p([[0, 0], [s * 62, -44], [s * 76, 0], [s * 62, 44]], K.rood, 6) + f([[s * 8, 4], [s * 74, 2], [s * 60, 40]], K.roodS);
  return helft(x0, y0, 1) + helft(x1, y1, -1) + (knip > 0 ? '' : g(p([[-12, 10], [-54, 104], [-26, 94], [-12, 112], [6, 20]], K.rood, 5) + p([[12, 10], [54, 104], [26, 94], [12, 112], [-6, 20]], K.roodS, 5) + strik(-1) + strik(1) + p([[-20, -20], [20, -20], [20, 20], [-20, 20]], K.rood, 5), { x: mx, y: (y0 + y1) / 2 + 26 }));
}
// Grote schaar; oorsprong op het scharnier, punten naar rechts, ogen links. open 0..1
export const schaar = ({ open = 0.5 } = {}) => [1, -1].map((s) => g(p([[-8, -13], [120, -5], [150, 0], [120, 5], [-8, 13]], s > 0 ? '#c7cdd6' : '#8f98a8', 5) + line([[0, 0], [-60, s * 8]], 20) + line([[0, 0], [-60, s * 8]], 11, K.goud) + `<ellipse cx="-96" cy="${s * 14}" rx="40" ry="27" fill="none" stroke="${INK}" stroke-width="22"/><ellipse cx="-96" cy="${s * 14}" rx="40" ry="27" fill="none" stroke="${K.goud}" stroke-width="12"/>`, { r: s * open * 24 })).join('') + ell(0, 0, 9, 9, K.goudS, 4);
// Zakje pinda's, 80 hoog; oorsprong bij de hand (midden van de zak)
export const pindas = () => [[-20, -36, 24, 1.25], [20, -38, 60, 1.25], [0, -52, -28, 1.35]].map(([x, y, r, q]) => g(p([[-20, -2], [-14, -11], [-4, -8], [4, -5], [12, -10], [21, -3], [20, 7], [11, 11], [2, 7], [-8, 10], [-18, 7]], '#d79a4e', 4) + line([[-12, -3], [-6, 2]], 2.5, '#8a5a24') + line([[8, -2], [14, 3]], 2.5, '#8a5a24'), { x, y, r, s: q })).join('') + p([[-40, 50], [-46, -30], [-30, -22], [-14, -32], [2, -22], [18, -32], [32, -22], [46, -30], [40, 50]], '#e8d8ac', 5) + f([[16, -28], [32, -19], [43, -26], [37, 47], [14, 47]], '#a08650') + f([[-43, 0], [43, 0], [41, 28], [-41, 28]], K.rood) + text('PEANUTS', 0, 22, 22, { sw: 3 });
// De strohoed (terugkerend voorwerp): op een hoofd via hoed: 'stro'. Hier los, 230 breed, oorsprong midden op de rand. om: ondersteboven als stembus, met n briefjes
export function strohoed({ om = false, n = 0 } = {}) {
  const S = '#ecc865', D = '#a87a2c';
  if (om) return Array.from({ length: Math.min(9, n) }, (_, i) => g(p([[-24, -34], [24, -34], [24, 34], [-24, 34]], K.papier, 4) + krabbel(-14, -10, 28, i), { x: -58 + ((i * 47) % 118), y: -26 - ((i * 13) % 26), r: ((i * 67) % 80) - 40 })).join('') + p([[-116, -6], [116, -6], [100, 12], [-100, 12]], S, 6) + f([[20, -3], [112, -3], [98, 9], [20, 9]], D) + p([[-74, 12], [74, 12], [66, 92], [-66, 92]], S, 6) + f([[20, 15], [71, 15], [63, 89], [26, 89]], D) + p([[-73, 16], [73, 16], [71, 40], [-71, 40]], K.rood, 4) + f([[22, 18], [71, 18], [69, 38], [24, 38]], K.roodS);
  return p([[-66, -8], [-70, -86], [70, -86], [66, -8]], S, 6) + f([[18, -83], [67, -83], [63, -10], [24, -10]], D) + [-68, -50].map((y) => line([[-66, y], [10, y]], 3, D)).join('') + p([[-68, -36], [68, -36], [67, -10], [-67, -10]], K.rood, 5) + f([[22, -34], [66, -34], [65, -12], [24, -12]], K.roodS) + p([[-118, -12], [118, -12], [106, 8], [-106, 8]], S, 6) + f([[20, -9], [113, -9], [104, 5], [24, 5]], D);
}
// Wandklok, straal 84, midden. uur en minuut
export const wandklok = ({ uur = 11, minuut = 43, r = 84 } = {}) => p(veelhoek(0, 0, r + 18, 16, 0.5), K.hout, 7) + f(veelhoek(0, 0, r + 15, 16, 0.5).filter(([x, y]) => x + y > 0), K.houtS) + p(veelhoek(0, 0, r, 16, 0.5), '#f4ead2', 5) + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return line([[Math.sin(a) * r * 0.88, -Math.cos(a) * r * 0.88], [Math.sin(a) * r * 0.74, -Math.cos(a) * r * 0.74]], i % 3 ? 4 : 8); }).join('') + g(p([[-6, 10], [6, 10], [3, -r * 0.5], [-3, -r * 0.5]], INK, 2), { r: (uur % 12) * 30 + minuut / 2 }) + g(p([[-4, 12], [4, 12], [2, -r * 0.76], [-2, -r * 0.76]], INK, 2), { r: minuut * 6 }) + ell(0, 0, 7, 7, K.rood);
export { veelhoek };
