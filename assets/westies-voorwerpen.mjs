// Voorwerpen voor de video over de Westies (New York, 1959 tot nu). Alles is eigen ontwerp, zonder merken.
// Tenzij anders vermeld is de oorsprong het midden onder.
import { p, f, o, line, ell, rect, g, text, lerp, clamp, prog, smooth, easeOut, INK } from './teken.mjs';

export const KW = {
  geel: '#ffd24a', creme: '#f4ead2', papier: '#eadcb8', papierS: '#b59c6c', rood: '#d0303c', roodS: '#7c1628',
  hout: '#a8643a', houtS: '#64341f', houtD: '#3a1d16', goud: '#e0a93c', goudS: '#8a5a1c', staal: '#8d97aa', staalS: '#4a5268',
  baksteen: '#9c4436', baksteenS: '#5c2430', pruik: '#b5813f', pruikS: '#6b4420', pruikL: '#d9a860', hoed: '#4b4258', hoedS: '#28213a', lamp: '#ffe9a8',
};
export const rnd = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };
export const blok = (x, y, b, h, c, sw = 6) => p([[x, y], [x + b, y], [x + b, y + h], [x, y + h]], c, sw);
export const veelhoek = (x, y, r, n = 14, d = 0, ry = r) => Array.from({ length: n }, (_, i) => { const a = ((i + d) / n) * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * ry]; });
// Snijdt een veelhoek af langs een horizontale lijn, zonder clipPath. kant 1 = houd alles onder y, -1 = alles erboven
export const snij = (l, y, kant = 1) => l.flatMap((a, i) => { const b = l[(i + 1) % l.length], in1 = (a[1] - y) * kant >= 0, in2 = (b[1] - y) * kant >= 0, m = [lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1] || 1)), y]; return in1 ? (in2 ? [a] : [a, m]) : in2 ? [m] : []; });
let knr = 0;
// Knipt svg bij tot een veelhoek
export const uitsnede = (punten, svg) => { const id = `wk${++knr}`; return `<clipPath id="${id}"><polygon points="${punten.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}"/></clipPath><g clip-path="url(#${id})">${svg}</g>`; };

