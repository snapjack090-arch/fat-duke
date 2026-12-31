// Hoofdstuk 3: The man with the medal. Chasles is echt briljant (eerst het bewijs), krijgt zijn medaille,
// en belegt in dode mensen. Slot: het licht gaat uit, op één bundeltje brieven na.
import fs from 'node:fs';
import { g, kader, rect, p, f, line, ell, text, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[2];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
const REGELS = H.regels, sl = T.sleutels;

// Momenten waar beeld en geluid allebei op lopen
export const M = {
  gooi: 2.2, valt: 2.85, potlood: 3.05, cirkel: [3.5, 4.0], groei: 4.15, naam: [6.15, 6.6, 7.05], bouw: 7.95, leden: [8.75, 8.9, 9.05, 9.2], buigt: 10.0, wakker: 10.6,
  medaille: 11.35, zak: 12.0, neus: 12.85, verder: 13.5, om: 14.9, jaren: [16.25, 17.0, 17.7, 18.4, 19.1], zoek: 20.2, opbureau: 22.15, neer: 22.8, wikkel: 23.6, recht: 24.05, tik2: 24.42, weg: 24.65,
  beurs: 25.1, daalt: [25.5, 27.2], vloer: 27.95, stil: 29.1, beursleeg: 29.42, stuiver: 29.8, gat: 30.35, nu: 30.45, hangt: 31.0, scheef: 31.12, recht2: 31.6, stijgt: [32.0, 34.05], hoofd: [32.4, 32.85, 33.3, 33.75], plafond: 34.42, gruis: 34.95,
  avond: 35.65, donker: 36.05, gloeit: 37.7, pakt: 39.35, los: 40.1, open: 40.5, uit: 42.95, valt5: 43.15,
};
const boeg = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const kaartje = (t, t0, s = 0.75) => (t < t0 ? '' : g(V.prijskaartje({ touw: 22, zwaai: 34 * Math.exp(-(t - t0) * 2.6) * Math.cos((t - t0) * 11) }), { s: s * backOut(prog(t, t0 - 0.01, t0 + 0.14)) }));
const munt = () => p([[-16, -14], [0, -20], [16, -14], [16, 14], [0, 20], [-16, 14]], V.GOUD, 4) + f([[2, -17], [14, -12], [14, 12], [2, 17]], V.GOUD_S);
// Alle kleuren in een tekening richting één kleur trekken: harde vlakken blijven hard
const verf = (svg, [R, G, B], k) => (k <= 0 ? svg : svg.replace(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/gi, (_, a, b, c) => '#' + [[a, R], [b, G], [c, B]].map(([h, z]) => Math.round(lerp(parseInt(h, 16), z, k)).toString(16).padStart(2, '0')).join('')));
// Warm licht: alleen lichte kleuren schuiven op, contouren blijven zwart
const warm = (svg, k) => (k <= 0 ? svg : svg.replace(/#[0-9a-f]{6}/gi, (h) => { const l = (parseInt(h.slice(1, 3), 16) * 0.3 + parseInt(h.slice(3, 5), 16) * 0.6 + parseInt(h.slice(5), 16) * 0.1) / 255; return verf(h, [255, 208, 110], k * Math.min(1, l * 1.3)); }));
const BUREAU = { x: 960, y: 1310, s: 1.05 }, W = (x, y, S = BUREAU) => [(x - S.x) / S.s, (y - S.y) / S.s];

// ---------- Scène 7: de cirkel ----------
const N = 48, C7 = [965, 480], R7 = 142;
// Verdeelt een lijn in N gelijke stukken, zodat elke vorm in elke andere kan overgaan
const deel = (l) => {
  const d = [0]; for (let i = 1; i < l.length; i++) d.push(d[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
  return Array.from({ length: N + 1 }, (_, i) => { const z = (d.at(-1) * i) / N; let j = 1; while (j < l.length - 1 && d[j] < z) j++; const k = (z - d[j - 1]) / (d[j] - d[j - 1] || 1); return [lerp(l[j - 1][0], l[j][0], k), lerp(l[j - 1][1], l[j][1], k)]; });
};
const boog = (cx, cy, rx, ry, a0 = -90, a1 = 270, r = 0) => Array.from({ length: 73 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 72) * Math.PI) / 180, x = Math.cos(a) * rx, y = Math.sin(a) * ry, q = (r * Math.PI) / 180; return [cx + x * Math.cos(q) - y * Math.sin(q), cy + x * Math.sin(q) + y * Math.cos(q)]; });
const hoeken = (n, R, a0) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (i * 360) / n) * Math.PI) / 180; return [C7[0] + Math.cos(a) * R, C7[1] + Math.sin(a) * R]; });
const vak = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const BX = 1270; // midden van het gebouw
const G1 = '#ffd24a', G2 = '#f1efe4', G3 = '#8fc9c0';
// [meetkunde, gebouw, kleur, begin, dikte]
const VORMEN = [
  [boog(...C7, R7, R7), [...boog(BX, 300, 170, 170, -180, 0), [BX - 170, 300]], G2, 0, 8],
  [hoeken(4, R7, 20), vak(BX - 26, 84, BX + 26, 130), G1, 4.15, 5],
  [hoeken(3, R7, -65), [[BX - 330, 470], [BX, 374], [BX + 330, 470], [BX - 330, 470]], G1, 4.4, 6],
  [hoeken(6, 330, 0), vak(BX - 400, 470, BX + 400, 516), G1, 4.75, 6],
  [boog(...C7, 330, 330), vak(BX - 200, 300, BX + 200, 374), G2, 4.6, 5],
  [boog(...C7, 640, 330), vak(BX - 440, 826, BX + 440, 866), G3, 5.0, 6],
  [boog(...C7, 640, 330, -90, 270, 34), boog(BX, 432, 24, 24), G3, 5.3, 5],
  [boog(...C7, 640, 330, -90, 270, -34), boog(BX, 230, 40, 40), G3, 5.5, 5],
  ...Array.from({ length: 10 }, (_, i) => { const a = ((i * 18 + 9) * Math.PI) / 180, x = BX - 372 + i * 82.7; return [[[C7[0] - Math.cos(a) * 900, C7[1] - Math.sin(a) * 900], [C7[0] + Math.cos(a) * 900, C7[1] + Math.sin(a) * 900]], [[x, 518], [x, 824]], i % 2 ? G2 : G1, 4.9 + i * 0.11, 4]; }),
].map(([a, b, ...r]) => [deel(a), deel(b), ...r]);
function lijnen(t) {
  return VORMEN.map(([a, b, kl, t0, sw], i) => {
    const k = i === 0 ? smooth(prog(t, ...M.cirkel)) : easeOut(prog(t, t0, t0 + 0.7)); if (k <= 0) return '';
    const m = smooth(prog(t, M.bouw + i * 0.02, M.bouw + 0.6 + i * 0.02)), l = (m <= 0 ? a : a.map((q, j) => [lerp(q[0], b[j][0], m), lerp(q[1], b[j][1], m)])).slice(0, Math.max(2, Math.ceil(N * k) + 1));
    // de rechte lijnen groeien vanuit het midden
    const u = i >= 8 && k < 1 ? a.map(([x, y]) => [lerp(C7[0], x, k), lerp(C7[1], y, k)]) : l;
    return line(u, lerp(sw, 7, m), kl);
  }).join('') + (t < M.bouw && t > 4.6 ? [...hoeken(4, R7, 20).slice(1), ...hoeken(6, 330, 0).slice(1)].map(([x, y], i) => (t > 4.5 + i * 0.09 ? ell(x, y, 10, 10, V.ROOD, 4) : '')).join('') : '');
}
const plaatje = (tekst, x, y, vanX, vanY, k) => (k <= 0 ? '' : line([[vanX, vanY], [lerp(vanX, x, k), lerp(vanY, y, k)]], 5, V.GOUD) + g(p([[-tekst.length * 13 - 24, -36], [tekst.length * 13 + 24, -36], [tekst.length * 13 + 24, 36], [-tekst.length * 13 - 24, 36]], '#5a2030', 6) + text(tekst, 0, 19, 52, { sw: 0, ls: 2 }), { x, y, s: k }));
function scene7(t) {
  const S = { x: 610, y: 1330, s: 1.1 }, w = (x, y) => W(x, y, S), donker = 0.62 * smooth(prog(t, 3.2, 4.1)), d = D.decorC({ hoogte: 0.35, donker });
  const a = ((-90 + 360 * smooth(prog(t, ...M.cirkel))) * Math.PI) / 180, op = w(C7[0] + Math.cos(a) * R7 - 4, C7[1] + Math.sin(a) * R7 - 34), top = w(C7[0] - 4, C7[1] - R7 - 34);
  const tekent = t >= M.cirkel[0] && t < M.cirkel[1];
  const r = tekent ? op : t < M.cirkel[0] ? sl(t, [[0, [205, -800]], [1.9, [205, -800]], [M.gooi - 0.06, [160, -720]], [M.gooi + 0.1, [235, -930], 'snel'], [2.7, [220, -900]], [M.potlood - 0.08, [52, -640]], [M.potlood, [52, -640]], [3.32, [top[0] - 20, top[1] + 24], 'veer'], [M.cirkel[0], top]]) : sl(t, [[4.0, top], [4.35, [230, -700], 'veer'], [6.0, [230, -700]], [6.3, [140, -560]], [8.3, [140, -560]], [8.6, [166, -462]]]);
  const Q = {
    medaille: false, l: t < 9.9 ? undefined : sl(t, [[9.9, [-158, -470]], [10.2, [-20, -590], 'veer']]), handL: t > 10 ? 'plat' : 'rust', r, handR: t < M.gooi + 0.05 ? 'greep' : t < M.potlood ? 'open' : 'schrijf',
    vastR: t < M.gooi ? g(V.passer(13 + 4 * Math.sin(t * 5)), { y: -4, r: 10 * Math.sin(t * 2.2) }) : t > M.potlood ? g(p([[-6, -44], [6, -44], [6, 34], [0, 50], [-6, 34]], '#c98f3c', 4) + f([[-3, 40], [3, 40], [0, 50]], '#0b0910'), { r: 12 }) : '',
    draai: sl(t, [[0, 0.35], [2.0, 0.35], [2.25, -0.1, 'snel'], [3.2, 0], [3.45, 0.5], [4.1, 0.5], [4.4, 0], [5.6, 0], [5.9, 0.5], [7.2, 0.5], [7.5, 0], [8.6, 0], [8.9, 0.45]]), leun: sl(t, [[1.9, 0], [2.1, -4], [2.3, 5, 'snel'], [2.8, 0], [M.cirkel[0], -3], [3.8, 5], [4.3, 0]]),
    kr: sl(t, [[0, 5], [1.7, 5], [2.0, -3], [4.0, 0], [4.3, -5], [5.4, -5], [5.8, 0], [M.buigt + 0.1, 0], [M.buigt + 0.35, 9], [M.buigt + 0.75, 0, 'veer']]), ky: 14 * boeg(t, M.buigt + 0.1, M.buigt + 0.75), adem: Math.sin(t * 2.2),
    kop: {
      look: sl(t, [[0, 0.8], [1.7, 0.8], [1.85, 0, 'snel'], [3.2, 0], [3.4, 0.9, 'snel'], [4.1, 0.9], [4.3, 0], [5.5, 0], [5.8, 0.9], [7.2, 0.9], [7.4, 0, 'snel'], [8.6, 0], [8.8, 0.9, 'snel']]), lookY: sl(t, [[0, 0.5], [1.7, 0.5], [1.85, 0.2], [M.cirkel[1], 0.3], [4.3, 0.2]]),
      brow: sl(t, [[0, 0.5], [1.7, 0.5], [1.9, -0.5, 'snel']]), liftR: sl(t, [[2.9, 0], [3.05, 1.3, 'snel'], [3.3, 0], [7.4, 0], [7.55, 1.4, 'snel'], [7.95, 0]]), mond: sl(t, [[0, -0.5], [1.8, -0.5], [2.2, 0.8], [4.2, 1]]), wide: sl(t, [[8.5, 0], [8.7, 0.4], [9.4, 0]]),
      blink: T.knipper(t, 0.9, 1.75, M.valt + 0.02, 5.6, 7.3, 8.55, 9.7) || (t > 4.35 && t < 4.95) || (t > M.buigt + 0.25 && t < M.buigt + 0.6) ? 1 : 0,
    },
  };
  // de passer vliegt over zijn schouder weg
  const u = t - M.gooi, pas = u > 0 && t < M.valt ? g(V.passer(24), { x: 870 + u * 620, y: 340 - u * 760 + u * u * 1500, r: u * 900, s: 1.1 * (1 - u * 0.35) }) : '';
  const naam = t < M.bouw + 0.1 ? [['CHASLES', 1500, 250, ...VORMEN[4][0][8]], ['ALSO CHASLES', 1560, 480, ...hoeken(6, 330, 0)[0]], ['CHASLES AGAIN', 1470, 730, ...hoeken(6, 330, 0)[1]]].map(([q, x, y, a1, b1], i) => plaatje(q, x, y, a1, b1, backOut(prog(t, M.naam[i], M.naam[i] + 0.2)) * (1 - prog(t, M.bouw - 0.12, M.bouw + 0.08)))).join('') : '';
  // de vierde is in slaap gevallen en buigt te laat
  const slaapt = t > 9.3 && t < M.wakker, leden = t < 8.6 ? '' : M.leden.map((t0, i) => {
    const laat = i === 3, bg = laat ? sl(t, [[9.3, 0], [9.7, 0.85], [M.wakker, 0.85], [M.wakker + 0.1, -0.15, 'snel'], [M.wakker + 0.3, 1, 'veer'], [M.wakker + 0.6, 0]]) : boeg(t, M.buigt, M.buigt + 0.7);
    return g(P.academielid(i, { ogen: true, buig: bg, kantel: laat && slaapt ? 8 : 0, look: t > 9.3 && t < 9.9 ? -1 : t > M.wakker + 0.55 ? 0 : -0.8, blink: (laat && slaapt) || T.knipper(t, 9.55 + i * 0.05) ? 1 : 0, kleur: '#171326', rand: '#e0ae3c' }), { x: BX - 330 + i * 220, y: 872 + 330 * (1 - backOut(prog(t, t0, t0 + 0.3))), s: 0.98 });
  }).join('');
  const rail = t > 8.5 ? g(p([[-560, 0], [900, 0], [900, 400], [-560, 400]], '#14202c', 7) + rect(-560, 6, 1460, 12, V.GOUD), { x: BX, y: 880 + 300 * (1 - easeOut(prog(t, 8.5, 8.75))) }) : '';
  const beeld = d.achter + lijnen(t) + naam + leden + rail + g(P.chasles(Q), S) + pas;
  const c = t < 3.3 ? { z: lerp(1.22, 1.3, prog(t, 0, 3.3)), cx: 700, cy: 470, naarX: 1040, naarY: 450 } : { z: sl(t, [[3.3, 1.3], [3.95, 1.34], [5.6, 1.0], [7.9, 0.97], [11.35, 1.05]]), cx: sl(t, [[3.3, 700], [3.95, 850], [5.6, 960], [7.9, 960], [11.35, 990]]), cy: sl(t, [[3.3, 470], [3.95, 500], [5.6, 540]]), naarX: sl(t, [[3.3, 1040], [3.95, 960]]), naarY: sl(t, [[3.3, 450], [3.95, 480], [5.6, 540]]) };
  return T.camera(beeld, c);
}

