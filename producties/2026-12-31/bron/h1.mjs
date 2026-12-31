// Hoofdstuk 1: THE BASKET. Scène 1-4, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, text, kader, clamp, lerp, prog, smooth, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[0];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, tel = (t, a, d) => smooth(prog(t, a, a + d));
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const knip = (id, x, y, b, h, s) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${b}" height="${h}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;

// Momenten die ook het geluid gebruikt
export const M = {
  brand: 5.9, opvlam: 8.3, pinda: 9.1, bied: 9.75, pak: 11.05, hoek: 12.75, gluur: 15.45, raam: 16.6,
  ruk: [17.2, 17.85, 18.5, 19.15], haak: 19.62, sjor: [20.05, 20.5, 20.95], los: 21.35, ruk2: [22.1, 22.65, 23.2, 23.75, 24.3], dorpel: 24.75, kat: 25.2, weg: 25.95, donker: 26.3,
  kantoor: 26.55, blaas: 28.4, dicht: 29.25, spin: 29.7, blad: 30.7, houdt: 31.45, neer: 33.25,
  kaart: 34.2, zetR: 36.15, zetF: 36.65, rol: 37.4, bots: 40.95, klok: 42.05, twaalf: 42.9, hangt: [43.9, 45.0, 45.85, 46.3], ruktaf: [44.37, 45.25], val: 47.0, spin2: 50.55, zit: 51.7,
};

// ==================== Scène 1: de menigte aan de rivier ====================
function s1a(t) {
  const op = sl(t, [[2.2, 0], [5.4, 1]]), klim = sl(t, [[2.9, 1130], [3.35, 1010, 'snel'], [3.6, 1010], [4.05, 880, 'snel'], [4.3, 890], [4.7, 762, 'veer']]);
  const wijs = { 1: tel(t, 4.5, 0.35), 4: tel(t, 3.4, 0.4) };
  return cam(g(D.decorBvoor({ t, brand: lerp(0.75, 1, op) }).achter, { y: lerp(-60, 10, op) }) +
    g(P.menigte({ t, n: 7, x0: 20, stap: 285, y: 1075, s: 0.78, zaad: 3, wijs }), { y: lerp(-70, 6, op) }) +
    (t > 2.9 ? g(P.rugKind({ wijs: tel(t, 4.75, 0.3), zwaai: Math.sin(t * 9) * 5 * prog(t, 5, 5.2) }), { x: 940, y: klim, s: 0.92, r: Math.sin(t * 7) * 5 * (1 - prog(t, 4.6, 5.2)) }) : '') +
    g(P.menigte({ t: t + 4, n: 5, x0: 130, stap: 415, y: 1190, s: 1.18, zaad: 0, wijs: { 3: 0.95 * tel(t, 3.9, 0.35) }, extra: { 2: { hoed: 'bol', kr: sl(t, [[3, 0], [3.4, 5], [4.1, -5], [4.8, 0]]), kijk: 0.2 } } }), { y: lerp(-150, 40, op) }),
  lerp(1.12, 1.01, op), 960, lerp(560, 540, op));
}
function s1b(t) {
  const u = t - M.brand, vlam = sl(t, [[M.opvlam, 0], [M.opvlam + 0.18, 1, 'snel'], [M.opvlam + 0.75, 0.25]]), schrik = sl(t, [[M.opvlam + 0.08, 0], [M.opvlam + 0.25, 1, 'snel'], [M.opvlam + 0.8, 0]]);
  const w = {}; [[1, 6.5], [3, 6.85], [4, 7.25]].forEach(([i, a]) => { w[i] = tel(t, a, 0.3) * (1 - schrik * 0.45); });
  const vonk = Array.from({ length: 34 }, (_, i) => { const k = prog(t, M.opvlam + V.rnd(i) * 0.12, M.opvlam + 0.7 + V.rnd(i * 3) * 0.4), a = -Math.PI * (0.12 + 0.76 * V.rnd(i * 5)), d = (120 + 330 * V.rnd(i * 9)) * easeOut(k); return k > 0 && k < 1 ? f([[-5, 0], [0, -9], [5, 0], [0, 9]].map(([x, y]) => [600 + Math.cos(a) * d + x, 440 + Math.sin(a) * d + y + k * k * 90]), i % 3 ? '#ffd45e' : '#ff8a2c', 1 - k) : ''; }).join('');
  return cam(D.decorBvoor({ t, brand: 1 + vlam * 0.16 }).achter + D.gloed(600, 430, 420, 'vuur', 0.9 * vlam) + vonk, 1.32 + u * 0.05, 690, 500 - u * 6) +
    g(P.menigte({ t, n: 6, x0: 60, stap: 370, y: 1210 + schrik * 38, s: 1.05, zaad: 2, wijs: w }), { y: 30 - u * 6 });
}
// Pinda's, daarna in één beweging om de hoek van het gebouw
function pinda(t) {
  const bied = sl(t, [[M.bied - 0.2, 0], [M.bied + 0.2, 0.76, 'veer'], [12.1, 0.72], [12.5, 0.2]]), schud = t > 10.2 && t < 10.65 ? Math.sin(t * 40) * 0.02 : 0;
  const pak = sl(t, [[10.6, 0], [M.pak, 0.77], [M.pak + 0.25, 0.77], [M.pak + 0.5, 0]]);
  return P.menigte({ t, n: 7, x0: -40, stap: 300, y: 1030, s: 0.74, zaad: 1, wijs: { 1: 0.9 } }) +
    g(P.rug({ i: 1, wijs: 0.9 * tel(t, 11.3, 0.3), kijk: Math.sin(t) * 0.3 }), { x: 110, y: 1160, s: 1.12 }) +
    g(P.rug({ i: 4, zij: -1, wijs: pak, handsoort: 'greep', kijk: sl(t, [[10.05, 0.1], [10.35, -0.9, 'snel'], [11.3, -0.9], [11.6, 0.1]]), kr: sl(t, [[10.35, 0], [10.55, -5], [11.6, 0]]), vast: t > M.pak + 0.12 ? p([[-20, -34], [-14, -44], [-4, -41], [4, -38], [12, -43], [21, -36], [20, -26], [2, -26], [-18, -26]], '#d79a4e', 4) : '' }), { x: 1425, y: 1155, s: 1.1 }) +
    g(P.rug({ i: 0, zij: 1, wijs: bied + schud, handsoort: 'greep', vast: g(V.pindas(), { y: -30 }), kijk: sl(t, [[9.3, 0], [9.6, 0.9, 'snel'], [11.9, 0.9], [12.2, 0]]) }), { x: 640, y: 1150, s: 1.1 }) +
    g(P.rug({ i: 2, kijk: Math.sin(t * 0.8) * 0.4 }), { x: 1840, y: 1165, s: 1.12 });
}
function s1cHoek(t) {
  const k = Math.min(0.9996, sl(t, [[M.hoek, 0], [14.85, 1]])), u = sl(t, [[M.hoek + 0.5, 0], [15.0, 1]]);
  return cam(D.panoramaB(k, { t, menigte: k < 0.95 ? pinda(t) : '', achterop: k > 0 ? achterFig(t) : '' }), lerp(1.03 + tel(t, M.pinda, 3.6) * 0.04, 0.8, u) + tel(t, 15, 1.6) * 0.04, 960, lerp(572, 392, u));
}