// ---------- De vermomming ----------
// De pruik los (oorsprong: kruin-midden van het hoofd waar hij op past, onderrand op y 0). 230 breed, 250 hoog. scheef: graden
export function pruik({ scheef = 0, leeg = true } = {}) {
  const c = KW.pruik, s = KW.pruikS;
  return g((leeg ? p([[-70, -6], [-78, -104], [-36, -142], [40, -142], [80, -104], [72, -6], [30, -22], [-30, -22]], '#2c1a16', 6) : '') +
    p([[-106, 8], [-118, -70], [-108, -150], [-70, -206], [-10, -228], [56, -218], [102, -168], [118, -84], [110, 8], [88, -14], [76, 10], [66, -40], [70, -100], [34, -126], [14, -96], [-10, -130], [-40, -92], [-62, -104], [-66, -36], [-78, 8], [-90, -12]], c, 7) +
    f([[40, -216], [56, -214], [99, -166], [114, -84], [107, 0], [89, -20], [77, 2], [70, -42], [74, -102], [48, -122], [70, -160]], s) +
    line([[-20, -222], [-52, -160], [-58, -112]], 5, s) + line([[-84, -170], [-98, -100], [-92, -30]], 5, s) + line([[8, -222], [28, -170], [34, -132]], 5, s) + f([[-62, -192], [-30, -210], [-44, -176], [-74, -146]], KW.pruikL), { r: scheef });
}
// Houten kapstandaard met een glad hoofd zonder gezicht; zet de pruik er met pruikstandaard({ pruik: true }) op. 320 hoog
export function pruikstandaard({ pruik: met = true, scheef = 0, draai = 0 } = {}) {
  const c = '#d8c7a6', s = '#8d7a62', x = draai * 14;
  return p([[-64, 0], [-56, -18], [56, -18], [64, 0]], KW.hout, 6) + f([[16, -15], [54, -15], [60, -3], [16, -3]], KW.houtS) + p([[-13, -18], [-13, -70], [13, -70], [13, -18]], KW.hout, 5) +
    p([[-28, -64], [28, -64], [26, -104], [58, -150], [66, -226], [40, -280], [-40, -280], [-66, -226], [-58, -150], [-26, -104]], c, 7) + f([[20 + x, -277], [39, -277], [62, -226], [55, -152], [23, -102], [24, -67], [8, -67], [10, -104], [32 + x, -160]], s) + line([[x - 4, -222], [x - 9, -172], [x + 8, -168]], 5, s) +
    (met ? g(pruik({ leeg: false, scheef }), { y: -128, x, s: 0.82 }) : '');
}
// Slappe vilten hoed van opzij/voren, los op tafel of in een hand. 300 breed, 130 hoog
export const vilthoed = () => p([[-92, -22], [-82, -106], [-44, -130], [0, -112], [44, -130], [82, -106], [92, -22]], KW.hoed, 7) + f([[20, -116], [44, -126], [79, -104], [88, -24], [30, -24]], KW.hoedS) + p([[-93, -48], [93, -48], [95, -20], [-95, -20]], '#1d1526', 5) + p([[-156, -24], [-96, -30], [96, -30], [156, -24], [118, 2], [-118, 2]], KW.hoed, 7) + f([[24, -26], [96, -26], [146, -21], [116, -2], [30, -2]], KW.hoedS) + line([[-66, -98], [-72, -58]], 5, '#6f6482');
// Zonnebril van voren, oorsprong midden tussen de glazen. 190 breed. poten: opengeklapt
export const zonnebril = ({ poten = false, glans = 1 } = {}) => (poten ? line([[-88, -14], [-104, -40], [-70, -52]], 9) + line([[88, -14], [104, -40], [70, -52]], 9) : '') +
  [-1, 1].map((s) => p([[s * 10, -24], [s * 88, -28], [s * 92, -2], [s * 72, 28], [s * 32, 30], [s * 12, 8]], '#17121f', 7) + (glans ? f([[s * 46 - 22, -19], [s * 46 - 2, -20], [s * 46 - 22, 20], [s * 46 - 30, 8]], '#57698c') : '')).join('') + line([[-12, -16], [0, -21], [12, -16]], 9) + line([[-88, -26], [-12, -22]], 4, '#6c5a3a') + line([[12, -22], [88, -26]], 4, '#6c5a3a');