// ---------- Scène 8: de medaille ----------
const HOOG = 0.45;
const rood = { jas: ['#b03038', '#5c1420'], huid: ['#f4ead2', '#b5a98c'] }; // Britse mouwen met witte handschoenen
function omhangen(t) {
  const d = D.decorC({ hoogte: HOOG }), hangt = t >= M.om, dy = sl(t, [[M.zak, 640], [M.neus, 282], [M.verder, 282], [M.om, 0]]), b = sl(t, [[M.zak, 175], [M.verder, 165], [M.om - 0.25, 130], [M.om, 62]]);
  const na = t - M.om, stuiter = hangt ? 16 * Math.exp(-na * 6) * Math.sin(na * 26) : 0, ty = -792 - dy, weg = easeIn(prog(t, M.om + 0.05, M.om + 0.55)) * 700;
  const lintAchter = !hangt && t > M.zak ? line([[-b, ty], [0, ty + 20], [b, ty]], 26) + line([[-b, ty], [0, ty + 20], [b, ty]], 16, '#1c3766') : '';
  const band = (s) => p([[s * (b + 9), ty], [s * (b - 9), ty], [-s * 8, ty + 196], [s * 8, ty + 186]], s < 0 ? V.BLAUW : '#1c3766', 5);
  const voor = !hangt && t > M.zak ? band(1) + band(-1) + g(V.medaille({ schijf: true }), { y: ty + 118, s: 1.04 }) : '';
  const handen = t > M.zak && weg < 700 ? [-1, 1].map((s) => g(P.andereArm({ zij: -s, hoek: -66, lang: 1100, hand: 'greep', ...rood }), { x: s * (hangt ? 62 : b), y: (hangt ? -792 : ty) - weg - 4, s: 1.02 })).join('') : '';
  const Q = {
    medaille: hangt, medY: stuiter, l: sl(t, [[15.1, [-70, -480]], [15.4, [-105, -470]]]), handL: 'plat', r: sl(t, [[15.0, [90, -480]], [15.4, [72, -590], 'veer']]), handR: t > 15.15 ? 'open' : 'plat', achter: lintAchter,
    ky: sl(t, [[11.5, 0], [11.9, 18], [M.neus, 6], [M.verder, 6], [14.4, 26], [M.om, 26], [15.15, 0, 'veer']]), kr: sl(t, [[15.1, 0], [15.4, -4], [15.95, 4]]), adem: Math.sin(t * 2.2),
    kop: { look: sl(t, [[15.6, 0], [15.8, 0.5]]), lookY: sl(t, [[11.6, 0.2], [11.8, 0, 'snel'], [M.neus - 0.2, 0.2], [M.neus, 1], [15.35, 1], [15.5, 0.2, 'snel']]), wide: sl(t, [[11.6, 0], [11.8, 0.5, 'snel'], [M.neus, 0.9], [M.verder + 0.2, 0.2], [M.om, 0], [M.om + 0.1, 0.5, 'snel'], [15.6, 0]]), mond: sl(t, [[11.3, 0.4], [M.om, 0.6], [15.2, 1]]), brow: -0.6, blink: T.knipper(t, 11.5, M.neus + 0.3, 14.0, 15.45, 16.0) },
  };
  const glans = na > 0.35 && na < 0.85 ? g(p([[0, -46], [8, -8], [46, 0], [8, 8], [0, 46], [-8, 8], [-46, 0], [-8, -8]], '#fff6cf', 4), { x: 985, y: 680, s: boeg(na, 0.35, 0.85), r: na * 120 }) : '';
  const beeld = d.achter + P.aanTafel(P.chasles, Q, BUREAU, d.meubel) + g(voor + handen, BUREAU) + glans + d.voor, [dx, sy] = T.schok(t, M.om, 7);
  return T.camera(beeld, { z: sl(t, [[11.3, 1.04], [M.neus, 1.12], [M.om, 1.16], [15.3, 1.34, 'snel'], [16.3, 1.4]]), cx: 960, cy: sl(t, [[M.om, 520], [15.3, 530, 'snel']]), naarX: 960, naarY: sl(t, [[M.om, 540], [15.3, 520, 'snel']]), dx, dy: sy }) + T.stoot(t, '1865', 12.35, 14.7, { x: 1560, y: 330, maat: 190, r: 0 });
}
// Vier jaar in vier seconden: vaste camera, de stapels en het licht in het raam verspringen
const JAAR = [
  ['PASCAL', 0, 'nacht', { kr: 4, kop: { lookY: 1, look: -0.4, wide: 0.5 } }], ['GALILEO', 0.12, 'dag', { kr: -5, draai: -0.35, kop: { lookY: 0.9, look: 0.4 } }], ['CLEOPATRA', 0.24, 'avond', { kr: 6, draai: 0.3, kop: { lookY: 0.2, look: 0, wide: 0.7 } }],
  ['ALEXANDER', 0.36, 'dag', { kr: -3, kop: { lookY: 1, look: -0.5 } }], ['LAZARUS', 0.5, 'nacht', { kr: 3, draai: 0, kop: { lookY: 1, look: 0.3, wide: 0.3 } }],
];
function jaren(t) {
  const i = M.jaren.filter((x) => t >= x).length - 1, [naam, hoogte, buiten, o] = JAAR[i], u = t - M.jaren[i], d = D.decorC({ hoogte, buiten }), hup = 26 * (1 - backOut(prog(u, 0, 0.18)));
  const Q = { medaille: i === 4, ...o, l: [-40, -640 + hup], r: [110, -640 + hup], handL: 'greep', handR: 'greep', vastR: g(V.brief({ naam, zaad: 3 + i }), { x: -75, y: 0 }) + g(kaartje(t, M.jaren[i] + 0.12), { x: -20, y: 100 }), adem: Math.sin(t * 2.4), kr: o.kr + (i === 4 ? sl(u, [[0.5, 0], [0.8, -5]]) : 0), kop: { brow: -0.4, mond: 1, ...o.kop, blink: T.knipper(t, M.jaren[i] + 0.42) } };
  const ax = sl(t, [[M.jaren[i], 1330], [M.jaren[i] + 0.3, 1760]]), arm = u < 0.3 ? g(P.vrainArm({ hand: 'plat', hoek: 6, lang: 1200 }), { x: ax, y: 782, s: 1.05 }) : '';
  return T.camera(d.achter + P.aanTafel(P.chasles, Q, BUREAU, d.meubel, 690) + arm + d.voor, { z: 1.08 + 0.02 * (1 - prog(u, 0, 0.2)) + 0.05 * prog(t, 16.25, 20.2), cx: 960, cy: 535, naarX: 960, naarY: 540 }) + T.stoot(t, String(1861 + i), M.jaren[i], 99, { x: 1500, y: 290, maat: 190, r: 0 });
}
const volBureau = () => [[545, 150, 21], [680, 70, 22], [1235, 110, 23], [1370, 190, 24]].map(([x, h, z]) => g(V.stapel(h, { b: 140, zaad: z }), { x, y: 806 })).join('');
function zoeken(t) {
  const d = D.decorC({ hoogte: 0.5 }), slinger = Math.sin(t * 6.5) * 5, r = sl(t, [[20.75, [70, -640]], [21.05, W(1205, 560), 'veer'], [21.3, W(1205, 560)], [21.55, [70, -640]], [21.85, [60, -640]], [22.15, [30, -610]]]);
  const l = sl(t, [[20.2, [-100, -480]], [20.45, W(690, 690), 'veer'], [20.8, W(690, 690)], [21.2, [-100, -480]], [21.7, [-100, -480]], [21.95, [-170, -560]]]);
  const Q = {
    medaille: false, l, handL: 'plat', r, handR: 'greep', vastR: g(V.medaille(), { y: 4, r: slinger }), adem: Math.sin(t * 2.2),
    draai: sl(t, [[20.2, 0], [20.4, -0.5, 'snel'], [20.85, -0.5], [21.05, 0.5, 'snel'], [21.45, 0.5], [21.7, 0]]), kr: sl(t, [[20.3, 0], [20.5, -4], [21.0, 5], [21.7, 0], [21.95, 7]]),
    kop: { look: sl(t, [[20.2, 0], [20.35, -1, 'snel'], [20.85, -1], [21, 1, 'snel'], [21.45, 1], [21.6, 0, 'snel']]), lookY: sl(t, [[20.2, 0.6], [21.5, 0.7], [21.7, 1]]), brow: sl(t, [[20.2, -0.2], [20.5, 0.5], [21.6, 0.5], [21.8, -0.6, 'snel']]), mond: sl(t, [[20.4, 0], [21.6, -0.5], [21.85, 1, 'snel']]), wide: sl(t, [[21.6, 0], [21.8, 0.5, 'snel']]), blink: T.knipper(t, 20.9, 21.62) },
  };
  const brf = g(V.brief({ naam: 'LAZARUS', zaad: 7 }), { x: 935, y: 798, sy: 0.24 });
  return T.camera(d.achter + P.aanTafel(P.chasles, Q, BUREAU, d.meubel + volBureau() + brf, 640) + d.voor, { z: lerp(1.22, 1.34, smooth(prog(t, 20.2, 22.15))), cx: 960, cy: lerp(560, 580, prog(t, 20.2, 22.15)), naarX: 960, naarY: 520 });
}
// Recht van boven: de medaille ligt scheef, en dat kan Lazarus niet aanzien
function vanBoven(t) {
  let vlakken = rect(-300, -300, 2600, 1700, '#80502f') + p([[-300, 70], [2300, 70], [2300, 1300], [-300, 1300]], '#2f6a52', 8) + f([[1250, 74], [2300, 74], [2300, 1300], [760, 1300]], '#245542') + line([[-300, 104], [2300, 104]], 6, V.GOUD);
  vlakken += [['GALILEO', 260, 330, -14, 3], ['PASCAL', 1640, 250, 11, 4], ['', 290, 735, 9, 5], ['', 1730, 700, -8, 6]].map(([naam, x, y, r, z]) => g(V.brief({ naam, zaad: z }), { x, y, r, s: 1.75 })).join('') + g(V.inktpot(), { x: 1330, y: 250, s: 1.3 });
  const hoek = sl(t, [[M.wikkel + 0.22, 27], [M.recht, -4], [M.tik2 - 0.03, -4], [M.tik2 + 0.05, 0, 'snel']]), hef = t < M.neer ? 1 - easeIn(prog(t, 22.35, M.neer)) : 0;
  const mx = 900, my = 385, med = g(g(V.medaille({ los: true }), { y: -96 }), { x: mx - 60 * hef, y: my + hef * 190, r: hoek + hef * 20, s: 2.35 * (1 + 0.22 * hef) });
  const uit = easeIn(prog(t, M.neer + 0.12, 23.35)) * 900, ch = t < 23.35 ? g(P.andereArm({ zij: 1, hoek: 34, lang: 1500, hand: 'greep' }), { x: mx - 118 - hef * 60 - uit, y: my + 62 + hef * 190 + uit * 0.67, s: 2.0 }) : '';
  // hand in windsels van rechts: tast, schuift recht, geeft nog één tikje, weg
  const hx = sl(t, [[M.wikkel - 0.25, 2150], [M.wikkel + 0.05, 1120, 'veer'], [M.wikkel + 0.22, 1066], [M.recht, 1010], [M.recht + 0.14, 1075], [M.tik2 - 0.1, 1075], [M.tik2, 1022, 'snel'], [M.weg, 1090], [25.02, 2250]]), hy = sl(t, [[M.wikkel + 0.05, 400], [M.wikkel + 0.22, 322], [M.recht, 372], [M.recht + 0.14, 350], [M.tik2, 356], [M.weg, 380]]);
  const laz = t > M.wikkel - 0.25 ? g(P.lazarusArm({ h: 640, dx: 0, hand: t > M.recht + 0.05 && t < M.weg ? 'wijs' : t >= M.weg ? 'open' : 'plat' }), { x: hx + 1270, y: hy + 220, s: 2.0, r: -80 }) : '';
  return T.camera(vlakken + g(V.brief({ naam: 'LAZARUS', zaad: 7 }), { x: 880, y: 480, s: 2.75, r: -2 }) + med + ch + laz, { z: lerp(1, 1.09, prog(t, M.opbureau, 25.1)), cx: 940, cy: 470, naarX: 960, naarY: 500, dy: T.schok(t, M.neer, 8)[1] });
}