// ==================== Scène 2: de achterkant ====================
// Kat op de schutting: de enige getuige
function kat({ t = 0, look = 0, lookY = 0, blink = 0, kr = 0 } = {}) {
  const c = '#2b2f4e', cs = '#14162c', rl = '#a9c8ff', st = Math.sin(t * 2.2) * 16;
  const oog = (x) => (blink ? line([[x - 9, -112], [x + 9, -112]], 4) : p([[x - 11, -112], [x, -121], [x + 11, -112], [x, -104]], '#ffd24a', 3) + f([[x - 3 + look * 5, -119 + lookY * 3], [x + 3 + look * 5, -119 + lookY * 3], [x + 3 + look * 5, -106 + lookY], [x - 3 + look * 5, -106 + lookY]], INK));
  const staart = [[30, -8], [62, 6], [74, 40], [60 + st * 0.6, 74], [70 + st, 92]];
  return line(staart, 24) + line(staart, 13, c) + p([[-40, 0], [-46, -36], [-24, -84], [24, -84], [46, -36], [40, 0]], c, 5) + f([[8, -82], [23, -82], [43, -36], [38, -3], [12, -3]], cs) + line([[-41, -8], [-43, -36], [-24, -78]], 4, rl) + [-14, 14].map((x) => p([[x - 11, 3], [x - 9, -30], [x + 9, -30], [x + 11, 3]], x < 0 ? c : cs, 4)).join('') +
    g(p([[-44, -104], [-42, -160], [-18, -138], [18, -138], [42, -160], [44, -104], [22, -80], [-22, -80]], c, 5) + f([[14, -137], [18, -137], [40, -155], [42, -105], [21, -82], [8, -82]], cs) + line([[-41, -106], [-39, -152], [-19, -134]], 4, rl) + oog(-19) + oog(19) + f([[-6, -100], [6, -100], [0, -93]], '#d98a80') + [-1, 1].map((s) => line([[s * 20, -95], [s * 52, -100]], 2, '#8d9ac0') + line([[s * 20, -91], [s * 50, -88]], 2, '#8d9ac0')).join(''), { r: kr });
}
const KAT = { x: 1478, y: 624 }, RX = 762;
const haal = (t, l, d = 0.38) => l.reduce((s, a) => s + tel(t, a, d), 0);
const sjorren = (t) => M.sjor.reduce((s, a) => s + Math.sin(prog(t, a, a + 0.3) * Math.PI), 0);
const mandY = (t) => 868 - haal(t, M.ruk) * 57 - 13 * sjorren(t) - sl(t, [[M.los, 0], [M.los + 0.22, 74, 'snel'], [M.los + 0.5, 60]]) - haal(t, M.ruk2) * 57 - tel(t, M.dorpel, 0.3) * 58;
function mandHoek(t) {
  let r = 0;
  for (const a of [...M.ruk, ...M.ruk2]) if (t > a) r += 2.6 * Math.exp(-(t - a) * 3) * Math.sin((t - a) * 9);
  if (t > M.haak && t < M.los) r = -7 * tel(t, M.haak, 0.2) - 5 * sjorren(t);
  if (t >= M.los) r += -12 * Math.exp(-(t - M.los) * 1.5) * Math.cos((t - M.los) * 7);
  return r * (1 - prog(t, M.dorpel, M.dorpel + 0.3));
}
// Man in het raam. laag: 0..1 weggedoken achter de dorpel; binnen: svg achter de dorpel; voor: svg vóór de dorpel maar achter zijn handen
function raamMan(t, houding, { laag = 0, binnen = '', voor = '', raam }) {
  const Q = { benen: false, adem: Math.sin(t * 2), ...houding }, y = 530 + laag * 330, R = D.RAAM_B;
  return knip('kraam', R.x - R.b / 2 + 3, R.boven + 3, R.b - 6, R.dorpel - R.boven, g(P.secretaris(Q), { x: 760, y, s: 0.6 }) + binnen) + raam + voor +
    (laag < 0.05 ? g(P.secretaris({ ...Q, deel: 'voor', rand: (250 - y) / 0.6 }), { x: 760, y, s: 0.6 }) : '');
}
const BACHTER = D.decorBachter({ t: 0 }), BDONKER = D.decorBachter({ t: 0, raamlicht: 0 });
// Alles wat voor de achtermuur gebeurt: man, touw, mand en kat
function achterFig(t, donker = false) {
  const B = donker ? BDONKER : BACHTER, my = mandY(t), r = mandHoek(t), s = 0.75, mx = RX + r * -3.2 * (t > M.haak && t < M.los ? 0.4 : 1) * clamp((my - 250) / 300, 0, 1);
  const a = (r * Math.PI) / 180, top = [mx + Math.sin(a) * 214, my - Math.cos(a) * 214];
  const poes = g(kat({ t, look: -0.9, lookY: t < 20 ? 1 : 0, blink: T.knippert(t, 5), kr: sl(t, [[20, 0], [20.3, -9], [21.3, -9], [21.6, 0]]) }), KAT);
  if (donker) return B.raam + poes;
  // handen om en om langs het touw
  const fase = haal(t, M.ruk) + haal(t, M.ruk2) + tel(t, M.los - 0.05, 0.2), n = Math.floor(fase), q = fase - n, tri = n % 2 ? 1 - q : q;
  const sjor = sjorren(t), vang = sl(t, [[M.los, 0], [M.los + 0.15, 1, 'snel'], [M.los + 0.5, 0]]), pak = tel(t, M.dorpel - 0.05, 0.25), trek = sl(t, [[M.weg, 0], [M.donker, 1]]), k0 = tel(t, 16.75, 0.3);
  const L = [[-14, lerp(-492, -590, tri) - sjor * 26], [18, lerp(-590, -492, tri) - sjor * 26]], rust = [[-120, -474], [120, -474]], rand = [[-160, -650], [160, -650]];
  const pt = (i) => L[i].map((v, j) => lerp(lerp(rust[i][j], v, k0), rand[i][j], pak));
  const zoek = sl(t, [[M.gluur + 0.35, 0], [M.gluur + 0.5, -1, 'snel'], [M.gluur + 0.8, -1], [M.gluur + 0.95, 1, 'snel'], [M.gluur + 1.2, 1], [M.gluur + 1.35, 0, 'snel'], [24.85, 0], [25.0, 1, 'snel']]);
  const schrik = t > 25 && t < M.weg ? 1 : 0, laag = Math.max(sl(t, [[M.gluur, 1], [M.gluur + 0.35, 0, 'veer']]), trek), inn = trek > 0.02;
  const mand = g(V.mand(), { x: mx, y: my, s, r }), hy = Math.min(pt(0)[1], pt(1)[1]) * 0.6 + 530;
  const touwIn = pak < 0.5 ? V.touw([RX, laag > 0.3 ? 250 : hy], [RX, 252]) : '', touwUit = pak < 0.5 ? V.touw([RX, 248], top, { slap: 10 * (1 - tel(t, M.ruk[0] - 0.2, 0.25)) }) : '';
  const man = raamMan(t, { l: pt(0), r: pt(1), handL: k0 < 0.5 ? 'plat' : 'greep', handR: k0 < 0.5 ? 'plat' : 'greep', draai: zoek * 0.55, leun: vang * -5, kr: sjor * 7 * (t < M.los ? 1 : 0) + Math.sin(fase * Math.PI) * 3, ky: sjor * 8,
    kop: { look: zoek, lookY: t > M.ruk[0] - 0.2 && t < 24.8 ? 1 : 0, blink: T.knippert(t, 2), wide: Math.max(schrik, vang), knijp: sjor * 0.8, brow: sjor > 0.1 ? 1 : schrik ? -0.9 : 0, open: vang * 0.6 } },
    { laag, raam: B.raam + (laag < 0.3 ? touwIn : ''), binnen: inn ? g(V.mand(), { x: RX, y: my + trek * 240 - Math.sin(trek * Math.PI) * 60, s: s * 0.95 }) : '', voor: my < 330 && !inn ? touwUit + mand : '' });
  return man + (my >= 330 ? touwUit + mand : '') + poes;
}
const achterkant = (t, donker = false) => { const B = donker ? BDONKER : BACHTER; return B.achter + B.pijp + achterFig(t, donker); };
function scene2(t) {
  const my = mandY(t), sch = (t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
  if (t < M.haak - 0.12) return cam(achterkant(t), sl(t, [[16.6, 1.62], [18.5, 1.5], [19.1, 1]]), sl(t, [[16.6, 800], [18.5, 800], [19.1, 900]]), sl(t, [[16.6, 130], [18.5, 140], [19.1, 330]]));
  if (t < 20.45) return cam(achterkant(t), 1.85, 830, 560, sch(M.haak, 12));
  if (t < 21.12) return cam(achterkant(t), 2.35, 770, 70, { dy: Math.sin(t * 60) * 2 }); // zijn gezicht: het zit vast
  if (t < 21.85) return cam(achterkant(t), 1.7, 810, sl(t, [[M.los, 545], [M.los + 0.4, 500, 'snel']]), sch(M.los, 14));
  if (t < 24.42) return cam(achterkant(t), sl(t, [[21.85, 2.05], [24.4, 2.25]]), 775, sl(t, [[21.85, mandY(21.85) - 62], [24.4, mandY(24.4) - 40]]) * 0.55 + (my - 62) * 0.45);
  if (t < M.kat) return cam(achterkant(t), 1.6 + (t - 24.42) * 0.1, 800, 150);
  if (t < M.weg - 0.08) return cam(BACHTER.achter + g(kat({ t: t * 1.5, look: -0.7, blink: t > 25.55 && t < 25.68 ? 1 : 0, kr: sl(t, [[25.6, 0], [25.8, 13]]) }), KAT), 2.6 + (t - M.kat) * 0.12, 1440, 560);
  return cam(achterkant(t, t > M.donker), 1.35, 950, 210);
}

// ==================== Scène 3: het boek ====================
const TX = 640, TY = 1290;
const metMand = (d) => d.meubel + g(V.mand({ boeken: 2, stoffig: 1 }), { x: 1025, y: 794, s: 0.98 });
function scene3(t) {
  const na = t >= M.houdt, w0 = t - M.blaas - 0.35, d = D.decorA({ licht: 'nacht', boeken: 0, haak: w0 > 0 ? 22 * Math.exp(-w0 * 0.9) * Math.sin(w0 * 7) : 0 });
  let fig, op = '';
  if (!na) {
    const mond = sl(t, [[M.blaas - 0.45, 0], [M.blaas - 0.15, 0.45], [M.blaas, 0.3], [M.blaas + 0.6, 0.35], [M.blaas + 0.75, 0]]), puf = sl(t, [[M.blaas - 0.55, 0], [M.blaas - 0.1, -1], [M.blaas + 0.15, 1, 'snel'], [M.blaas + 0.6, 1], [M.blaas + 0.95, 0]]);
    // boek uit de mand naar zijn borst; de linkerhand pakt mee aan
    const b = sl(t, [[M.kantoor + 0.15, [372, -570]], [M.kantoor + 0.6, [300, -775], 'snel'], [27.5, [150, -612]], [27.7, [150, -604]]]), kantel = sl(t, [[M.kantoor + 0.15, 4], [M.kantoor + 0.6, 14], [27.5, -5]]), k = tel(t, 26.95, 0.4);
    const bk = g(V.boek({ stand: 'voor', stoffig: t < M.blaas + 0.12 ? 1 : 0 }), { x: b[0] - 20, y: b[1] + 96, s: 0.95, r: kantel });
    fig = P.aanTafel(P.secretaris, { draai: 0.6, l: [lerp(-90, b[0] - 100, k), lerp(-526, b[1] + 20, k)], r: [b[0] + 66, b[1] + 6], handL: k < 0.3 ? 'plat' : 'greep', handR: 'greep', tussen: bk, adem: Math.sin(t * 2), leun: puf * 3.5, kr: puf * 5, kx: puf * 8,
      kop: { look: 0.6, lookY: t > 27.3 ? 1 : 0.6, open: mond, brow: puf > 0.3 ? 0.6 : 0, blink: T.knipper(t, 27.75, 29.05), wide: puf < -0.3 ? 0.4 : 0 } }, { x: TX, y: TY, s: 1 }, metMand(d), 774);
    if (t > M.spin) { // spin klimt over de rand en zakt langs een draad
      const q = tel(t, M.spin, 0.45);
      op += q < 1 ? g(V.spin({ lengte: 0, draad: false, loop: t }), { x: lerp(735, 862, q), y: 588 - Math.sin(q * Math.PI) * 8, s: 0.75 }) : g(V.spin({ lengte: sl(t, [[M.spin + 0.45, 6], [31.3, 130]]), loop: t }), { x: 862, y: 580, s: 0.8, r: Math.sin(t * 5) * 4 });
    }
    const v = prog(t, M.blad, M.houdt - 0.05);
    if (v > 0) op += g(V.kransblad(), { x: 800 + Math.sin(v * 9) * 34 + v * 130, y: lerp(610, 776, v), s: 0.75, r: Math.sin(v * 9) * 38 });
  } else {
    const hr = sl(t, [[M.houdt + 0.1, [180, -540]], [M.houdt + 0.5, [160, -745], 'snel'], [32.75, [165, -738]], [M.neer, [212, -538]], [M.neer + 0.25, [212, -538]], [M.neer + 0.55, [130, -580]]]), los = t > M.neer + 0.12;
    const kijk = t > 32.25 && t < 32.75, buig = sl(t, [[M.neer + 0.2, 0], [M.neer + 0.45, 1], [34, 0.8]]), blad = g(V.kransblad(), { x: -4, y: -4, s: 0.85, r: -28 + Math.sin(t * 6) * 5 * (1 - prog(t, 33, 33.2)) });
    fig = P.aanTafel(P.secretaris, { draai: sl(t, [[32.2, 0.5], [32.35, 0, 'snel'], [32.72, 0], [32.95, 0.5]]), l: sl(t, [[M.neer + 0.1, [-130, -582]], [M.neer + 0.45, [-30, -610]]]), r: hr, handL: t < M.neer + 0.3 ? 'plat' : 'greep', handR: t > M.neer + 0.35 ? 'plat' : 'greep', vastR: los ? '' : blad, adem: Math.sin(t * 2), leun: buig * 3, kr: buig * 7, ky: buig * 14,
      kop: { look: kijk ? 0 : 0.7, lookY: kijk ? 0 : t > 32.7 ? 1 : 0.4, wide: kijk ? 0.9 : 0, brow: kijk ? -0.9 : 0, liftR: t > 31.95 && t < 32.25 ? 1 : 0, blink: Math.max(T.knipper(t, 31.75, 32.5), t > M.neer + 0.32 && t < 33.95 ? 1 : 0) } }, { x: TX, y: TY, s: 1 },
      metMand(d) + g(V.boek({ stand: 'plat' }), { x: 500, y: 792, s: 0.95 }) + (los ? g(V.kransblad(), { x: 838, y: 772, s: 0.85, r: 8 }) : ''), 774);
    op = g(V.spin({ lengte: 0, draad: false, loop: t }), { x: lerp(890, 1330, prog(t, M.houdt, 34.2)), y: 776, s: 0.5 });
  }
  const stof = V.stofwolk(prog(t, M.blaas + 0.05, M.blaas + 1.7), { richting: -10 }), wereld = d.achter + fig + op + (stof ? g(stof, { x: 850, y: 560, s: 1.25 }) : '');
  if (!na) return cam(wereld, sl(t, [[M.kantoor, 1.08], [28.2, 1.18], [M.dicht + 0.35, 1.38], [M.houdt, 1.41]]), sl(t, [[M.kantoor, 900], [M.dicht + 0.35, 800]]), sl(t, [[M.kantoor, 560], [M.dicht + 0.35, 514]]));
  return cam(wereld, sl(t, [[M.houdt, 1.12], [32.2, 1.4], [32.7, 1.46], [34.2, 1.38]]), sl(t, [[M.houdt, 860], [32.2, 805], [34.2, 820]]), sl(t, [[M.houdt, 530], [32.2, 498]]));
}

// ==================== Scène 4: de kaart ====================
const KAART = D.decorK({ erie: true, titel: true, namen: ['albany'], streken: false });
const afst = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const langs = (pts, s) => { for (let i = 1; i < pts.length; i++) { const L = afst(pts[i], pts[i - 1]); if (s <= L || i === pts.length - 1) { const u = s / (L || 1); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; } s -= L; } };
const punten = (F, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => F(lerp(a, b, i / n)).slice(0, 2));
const lengte = (q) => q.slice(1).reduce((s, v, i) => s + afst(v, q[i]), 0);
const naast = (F, doel, n = 500) => Array.from({ length: n + 1 }, (_, i) => i / n).reduce((m, k) => (afst(F(k), doel) < afst(F(m), doel) ? k : m), 0);
const BI = D.PLAATS.binghamton, TUN = D.PLAATS.tunnel, kB = naast(D.opErie, BI);
// PADR: over de Erie vanuit het westen, bij Binghamton Ramseys lijn op. PADG: vanaf Albany. Afstanden in kaartpunten
const WEST = [...punten(D.opErie, kB + 0.16, kB), BI], PADG = punten(D.opLijn, 0, 1), PADR = [...WEST, ...[...PADG].reverse().slice(1)], Lw = lengte(WEST), Lg = lengte(PADG), sT = naast((k) => langs(PADG, k * Lg), TUN) * Lg;
const TS = 0.56, NEUS = 106 * TS, RAAK = sT - 46 - 112; // botspunt net ten oosten van de tunnel
const plek = (pad, s) => { const a = langs(pad, Math.max(0, s - 40)), b = langs(pad, s + 40); return [...langs(pad, s), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; };
// Heuvel met stenen tunnelmond aan de oostkant. Oorsprong op de lijn, midden in de heuvel; de mond zit op MOND, HM is de helling van de lijn daar
const MOND = langs(PADG, sT - 46), HM = plek(PADG, sT - 46)[2] - 180;
function heuvel() {
  const mond = (b, h) => [[-b, 6], [-b, -h * 0.6], [-b * 0.6, -h * 0.9], [0, -h], [b * 0.6, -h * 0.9], [b, -h * 0.6], [b, 6]], st = [mond(37, 88), mond(24, 72)];
  return g(f([[-46, 40], [84, -10], [104, 6], [-24, 52]], INK, 0.25) + p([[-56, 32], [-58, -14], [-44, -62], [-18, -96], [12, -118], [46, -126], [78, -106], [96, -66], [100, -22], [40, 4], [-10, 22]], '#6f8f58', 6) + f([[46, -123], [77, -104], [93, -65], [97, -24], [40, 1], [10, 10], [26, -60]], '#3f5f42') +
    [[-34, -20], [-14, -66]].map(([x, y]) => line([[x - 9, y + 7], [x, y - 7], [x + 9, y + 7]], 4, '#3f5f42')).join('') + line([[-50, -14], [-38, -58], [-14, -88]], 4, '#a9c27c'), { x: TUN[0], y: TUN[1] }) +
    g(p(st[0], '#a9adb8', 6) + f([[8, -86], [22, -79], [36, -52], [36, 4], [24, 4], [24, -44], [14, -66]], '#6b7080') + st[0].slice(1, 6).map((q, k) => line([q, st[1][k + 1]], 4)).join('') + [-20].map((y) => line([[-37, y], [-24, y]], 4) + line([[24, y], [37, y]], 4)).join('') + p(st[1], '#0d0a14', 5), { x: MOND[0], y: MOND[1], r: HM });
}
// Alleen het deel van de trein dat de mond al uit is
const uitMond = (svg) => { const a = (HM * Math.PI) / 180, X = (x, y) => [MOND[0] + x * Math.cos(a) - y * Math.sin(a), MOND[1] + x * Math.sin(a) + y * Math.cos(a)].map((v) => v.toFixed(1)).join(','); return `<clipPath id="mond"><polygon points="${[X(-4, -300), X(600, -300), X(600, 200), X(-4, 200)].join(' ')}"/></clipPath><g clip-path="url(#mond)">${svg}</g>`; };
function kaart(t) {
  const terug = sl(t, [[M.bots, 0], [M.bots + 0.12, 13, 'snel'], [M.bots + 0.35, 9]]), k = prog(t, M.rol, M.bots), rit = k * 0.45 + smooth(k) * 0.55;
  const sG = lerp(66, RAAK - NEUS, rit) - terug, sR = lerp(70, Lw + (Lg - RAAK) - NEUS, rit) - terug, G = plek(PADG, sG), R = plek(PADR, sR);
  const zet = (a) => sl(t, [[a - 0.45, -230], [a - 0.05, 0], [a, 0]]), gy = zet(M.zetR), ry = zet(M.zetF), weg = sl(t, [[38.7, 0], [39.3, 1]]);
  const trein = (q, dy, kleur, s) => g(V.houtentrein({ kleur, rol: (s / (17 * TS)) * 57.3 }), { x: q[0], y: q[1] - 4 + dy, s: TS, sx: kleur === 'groen' ? -1 : 1, r: kleur === 'groen' ? q[2] - 180 : q[2] });
  let s = KAART.achter + p(V.veelhoek(...BI, 21, 8, 0.5), V.K.goud, 6) + text('BINGHAMTON', BI[0] - 130, BI[1] - 128, 58, { sw: 10, ls: 2 }) + text('PENNSYLVANIA', 500, 794, 36, { fill: '#8a7038', sw: 0, ls: 6 }) + text('NEW ENGLAND', ...D.kaartXY(-72.72, 42.86), 44, { fill: '#8a7038', sw: 0, ls: 8 });
  if (t > M.zetF - 0.45) s += trein(R, ry, 'rood', sR);
  s += heuvel();
  if (t > M.rol) s += uitMond(trein(R, ry, 'rood', sR));
  if (t > M.zetR - 0.45) s += trein(G, gy, 'groen', sG);
  const wolk = V.stofwolk(prog(t, M.bots, M.bots + 0.9), { richting: -90, kleur: '#d9cfb4' }), B0 = langs(PADG, RAAK);
  if (wolk) s += g(wolk, { x: B0[0], y: B0[1] - 40, s: 0.42 });
  // korte armen: Ramsey van boven, Fisk van onder
  if (t > M.zetR - 0.45 && weg < 1) s += g(P.losseArm({ wie: 'ramsey', van: 300 }), { x: G[0] + 8 + weg * 150, y: G[1] - 58 + gy - weg * 420, s: 1.05 });
  if (t > M.zetF - 0.45 && weg < 1) s += g(P.losseArm({ wie: 'fisk', van: 112, knik: -1 }), { x: R[0] - 10 - weg * 120, y: R[1] - 48 + ry + weg * 480, s: 1 });
  const [dx, dy] = T.schok(t, M.bots, 7);
  return cam(s, sl(t, [[M.kaart, 0.5], [34.7, 0.52], [36.1, 1.18], [38.6, 1.24], [40.4, 1.95], [42, 2.1]]), sl(t, [[34.7, 700], [36.1, 985], [38.6, 960], [40.4, TUN[0] + 80]]), sl(t, [[34.7, 480], [36.1, 585], [38.6, 590], [40.4, TUN[1] + 10], [42, TUN[1] + 6]]), { dx, dy });
}

// ==================== Scène 4: het bord ====================
const RUSTR = [330, 500], RUSTF = [1690, 500], HK = [1010, 265], HR = [-100, 118], HF = [92, 118], pl = (a, b) => [a[0] + b[0], a[1] + b[1]];
const [h1, h2, h3, h4] = M.hangt, [r1, r2] = M.ruktaf;
// Handen: eigen plankje ophangen, dat van de ander eraf rukken, en weer omlaag uit beeld
const handR = (t) => sl(t, [[43.45, RUSTR], [h1, pl(HK, HR), 'veer'], [h1 + 0.1, pl(HK, HR)], [h1 + 0.35, RUSTR], [r2 - 0.25, RUSTR], [r2 - 0.03, pl(HK, [-92, 118]), 'snel'], [r2, pl(HK, [-92, 118])], [r2 + 0.2, RUSTR, 'snel'], [r2 + 0.24, RUSTR], [h3, pl(HK, HR), 'veer'], [M.val + 0.05, pl(HK, HR)], [M.val + 0.2, pl(HK, [-150, 90]), 'snel'], [M.val + 0.45, RUSTR]]);
const handF = (t) => sl(t, [[r1 - 0.27, RUSTF], [r1 - 0.03, pl(HK, [100, 118]), 'snel'], [r1, pl(HK, [100, 118])], [r1 + 0.2, RUSTF, 'snel'], [r1 + 0.24, RUSTF], [h2, pl(HK, HF), 'veer'], [h2 + 0.04, pl(HK, HF)], [h2 + 0.2, RUSTF], [h4 - 0.33, RUSTF], [h4, pl(HK, HF), 'veer'], [M.val + 0.05, pl(HK, HF)], [M.val + 0.2, pl(HK, [145, 90]), 'snel'], [M.val + 0.45, RUSTF]]);
function plank(t, tekst, eigen, eoff, op, weg, ander, aoff) {
  if (t < op - 0.45) return '';
  const kant = tekst === 'FISK' ? 1 : -1;
  let q, r;
  if (t < op) { q = pl(eigen(t), eoff.map((v) => -v)); r = -7 * kant * (1 - prog(t, op - 0.45, op)); }
  else if (t < weg) { q = HK; r = -11 * kant * Math.exp(-(t - op) * 4) * Math.sin((t - op) * 17); if (t > h4) { q = pl(HK, [kant * 24, Math.sin(t * 19) * 3]); r = -kant * 7.5 + Math.sin(t * 19) * 3.5; } }
  else if (ander) { if (t > weg + 0.2) return ''; q = pl(ander(t), aoff.map((v) => -v)); r = Math.sign(aoff[0]) * 24 * prog(t, weg, weg + 0.2); }
  else { const u = t - weg; if (u > 0.9) return ''; q = pl(HK, [kant * (24 + u * 160), -120 * u + 1700 * u * u]); r = kant * (-7.5 + u * 120); }
  return g(V.plankje({ tekst }), { x: q[0], y: q[1], s: 0.8, r });
}
function bord(t) {
  const u = t - M.val, z0 = t - M.zit, haak = u <= 0 ? 0 : z0 < 0 ? 34 * Math.exp(-u * 0.55) * Math.cos(u * 6.6) : 15 * Math.exp(-z0 * 0.8) * Math.sin(z0 * 5.2);
  const opt = { boeken: 0, haak, klok: [11, sl(t, [[M.klok, 43], [M.twaalf, 60, 'snel']])] };
  let s = D.decorA({ licht: t < M.val + 0.12 ? 'avond' : 'nacht', ...opt }).achter; // met de klap gaat het licht uit
  s += plank(t, 'RAMSEY', handR, HR, h1, r1, handF, [100, 118]) + plank(t, 'FISK', handF, HF, h2, r2, handR, [-92, 118]) + plank(t, 'RAMSEY', handR, HR, h3, M.val) + plank(t, 'FISK', handF, HF, h4, M.val);
  if (t < M.val + 0.5) for (const [q, wie, van, knik] of [[handR(t), 'ramsey', 118, -1], [handF(t), 'fisk', 62, 1]]) if (t > (wie === 'fisk' ? 44 : 43.4)) s += g(P.losseArm({ wie, van, knik }), { x: q[0], y: q[1], s: 0.62 });
  if (t > M.spin2 && z0 < 0) { // de spin wandelt over het bord, onder de titel langs, en springt naar het haakje
    const k = prog(t, M.spin2, M.zit - 0.3), h = prog(t, M.zit - 0.22, M.zit);
    s += g(V.spin({ lengte: 0, draad: false, loop: t }), { x: lerp(735, 965, k) + 45 * h, y: 342 - 27 * h - 26 * Math.sin(h * Math.PI), s: 0.8, r: Math.sin(t * 16) * 3 });
  } else if (z0 >= 0) s += g(V.spin({ lengte: 56 + 10 * Math.exp(-z0 * 5) * Math.sin(z0 * 18), loop: t < M.zit + 0.4 ? t : Math.floor(t * 1.2) }), { x: 1012, y: 271, s: 0.8, r: haak });
  const [dx, dy] = T.schok(t, h4, 9);
  return cam(s, sl(t, [[M.klok, 2.5], [43.05, 2.75], [43.5, 2.2], [47.2, 2.25], [50.5, 2.7], [DUUR, 3.1]]), sl(t, [[43.05, 1362], [43.5, 1010]]), sl(t, [[43.05, 210], [43.5, 325], [47.2, 325], [50.5, 292], [DUUR, 285]]), { naarY: 470, dx, dy });
}

function beeld(t) {
  if (t < M.brand) return s1a(t);
  if (t < M.pinda) return s1b(t);
  if (t < M.raam) return s1cHoek(t);
  if (t < M.kantoor) return scene2(t);
  if (t < M.kaart) return scene3(t);
  if (t < M.klok) return kaart(t);
  return bord(t);
}
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.plaatsbord(t, 'ALBANY, SEPTEMBER 6, 1869', 2.6, 5.7, { y: 140, maat: 84 }) + T.hoofdstuktitel(t, 1, H.titel) + T.ondertitel(t, H.regels), D.DEFS_SPOOR, FORMAAT);