// Potlood met de punt op (0,0), steel naar rechtsboven. kleur: 'rood' (kaart) of 'bruin' (schmink)
export function potlood({ kleur = 'rood', L = 230 } = {}) {
  const [c, s, pt] = kleur === 'rood' ? [KW.rood, KW.roodS, KW.rood] : ['#6a4630', '#3a2418', '#2b1a16'];
  return g(p([[0, 0], [34, -13], [34, 13]], '#e6c899', 5) + f([[-2, 0], [17, -7], [17, 7]], pt) + p([[34, -13], [L, -13], [L, 13], [34, 13]], c, 5) + f([[37, 2], [L - 3, 2], [L - 3, 10], [37, 10]], s) + (kleur === 'rood' ? p([[L, -13], [L + 18, -13], [L + 18, 13], [L, 13]], KW.goud, 5) + p([[L + 18, -12], [L + 38, -12], [L + 42, 0], [L + 38, 12], [L + 18, 12]], '#e8a296', 5) : p([[L, -13], [L + 50, -11], [L + 50, 11], [L, 13]], KW.goud, 5) + f([[L + 3, 2], [L + 47, 2], [L + 47, 8], [L + 3, 10]], KW.goudS)), { r: -58 });
}
// Blikje schmink (open) met deksel ernaast, 120 breed
export const schmink = ({ open = true } = {}) => p([[-60, 0], [-60, -34], [60, -34], [60, 0]], KW.goud, 6) + f([[14, -31], [57, -31], [57, -3], [14, -3]], KW.goudS) + ell(0, -36, 60, 15, KW.goud, 6) + (open ? ell(0, -37, 47, 10, '#dba684', 4) + f([[-20, -41], [10, -43], [22, -35], [-8, -33]], '#b57a5c') : '') + line([[-46, -17], [6, -17]], 4, '#fbe3a0');
// Sponsje in de hand: oorsprong midden
export const spons = () => p([[-34, -20], [26, -24], [36, 2], [24, 22], [-30, 20], [-38, 0]], '#e9c27c', 6) + f([[6, -20], [25, -21], [32, 2], [22, 18], [2, 18]], '#a8783e') + [[-18, -4], [-6, 8], [-22, 10]].map(([x, y]) => ell(x, y, 3, 3, '#a8783e')).join('');
// Poederkwast in een pot
export const kwast = () => p([[-9, -30], [-7, -120], [7, -120], [9, -30]], '#3a1d2a', 5) + p([[-11, -120], [-32, -170], [-24, -206], [0, -218], [26, -204], [32, -168], [11, -120]], '#e7c6a8', 6) + f([[6, -213], [24, -202], [29, -168], [9, -123], [3, -123]], '#a77d66') + p([[-38, 0], [-44, -72], [44, -72], [38, 0]], '#35618a', 6) + f([[10, -69], [41, -69], [35, -3], [10, -3]], '#1c3552');
// Scheurkalender met de datum uit het script. 190 x 230, oorsprong bovenrand midden
export const kalender = ({ maand = 'APRIL', dag = '25', jaar = '1985', krul = 0 } = {}) => blok(-92, 8, 184, 222, '#8d7a62', 5) + blok(-95, 0, 190, 218, KW.creme, 6) + f([[30, 54], [92, 54], [92, 215], [50, 215]], '#cdbd98') + blok(-95, 0, 190, 54, KW.rood, 6) + f([[30, 3], [92, 3], [92, 51], [36, 51]], KW.roodS) +
  text(maand, 0, 43, 40, { fill: '#fff4dc', sw: 0, ls: 3 }) + text(dag, 0, 166, 118, { fill: '#1b1422', sw: 0 }) + text(jaar, 0, 206, 32, { fill: '#7c1628', sw: 0, ls: 4 }) + [-50, 50].map((x) => ell(x, -2, 8, 12, KW.staal, 4)).join('') + (krul ? p([[95, 218], [95 - 50 * krul, 218], [95, 218 - 50 * krul]], '#b59c6c', 4) : '');

// ---------- Licht ----------
// Peertje voor rond de spiegel: aan 0..1. Oorsprong midden
export const peertje = (aan = 1) => (aan > 0.3 ? ell(0, 0, 30, 30, KW.lamp).replace('/>', ` fill-opacity="${(0.28 * aan).toFixed(2)}"/>`) : '') + p(veelhoek(0, 0, 19, 8, 0.5), aan > 0.3 ? '#ffe08a' : '#6b5d5c', 5) + (aan > 0.3 ? p(veelhoek(-3, -3, 9, 8, 0.5), '#fffbe6', 0.01) : f([[-9, -9], [0, -12], [-9, 2]], '#a4989a'));
// Hanglamp aan een snoer. Oorsprong: ophangpunt; de peer zit op (0, L). Kantel met g(.., { r }). aan 0..1
export const hanglamp = ({ L = 420, aan = 1 } = {}) => line([[0, 0], [0, L - 90]], 7) + (aan > 0.3 ? ell(0, L - 2, 46, 46, KW.lamp).replace('/>', ' fill-opacity="0.35"/>') + p(veelhoek(0, L, 22, 10), '#fff6cf', 4) : p(veelhoek(0, L, 22, 10), '#6b5d5c', 4)) + p([[-16, L - 92], [16, L - 92], [26, L - 62], [112, L - 8], [-112, L - 8], [-26, L - 62]], '#3f7a6a', 7) + f([[6, L - 89], [14, L - 89], [24, L - 60], [102, L - 11], [26, L - 11]], '#1c443f') + line([[-92, L - 14], [-28, L - 54]], 4, '#7fb8a0');