// ---------- Scène 9: beleggen ----------
const knak = (x, y) => [[-26, -8, -20], [20, 2, 30], [4, 22, 10]].map(([a, b, r]) => g(p([[-10, -6], [8, -9], [12, 7], [-5, 9]], V.GOUD, 4), { x: x + a, y: y + b, r })).join('');
const lijnDoor = (l, kl = '#d8303a') => line(l, 17) + line(l, 10, kl);
const DAAL = [[0, 0.92], [0.14, 0.98], [0.3, 0.72], [0.42, 0.78], [0.62, 0.4], [0.72, 0.44], [1, 0]];
const G9 = { x: 1090, y: 300, b: 540, h: 340 };
function beurs(t) {
  const d = D.decorC({ hoogte: 0, portret: false, raam: false }), X = 600, Y = 1030, S = 0.82;
  const k = prog(t, ...M.daalt), x1 = G9.x + G9.b / 2 - 34, y1 = G9.y + G9.h / 2 - 34;
  const val = easeIn(prog(t, M.daalt[1], M.vloer)), kruip = easeOut(prog(t, M.vloer + 0.1, M.stil)), plof = t > M.vloer ? 16 * Math.exp(-(t - M.vloer) * 7) * Math.abs(Math.cos((t - M.vloer) * 14)) : 0;
  const buiten = k < 1 ? '' : lijnDoor([[x1, y1], [x1 + 6 * val, lerp(y1, 700, Math.min(1, val * 1.8))], [x1 + 14 * val, lerp(y1, 866 - plof, val)], ...(kruip > 0 ? [[x1 + 14 + 75 * kruip, 870 - plof * 0.6], [x1 + 14 + 150 * kruip, 868]] : [])]) + (t > M.daalt[1] + 0.12 ? knak(x1 + 4, G9.y + G9.h / 2 + 10) : '');
  const beursje = g(p([[-14, -20], [14, -20], [34, 26], [22, 48], [-22, 48], [-34, 26]], '#8d4a34', 5) + f([[4, -18], [13, -18], [31, 26], [20, 46], [2, 46]], '#4d2520') + p([[-20, -30], [20, -30], [14, -16], [-14, -16]], V.GOUD, 4), { y: sl(t, [[M.beursleeg - 0.05, 26], [M.beursleeg + 0.15, 64]]), r: sl(t, [[M.beursleeg - 0.05, 0], [M.beursleeg + 0.18, 180, 'veer']]) });
  const r0 = [168, -590], Q = {
    l: sl(t, [[28.2, [-70, -520]], [28.45, [-158, -460]]]), handL: 'rust', r: sl(t, [[M.beursleeg - 0.1, r0], [M.beursleeg + 0.12, [205, -640], 'veer']]), handR: 'greep', vastR: beursje,
    draai: sl(t, [[27.9, 0.5], [28.5, 0.35]]), leun: sl(t, [[26.8, 0], [27.9, 4]]), kr: sl(t, [[25.2, -5], [26.2, -2], [27.9, 10], [29.3, 10], [29.45, 3]]), adem: Math.sin(t * 2.4),
    kop: { look: sl(t, [[29.0, 1], [29.15, 0, 'snel'], [M.beursleeg - 0.1, 0], [M.beursleeg, 0.9, 'snel']]), lookY: sl(t, [[25.2, 0], [26.4, 0.2], [27.95, 1], [29.0, 1], [29.15, 0.2, 'snel'], [M.beursleeg, 0.5], [M.stuiver, 1]]), wide: sl(t, [[26.2, 0], [27.3, 0.9], [28.4, 0.4], [28.8, 0]]), brow: sl(t, [[26, -0.2], [27, -1]]), mond: sl(t, [[26.3, 1], [27, -0.6], [28.2, -1]]), blink: T.knipper(t, 25.9, 28.35, 29.2, M.stuiver + 0.1) },
  };
  const px = X + 205 * S, rolt = prog(t, M.stuiver, M.gat - 0.05), stuk = t < M.beursleeg + 0.16 || t > M.gat ? '' : t < M.stuiver ? g(munt(), { x: px, y: lerp(620, 856, easeIn(prog(t, M.beursleeg + 0.16, M.stuiver))) }) : g(munt(), { x: lerp(px, 1548, rolt), y: lerp(856, 812, smooth(prog(rolt, 0.72, 1))) - 30 * Math.abs(Math.sin(rolt * 7)) * (1 - rolt), r: rolt * 900, s: 1 - 0.25 * rolt });
  const muizengat = g(p([[-38, 0], [-38, -28], [-20, -50], [20, -50], [38, -28], [38, 0]], '#120a0e', 6), { x: 1548, y: 830 });
  const beeld = verf(d.achter, [255, 176, 92], 0.2) + muizengat + g(V.grafiek({ titel: 'SHARES', k, b: G9.b, h: G9.h, punten: DAAL }), G9) + buiten + stuk + g(P.jongeChasles(Q), { x: X, y: Y, s: S });
  return T.camera(beeld, { z: sl(t, [[26.6, 1.42], [27.95, 1.1], [30.45, 1.14]]), cx: sl(t, [[25.1, 960], [26.6, 980], [27.95, 1010]]), cy: sl(t, [[25.1, 390], [26.6, 400], [27.95, 570]]), naarX: 960, naarY: sl(t, [[25.1, 540], [27.95, 560]]), dy: T.schok(t, M.vloer, 10)[1] });
}
const GN = { x: 1300, y: 350, b: 600, h: 440 }, PN = [[0, 0.03], [0.22, 0.1], [0.42, 0.24], [0.6, 0.45], [0.78, 0.72], [0.92, 1]];
const pn = ([x, y]) => [GN.x - GN.b / 2 + 34 + x * (GN.b - 68), GN.y + GN.h / 2 - 34 - y * (GN.h - 100)];
const DODEN = [P.lazarusHoofd, (o) => P.galileoHoofd({ hand: 0, ...o }), P.alexanderHoofd, P.cleopatraHoofd];
function beleggen(t) {
  const d = D.decorC({ hoogte: 0.55, portret: false, raam: false }), X = 850, Y = 1030, S = 0.8, w = (x, y) => [(x - X) / S, (y - Y) / S];
  const pos = sl(t, [[M.nu, [1190, 520]], [M.hangt, [GN.x, GN.y]]]), scheef = sl(t, [[M.nu, 4], [M.hangt, 0], [M.scheef + 0.08, 6, 'snel'], [31.35, 6], [M.recht2, 0]]);
  const hoekL = [pos[0] - GN.b / 2 + 40, pos[1] + GN.h / 2 + 16], duwt = t > 31.3 && t < 31.75, k = prog(t, ...M.stijgt);
  const Q = {
    l: sl(t, [[M.nu, w(hoekL[0] - 60, hoekL[1] - 40)], [M.hangt, w(1000, 560)], [M.scheef + 0.1, [-60, -560]], [31.8, [-158, -470]]]), handL: t < M.scheef ? 'greep' : 'rust',
    r: t < M.scheef ? w(hoekL[0] + 20, hoekL[1]) : sl(t, [[M.scheef, w(hoekL[0] + 20, hoekL[1])], [31.3, w(1000, 610)], [31.42, w(1052, 586), 'snel'], [M.recht2, w(1040, 575)], [31.95, [60, -560]]]), handR: t < M.scheef ? 'greep' : duwt ? 'plat' : 'rust',
    draai: sl(t, [[31.7, 0.5], [31.95, 0], [32.1, 0], [32.35, 0.5]]), leun: sl(t, [[M.nu, 4], [M.hangt, 2], [31.35, 3], [31.9, 0]]), kr: sl(t, [[M.nu, 0], [31.2, 7], [31.4, 7], [31.7, 0], [33.2, -4], [34.2, -10], [M.gruis, -10], [35.05, 3, 'snel']]), adem: Math.sin(t * 2.2),
    kop: { look: sl(t, [[31.75, 0.9], [31.88, 0, 'snel'], [32.1, 0], [32.25, 0.8, 'snel'], [34.95, 0.8], [35.1, 0, 'snel']]), lookY: sl(t, [[M.nu, 0.4], [31.9, 0.2], [32.4, 0.5], [34.0, 0], [35.0, 0], [35.15, 0.3]]), mond: sl(t, [[31.1, 0.6], [31.2, -0.2], [31.7, 0.8], [33, 1], [M.gruis, 1], [35.1, 0.3]]), brow: -0.4, wide: sl(t, [[33.9, 0], [34.3, 0.7], [M.gruis, 0.5], [35.1, 0]]), liftR: sl(t, [[31.8, 0], [31.92, 1.3, 'snel'], [32.15, 0]]), blink: T.knipper(t, 31.15, 31.8, 33.1) || (t > M.gruis - 0.02 && t < M.gruis + 0.3) ? 1 : 0 },
  };
  // oude grafiek van toen, met spinrag en met de lijn die nog steeds op de vloer ligt
  const O = { x: 560, y: 300, b: 300, h: 230 }, ox = O.x + 116, oud = g(V.grafiek({ b: O.b, h: O.h, punten: DAAL }), O) + lijnDoor([[ox, O.y + 81], [ox + 4, 600], [ox + 8, 880], [ox + 80, 884]]) + knak(ox, O.y + 124) + [[84, 120, 132], [60, 96, 132], [132, 128, 92]].map(([a, b, c]) => line([[O.x - 166, O.y - a], [O.x - b, O.y - c]], 3, '#cfd8d8')).join('');
  const st = prog(t, M.stijgt[1], M.plafond), [ex, ey] = pn(PN[5]), buiten = k >= 1 ? lijnDoor([[ex, ey], [ex + 26 * st, lerp(ey, -90, st)]], '#4fae5c') + (st > 0.35 ? knak(ex + 14, GN.y - GN.h / 2 - 8) : '') : '';
  const kop = M.hoofd.map((t0, i) => { const z = backOut(prog(t, t0, t0 + 0.2)); if (z <= 0) return ''; const [x, y] = pn(PN[i + 1]); return g(ell(0, 0, 46, 46, '#14101c') + ell(0, 0, 41, 41, ['#8fb0a8', '#c98f6c', '#b98a4a', '#d9a05c'][i]) + g(DODEN[i]({ look: t > 34.45 ? -0.9 : 0, lookY: 0.2, blink: T.knipper(t, 34.1 + i * 0.09, 34.75) }), { y: 28, s: i === 2 ? 0.24 : i === 1 ? 0.27 : 0.29 }), { x: x - 6, y: y - 60, s: z }); }).join('');
  const lijst = g(V.grafiek({ titel: 'DEAD PEOPLE', b: GN.b, h: GN.h, punten: PN, k, kleur: '#4fae5c' }), { x: pos[0], y: pos[1], r: scheef });
  // de lijn gaat door het plafond en het gruis landt op zijn hoofd
  const hoofdY = Y - 1020 * S + 20, gruis = t > M.plafond ? Array.from({ length: 9 }, (_, i) => { const u = t - M.plafond - 0.02 - (i % 4) * 0.05; return u < 0 ? '' : g(p([[-9, 5], [-3, -8], [9, -4], [7, 7]], '#d8d2c0', 3), { x: X - 40 + ((i * 47) % 100), y: Math.min(hoofdY + (i % 3) * 6 + 6, -60 + u * u * 1500) }); }).join('') : '';
  const wk = prog(t, M.gruis - 0.1, 35.5), wolk = wk > 0 ? [-1, 0, 1].map((i) => g(p([[-26, 6], [-14, -14], [12, -16], [28, 4], [10, 14]], '#cfc8b4', 4), { x: X + i * 62 * (0.6 + wk), y: hoofdY - 16 + Math.abs(i) * 8 - 30 * wk, s: 1.1 * (1 - wk) + 0.05 })).join('') : '';
  const c = t >= M.stijgt[0] && t < 34.3 ? { z: lerp(1.17, 1.24, prog(t, 32, 34.3)), cx: 1080, cy: 470, naarX: 960, naarY: 500 } : t < 32 ? { z: lerp(1.12, 1.18, prog(t, M.nu, 32)), cx: 960, cy: 560, naarX: 960, naarY: 540 } : { z: lerp(1.0, 1.05, prog(t, 34.3, 35.65)), cx: 960, cy: 540, naarX: 960, naarY: 545 };
  return T.camera(d.achter + oud + lijst + kop + buiten + g(P.chasles(Q), { x: X, y: Y, s: S }) + gruis + wolk, { ...c, dy: T.schok(t, M.plafond, 10)[1] });
}

