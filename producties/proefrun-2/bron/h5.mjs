// Hoofdstuk 5: Objection! Bezwaar en brief als een steeds snellere machine, een partij tennis met pamfletten,
// een Galileo die stiekem kijkt, en dan de ene vraag die geen brief kan oplossen.
import fs from 'node:fs';
import { g, kader, rect, f, line, ell, lerp, prog, clamp, smooth, easeIn, easeOut, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[4];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
// Regel 62 staat al groot in beeld (de vraag); een ondertitel met dezelfde woorden eronder zou de grap verdubbelen
const REGELS = H.regels.slice(0, -1), sl = T.sleutels;

// ---------- DE VRAAG: vaste kadrering. Hoofdstuk 7 (regel 87) spiegelt dit met Vrain-Lucas ----------
// Alle tijden zijn seconden ten opzichte van het begin van de stemregel "Where are you getting these?" (hier regel 62, daar regel 87).
export const VRAAG = {
  t0: STEM[13], // hier 40.046; in hoofdstuk 7: STEM[10] = 33.941
  snede: -1.75, // harde snede naar dit shot; vanaf hier is er geen enkel geluid behalve de stem
  op: -0.7, // de blik gaat van omlaag (naar het papier) recht de lens in, in 0,2 s; daarna staat alles stil
  tekst: [0, 3.2], // T.vraag(t, t0, t0 + 3.2) met de standaardwaarden: midden, y = 190, maat 58
  knipper: [1.9, 2.08], // de enige knippering in het hele shot
  oog: [960, 500], // de ooglijn staat op dit beeldpunt, het hoofd recht van voren in het midden (draai 0, kr 0)
  schaal: [1.9, 2.05], // beeldpunten per figuureenheid, bij de snede en bij +3.2 (gelijkmatig langzaam inzoomen)
  // gezicht: mond 0.2, geen wide; papier (daar: boeken) links, rechts en voor tot aan de kin; geen ondertitel bij deze regel
};
// svg: de scène; oog: [x, y] van de ooglijn in de scène; s: schaal van het figuur in de scène
export const vraagCamera = (svg, t, { t0 = VRAAG.t0, oog, s }) => T.camera(svg, { z: lerp(...VRAAG.schaal, prog(t, t0 + VRAAG.snede, t0 + VRAAG.tekst[1])) / s, cx: oog[0], cy: oog[1], naarX: VRAAG.oog[0], naarY: VRAAG.oog[1] });
export const vraagKop = (t, t0 = VRAAG.t0) => ({ look: 0, lookY: sl(t, [[t0 + VRAAG.op, 1], [t0 + VRAAG.op + 0.2, 0.12, 'snel']]), blink: t >= t0 + VRAAG.knipper[0] && t < t0 + VRAAG.knipper[1] ? 1 : 0 });

// ---------- Momenten waar beeld en geluid allebei op lopen ----------
export const M = {
  // [stempel, brief vertrekt, brief staat bij het bord, brief duwt het bord om, brief ligt bij Faugère]
  ronde: [[1.75, 3.05, 3.4, 5.02, 5.4], [6.3, 7.0, 7.22, 7.36, 7.6], [7.98, 8.26, 8.4, 8.42, 8.58], [8.72, 8.94, 9.05, 9.06, 9.2], [9.3, 9.46, 9.56, 9.57, 9.68], [9.76, 9.9, 9.97, 9.98, 10.08]],
  bord: 8.3, hoofd: 10.5,
  hof: 10.95, breed: 12.85, slag: [[13.1, 13.62], [14.6, 15.02], [15.1, 15.48], [15.56, 15.9]], plak: 15.9,
  doek: 16.6, critici: 18.6, zwaai: 20.95, bezwaar: 23.25, brief: 24.85, dichtbij: 25.6, kier: 27.62, betrapt: 28.75, dicht: 29.1,
  aanval: 29.95, klap: [30.22, 30.72, 31.14, 31.5], kamer: 31.95, geeft: 32.6, munt: 33.62, weg: 34.0, vinger: 34.35, tweede: 35.15,
  laatste: 35.75, stop: 36.15, neer: 37.75, stil: 38.15, vraag: VRAAG.t0,
};
const pt = (C, x, y) => [(x - C.cx) * C.z + C.naarX, (y - C.cy) * C.z + C.naarY];
const lid = (t, q = {}) => (i, links) => P.academielid(i, { ogen: true, look: links ? 1 : -1, blink: T.knippert(t, i), ...(typeof q === 'function' ? q(i, links) : q) });
// Voorste rij toeschouwers met de donkere bankrand waar de ondertitels op staan
const voorrij = (xs, { buig = 0, dy = 0, y = 945, s = 0.95 } = {}) => xs.map((x, i) => g(P.academielid((i * 3 + 1) % 4, { buig, rand: '#6a6fb0' }), { x, y: y + dy, s: s * (0.95 + ((i * 37) % 10) / 100) })).join('') + rect(-900, y - 14, 3720, 700, '#120f22') + rect(-900, y - 14, 3720, 12, '#c9973a') + line([[-900, y - 16], [2820, y - 16]], 6);
const kaartbrief = (naam, zaad, zwaai = 0) => g(V.prijskaartje({ zwaai, touw: 30 }), { x: 46, y: 96, s: 0.95 }) + V.brief({ naam, zaad });
const slinger = (t, a, graden = 20, demp = 2, w = 11) => (t < a ? 0 : graden * Math.exp(-(t - a) * demp) * Math.cos((t - a) * w));

// ---------- Scène 15: de machine ----------
const FX = { x: 700, y: 1400, s: 1.02 }, VX = { x: 1180, y: 1330, s: 1.02 };
const NAMEN = ['PASCAL', 'NEWTON', 'GALILEO', 'PASCAL', 'BOYLE', 'PASCAL'];
// Stempelhand: 0 = op papier, 1 = hoog
function stempelhoogte(t, S, rust = 0.35) {
  const n = S.find((q) => q >= t - 1e-6), v = S.filter((q) => q < t - 1e-6).at(-1) ?? -9;
  if (n !== undefined) {
    const start = Math.max(n - 0.5, v + 0.1);
    if (t > n - 0.07) return lerp(1, 0, (t - n + 0.07) / 0.07);
    if (t > start) return lerp(start - v < 0.4 ? 0 : rust, 1, easeOut(prog(t, start, n - 0.09)));
  }
  return t - v < 0.1 ? 0 : lerp(0, rust, smooth(prog(t, v + 0.1, v + 0.4)));
}
// Faugère aan een schrijftafel in de zaal
function bureauF(t, Q, op = '', opt = {}) {
  const d = D.decorD({ avond: true, licht: 0, ...opt });
  return D.zaalD(d, lid(t)) + P.aanTafel(P.faugere, { adem: Math.sin(t * 2.4), ...Q }, FX, D.tafelB(180, 1100) + op, 784);
}
const STAPEL15 = [40, 62, 84, 130, 180, 235, 300];
function machine(t) {
  const R = M.ronde, X = sl(t, [[8.0, 960], [8.35, 790], [10.12, 790], [10.35, 1180]]);
  const schud = R.reduce((q, [s]) => q + T.schok(t, s, 9)[1], 0);
  const CL = { z: 1 + 0.1 * smooth(prog(t, 10.12, 10.35)), cx: 700, cy: 500, naarX: X * 0.47, naarY: 500 + schud }, CR = { z: 1, cx: 1180, cy: 500, naarX: X + (1920 - X) * 0.37, naarY: 500 };
  const n = R.filter((q) => t >= q[4]).length, i = R.findIndex((q) => t < q[4]), r = R[i], op = t > 10.1, flauw = prog(t, 5.0, 10);
  // Faugère
  const k = op ? sl(t, [[10.1, 0.35], [10.4, 0.8], [M.hoofd + 0.05, 0.8], [M.hoofd + 0.3, 0.1]]) : stempelhoogte(t, R.map((q) => q[0])), leest = r && t > r[2] && t < r[3];
  const liggend = !r ? '' : g(V.brief({ zaad: i + 3 }) + (t >= r[0] ? g(V.afdruk({ r: -6 }), { s: 0.32, y: -20 }) : ''), { x: 800, y: 800, s: 1.1, sy: 0.24 });
  const fa = bureauF(t, {
    l: [-150, -588], handL: 'plat', r: [lerp(96, 170, k), lerp(-706, -960, k)], handR: 'greep', vastR: V.stempel(),
    kr: sl(t, [[0, 0], [1.5, -4], [1.75, 5, 'snel'], [2.3, 0], [3.4, 0], [3.7, 6], [5.0, 6], [5.3, -5, 'snel'], [6.1, 0]]) + (t > 7.9 && !op ? 3 * Math.sin(t * 17) : 0) + (op ? sl(t, [[M.hoofd, 0], [M.hoofd + 0.08, 5, 'snel'], [M.hoofd + 0.3, 3]]) : 0),
    kop: { kin: sl(t, [[0, 0.2], [1.4, 0.2], [2.0, 1], [3.3, 1], [3.6, 0.2], [5.4, 0.1], [6.5, 0.5], [7.5, 0.1]]), brow: lerp(0.2, 1, flauw), look: sl(t, [[0, 0.5], [2.0, 0.5], [2.4, 0.9], [5.3, 0.9], [5.5, 0], [10.1, 0.6], [10.3, 0]]), lookY: leest || op ? 0 : 0.7, mond: sl(t, [[1.8, -0.6], [2.1, 1], [3.4, 1], [3.6, -1], [6.4, 0.6], [7.3, -1]]), liftR: 0.9, blink: T.knipper(t, 0.6, 3.75, 5.45, 7.7, M.hoofd + 0.16, M.hoofd + 0.34), wide: t > M.hoofd ? 0.3 : 0 },
  }, liggend + g(V.stapel(STAPEL15[n], { zaad: 5, b: 170 }), { x: 390, y: 806 }) + (n > 2 ? g(V.stapel([0, 0, 0, 40, 90, 140, 190][n], { zaad: 8, b: 160 }), { x: 1000, y: 806 }) : ''), { papier: [0, 0.12, 0.25, 0.32, 0.4, 0.48, 0.56][n] });
  // de laatste brief daalt neer op zijn hoofd
  const uh = prog(t, 10.12, M.hoofd), opHoofd = op ? g(g(V.brief({ zaad: 4 }), { sy: lerp(0.8, 0.3, uh) }) + g(V.prijskaartje({ zwaai: Math.sin(t * 14) * 16 * (1 - prog(t, M.hoofd, 10.95)), touw: 26 }), { x: 84, y: 14, s: 0.9 }), { x: FX.x + 8 + Math.sin(uh * 9) * 60 * (1 - uh), y: lerp(-160, FX.y - 1180 * FX.s, uh), s: 0.95, r: lerp(20, 4, uh) }) : '';
  // Vrain-Lucas
  const begin = r ? r[0] + (i ? 0.08 : 0.7) : 0, schrijft = r && t > begin && t < r[1], stuurt = r ? prog(t, r[1] - 0.05, r[1] + 0.06) * (1 - prog(t, r[1] + 0.1, r[1] + 0.35)) : 0, [hsx, hsy] = T.schrijfhand(t * (1 + flauw), schrijft ? 1 : 0);
  const d = D.decorB({ t, kaarsAan: false }), klant = t >= 8.62; // zijn hand schrijft door, zelf kijkt hij beleefd naar de klant
  const vl = d.achter + D.gloed(1420, 640, 560 + Math.sin(t * 9) * 12, false, 0.9) + (t > M.bord ? g(V.bordje(), { x: 1655, y: lerp(120, 372, easeOut(prog(t, M.bord, M.bord + 0.12))), r: slinger(t, M.bord, 26, 3, 13) }) : '') +
    D.waslijn({ x0: 860, x1: 1560, y0: 140, y1: 110, zak: 26, s: 0.74, t, brieven: [{ naam: 'PASCAL', k: 0.13 }, { naam: 'GALILEO', k: 0.66 }] }) +
    P.aanTafel(P.vrain, {
      r: [130 + hsx, -530 + hsy], handR: 'schrijf', vastR: g(V.ganzenveer(), { r: 25 }), veer: false, l: [lerp(-60, -215, stuurt), lerp(-510, -585, stuurt)], handL: stuurt > 0.3 ? 'open' : 'plat', leun: -3 * stuurt, adem: Math.sin(t * 2),
      kr: sl(t, [[1.9, 0], [2.15, -5, 'snel'], [2.5, 0], [4.0, 0], [4.3, 6], [4.7, 0], [8.5, 0], [8.8, 5], [9.6, 5], [9.8, 0]]),
      kop: { look: klant ? sl(t, [[8.62, 0], [9.9, 0], [10.1, -0.9]]) : r && t > r[0] && !schrijft ? -0.9 : 0.4, lookY: klant ? 0.1 : schrijft || t < 1.7 ? 1 : 0.1, mond: sl(t, [[2.2, 0], [2.6, 1]]), brow: -0.4, blink: T.knipper(t, 1.2, 2.45, 4.4, 5.9, 9.2), wide: t > 1.8 && t < 2.3 ? 0.5 : 0 },
    }, VX, D.tafelB(790, 800) + g(V.inktpot(), { x: 1410, y: 806 }) + g(V.kaars(t, { h: 80 }), { x: 1505, y: 806 }) + (r && t < r[1] ? g(V.brief({ zaad: i + 9, vol: prog(t, begin, r[1] - 0.05) }), { x: 1290, y: 802, s: 1.05, sy: 0.21 }) : ''), 784);
  // wat over de scheidslijn gaat, in beeldpunten
  const Y = 640, los = R.map(([s, v, a, h, l], j) => {
    if (t < s || t > l + 0.35) return '';
    let q = '';
    if (t < h) {
      const van = pt(CL, 800, 790), u = easeOut(prog(t, s + 0.03, s + 0.2)), pop = 1 + 0.18 * Math.exp(-(t - s) * 9) * Math.cos((t - s) * 30);
      q += g(V.afdruk({ r: -8 }), { x: lerp(van[0], X, u), y: lerp(van[1], Y, u) - 90 * Math.sin(u * Math.PI), s: lerp(0.35, 0.86, u) * pop, r: j === 0 && t > a ? 2.5 * Math.sin((t - a) * 30) * Math.exp(-(t - a) * 6) : 0 });
    } else { const u = t - h; q += g(V.afdruk({ r: -8 }), { x: X - 420 * u, y: Y - 520 * u + 2600 * u * u, s: 0.86, r: -330 * u }); }
    if (t > v && t < l) {
      const A = pt(CR, 1290, 770), B = [X + 186, Y - 14], E = pt(CL, 420, 766 - STAPEL15[j]), u = easeOut(prog(t, v, a)), w = prog(t, h - 0.02, l);
      const [x, y, sc, ro] = t < a ? [lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(0.4, 1.12, u), lerp(20, 4, u)] : t < h ? [B[0] + (j ? 0 : sl(t, [[4.6, 0], [4.88, 46], [h, 0]])), B[1], 1.12, 4] : [lerp(B[0], E[0], (easeIn(w) + w) / 2), lerp(B[1], E[1], w * w) - 60 * Math.sin(w * Math.PI), lerp(1.12, 0.8, w), lerp(4, -14, w)];
      q += g(kaartbrief(NAMEN[j], j + 3, slinger(t, a, 24, 2.4)), { x, y, s: sc, r: ro });
    }
    return q;
  }).join('');
  const rand = [[X + 66, -20], [X - 66, 1100]], flits = r && t > r[3] && t < r[3] + 0.12;
  return `<clipPath id="links"><polygon points="-10,-20 ${rand[0]} ${rand[1]} -10,1100"/></clipPath><clipPath id="rechts"><polygon points="${rand[0]} 1930,-20 1930,1100 ${rand[1]}"/></clipPath>` +
    `<g clip-path="url(#links)">${T.camera(fa + opHoofd, CL)}</g><g clip-path="url(#rechts)">${T.camera(vl, CR)}</g>` + line(rand, 26) + line(rand, 12, flits ? '#fff3c4' : V.GOUD) + los;
}

// ---------- Scène 16: tennis ----------
const LF = 400, LC = 1520, LY = 1020;
// Pamflet in de lucht: [x, y, r, van Faugère?]
const vlucht = (t) => {
  const A = [LF + 130, 330], B = [LC - 150, 420];
  for (const [i, [a, b]] of M.slag.entries()) if (t >= a && t < b) { const u = prog(t, a, b), heen = i % 2 === 0, s = heen ? A : B, e = heen ? B : i === 3 ? [LF + 6, 268] : A; return [lerp(s[0], e[0], u), lerp(s[1], e[1], u) - (i === 3 ? 60 : 200 - i * 35) * Math.sin(u * Math.PI), 460 * u * (heen ? 1 : -1), heen]; }
  return null;
};
const PF = () => V.pamflet(), PC = () => V.pamflet({ kleur: '#cfdcf0', zaad: 6 });
function score(t) {
  const n = M.slag.filter(([, b]) => t >= b).length, [a, b] = [['15', '15'], ['30', '15'], ['30', '30'], ['40', '30'], ['40', '40']][n], pop = (x) => 1 + 0.35 * (1 - easeOut(prog(t, x, x + 0.2))), deuce = M.plak + 0.12;
  return rect(-360, -260, 720, 520, '#23423a') + [-1, 1].map((s) => text(s < 0 ? 'FAUGÈRE' : 'CHASLES', s * 155, -120, 74, { sw: 0, ls: 2 })).join('') + line([[0, -200], [0, 60]], 5, '#8fa89c') + line([[-280, -92], [280, -92]], 5, '#8fa89c') +
    g(text(a, 0, 0, 150, { sw: 0, fill: '#ffd24a' }), { x: -155, y: 66, s: n % 2 ? pop(M.slag[n - 1][1]) : 1 }) + g(text(b, 0, 0, 150, { sw: 0, fill: '#ffd24a' }), { x: 155, y: 66, s: n && n % 2 === 0 ? pop(M.slag[n - 1][1]) : 1 }) + (t > deuce ? g(text('DEUCE', 0, 0, 96, { sw: 0 }), { y: 186, s: pop(deuce) }) : '');
}
function tennis(t) {
  const d = D.decorD({ avond: true, licht: 1, papier: 0.42, doek: score(t) }), q = vlucht(t), px = q ? q[0] : t < 13.1 ? LF : t < 14.6 ? LC : t < 15.1 ? LF : t < 15.56 ? LC : LF;
  const bal = t < M.breed ? -1 : clamp((px - 960) / 420, -1, 1), plak = t >= M.plak, fHeeft = t < 13.1 || (t >= 15.02 && t < 15.1);
  const fa = P.faugere({
    draai: 0.55, handR: fHeeft ? 'greep' : 'open', vastR: fHeeft ? g(PF(), { y: -50, r: 8, s: 1.05 }) : '',
    r: sl(t, [[11.2, [120, -600]], [12.15, [120, -600]], [12.5, [170, -700]], [12.72, [150, -1010], 'veer'], [12.98, [70, -1120]], [13.1, [235, -930], 'snel'], [13.25, [250, -720], 'snel'], [13.7, [150, -600]], [14.9, [150, -600]], [15.0, [200, -900], 'snel'], [15.06, [90, -1060]], [15.14, [250, -900], 'snel'], [15.3, [240, -700]], [15.7, [170, -640]], [15.84, [130, -760]]]),
    l: sl(t, [[11.0, [-120, -590]], [11.35, [-30, -905], 'snel'], [11.95, [-30, -905]], [12.2, [-130, -600]], [15.85, [-130, -600]], [16.0, [-190, -760], 'snel']]), handL: t > 15.86 ? 'open' : 'greep', vastL: t < 12.1 ? V.vergrootglas() : '', voorL: t < 12.1,
    leun: sl(t, [[12.6, 0], [12.98, -7], [13.12, 8, 'snel'], [13.7, 0], [15.05, -5], [15.15, 7, 'snel'], [15.6, 0], [M.plak - 0.02, 0], [M.plak + 0.08, -9, 'snel'], [16.3, -7]]), adem: Math.sin(t * 2),
    kop: { draai: 0.5, kin: sl(t, [[11.0, 0.3], [11.9, 0.3], [12.1, 1], [12.6, 0.5]]), look: t < 11.95 ? -0.4 : 0.9, lookY: t < 11.95 ? 0.6 : 0, brow: 0.4, mond: t > 13.6 && t < 15 ? 1 : -0.6, blink: T.knipper(t, 11.95, 14.1), wide: t > 15.7 && !plak ? 1 : 0 },
  });
  const cHeeft = t >= 13.62 && t < 14.18 ? PF() : (t >= 14.24 && t < 14.6) || (t >= 15.4 && t < 15.56) ? PC() : '', cLeest = t > 13.66 && t < 14.18;
  const ch = P.chasles({
    draai: -0.55, handL: cHeeft ? 'greep' : 'open', vastL: cHeeft ? g(cHeeft, { y: -46, r: -6, s: 1.05 }) : '', r: [140, -510], handR: 'plat',
    l: sl(t, [[13.4, [-130, -560]], [13.6, [-190, -720], 'snel'], [13.75, [-120, -640]], [14.1, [-120, -640]], [14.25, [-140, -560]], [14.44, [-60, -960], 'veer'], [14.54, [-40, -990]], [14.62, [-250, -800], 'snel'], [14.9, [-200, -600]], [15.36, [-180, -700]], [15.48, [-70, -960], 'snel'], [15.56, [-250, -830], 'snel'], [15.9, [-170, -560]]]),
    leun: sl(t, [[14.3, 0], [14.54, 7], [14.64, -8, 'snel'], [15.0, 0], [15.46, 6], [15.58, -9, 'snel'], [16, 0]]), adem: Math.sin(t * 2.2),
    kop: { draai: -0.5, look: cLeest ? -0.3 : -0.9, lookY: cLeest ? 1 : 0, brow: sl(t, [[13.7, -0.55], [14.0, 0.6]]), mond: sl(t, [[13.8, 0.3], [14.0, -0.8], [15.9, -0.8], [16.05, 1]]), wide: t > 13.2 && t < 13.66 ? 0.9 : 0, blink: T.knipper(t, 13.9, 16.05) },
  });
  const vel = plak ? g(PC(), { x: LF - 14, y: 268 + 10 * prog(t, M.plak + 0.25, 16.3) ** 2, r: -9, s: 0.98 }) : '';
  const vl = q ? [1, 2].map((i) => { const z = vlucht(t - i * 0.05); return z && z[3] === q[3] ? line([[z[0], z[1]], [lerp(z[0], q[0], 0.6), lerp(z[1], q[1], 0.6)]], 7, '#8f98d8') : ''; }).join('') + g(q[3] ? PF() : PC(), { x: q[0], y: q[1], r: q[2], s: 0.95 }) : '';
  const beeld = D.zaalD(d, (i) => P.academielid(i, { ogen: true, look: 1.1 * bal, kantel: 7 * bal })) + g(fa, { x: LF, y: LY, s: 0.74 }) + g(D.lessenaar(true), { x: LF, y: LY + 10, s: 1.02 }) + g(ch, { x: LC, y: LY, s: 0.78 }) + g(D.lessenaar(true), { x: LC, y: LY + 10, s: 1.02 }) + vel + vl;
  const kn = T.schok(t, M.plak, 16);
  return T.camera(beeld, t < M.breed ? { z: lerp(1.62, 1.74, smooth(prog(t, M.hof, M.breed))), cx: 540, cy: 350, naarX: 960, naarY: 500 } : t < 15.05 ? { z: 1.04, cx: 960 + 40 * smooth(prog(t, 13.1, 13.7)) - 60 * smooth(prog(t, 14.6, 15.0)), cy: 520, naarX: 960, naarY: 510 } : { z: lerp(1.06, 1.16, smooth(prog(t, 15.1, 16.1))), cx: lerp(960, 860, smooth(prog(t, 15.6, 15.95))), cy: 480, naarX: 960, naarY: 490, dx: kn[0], dy: kn[1] });
}

// ---------- Scène 17: Galileo ----------
const DOEKRAND = '620,70 1300,70 1290,530 630,530';
const galDoek = (t) => {
  const kier = sl(t, [[M.kier, 0], [M.kier + 0.12, 1, 'veer'], [M.dicht, 1], [M.dicht + 0.09, 0, 'snel']]);
  return rect(-360, -260, 720, 520, '#f2e3bb') + Array.from({ length: 12 }, (_, i) => { const a = ((i * 30 + t * 3) * Math.PI) / 180; return f([[0, -60], [Math.cos(a) * 800, -60 + Math.sin(a) * 800], [Math.cos(a + 0.26) * 800, -60 + Math.sin(a + 0.26) * 800]], '#e4d09c'); }).join('') +
    g(P.galileo({ vingers: clamp(kier, 0, 1.05), adem: t < M.kier ? Math.sin(t * 1.5) : 0, kr: sl(t, [[M.kier, 0], [M.kier + 0.15, -3], [M.betrapt, -3], [M.dicht, 0]]), kop: { look: sl(t, [[M.kier + 0.15, 0], [27.98, -1, 'snel'], [28.25, -1], [28.4, 1, 'snel'], [28.62, 1], [M.betrapt, 0, 'snel']]), wide: t > M.betrapt ? 1 : 0.1, blink: T.knipper(t, 28.3) } }), { y: 240, s: 0.8 });
};
function galileo(t) {
  const licht = t >= M.doek + 0.2, d = D.decorD({ avond: true, licht: licht ? 1 : 0, papier: 0.55, doek: licht ? '' : rect(-360, -260, 720, 520, '#3a4068') });
  const doek = licht ? `<clipPath id="gdoek"><polygon points="${DOEKRAND}"/></clipPath><g clip-path="url(#gdoek)">${g(galDoek(t), { x: 960, y: 300 })}${f([[1240, 74], [1296, 74], [1286, 526], [1236, 526]], '#0b0910', 0.2)}</g><polygon points="${DOEKRAND}" fill="none" stroke="#0b0910" stroke-width="7"/>` + rect(610, 526, 700, 20, '#c9973a') + line([[610, 526], [1310, 526]], 6) : '';
  const stempel = t >= M.bezwaar ? g(V.afdruk({ r: -8 }), { x: 960, y: 428, s: 0.72 * (1 + 0.4 * (1 - easeOut(prog(t, M.bezwaar, M.bezwaar + 0.12)))) }) : '';
  // Faugère toetst de verdachte: glas erbij, zwaaien, geen reactie, dus bezwaar
  const zw = t > M.zwaai && t < 22.2 ? Math.sin((t - M.zwaai) * 13) : 0;
  const fa = t >= M.critici && t < M.dichtbij ? g(P.faugere({
    draai: 0.5, l: sl(t, [[18.6, [-30, -900]], [20.1, [-30, -900]], [20.4, [-130, -700]]]), handL: t < 20.3 ? 'greep' : 'rust', vastL: t < 20.3 ? V.vergrootglas() : '', voorL: t < 20.3,
    r: t > 22.3 ? sl(t, [[22.3, [250, -960]], [22.6, [160, -720]], [22.95, [120, -1010], 'veer'], [M.bezwaar - 0.06, [130, -1050]], [M.bezwaar, [290, -870], 'snel'], [23.5, [290, -870]], [23.8, [150, -740]], [M.brief + 0.1, [150, -740]], [25.3, [120, -640]]]) : sl(t, [[18.6, [150, -700]], [20.6, [150, -700]], [M.zwaai, [290, -1010], 'veer'], [22.2, [290, -1010]]]).map((v, i) => v + (i ? 12 * Math.abs(zw) : zw * 46)),
    handR: t > 22.5 ? 'greep' : t > 20.6 ? 'open' : 'rust', vastR: t > 22.5 ? V.stempel() : '', leun: sl(t, [[18.6, 6], [20.1, 6], [20.4, 0], [M.zwaai, 5], [22.2, 5], [22.5, 0], [M.bezwaar, 6, 'snel'], [23.6, -2], [M.brief, -2], [M.brief + 0.15, -6, 'snel']]), adem: Math.sin(t * 2),
    kop: { draai: sl(t, [[20.1, 0.6], [20.25, -0.1, 'snel'], [20.6, -0.1], [20.8, 0.6], [23.5, 0.6], [23.7, 0], [M.brief, 0], [M.brief + 0.12, 0.6, 'snel']]), look: sl(t, [[20.1, 0.9], [20.25, 0, 'snel'], [20.6, 0], [20.75, 0.9, 'snel'], [23.5, 0.9], [23.65, 0], [M.brief, 0], [M.brief + 0.1, 1, 'snel']]), kin: sl(t, [[18.6, 0.2], [22.2, 0.3], [23.6, 1], [M.brief, 1], [M.brief + 0.12, 0, 'snel']]), mond: t > 23.4 && t < M.brief ? 1 : -0.7, brow: t > M.brief ? 0.9 : 0, wide: t > M.brief && t < 25.2 ? 0.9 : t > 20.25 && t < 20.7 ? 0.5 : 0, liftR: t > 20.2 && t < 20.7 ? 1.8 : 0.8, blink: T.knipper(t, 19.4, 22.35, 24.2, 25.25) },
  }), { x: 648, y: 1118, s: 0.78 }) : '';
  // de inkthand legt een brief over het bezwaar heen
  const by = sl(t, [[24.4, 560], [M.brief, 398, 'snel']]), ligt = t > M.brief + 0.12;
  const br = t > 24.4 ? g(kaartbrief('GALILEO', 12, slinger(t, M.brief, 20, 1.6, 10)), { x: sl(t, [[24.4, 1760], [M.brief, 975, 'snel']]), y: by, s: 0.84, r: -3 }) : '';
  const arm = t > 24.3 && t < M.brief + 0.55 ? g(P.vrainArm({ hoek: 14, lang: 900, hand: ligt ? 'open' : 'greep' }), { x: sl(t, [[24.4, 1820], [M.brief, 1038, 'snel'], [M.brief + 0.12, 1038], [M.brief + 0.5, 2100]]), y: by, s: 0.85 }) : '';
  const kz = smooth(prog(t, M.dichtbij, 28.4)), c = t < M.critici ? sl(t, [[M.doek, [1.16, 960, 330, 440]], [M.critici, [1.36, 960, 310, 440]]]) : t < M.dichtbij ? sl(t, [[M.critici, [1.62, 850, 300, 440]], [M.zwaai, [1.62, 850, 300, 440]], [M.bezwaar, [1.72, 875, 305, 450]], [24.3, [1.72, 875, 305, 450]], [M.brief + 0.2, [1.66, 900, 305, 450]]]) : [lerp(2.0, 3.25, kz), 960, lerp(262, 222, kz), 440];
  const [dx, dy] = T.schok(t, M.bezwaar, 14), ver = t < M.dichtbij;
  // de toeschouwers buigen langzaam mee en veren op als het oog kijkt
  return T.camera(D.zaalD(d, lid(t)) + doek + stempel + fa + br + arm, { z: c[0], cx: c[1], cy: c[2], naarX: 960, naarY: c[3], dx, dy }) +
    voorrij(t < M.critici ? [60, 330, 600, 1330, 1600, 1870] : ver ? [1470, 1740, 1980] : [30, 300, 1610, 1880], { buig: ver ? 0 : t > M.kier + 0.1 ? sl(t, [[M.kier + 0.1, 1], [M.kier + 0.25, 0, 'snel']]) : smooth(prog(t, M.dichtbij, 27.2)), dy: ver ? 20 : 10 });
}

// ---------- Scène 18: de verzameling groeit ----------
function groei(t) {
  const n = M.klap.filter((x) => t >= x).length, laatst = n ? M.klap[n - 1] : 0, pop = n ? 0.14 * Math.exp(-(t - laatst) * 9) * Math.cos((t - laatst) * 26) : 0;
  const d = D.decorD({ avond: true, licht: 0, papier: 0.55 + n * 0.12 }), k = stempelhoogte(t, M.klap, 0.4);
  const st = (x, y, hs, z, b = 160) => g(V.stapel(hs[n], { zaad: z, b }), { x, y, sy: 1 + pop });
  const ch = P.aanTafel(P.chasles, { l: [-110, -445], r: [110, -445], handL: 'plat', handR: 'plat', kr: n ? 3 * Math.exp(-(t - laatst) * 7) : 0, kop: { look: t < 30.75 ? 0.6 : t < 31.2 ? -0.6 : 0.6, lookY: 0.4, mond: 1, wide: n ? 0.7 * Math.exp(-(t - laatst) * 5) : 0, blink: T.knipper(t, 31.0) } }, { x: 960, y: 1040, s: 0.75 }, d.meubel, 690);
  const fa = P.faugere({ draai: 0.3, l: [-140, -480], handL: 'plat', r: [lerp(80, 150, k), lerp(-585, -900, k)], handR: 'greep', vastR: V.stempel(), leun: lerp(5, -4, k), kop: { look: 0.4, lookY: 0.8, brow: 1, mond: -1, kin: 0.2, liftR: 0 } });
  return T.camera(D.zaalD(d, lid(t, (i) => ({ blink: 0, look: Math.sin(i + n * 2) }))) + st(700, 905, [120, 200, 290, 370, 440], 31) + st(1220, 905, [90, 180, 260, 350, 420], 32) + ch + st(800, 925, [40, 90, 150, 210, 262], 33, 150) + st(1120, 925, [60, 110, 170, 230, 282], 34, 150) + st(1400, 930, [80, 170, 270, 380, 500], 36, 180) + g(fa, { x: 340, y: 1035, s: 0.74 }) + g(D.lessenaar(true), { x: 350, y: 1040, s: 1.02 }) + st(1650, 960, [120, 230, 350, 480, 600], 35, 190),
    { z: lerp(1.08, 1.18, prog(t, M.aanval, M.kamer)), cx: 880, cy: 540, naarX: 960, naarY: 500, dy: T.schok(t, laatst, 12)[1] });
}
const CB = { x: 960, y: 1310, s: 1.05 };
function kamer(t) {
  const d = D.decorC({ hoogte: 0.8 }), tw = t >= M.tweede, een = t >= M.geeft;
  const h = 136 + (een ? 17 : 0) + (tw ? 17 : 0), top = 786 - h;
  // de leverancier: alleen een arm met inktvingers. Hij levert, houdt zijn hand op, krijgt 5 francs, en is weg voor de vraag komt
  const hand = t < 34.75 ? sl(t, [[32.05, [2050, 560]], [M.geeft, [1070, top - 6], 'snel'], [M.geeft + 0.12, [1070, top - 6]], [33.05, [1210, 560]], [M.munt, [1210, 560]], [M.munt + 0.1, [1210, 572], 'snel'], [M.weg, [1210, 560]], [34.55, [2100, 600]]]) : sl(t, [[34.8, [2050, 520]], [M.tweede, [1070, top - 6], 'snel'], [M.tweede + 0.12, [1070, top - 6]], [35.7, [1700, 560]]]);
  const draagt = t < M.geeft + 0.05 || (t > 34.75 && t < M.tweede + 0.05), laatstGelegd = tw ? M.tweede : M.geeft;
  const arm = g(P.vrainArm({ hoek: 10, lang: 900, hand: draagt || (t > M.munt + 0.1 && t < 34.75) ? 'greep' : 'open' }), { x: hand[0], y: hand[1], s: 1.12 });
  const bl = draagt ? g(kaartbrief(t > 34 ? 'PASCAL' : 'GALILEO', 7, Math.sin(t * 16) * 14), { x: hand[0] - 78, y: hand[1] - 20, s: 0.95 }) : '';
  const ligkaart = een && !draagt ? g(V.prijskaartje({ zwaai: slinger(t, laatstGelegd, 14, 3, 12), touw: 14 }), { x: 1026, y: top + 14, s: 0.8 }) : '';
  const mu = prog(t, M.munt - 0.28, M.munt), munt = t > M.munt - 0.45 && t < M.munt + 0.1 ? g(ell(0, 0, 21, 21, V.GOUD, 5) + ell(0, 0, 11, 11, V.GOUD_S), { x: lerp(1120, 1208, mu), y: lerp(545, 548, mu) - 70 * Math.sin(mu * Math.PI) }) : '';
  const vraagt = t > 34.4 && t < M.tweede;
  const ch = P.aanTafel(P.chasles, {
    l: [-150, -484], handL: 'plat', handR: t < 33 ? 'plat' : t < 34.15 ? 'greep' : t < M.tweede + 0.1 ? 'wijs' : 'rust', adem: Math.sin(t * 2.2),
    r: sl(t, [[32.9, [170, -484]], [33.2, [150, -720], 'snel'], [M.munt - 0.28, [150, -722]], [M.munt - 0.2, [168, -760], 'snel'], [34.0, [160, -600]], [34.2, [160, -600]], [M.vinger + 0.12, [190, -905], 'veer'], [M.tweede - 0.05, [190, -905]], [M.tweede + 0.25, [168, -640]], [35.7, [170, -484]]]),
    kr: sl(t, [[32.6, 0], [32.9, 4], [33.4, -2], [34.3, -2], [34.5, 5], [M.tweede, 5], [M.tweede + 0.2, -3, 'snel']]), leun: sl(t, [[34.2, 0], [34.45, 3], [M.tweede, 3], [M.tweede + 0.2, 0]]),
    kop: { draai: sl(t, [[32.3, 0.4], [32.7, 0], [33.0, 0.2], [34.2, 0.3], [34.4, 0.6, 'snel'], [M.tweede, 0.6], [M.tweede + 0.15, 0, 'snel']]), look: sl(t, [[32.2, 0.9], [32.62, 0.2], [32.95, 0.2], [33.1, 0.8], [34.5, 1], [M.tweede, 0.8], [M.tweede + 0.1, 0.1, 'snel']]), lookY: sl(t, [[32.5, 0], [32.65, 1], [32.95, 1], [33.1, 0.6], [34.2, 0.4], [34.4, 0], [M.tweede, 0], [M.tweede + 0.1, 1, 'snel']]), mond: vraagt ? 0 : 1, open: t > 34.6 && vraagt ? 0.6 : 0, brow: sl(t, [[34.2, -0.55], [34.45, 0.5], [M.tweede, 0.5], [M.tweede + 0.12, -0.9]]), wide: sl(t, [[M.tweede, 0], [M.tweede + 0.12, 0.6, 'snel']]), blink: T.knipper(t, 32.35, 33.9, 34.42) },
  }, CB, d.meubel, 784);
  return T.camera(d.achter + ch + g(V.stapel(290, { zaad: 41, b: 180 }), { x: 640, y: 806 }) + g(V.stapel(230, { zaad: 42, b: 170 }), { x: 1370, y: 806 }) + g(V.stapel(h, { zaad: 43, b: 190 }), { x: 970, y: 806 }) + ligkaart + bl + munt + arm + D.stapelsVoor(0.75), { z: lerp(1.16, 1.3, smooth(prog(t, M.kamer, M.laatste))), cx: 985, cy: 520, naarX: 960, naarY: 500 });
}
function laatste(t) {
  const y = sl(t, [[35.75, 0.35], [M.stop - 0.05, 1, 'snel'], [36.95, 1], [37.05, 0.94], [M.neer, 0]]), los = t > M.neer + 0.12;
  const Q = {
    l: [-150, -588], handL: 'plat', r: los ? sl(t, [[M.neer + 0.12, [165, -698]], [M.neer + 0.4, [150, -588]]]) : [lerp(165, 170, y), lerp(-698, -985, y)], handR: los ? 'plat' : 'greep', vastR: los ? '' : V.stempel(), kr: sl(t, [[36.3, -3], [36.8, 5], [37.6, 0]]), adem: 0.5 * Math.sin(t * 1.6),
    kop: { kin: sl(t, [[36.15, 0.9], [37.0, 0.5], [37.8, 0.1]]), look: sl(t, [[36.25, 0.1], [36.5, 1, 'snel'], [37.1, 1], [37.35, 0]]), lookY: sl(t, [[36.3, 0.3], [36.5, 0], [37.2, 0.1], [37.5, 0.9]]), brow: sl(t, [[36.2, 0.9], [36.6, -0.3]]), mond: -0.4, liftR: sl(t, [[36.4, 0.4], [36.7, 1.5], [37.4, 0.6]]), blink: T.knipper(t, 36.42, 37.15) },
  };
  return T.camera(bureauF(t, Q, (los ? g(V.stempel(), { x: FX.x + 165 * FX.s, y: FX.y - 698 * FX.s }) : '') + g(V.stapel(320, { zaad: 51, b: 190 }), { x: 330, y: 806 }) + g(V.stapel(200, { zaad: 52, b: 170 }), { x: 480, y: 806 }) + g(V.stapel(410, { zaad: 53, b: 200 }), { x: 1110, y: 806 }), { papier: 1 }), { z: lerp(1.12, 1.24, smooth(prog(t, M.laatste, M.stil))), cx: 730, cy: 500, naarX: 960, naarY: 500 });
}
function vraag(t) {
  const d = D.decorC({ hoogte: 1, donker: 0.35, portret: false, raam: false }), st = (x, h, z, b = 180) => g(V.stapel(h, { zaad: z, b }), { x, y: 806 });
  const ch = P.aanTafel(P.chasles, { l: [-150, -484], r: [150, -484], handL: 'plat', handR: 'plat', kop: { ...vraagKop(t), mond: 0.2, brow: -0.35 } }, CB, d.meubel, 784);
  return vraagCamera(d.achter + ch + st(560, 408, 44, 170) + st(1370, 306, 45, 170) + st(720, 340, 41) + st(1205, 374, 42) + st(875, 289, 43) + st(1050, 272, 46), t, { oog: [960, CB.y - (798 + 104) * CB.s], s: CB.s });
}

// ---------- Montage ----------
const SCENES = [[0, machine], [M.hof, tennis], [M.doek, galileo], [M.aanval, groei], [M.kamer, kamer], [M.laatste, laatste], [VRAAG.t0 + VRAAG.snede, vraag]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.veeg(t, M.hof) + T.veeg(t, M.doek) + T.hoofdstuktitel(t, 5, H.titel, { y: 335 }) + T.vraag(t, VRAAG.t0 + VRAAG.tekst[0], DUUR + 1) + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