// ---------- Duif ----------
// Duif van opzij, kijkt naar rechts (gebruik sx: -1 voor links). Oorsprong: poten. 130 lang, 92 hoog
// pik 0..1: kop omlaag; wip: kopbeweging; vlieg: undefined = zit, anders vleugelfase (1 = één slag)
export function duif({ pik = 0, wip = 0, vlieg, i = 0, egaal } = {}) {
  const [c, s, l] = [['#7f8aa6', '#4a5270', '#b9c2d4'], ['#a59aa6', '#5f5468', '#d8cfd4'], ['#5c6788', '#333a58', '#8e9ab6']][i % 3], W = (a, c2, sw = 5) => p(a, egaal ?? c2, sw);
  const kop = (x, y, r) => g(W([[-16, 22], [-20, -2], [-8, -20], [10, -20], [20, -8], [18, 6], [6, 24]], s) + W([[18, -8], [35, 0], [18, 4]], '#e8b06a', 4) + (egaal ? '' : ell(8, -6, 5, 5, '#ff9a45', 2.5) + f([[-16, 12], [14, 10], [8, 21], [-14, 20]], '#4f8a78')), { x, y, r });
  if (vlieg !== undefined) {
    const a = Math.sin(vlieg * Math.PI * 2), h = Math.cos(a * 1.1), w = (k, c2, cs) => W([[34, -4], [14 + k * 8, -62 * a - 16 * h], [-28 + k * 8, -122 * a - 20 * h], [-64 + k * 8, -126 * a - 4], [-54 + k * 8, -96 * a + 8 * h], [-68 + k * 8, -84 * a + 20 * h], [-46 + k * 8, -52 * a + 24 * h], [-48 + k * 8, -36 * a + 32 * h], [-24, 12]], c2) + (egaal ? '' : f([[-30 + k * 8, -114 * a - 15 * h], [-61 + k * 8, -122 * a - 3], [-51 + k * 8, -95 * a + 6 * h], [-63 + k * 8, -82 * a + 17 * h], [-30 + k * 8, -80 * a]], cs));
    return g(w(3, s, INK) + W([[-58, 2], [-104, -12], [-112, 4], [-98, 20], [-54, 18]], s) + W([[-62, 4], [-20, -16], [34, -14], [52, 0], [30, 20], [-22, 26]], c) + (egaal ? '' : f([[-56, 8], [44, 6], [29, 17], [-22, 23]], s)) + kop(54, -12, 6) + w(0, c, s), { y: -40 });
  }
  return [-6, 12].map((x) => line([[x, -18], [x + 2, 0], [x + 15, 0]], 5, egaal ?? '#c9605a')).join('') + W([[-44, -34], [-92, -18], [-88, -4], [-36, -16]], s) + W([[-50, -30], [-34, -56], [4, -68], [36, -60], [42, -36], [22, -14], [-22, -12]], c) + (egaal ? '' : f([[-18, -20], [38, -42], [40, -35], [21, -17], [-20, -15]], s) + p([[-48, -32], [-24, -54], [14, -52], [6, -32], [-30, -22]], l, 4) + line([[-36, -30], [2, -38]], 4, s) + line([[-30, -40], [6, -46]], 4, s)) + kop(lerp(36 + wip * 7, 62, pik), lerp(-78, -16, pik), pik * 62);
}
// Zwerm die opvliegt. k 0..1 (van de stoeprand tot uit beeld), oorsprong: plek van opvliegen. n duiven
export function zwerm(k, { n = 9, t = 0, breed = 420, hoog = 1100, egaal, dir = 1 } = {}) {
  return Array.from({ length: n }, (_, i) => {
    const u = clamp((k - rnd(i) * 0.16) / 0.84), x = (rnd(i * 3) - 0.5) * breed + dir * easeOut(u) * (160 + 620 * rnd(i * 7)), y = (rnd(i * 5) - 0.5) * 50 - u * hoog * (0.8 + 0.4 * rnd(i * 9)) - Math.sin(u * 9 + i) * 16;
    return g(u <= 0 ? duif({ i, egaal, wip: Math.sin(t * 5 + i) }) : duif({ i, egaal, vlieg: t * (4.2 + rnd(i * 11)) + rnd(i) }), { x, y, s: lerp(0.95, 0.55, u), sx: u <= 0 ? (i % 2 ? 1 : -1) : dir * (rnd(i * 13) > 0.22 ? 1 : -1), r: u <= 0 ? 0 : -dir * 16 });
  }).join('');
}