// ---------- Scène 10: het bundeltje ----------
function bundeltje(t) {
  const uit = smooth(prog(t, M.donker, M.donker + 0.75)), gl = smooth(prog(t, 37.2, M.gloeit + 1.1)), op = easeOut(prog(t, M.open, M.open + 0.5)), flak = 1 + 0.05 * Math.sin(t * 3.1);
  const d = D.decorC({ hoogte: 0.6 }), A = [1235, 700], leest = t >= M.open, gepakt = t >= M.pakt;
  const bx = sl(t, [[M.gloeit, A], [M.gloeit + 0.7, [A[0] - 22, A[1] - 4]], [M.pakt, [A[0] - 22, A[1] - 4]], [40.0, [948, 668]]]), L0 = W(bx[0] - 100, bx[1] - 34), R0 = W(bx[0] + 104, bx[1] - 34);
  const Q = {
    benen: false, l: leest ? [-46, -640] : sl(t, [[M.pakt, [-80, -480]], [39.95, L0]]), handL: t < 39.6 ? 'plat' : 'greep',
    r: leest ? [116, -640] : gepakt ? R0 : sl(t, [[38.7, [90, -480]], [M.pakt - 0.05, R0]]), handR: t < 38.9 ? 'plat' : 'greep',
    draai: sl(t, [[M.gloeit + 0.1, 0], [M.gloeit + 0.45, 0.5], [M.pakt, 0.5], [40.0, 0]]), kr: sl(t, [[36.4, 0], [36.8, -4], [M.gloeit, -4], [38.1, 4], [41.4, 3], [42.2, -2]]), leun: sl(t, [[38.7, 0], [M.pakt, 3], [40, 0]]), adem: Math.sin(t * 1.8),
    kop: {
      look: leest ? sl(t, [[40.5, -0.5], [41.15, 0.5], [41.3, -0.5, 'snel'], [41.95, 0.5], [42.15, 0, 'snel']]) : sl(t, [[36.2, -0.4], [36.45, 0, 'snel'], [36.9, -0.8, 'snel'], [M.gloeit + 0.1, -0.8], [M.gloeit + 0.3, 0.9, 'snel'], [M.pakt, 0.9], [40.0, 0]]),
      lookY: sl(t, [[36.2, 0.9], [36.45, 0.1, 'snel'], [37.8, 0.3], [M.gloeit + 0.3, 0.8], [42.0, 1], [42.2, 0.15, 'snel']]), brow: sl(t, [[36, -0.2], [36.5, 0.4], [38, -0.5]]), wide: sl(t, [[M.gloeit + 0.2, 0], [M.gloeit + 0.5, 0.6], [40.4, 0.3], [40.9, 0.9], [42.1, 0.7], [42.3, 1, 'snel']]), mond: sl(t, [[36, 0.4], [36.5, -0.2], [40.6, 0], [41.6, 0.4], [42.6, 1]]), blink: T.knipper(t, 36.4, 38.9, 40.3, M.valt5 + 0.42),
    },
  };
  const brf = g(V.brief({ gloed: true, zaad: 12 }), { x: -81, y: 20 }) + g(kaartje(t, M.valt5, 0.9), { x: -24, y: 124 });
  const figK = Math.max(0, uit * lerp(0.64, 0.06, op) - 0.18 * gl * uit * (1 - op)), kleur = (svg, k = 0.8 * uit) => verf(svg, [6, 9, 24], k);
  const fig = (Z) => g(warm(kleur(P.chasles({ ...Q, ...Z }), figK), 0.3 * op), BUREAU);
  const pak = leest ? '' : g(V.bundel({ gloed: gl > 0.02, strik: t < M.los }), { x: bx[0], y: bx[1], s: 1.02 + 0.04 * boeg(t, M.gloeit, M.gloeit + 0.5) });
  const pakK = gl > 0.02 ? pak : kleur(pak), u = t - M.los, lintje = u > 0 && u < 0.9 ? g(V.lint(t * 9), { x: 948 - u * 60, y: 640 + u * u * 520, r: -u * 70, s: 0.9 }) : '';
  const [mx, my] = leest ? [960, 690] : [bx[0], bx[1] - 34], breed = leest ? 420 : 190, sk = gl * uit * (leest ? 1 : 0.75);
  const straal = sk > 0 ? [[-1, 0.9], [-0.35, 1], [0.35, 1], [1, 0.9]].map(([a, h]) => f([[mx + a * 44 - 26, my], [mx + a * 44 + 26, my], [mx + a * breed + 95, my - 620 * h], [mx + a * breed - 95, my - 620 * h]], '#ffe9a0', 0.1 * sk * flak)).join('') : '';
  // volgorde: kamer, gloed, figuur, bureau, bundeltje, armen eroverheen
  const beeld = kleur(d.achter) + (sk > 0 ? D.gloed(mx, my - 20, lerp(330, 640, op) * flak, false, 0.5 * gl * uit) : '') + straal + fig({}) + kleur(d.meubel + volBureau()) + pakK +
    (leest ? fig({ vastR: '\u0001', deel: 'voor', rand: -900 }).replace('\u0001', brf) : fig({ deel: 'voor', rand: t > 38.7 ? -720 : (784 - BUREAU.y) / BUREAU.s })) + lintje + kleur(d.voor);
  const k = smooth(prog(t, 36.2, 43.4));
  return T.camera(beeld, { z: lerp(1.1, 1.48, k), cx: lerp(1010, 960, smooth(prog(t, 38.8, 41))), cy: lerp(550, 561, k), naarX: 960, naarY: lerp(540, 527, k) });
}

// ---------- Montage ----------
const SCENES = [[0, scene7], [M.medaille, omhangen], [M.jaren[0], jaren], [M.zoek, zoeken], [M.opbureau, vanBoven], [M.beurs, beurs], [M.nu, beleggen], [M.avond, bundeltje]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.veeg(t, M.medaille) + T.veeg(t, M.beurs) + T.hoofdstuktitel(t, 3, H.titel, { y: 845 }) + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