// ---------- Auto's ----------
// Hoekige sedan uit de jaren tachtig, zonder merk, rijdt naar rechts. Oorsprong: op de weg, midden. 860 lang, 265 hoog.
// kleur: 'groen' (de auto van de dader) | 'taxi' | 'blauw' | 'bordeaux'. rol: wielhoek in graden. deur 0..1: achterportier open (naar ons toe). bestuurder: svg met oorsprong op de stoel (wordt achter het raam geknipt)
const AUTO = { groen: ['#4f6b5a', '#26392f', '#7f9a84'], taxi: ['#f0b32e', '#9c6614', '#ffdc7a'], blauw: ['#4a6a94', '#243a58', '#7d9cc0'], bordeaux: ['#8a3440', '#4a1826', '#bd646a'], zand: ['#c0a478', '#77603e', '#e2cba2'] };
export function auto({ kleur = 'groen', rol = 0, deur = 0, bestuurder = '', lampen = false } = {}) {
  const [c, s, l] = AUTO[kleur], glas = '#26364e', R1 = [[18, -250], [128, -248], [204, -166], [18, -166]], R2 = [[-178, -248], [-2, -250], [-2, -166], [-206, -166]];
  const wiel = (x) => ell(x, -50, 54, 54, INK) + ell(x, -50, 46, 46, '#221d2b') + ell(x, -50, 29, 29, KW.staal, 5) + Array.from({ length: 5 }, (_, i) => { const a = ((rol + i * 72) * Math.PI) / 180; return line([[x, -50], [x + Math.cos(a) * 23, -50 + Math.sin(a) * 23]], 6, KW.staalS); }).join('') + ell(x, -50, 8, 8, '#d9dfe8', 3);
  let u = f([[-430, 4], [430, 4], [390, 16], [-390, 16]], '#07060c', 0.55) + p([[-430, -60], [-424, -150], [-396, -168], [-214, -172], [-182, -262], [140, -262], [222, -170], [404, -146], [428, -120], [432, -58], [400, -42], [-402, -42]], c, 7);
  u += f([[-428, -62], [430, -62], [431, -58], [399, -45], [-401, -45]], s) + f([[-426, -112], [429, -104], [430, -62], [-428, -62]], s) + line([[-420, -128], [425, -116]], 5, l);
  u += f([[-180, -259], [138, -259], [146, -250], [-184, -250]], l);
  u += p(R2, glas, 6) + uitsnede(R1, `${rect(0, -260, 220, 100, glas)}${bestuurder ? g(bestuurder, { x: 74, y: -166 }) : ''}`) + uitsnede(R2, f([[-150, -260], [-110, -260], [-160, -160], [-200, -160]], '#5f7896')) + uitsnede(R1, f([[40, -260], [62, -260], [22, -160], [0, -160]], '#5f7896')) + o(R1, 6);
  u += line([[8, -256], [8, -60], [-190, -60]], 5) + line([[206, -160], [210, -86], [190, -60], [8, -60]], 5) + line([[-206, -164], [-210, -60]], 5) + [-36, 170].map((x) => blok(x, -146, 30, 9, '#d9dfe8', 3.5)).join('');
  u += [[-290], [284]].map(([x]) => p([[x - 74, -42], [x - 62, -88], [x - 30, -112], [x + 30, -112], [x + 62, -88], [x + 74, -42]], '#0d0a13', 6) + wiel(x)).join('');
  u += p([[408, -142], [428, -120], [429, -98], [404, -98]], lampen ? '#fff2b0' : '#f2e3b2', 5) + p([[-424, -148], [-408, -148], [-408, -102], [-427, -102]], KW.rood, 5) + p([[388, -74], [444, -74], [444, -46], [388, -46]], KW.staal, 6) + p([[-444, -74], [-388, -74], [-388, -46], [-444, -46]], KW.staal, 6) + p([[196, -168], [204, -190], [226, -188], [224, -168]], s, 5);
  if (kleur === 'taxi') u += blok(-62, -296, 104, 34, '#fff0b8', 6) + text('TAXI', -10, -270, 24, { fill: '#1b1422', sw: 0, ls: 2 }) + Array.from({ length: 26 }, (_, i) => blok(-196 + i * 15, -104 + (i % 2) * 10, 15, 10, '#1b1422', 0.01)).join('');
  if (deur > 0) { // portier zwaait naar ons toe: bredere, lagere plaat met eigen raam
    const k = deur, X = ([x, y]) => { const a = 8 - x; return [8 - a * lerp(1, 0.46, k), y + k * a * (0.1 + (y + 256) * 0.00085)]; }, P = (l) => l.map(X);
    u += p([[-206, -164], [-206, -60], [8, -60], [8, -256], [-178, -256]], '#120d18', 6) + f([[-196, -150], [-60, -150], [-46, -66], [-196, -66]], '#3d2c34') +
      p(P([[8, -258], [-178, -258], [-206, -166], [-206, -56], [8, -56]]), c, 6) + f(P([[5, -112], [-203, -106], [-203, -60], [5, -60]]), s) + p(P([[-6, -246], [-168, -246], [-192, -172], [-6, -170]]), glas, 5) + f(P([[-60, -243], [-100, -243], [-130, -175], [-80, -175]]), '#5f7896') + p(P([[-196, -148], [-160, -148], [-160, -138], [-196, -138]]), '#d9dfe8', 3.5) + line(P([[8, -258], [8, -56]]), 8);
  }
  return u;
}

// ---------- Borden ----------
// Straatnaambord zoals in het oude Manhattan: geel met zwarte letters. Oorsprong midden. b: halve breedte
export const straatbord = (tekst, { b = tekst.length * 17 + 26, h = 31, maat = 46, sw = 6 } = {}) => p([[-b, -h], [b, -h], [b, h], [-b, h]], '#f2bd36', sw) + f([[b * 0.5, -h + 3], [b - 3, -h + 3], [b - 3, h - 3], [b * 0.38, h - 3]], '#c98a1e') + `<rect x="${-b + 8}" y="${-h + 7}" width="${b * 2 - 16}" height="${h * 2 - 14}" fill="none" stroke="#1b1422" stroke-width="3"/>` + text(tekst, 0, maat * 0.37, maat, { fill: '#1b1422', sw: 0, ls: 2 });
// Het grote buurtbord HELL'S KITCHEN op twee palen, 620 x 150, oorsprong midden van het bord. sticker: svg bovenop
export const buurtbord = ({ tekst = "HELL'S KITCHEN", b = 310, paal = 620, r = 0 } = {}) => [-b + 70, b - 70].map((x) => p([[x - 13, 60], [x + 13, 60], [x + 13, paal], [x - 13, paal]], KW.staal, 6) + f([[x + 2, 76], [x + 10, 76], [x + 10, paal - 3], [x + 2, paal - 3]], KW.staalS)).join('') +
  g(p([[-b, -76], [b, -76], [b, 76], [-b, 76]], '#2f5d4c', 8) + f([[b * 0.35, -72], [b - 4, -72], [b - 4, 72], [b * 0.16, 72]], '#1b3c36') + `<rect x="${-b + 14}" y="-62" width="${b * 2 - 28}" height="124" fill="none" stroke="#f4ead2" stroke-width="5"/>` + text(tekst, 0, 32, 88, { sw: 0, ls: 4 }) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => ell(x * (b - 27), y * 49, 5, 5, '#cbd3da', 3)).join(''), { r });
// Papieren bordje CLINTON. 520 x 128, oorsprong midden. krul 0..1: laat vanaf rechtsonder los (k = hoe ver de omslag is); plat 0..1: 0 = nog in de handen gebogen
export function clinton({ krul = 0, tekst = 'CLINTON', b = 268, h = 66 } = {}) {
  const k = clamp(krul), L = [[-b, -h], [b, -h], [b, h], [-b, h]];
  const plaat = (x1 = b) => f(L, KW.creme) + f([[b * 0.3, -h], [b, -h], [b, h], [b * 0.12, h]], '#d3c39c') + `<rect x="${-b + 12}" y="${-h + 11}" width="${b * 2 - 24}" height="${h * 2 - 22}" fill="none" stroke="#35618a" stroke-width="5"/>` + text(tekst, 0, 37, 102, { fill: '#24466a', sw: 0, ls: 10 });
  if (k <= 0.01) return plaat() + o(L, 6);
  // vouwlijn schuift van de hoek rechtsonder naar links; het omgeslagen deel is het gespiegelde stuk
  const a = lerp(b * 1.02, -b * 0.8, k), e = lerp(b * 1.5, -b * 0.2, k), yB = h, yT = -h; // vouw gaat door (a, h) en (e, -h)
  const X = (x) => Math.min(b, x), yE = e > b ? lerp(yB, yT, (b - a) / (e - a)) : yT; // waar de vouw de rand raakt
  const blijft = e > b ? [[-b, -h], [b, -h], [b, yE], [a, h], [-b, h]] : [[-b, -h], [e, -h], [a, h], [-b, h]];
  const spiegel = ([x, y]) => { const dx = e - a, dy = yT - yB, n = dx * dx + dy * dy, u = ((x - a) * dx + (y - yB) * dy) / n, px = a + u * dx, py = yB + u * dy; return [px + (px - x) * 0.72, py + (py - y) * 0.72]; };
  const om = e > b ? [[a, h], spiegel([b, h]), [b, yE]] : [[a, h], spiegel([b, h]), spiegel([b, -h]), [e, -h]];
  return uitsnede(blijft, plaat()) + o(blijft, 6) + f(om.map(([x, y]) => [x - 8, y + 12]), INK, 0.3) + p(om, '#a89468', 6) + f([om[0], om[1], [lerp(om[0][0], om[om.length - 1][0], 0.5), lerp(om[0][1], om[om.length - 1][1], 0.5)]], '#8b774e') + (X(a) ? '' : '');
}
// Twee brievenbussen met dezelfde naam (regel 24-25). Oorsprong midden onder, 380 x 300
export const brievenbussen = ({ klep = [0, 0], post = [0, 0] } = {}) => [-98, 98].map((x, i) => g((post[i] ? p([[-46, -214], [-38, -270], [44, -262], [40, -210]], KW.creme, 5) + line([[-22, -246], [20, -242]], 4, KW.papierS) : '') + blok(-82, -216, 164, 216, '#4a6a94', 7) + f([[20, -213], [79, -213], [79, -3], [36, -3]], '#243a58') + g(p([[-70, 0], [70, 0], [70, 34], [-70, 34]], '#7d9cc0', 5), { y: -200, sy: 1 - klep[i] * 0.8 }) + blok(-72, -140, 144, 56, KW.creme, 5) + text('M. SPILLANE', 0, -103, 25, { fill: '#1b1422', sw: 0, ls: 1 }) + ell(0, -42, 9, 9, KW.goud, 4), { x })).join('');
// Envelop zonder leesbare tekst, oorsprong midden. 110 x 72
export const brief = ({ r = -8 } = {}) => g(blok(-55, -36, 110, 72, KW.creme, 5) + line([[-52, -33], [0, 6], [52, -33]], 4) + blok(28, 8, 18, 20, KW.rood, 3), { r });
// Rond klokje aan een gevel. uur, minuut, sec. Oorsprong midden, straal 78
export function klok({ uur = 12, minuut = 0, sec, r = 78 } = {}) { const w = (a, L, sw, c = INK) => { const q = ((a - 90) * Math.PI) / 180; return line([[-Math.cos(q) * L * 0.18, -Math.sin(q) * L * 0.18], [Math.cos(q) * L, Math.sin(q) * L]], sw, c); }; return p(veelhoek(0, 0, r, 16, 0.5), KW.goud, 7) + f(veelhoek(0, 0, r - 4, 16, 0.5).slice(13).concat(veelhoek(0, 0, r - 4, 16, 0.5).slice(0, 5)), KW.goudS) + p(veelhoek(0, 0, r - 15, 16, 0.5), KW.creme, 5) + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, q = r - 21; return line([[Math.cos(a) * q, Math.sin(a) * q], [Math.cos(a) * (q - (i % 3 ? 6 : 12)), Math.sin(a) * (q - (i % 3 ? 6 : 12))]], i % 3 ? 3 : 5); }).join('') + w(uur * 30 + minuut / 2, r * 0.42, 9) + w(minuut * 6, r * 0.62, 6) + (sec === undefined ? '' : w(sec * 6, r * 0.64, 3.5, KW.rood)) + ell(0, 0, 6, 6, INK); }
// Waslijn tussen twee punten met wapperend goed
export function waslijn([x0, y0], [x1, y1], { t = 0, zaad = 1, zak = 34, s = 1, nacht = false } = {}) {
  const pt = (k) => [lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(k * Math.PI) * zak], n = Math.max(3, Math.round(Math.abs(x1 - x0) / (92 * s)));
  const kl = nacht ? [['#6d7896', '#3d4664'], ['#5a4a6a', '#33283f'], ['#4a6078', '#293648']] : [['#f4ead2', '#b8a98a'], ['#c9515a', '#7c2636'], ['#7fa8c4', '#466a88'], ['#e6b45a', '#9a6c26'], ['#f4ead2', '#b8a98a']];
  let u = line(Array.from({ length: 15 }, (_, i) => pt(i / 14)), 4);
  for (let i = 0; i < n; i++) {
    const [x, y] = pt((i + 0.6) / (n + 0.2)), w = Math.sin(t * 2.1 + i * 1.3 + zaad) * 9, [c, cs] = kl[(zaad * 2 + i * 3) % kl.length], k = [0, 2, 3, 1, 2, 0, 1][(zaad + i) % 7];
    const v = k === 0 ? [[-38, 0], [-18, 0], [0, 8], [18, 0], [38, 0], [52 + w * 0.3, 26], [34 + w * 0.3, 36], [32 + w, 92], [-32 + w, 92], [-34 + w * 0.3, 36], [-52 + w * 0.3, 26]] : k === 1 ? [[-26, 0], [26, 0], [30 + w, 108], [6 + w, 108], [w * 0.4, 40], [-6 + w, 108], [-30 + w, 108]] : k === 2 ? [[-44, 0], [44, 0], [44 + w, 84], [w, 90], [-44 + w, 84]] : [[-13, 0], [13, 0], [13 + w * 0.6, 44], [30 + w, 58], [26 + w, 72], [-13 + w * 0.6, 62]];
    u += g(p(v, c, 5) + f(k === 1 ? [[10, 3], [24, 3], [27 + w, 105], [9 + w, 105]] : k === 3 ? [[2, 3], [10, 3], [10 + w * 0.6, 44], [2 + w * 0.6, 56]] : [[14, 5], [k ? 41 : 33, 3], [30 + w, k ? 82 : 89], [14 + w, k ? 84 : 89]], cs) + line([[-16, -7], [-16, 6]], 4.5, KW.hout) + line([[16, -7], [16, 6]], 4.5, KW.hout), { x, y, s });
  }
  return u;
}
// Trapladder, oorsprong midden onder, h hoog
export const ladder = ({ h = 420 } = {}) => line([[60, -h], [150, 0]], 16) + line([[60, -h], [150, 0]], 7, KW.houtS) + Array.from({ length: Math.floor(h / 62) }, (_, i) => { const y = -40 - i * 62, x = lerp(-96, -24, -y / h), x2 = lerp(96, 64, -y / h); return blok(x, y, x2 - x, 14, KW.hout, 5); }).join('') + [[-104, -28], [104, 68]].map(([a, b], i) => p([[a - 9, 0], [b - 9, -h], [b + 9, -h], [a + 9, 0]], i ? KW.houtS : KW.hout, 5)).join('') + blok(-44, -h - 14, 128, 20, KW.hout, 6);
