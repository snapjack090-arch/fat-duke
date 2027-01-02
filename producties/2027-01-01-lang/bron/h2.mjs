// Hoofdstuk 2: THE KITCHEN. Scène 4 = de kaart (0 - 24.4), scène 5 = de straat (24.4 - eind). De tijd begint op 0.
// Lange grap: het bordje CLINTON blijft niet plakken, ook niet achter de postbode in het laatste shot.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, silhouet, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[1];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
export const M = { potlood: 4.33, straat: 24.4, val: 28.25 }; // momenten die ook het geluid gebruikt
const sl = T.sleutels, { KW } = V;
const S = { maal: 11.8, strook: 17.95, straat: M.straat, trots: 25.45, blok: 29.35, gezin: 31.7, werk: 33.85, deel: 37.6, heer: 40.95, post: 49.05 };

// ==================== Scène 4: de kaart ====================
const WIJK = [1020, 655, 0.54], MIDDEN = [1020, 690];
const arm = (o, x, y, s = 1.5) => g(P.losseArm({ wie: 'kaart', lijn: 0.8, ...o }), { x, y, s });
const naam = (d, z, tekst, o = {}, dx = 0, dy = 0) => { const [x, y] = d.xy(...MIDDEN), q = z[2] / WIJK[2]; return g(D.kaartnaam(tekst, o), { x: x + dx * q, y: y + dy * q, s: q }); };

function kaart(t) { // 0 - 11.8: uitrollen, duiken, grenzen trekken, huizen omhoog
  const uitrol = sl(t, [[0.5, 0.04], [1.5, 0.34], [1.75, 0.34], [3.1, 1, 'snel']]);
  const zicht = t < 3.45 ? D.ZICHT.eiland : t < 4.2 ? D.zichtMix(D.ZICHT.eiland, [520, 620, 0.7], smooth(prog(t, 3.45, 4.2))) : sl(t, [[4.9, [520, 620, 0.7]], [6.2, [1480, 620, 0.7]], [7.0, [1480, 620, 0.7]], [7.7, [1020, 470, 0.66]], [8.4, [1020, 470, 0.66]], [9.1, WIJK], [S.maal, [1020, 650, 0.53]]]);
  const grens = [prog(t, M.potlood, 4.78), smooth(prog(t, 6.3, 6.95)), smooth(prog(t, 7.6, 8.35)), smooth(prog(t, 8.9, 9.75))];
  const [dx, dy] = T.schok(t, 10.95, 14), d = D.decorE({ zicht, uitrol, grens, huizen: prog(t, 9.85, 11.3), vul: prog(t, 9.7, 10.2), t });
  let s = d.achter;
  if (t < 3.45) { const x = lerp(90, 1890, uitrol), weg = easeIn(prog(t, 3.0, 3.4)); s += arm({ van: 75, hand: 'plat' }, x + 34, 690 + weg * 560, 1.7); }
  else if (t < 10.5) { // de hand met het potlood zweeft van lijn naar lijn
    const e = (i) => d.punt(i, 0), v = (i) => d.punt(i, 1), LIJN = [[M.potlood, 4.78], [6.3, 6.95], [7.6, 8.35], [8.9, 9.75]];
    let x, y; const i = LIJN.findIndex(([a, b]) => t >= a && t <= b), vl = (A, B, a, b) => { const k = smooth(prog(t, a, b)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k) - Math.sin(k * Math.PI) * 46]; };
    if (i >= 0) [x, y] = d.punt(i, grens[i]);
    else if (t < M.potlood) [x, y] = vl([1750, -150], e(0), 3.3, M.potlood);
    else if (t < 6.3) { const r = v(0), h = [r[0] + 70, r[1] + 130 + Math.sin(t * 5) * 8]; [x, y] = t < 5.3 ? vl(r, h, 4.78, 5.3) : vl(h, e(1), 5.4, 6.3); }
    else if (t < 7.6) [x, y] = vl(v(1), e(2), 6.95, 7.6); else if (t < 8.9) [x, y] = vl(v(2), e(3), 8.35, 8.9); else [x, y] = vl(v(3), [2300, -300], 9.8, 10.5);
    s += g(V.potlood(), { x, y }) + arm({ van: 300, knik: -1, hand: 'schrijf' }, x + 52, y - 78);
  }
  if (t > 10.75) s += naam(d, zicht, "HELL'S KITCHEN", { k: prog(t, 10.75, 10.98) });
  return g(s, { x: dx, y: dy }) + (t > 9.9 || t < 3.45 ? '' : g(D.kompas(), { x: 1750, y: 120, s: 0.9 }));
}

const stoom = (x, y, t, op = 1, h = 190) => [0, 1, 2].map((i) => { const u = ((t * 0.45 + i / 3) % 1), X = x + (i - 1) * 62; return g(line(Array.from({ length: 6 }, (_, k) => [Math.sin(k * 1.3 + t * 3 + i) * 15, -k * 17]), 9, '#f4ead2'), { x: X, y: y - u * h, op: Math.max(0.01, op * Math.sin(u * Math.PI) * 0.8) }); }).join('');
const vork = () => p([[-7, 0], [-10, 220], [10, 220], [7, 0]], KW.staal, 5) + p([[-34, -120], [-26, -120], [-22, -54], [-14, -50], [-12, -120], [-4, -120], [-4, -50], [4, -50], [4, -120], [12, -120], [14, -50], [22, -54], [26, -120], [34, -120], [32, -34], [8, 4], [-8, 4], [-32, -34]], KW.staal, 5) + f([[12, -40], [29, -50], [28, -34], [8, 0]], KW.staalS);
const mes = () => p([[-9, 0], [-9, 220], [11, 220], [9, 0]], KW.staal, 5) + p([[-12, 2], [-14, -96], [4, -128], [16, -110], [14, 2]], '#cbd3da', 5) + f([[4, -2], [4, -118], [13, -106], [11, -2]], KW.staal);
// Zilveren stolp, oorsprong midden onder. 560 breed, 330 hoog
const stolp = () => p([[-26, -296], [-34, -326], [0, -346], [34, -326], [26, -296]], KW.goud, 6) + p([[-280, 0], [-272, -96], [-214, -208], [-112, -280], [0, -302], [112, -280], [214, -208], [272, -96], [280, 0]], '#b9c2d0', 8) + f([[20, -298], [110, -276], [211, -205], [268, -95], [276, -4], [120, -4], [140, -110], [100, -220]], '#7c879c') + f([[-236, -60], [-226, -110], [-178, -196], [-140, -224], [-176, -130], [-196, -56]], '#eef2f5') + p([[-300, -16], [300, -16], [292, 14], [-292, 14]], '#d9dfe8', 7);
function maaltijd(t) { // 11.8 - 17.95: de wijk als gerecht: "none of them involve good food"
  const Y = 815, d = D.decorE({ zicht: [1020, 690, 0.62], grens: [1, 1, 1, 1], huizen: 0, vul: 1, namen: 0 });
  const bin = easeOut(prog(t, S.maal, 12.25)), px = lerp(-1300, 0, bin), lift = t < 14.45 ? sl(t, [[14.1, 0], [14.4, 14]]) : lerp(14, -900, easeIn(prog(t, 14.45, 15.15)) * 0.9 + 0.1 * prog(t, 14.45, 15.15));
  const plat = t < 16.95 ? 1 + (t > 16.5 ? T.schok(t, 16.5, 0.05)[0] : 0) : Math.max(0.05, 1 - backOut(prog(t, 16.95, 17.3))), open = t > 14.6;
  const bord = ell(0, 16, 430, 62, INK, 0) + ell(0, 0, 424, 58, '#f4ead2', 7) + ell(0, -2, 320, 38, '#d8c8a2', 4);
  const huis = g(D.uitklaphuis({ k: plat, i: 20, s: 1.95, lamp: t > 15.5 ? 1 : 0 }), { y: -4 }), groen = [-1, 1].map((q) => g([-26, 0, 26].map((r) => g(p([[0, 0], [-15, -28], [-6, -58], [6, -58], [15, -28]], '#5f9a58', 4), { r })).join(''), { x: q * 232, y: 4, s: 1.2 })).join('');
  const arx = 960 + px, hand = t < 12.9 ? 0 : 1, gr = smooth(prog(t, 12.9, 13.6));
  const tik = sl(t, [[15.7, [1900, 300]], [16.35, [1190, 470]], [16.5, [1070, 560], 'snel'], [16.7, [1150, 480]], [16.95, [1040, 540], 'snel'], [17.3, [1040, 745], 'snel'], [17.6, [1090, 690]], [S.strook, [1140, 670]]]);
  const mk = (x, a, b) => lerp(1350, 0, easeOut(prog(t, a, b)));
  let s = T.camera(d.achter, { z: 1.05 }) + rect(-50, -50, 2020, 1180, INK, 0.34) + D.gloed(960, 560, 720, 'warm', 0.9);
  s += g(D.kaartnaam("HELL'S KITCHEN", { r: -2 }), { x: 960, y: 128 + Math.sin(t * 1.7) * 3, s: 0.92 });
  s += g(bord + (open ? groen + huis : ''), { x: arx, y: Y }) + (open && plat > 0.5 ? stoom(960, 480, t, prog(t, 14.9, 15.4), 130) : '');
  if (lift > -880) s += g(stolp(), { x: arx, y: Y - 6 + lift }) + (t > 12.3 && t < 14.5 ? stoom(960, 465, t, prog(t, 12.3, 12.8) * 0.8, 160) : '');
  if (hand && lift > -880) s += arm({ wie: 'pak', van: 290, knik: -1, hand: 'greep' }, lerp(1500, 960, gr), lerp(-260, Y - 336, gr) + lift, 1.7);
  s += g(mes(), { x: 1480, y: 690 + mk(0, 12.55, 12.9), r: 3 }) + (t < 15.7 ? g(vork(), { x: 440, y: 690 + mk(0, 12.25, 12.6) + 700 * easeIn(prog(t, 15.15, 15.6)), r: -3 }) : '');
  if (t >= 15.7) s += g(vork(), { x: tik[0], y: tik[1], r: -52, s: 1.15 }) + arm({ van: 340, knik: -1, hand: 'greep' }, tik[0] + 190, tik[1] + 148, 1.7);
  return T.camera(s, { z: sl(t, [[S.maal, 1], [14.4, 1.06], [15.1, 1], [16.9, 1.1], [S.strook, 1.1]]), cx: 960, cy: 620 });
}

const bloem = (k, i) => g(line([[0, 0], [0, -30]], 5, '#4f7a5c') + [0, 72, 144, 216, 288].map((r) => g(p([[0, -4], [-8, -18], [0, -26], [8, -18]], i % 2 ? '#e9778a' : '#ffd24a', 3), { y: -36, r })).join('') + ell(0, -36, 6, 6, '#fff4dc', 3) + p([[-15, -2], [15, -2], [10, 20], [-10, 20]], '#b0583a', 4), { s: Math.max(0.01, k) });
function strook(t) { // 17.95 - 24.4: CLINTON eroverheen, een paar bloemen, en dan de straat in
  const k = easeIn(prog(t, 22.95, M.straat)), zicht = t < 22.95 ? sl(t, [[S.strook, [1020, 660, 0.5]], [20.2, [1020, 660, 0.55]], [22.95, [1020, 660, 0.53]]]) : D.zichtMix([1020, 660, 0.53], [330, 235, 2.1], k);
  const d = D.decorE({ zicht, grens: [1, 1, 1, 1], huizen: 1, vul: 1, namen: 1 - prog(t, 22.9, 23.3) }), q = zicht[2] / WIJK[2];
  let s = d.achter;
  [[118, 850], [718, 850], [1320, 590], [1940, 850], [338, 320], [1930, 320], [1118, 50], [520, 50], [1720, 50]].forEach(([u, v], i) => { const b = backOut(prog(t, 21.45 + i * 0.13, 21.75 + i * 0.13)); if (b > 0.02) { const [x, y] = d.xy(u + 92, v - 10); s += g(bloem(b * 1.15 * q, i), { x, y }); } });
  s += naam(d, zicht, "HELL'S KITCHEN", {});
  const pos = sl(t, [[19.1, [900, -760]], [19.95, [30, -40]], [20.15, [6, 4], 'snel']]), druk = t > 20.15;
  if (t > 19.1) {
    s += naam(d, zicht, 'CLINTON', { kleur: 'wit', r: druk ? 1.5 : lerp(-16, 4, prog(t, 19.1, 20)) }, pos[0], pos[1]);
    const h = druk ? sl(t, [[20.15, [170, 20]], [20.4, [120, -70]], [20.55, [60, 10], 'snel'], [20.8, [-40, -70]], [20.95, [-110, 10], 'snel'], [21.25, [-40, -80]], [21.9, [1300, -900]]]) : [pos[0] + 170, pos[1] + 16], [x, y] = d.xy(...MIDDEN);
    if (t < 21.9) s += arm({ wie: 'plakker', van: 305, knik: -1, hand: druk ? 'plat' : 'greep' }, x + h[0] * q, y + h[1] * q, 1.6);
  }
  return s + T.plaatsbord(t, '1959', 18.25, 20.6, { x: 215, y: 330, maat: 130 });
}

// ==================== Scène 5: de straat ====================
const TR = (i, x, n, Q = {}) => g(P.kind(i, { houding: 'zit', zitH: 90, ...Q }), { x: D.BORDES_C.x + x, y: D.BORDES_C.y - n * 38 * 1.28 + 38, s: 0.38 });
const wasdoen = (t) => g(P.wasvrouw({ benen: false, l: [-70, -610 + Math.sin(t * 2.2) * 30], r: [150 + Math.sin(t * 2.2) * 30, -640], handL: 'greep', handR: 'greep', draai: 0.3, kop: { look: 0.7, blink: T.knippert(t, 3), lookY: Math.sin(t * 0.9) } }), { y: 236, s: 0.31 });
const ladder = () => g(V.ladder({ h: 330 }), { x: 1352, y: 884, s: 0.8 });
// De man op de ladder, van achteren, die over het strookje strijkt
const plakt = (t, v = 1) => { const a = Math.sin(t * 5.2) * 42 * v; return g(P.plakker({ rug: true, l: [-170 + a, -690 - Math.abs(a) * 0.4], r: [170 + a, -690 + Math.abs(a) * 0.3], handL: 'plat', handR: 'plat', kr: a * 0.07, adem: Math.sin(t * 3) }), { x: 1352, y: 790, s: 0.38 }); };
const bal = (x, t) => { const h = Math.abs(Math.sin(t * 5)); return ell(x, 876, 17, 4, INK) + ell(x, 864 - h * 62, 14, 14, KW.rood, 4); };
const stuiter = (t, x) => g(P.kind(3, { r: [112, -270 - Math.abs(Math.sin(t * 5)) * 60], handR: 'plat', draai: 0.3, kop: { look: 0.6, lookY: 1, blink: T.knippert(t, 5) } }), { x, y: 880, s: 0.38 }) + bal(x + 46, t);

function plakken(t) { // 24.4 - 25.45: dichtbij, op de ladder
  const d = D.decorC({ t, bord: V.clinton({ krul: 0 }), raamvrouw: wasdoen(t) });
  return T.camera(d.achter + d.bord + ladder() + plakt(t), { z: sl(t, [[S.straat, 2.25], [S.trots, 1.95]]), cx: 1352, cy: 530, naarX: 960, naarY: 500 });
}
function trots(t) { // 25.45 - 29.35: trots kijken, en dan gaat het mis
  const krul = sl(t, [[26.7, 0], [27.2, 0.14, 'snel'], [27.55, 0.1], [28.0, 0.4], [M.val, 0.5]]), los = t >= M.val, u = prog(t, M.val, 28.95), ligt = t > 28.95;
  const d = D.decorC({ t, bord: los ? '' : V.clinton({ krul }), raamvrouw: wasdoen(t) }), zie = t > 27.35;
  const vx = 1352 + Math.sin(u * 7) * 60 * (1 - u * 0.4) + 20 * u, vy = lerp(442, 868, u * u * 0.6 + u * 0.4);
  const valt = los ? g(V.clinton({ krul: ligt ? 0.22 : 0.5 }), { x: vx, y: vy, s: 0.84, sy: lerp(1, 0.3, prog(t, 28.7, 28.97)), r: Math.sin(u * 6.2) * 22 * (1 - prog(t, 28.75, 28.95)) }) : '';
  const ky = los ? lerp(-0.6, 1, u) : zie ? -0.9 : -0.3, heup = { l: [-118, -430], r: [118, -430], buigL: 1, buigR: -1 }, schrik = { l: [-150, -560], r: [170, -600], handL: 'open', handR: 'open' }, hang = { l: [-92, -345], r: [92, -345] };
  const man = g(P.plakker({ draai: zie ? 0.6 : sl(t, [[26.3, 0], [26.6, 0.5]]), ...(t < 27.55 ? heup : t < 28.95 ? schrik : hang), ky: t > 28.95 ? 8 : 0, kr: zie ? (los ? u * 9 : -5) : 0, adem: Math.sin(t * 2.2), leun: t < 27.55 ? -3 : t < 28.95 ? -6 : 4, kop: { look: zie ? 0.9 : 0, lookY: ky, wide: zie && t < 28.95 ? 0.45 : 0, mond: t < 27.35 ? 0.9 : -0.7, brow: zie ? -0.7 : -0.2, lid: t > 28.95 ? 0.35 : 0, blink: T.knipper(t, 26.1, 29.05) } }), { x: 1085, y: 884, s: 0.44 });
  return T.camera(d.achter + d.bord + ladder() + valt + man + d.voor, { z: sl(t, [[S.trots, 1.5], [27.2, 1.6], [S.blok, 1.6]]), cx: 1290, cy: 640, naarX: 960, naarY: 515 });
}
function straat(t) { // 29.35 - 31.7: totaal. Hij staat alweer op de ladder; de buurt kijkt niet op
  const d = D.decorC({ t, bord: V.clinton({ krul: 0.16 + 0.05 * Math.sin(t * 5.2) }), raamvrouw: wasdoen(t) }), u = t - S.blok, fase = u * 1.1, s = 0.38;
  const loper = g(P.figuur({ bouw: 'vrouw', dracht: 'regenjas', jas: 'roest', onder: 'creme', broek: 'zwart', haar: 'zwart', kapsel: 'golf', houding: 'loop', draai: 0.8, fase, kop: { blink: T.knippert(t, 8) } }), { x: 700 + P.STAP * (440 / 430) * s * fase, y: 888, s });
  return T.camera(d.achter + TR(0, -60, 2, { kr: Math.sin(t * 3) * 4, kop: { look: -0.6, blink: T.knippert(t, 1) } }) + TR(1, 50, 1, { r: [70, -250 - 24 * Math.sin(t * 6)], handR: 'open', kop: { look: -0.7, blink: T.knippert(t, 2) } }) + stuiter(t, 170) + d.bord + ladder() + plakt(t) + loper + d.voor, { z: sl(t, [[S.blok, 1.04], [S.gezin, 1.13]]), cx: 900, cy: 620, naarX: 950, naarY: 560 });
}
const trommel = () => p([[-34, 0], [-34, -44], [34, -44], [34, 0]], KW.staal, 5) + f([[8, -41], [31, -41], [31, -3], [8, -3]], KW.staalS) + line([[-12, -46], [-12, -58], [12, -58], [12, -46]], 6);
const VADER = { bouw: 'breed', dracht: 'trui', jas: 'marine', onder: 'creme', broek: 'bruin', huid: 'roze', haar: 'rood', kapsel: 'kort', hoed: 'klep', hoedkleur: 'grijs', w: 64, kin: 46, stoppels: true };
function gezin(t) { // 31.7 - 33.85: vader komt thuis, de jongen rent hem tegemoet
  const d = D.decorC({ t, bord: '', raamvrouw: '' }), s = 0.42, u = t - S.gezin, aan = 1.35, fv = Math.min(u, aan) * 1.05, stil = u > aan, uk = Math.min(u, 1.2) * 1.6;
  const va = g(P.figuur({ ...VADER, houding: stil ? 'sta' : 'loop', draai: -0.7, fase: fv, ...(stil ? { l: sl(t, [[S.gezin + aan, [-130, -500]], [33.35, [-170, -700], 'snel'], [S.werk, [-176, -690]]]), handL: 'open' } : {}), handR: 'greep', vastR: g(trommel(), { y: 66 }), kop: { look: -0.7, lookY: 0.6, mond: 1, blink: T.knipper(t, 32.3) } }), { x: 1090 - P.STAP * (430 / 430) * s * fv, y: 890, s });
  const rent = u < 1.2, jg = g(P.kind(3, { houding: rent ? 'loop' : 'sta', draai: 0.7, leun: rent ? 9 : 0, fase: uk, ...(rent ? {} : { l: [-110, -520 - 14 * Math.sin(t * 9)], r: [130, -520 + 14 * Math.sin(t * 9)], handL: 'open', handR: 'open' }), kop: { look: 0.7, lookY: -0.6, mond: 1, open: 0.5 } }), { x: 560 + P.STAP * (240 / 430) * s * uk, y: 896 - (rent ? 0 : Math.abs(Math.sin(t * 9)) * 9), s });
  return T.camera(d.achter + TR(0, -60, 2, { l: [-60, -300], r: [80, rent ? -250 : -420], handR: 'open', kop: { look: 0.9, mond: 1, blink: T.knipper(t, 32.6) } }) + TR(1, 50, 1, { kop: { look: 0.9, mond: 1, blink: T.knipper(t, 32.9) } }) + va + jg, { z: sl(t, [[S.gezin, 1.62], [S.werk, 1.78]]), cx: sl(t, [[S.gezin, 640], [S.werk, 660]]), cy: 690, naarX: 960, naarY: 540 });
}

// Drie banen naast elkaar: kade, vrachtwagen, achter het toneel
const KNECHT = { bouw: 'smal', dracht: 'overhemd', jas: 'creme', bretels: true, broek: 'zwart', huid: 'donker', haar: 'zwart', kapsel: 'kort', w: 57, kin: 32 };
const CHAUF = { bouw: 'groot', dracht: 'leer', jas: 'bruin', onder: 'creme', broek: 'spijker', huid: 'midden', haar: 'zwart', kapsel: 'kort', hoed: 'pet', snor: 'borstel', w: 66, kin: 46 };
const kist = (b = 190, h = 130) => V.blok(-b / 2, -h, b, h, KW.hout, 6) + f([[b * 0.2, -h + 4], [b / 2 - 4, -h + 4], [b / 2 - 4, -4], [b * 0.1, -4]], KW.houtS) + line([[-b / 2 + 6, -h * 0.66], [b / 2 - 6, -h * 0.66]], 4) + line([[-b / 2 + 6, -h * 0.33], [b / 2 - 6, -h * 0.33]], 4);
const paneel = (i, t, t0, svg) => { const k = easeOut(prog(t, t0, t0 + 0.28)); if (k <= 0) return ''; const x = 50 + i * 615, y = lerp(i % 2 ? -900 : 1100, 62, k); return rect(x + 12, y + 14, 590, 830, INK, 0.6) + `<svg x="${x}" y="${y.toFixed(1)}" width="590" height="830" viewBox="0 0 590 830">${svg}</svg>` + `<rect x="${x}" y="${y.toFixed(1)}" width="590" height="830" fill="none" stroke="${INK}" stroke-width="14"/><rect x="${x}" y="${y.toFixed(1)}" width="590" height="830" fill="none" stroke="#e0a93c" stroke-width="5"/>`; };
const bordje = (s, t, t0) => g(V.straatbord(s, { maat: 62, h: 40, b: s.length * 20 + 34 }), { x: 295, y: 76, s: Math.max(0.01, backOut(prog(t, t0 + 0.2, t0 + 0.45))) });
function kade(t) {
  const fase = (t - 33.8) * 0.4, x = 110 + P.STAP * 0.62 * fase;
  return rect(0, 0, 590, 830, '#8fc0b8') + D.stralen(480, 190, '#fff0c0', 0.25, 16) + f([[0, 470], [590, 470], [590, 830], [0, 830]], '#3f7f8e') +
    p([[150, 640], [120, 250], [620, 210], [620, 640]], '#7c2636', 8) + f([[144, 560], [620, 560], [620, 640], [150, 640]], '#2b1a2c') + line([[128, 300], [620, 262]], 12, KW.creme) + [240, 350, 460].map((q) => ell(q, 400, 24, 24, '#26364e', 7)).join('') + p([[330, 232], [330, 120], [600, 120], [600, 212]], KW.creme, 7) + p([[420, 120], [430, 20], [510, 20], [516, 120]], KW.goud, 7) +
    line([[60, 640], [60, 60], [330, 150]], 14) + line([[300, 140], [300, 250 + Math.sin(t * 2) * 12]], 5) + g(kist(110, 80), { x: 300, y: 330 + Math.sin(t * 2) * 12 }) +
    rect(0, 636, 590, 200, '#a8743f') + line([[0, 636], [590, 636]], 8) + [110, 250, 390, 530].map((q) => line([[q, 640], [q - 40, 830]], 5, KW.houtS)).join('') +
    g(P.figuur({ ...VADER, houding: 'loop', draai: 0.75, fase, l: [-88, -856], r: [128, -856], handL: 'plat', handR: 'plat', voorL: true, voorR: true, kop: { brow: 0.4, blink: T.knippert(t, 4) } }) + g(kist(250, 150), { x: 20, y: -900 }), { x, y: 800, s: 0.62 });
}
function wagen(t) {
  const u = t - 35.3, hop = Math.sin(t * 19) * 4, rol = t * 380, wiel = (x) => ell(x, 690, 66, 66, '#17121f', 8) + ell(x, 690, 32, 32, KW.staal, 6) + [0, 72, 144, 216, 288].map((a) => { const q = ((a + rol) * Math.PI) / 180; return line([[x, 690], [x + Math.cos(q) * 27, 690 + Math.sin(q) * 27]], 6, KW.staalS); }).join('');
  let s = rect(0, 0, 590, 830, '#e6a65a') + D.stralen(300, 420, '#ffe2a0', 0.25, 16);
  for (let i = -1; i < 5; i++) { const x = i * 190 - ((u * 420) % 190); s += V.blok(x, 180 + (i & 1) * 46, 176, 480, ['#8a4a3c', '#7a4450'][i & 1], 6) + [0, 1, 2].map((r) => [34, 104].map((q) => V.blok(x + q, 220 + (i & 1) * 46 + r * 118, 40, 64, '#33304a', 4)).join('')).join(''); }
  s += rect(0, 640, 590, 190, '#5d5862') + line([[0, 640], [590, 640]], 7) + [0, 1, 2, 3].map((i) => { const x = i * 240 - ((u * 620) % 240); return f([[x, 772], [x + 120, 772], [x + 112, 788], [x - 8, 788]], KW.creme); }).join('');
  const cab = g(p([[-40, 670], [-40, 250], [250, 250], [250, 670]], '#2f6e7a', 8) + f([[150, 254], [246, 254], [246, 666], [110, 666]], '#153b46') + p([[250, 670], [250, 330], [400, 330], [438, 480], [540, 510], [552, 670]], '#c23a40', 8) + f([[254, 590], [546, 590], [548, 666], [254, 666]], KW.roodS) + p([[276, 352], [386, 352], [418, 476], [276, 476]], '#26364e', 6)
    + g(P.figuur({ ...CHAUF, benen: false, draai: 0.7, kop: { look: 0.8, blink: T.knippert(t, 6) } }), { x: 322, y: 744, s: 0.38 }) + p([[250, 670], [250, 476], [436, 476], [438, 480], [540, 510], [552, 670]], '#c23a40', 8) + f([[254, 590], [546, 590], [548, 666], [254, 666]], KW.roodS) + line([[276, 352], [386, 352], [418, 476], [276, 476], [276, 352]], 7) + line([[262, 480], [262, 650]], 5) + V.blok(526, 560, 34, 34, KW.lamp, 5) + line([[-30, 400], [240, 400]], 10, KW.creme), { y: hop });
  return s + cab + wiel(60) + wiel(440);
}
function toneel(t) {
  const u = t * 4.2, a = Math.sin(u), hoog = 470 - clamp(t - 36.3, 0, 3) * 62;
  return rect(0, 0, 590, 830, '#2a1c38') + f([[330, 0], [590, 0], [590, 700], [420, 700]], '#ffcf6a', 0.9) + f([[430, 0], [590, 0], [590, 700], [520, 700]], '#fff0b8') +
    p([[300, -10], [470, -10], [440, 200], [470, 420], [430, 690], [300, 690]], '#a82434', 8) + [340, 380, 420].map((x) => line([[x, 0], [x + 10, 220], [x - 8, 440], [x, 680]], 7, '#641226')).join('') + rect(0, 690, 590, 140, KW.hout) + line([[0, 690], [590, 690]], 8) + line([[0, 750], [590, 750]], 4, KW.houtS) +
    [40, 250].map((x) => line([[x, 0], [x, 690]], 6, '#6d5530')).join('') + line([[205, 0], [205, 690]], 9, '#d9b36a') + line([[110, 0], [110, hoog - 90]], 6, '#d9b36a') + p([[78, hoog], [70, hoog - 54], [98, hoog - 96], [122, hoog - 96], [150, hoog - 54], [142, hoog]], '#b59c6c', 6) +
    g(P.figuur({ ...KNECHT, draai: -0.4, leun: a * 4, l: [-95, -700 + a * 90], r: [-88, -560 - a * 90], handL: 'greep', handR: 'greep', voorR: true, kop: { lookY: -1, look: -0.5, brow: 0.5, blink: T.knippert(t, 7) } }), { x: 265, y: 800, s: 0.66 });
}
function werk(t) { // 33.85 - 37.6
  const dx = sl(t, [[35.2, 615], [35.5, 307], [36.15, 307], [36.45, 0]]);
  return rect(0, 0, 1920, 1080, '#1a1226') + D.stralen(960, 520, '#e0a93c', 0.1, 24, t * 3) + T.camera(paneel(0, t, S.werk, kade(t) + bordje('THE PIERS', t, 34.5)) + paneel(1, t, 35.3, wagen(t) + bordje('THE TRUCKS', t, 35.35)) + paneel(2, t, 36.25, toneel(t) + bordje('THE THEATERS', t, 36.3)), { z: 1 + 0.025 * prog(t, S.werk, S.deel), cx: 960, cy: 480, dx });
}

const biljet = () => V.blok(-50, -25, 100, 50, '#8fb07a', 5) + f([[14, -22], [47, -22], [47, 22], [4, 22]], '#56794c') + ell(0, 0, 14, 14, '#dfe8c4', 3);
const waaier = (n) => Array.from({ length: n }, (_, i) => g(g(biljet(), { y: -42, r: 90 }), { r: (i - (n - 1) / 2) * 22 })).join('');
function aandeel(t) { // 37.6 - 40.95: iemand loopt langs en neemt van iedereen iets mee
  const d = D.decorC({ t, licht: 'avond', bord: false }), s = 0.92, fase = (t - S.deel) * 1.42, x = 2010 - P.STAP * (490 / 430) * s * fase, langs = (X) => t > S.deel + ((2010 - X + 150) / (P.STAP * (490 / 430) * s)) / 1.42;
  const wie = [[VADER, 420], [CHAUF, 960], [KNECHT, 1500]].map(([W, X], i) => { const weg = langs(X), na = x < X - 60, k = clamp((X + 620 - x) / 400); return g(P.figuur({ ...W, adem: Math.sin(t * 2 + i), draai: weg ? -0.35 : 0.35 * k, l: [-118, -440], r: weg ? [150, -520] : [110, -590], handL: 'rust', handR: weg ? 'open' : 'greep', vastR: weg ? '' : g(waaier(3), { y: -14 }), kop: { look: weg ? -0.9 : 0.9 * k, brow: na ? 0.9 : 0, mond: na ? -1 : 0.5, blink: T.knippert(t, i), lookY: 0 } }), { x: X, y: 1010, s: 0.84 }); }).join('');
  const n = [1500, 960, 420].filter(langs).length, heer = g(silhouet(P.spillane({ hoed: 'vilt', houding: 'loop', draai: -0.8, fase, l: [-210, -600], handL: 'greep' }), '#120c1e'), { x, y: 1050, s }) + (n ? g(waaier(n + 1), { x: x - 210 * s, y: 1050 - 615 * s, s: 0.9 }) : '');
  return T.camera(d.achter + d.voor, { z: 1.45, cx: 860, cy: 600, naarX: 960 - (t - S.deel) * 18, naarY: 520 }) + wie + heer;
}

const kaartje = (s, x, t, t0, y = 860) => (t < t0 ? '' : g(V.straatbord(s, { maat: 66, h: 42, b: s.length * 19 + 36 }), { x, y, s: Math.max(0.01, backOut(prog(t, t0, t0 + 0.25))) }));
// De schrijver: alleen een silhouet, met opzet zonder gezicht
function schrijver(t) {
  const a = Math.sin(t * 17) * 16, tik = Math.floor(t * 5) % 9;
  return rect(0, 0, 860, 760, '#27485e') + V.blok(470, 70, 310, 400, '#f0b85e', 9) + line([[625, 70], [625, 470]], 9) + line([[470, 270], [780, 270]], 9) + Array.from({ length: 5 }, (_, i) => rect(478, 92 + i * 34, 294, 9, '#9c6614')).join('') + D.gloed(430, 330, 460, 'warm', 0.8) +
    g(silhouet(P.figuur({ bouw: 'breed', dracht: 'overhemd', hoed: 'vilt', jas: 'wit', benen: false, draai: 0.2, kr: Math.sin(t * 1.4) * 3, l: [-95, -500 + a], r: [95, -500 - a] }), '#150f20'), { x: 420, y: 950, s: 0.86 }) +
    rect(-10, 620, 900, 160, KW.hout) + line([[-10, 620], [890, 620]], 9) + rect(-10, 668, 900, 120, KW.houtS) +
    g(V.blok(-76, -262, 152, 130, KW.creme, 6) + line([[-54, -236], [20, -236]], 5, KW.papierS) + line([[-54, -214], [-54 + tik * 12, -214]], 5, KW.papierS) + V.blok(-132, -146, 264, 26, '#37323f', 6) + p([[-120, -120], [120, -120], [156, 0], [-156, 0]], '#4f7a8c', 7) + f([[40, -117], [118, -117], [152, -4], [60, -4]], '#26465a') + [0, 1, 2].map((r) => Array.from({ length: 8 }, (_, i) => ell(-98 + i * 28, -88 + r * 30, 9, 8, (i + r * 3 + Math.floor(t * 9)) % 11 ? KW.creme : KW.goud, 3)).join('')).join(''), { x: 420, y: 660 }) +
    g([0, 1, 2].map((i) => V.blok(-70 + i * 5, -30 - i * 26, 130, 26, ['#a82434', '#cf9a34', '#2f6e7a'][i], 5)).join(''), { x: 720, y: 660 });
}
function heer(t) { // 40.95 - 49.05: de man in het licht, en dan de andere Mickey Spillane
  const d = D.decorC({ t, licht: 'avond', bord: false }), opzij = smooth(prog(t, 45.05, 45.6)), x = lerp(sl(t, [[S.heer, 860], [45, 800]]), 440, opzij);
  const weg = smooth(prog(t, 42.0, 42.6)), klop = t > 42.75 && t < 43.5 ? Math.abs(Math.sin((t - 42.75) * 8.4)) * 16 : 0, kijk = t > 45.7;
  const r = t < 43.6 ? [lerp(150, 40, weg) , lerp(-640, -600, weg) - klop] : t < 44.1 ? sl(t, [[43.6, [40, -600]], [44.05, [112, -450]]]) : sl(t, [[46.9, [112, -450]], [47.25, [185, -560], 'veer'], [48.3, [185, -560]], [48.7, [112, -450]]]);
  const l = sl(t, [[43.6, [-112, -450]], [43.95, [-60, -735]], [44.5, [-60, -735]], [44.9, [-112, -450]], [46.9, [-112, -450]], [47.25, [-185, -560], 'veer'], [48.3, [-185, -560]], [48.7, [-112, -450]]]), op = t > 47 && t < 48.6;
  const man = g(P.spillane({ draai: kijk ? 0.55 : 0, l, r, handL: op ? 'open' : t > 43.6 && t < 44.8 ? 'greep' : 'rust', handR: op ? 'open' : t < 42.5 ? 'greep' : t < 43.6 ? 'plat' : 'rust', vastR: t < 42.4 ? g(waaier(4), { y: -14, s: 1 - weg * 0.5 }) : '', adem: Math.sin(t * 1.8), kr: sl(t, [[43.5, 0], [43.9, -3], [44.8, 0], [46.9, 0], [47.25, 5], [48.5, 0]]), kop: { look: kijk && t < 47.1 ? 0.9 : 0, lookY: t < 42.4 ? 0.8 : 0, mond: op ? -0.4 : 0.7, liftL: t > 44 && t < 45 ? 0.9 : 0, liftR: op ? 1 : 0, blink: T.knipper(t, 42.45, 44.35, 46.6, 48.6) } }), { x, y: 1290, s: 1.1 });
  let s = T.camera(d.achter + d.voor, { z: 1.7 + 0.1 * prog(t, S.heer, 49), cx: 1010, cy: 560, naarX: 960 - opzij * 160, naarY: 470 }) + D.gloed(x, 420, 640, 'warm', 0.8) + man;
  const k = easeOut(prog(t, 45.15, 45.65)); if (k > 0) { const X = lerp(1980, 960, k); s += rect(X + 14, 102, 860, 760, INK, 0.6) + `<svg x="${X.toFixed(1)}" y="86" width="860" height="760" viewBox="0 0 860 760">${schrijver(t)}</svg><rect x="${X.toFixed(1)}" y="86" width="860" height="760" fill="none" stroke="${INK}" stroke-width="15"/><rect x="${X.toFixed(1)}" y="86" width="860" height="760" fill="none" stroke="#e0a93c" stroke-width="5"/>`; }
  return s + T.plaatsbord(t, 'MICKEY SPILLANE', 43.75, 45.1, { x: 1400, y: 300, maat: 110 }) + kaartje('GANGSTER', 440, t, 45.75) + kaartje('CRIME WRITER', 1390, t, 46.35);
}

function post(t) { // 49.05 - eind: twee bussen met dezelfde naam, en achter hem laat het strookje weer los
  const valt = 52.45, los = t >= valt, u = prog(t, valt, 53.05), krul = sl(t, [[49, 0.08], [51.7, 0.18], [52.2, 0.42], [valt, 0.5]]), d = D.decorC({ t, bord: los ? '' : V.clinton({ krul }), raamvrouw: wasdoen(t) });
  const strip = los ? g(V.clinton({ krul: u < 1 ? 0.5 : 0.22 }), { x: 1352 + Math.sin(u * 6) * 50, y: lerp(442, 850, u * u * 0.6 + u * 0.4), s: 0.84, sy: lerp(1, 0.3, prog(t, 52.85, 53.05)), r: Math.sin(u * 6) * 20 }) : '';
  const achter = T.camera(d.achter + d.bord + ladder() + g(P.plakker({ rug: t < 52.9, l: los ? [-130, -560] : [-170 + Math.sin(t * 5) * 26, -690], r: los ? [130, -560] : [170 + Math.sin(t * 5) * 26, -690], handL: 'plat', handR: 'plat', ky: t > 52.9 ? 8 : 0, kop: { lookY: 1, mond: -1, brow: -0.6 } }), { x: 1352, y: 790, s: 0.38 }) + strip, { z: 1.25, cx: 960, cy: 640, naarX: 960, naarY: 540 });
  const grond = f([[-50, 872], [1970, 872], [1970, 1130], [-50, 1130]], '#cdbb94') + line([[-50, 872], [1970, 872]], 8) + f([[-50, 876], [1970, 876], [1970, 894], [-50, 894]], '#9a8868') + [300, 900, 1500].map((x) => line([[x, 896], [x + (x - 960) * 0.2, 1130]], 5, '#9a8868')).join('');
  // brief: naar links, aarzelen, naar rechts, aarzelen, dan toch rechts erin
  const X = 620, r = sl(t, [[49.4, [70, -640]], [50.0, [-60, -600]], [50.3, [-60, -590]], [50.75, [110, -600]], [51.1, [110, -590]], [51.45, [-40, -610]], [51.6, [-40, -610]], [51.95, [125, -560], 'snel'], [52.15, [130, -505], 'snel'], [52.45, [150, -640]], [52.9, [110, -470]]]), in2 = t > 52.15;
  const kant = Math.sign(r[0] - 20), na = t > 52.5;
  const man = g(P.postbode({ adem: Math.sin(t * 2), draai: na ? 0.6 : kant * 0.3, l: t > 50.9 && t < 52 ? [-30, -745] : [-130, -560], handL: t > 50.9 && t < 52 ? 'wijs' : 'greep', vastL: t > 50.9 && t < 52 ? '' : g(V.brief({ r: 4 }) + g(V.brief({ r: -10 }), { x: -8, y: -12 }), { y: -10 }), r, handR: in2 ? 'open' : 'greep', vastR: in2 ? '' : g(V.brief(), { y: 20 }), voorR: true, kr: na ? 0 : kant * 4, kop: { look: na ? 1 : kant * 0.9, lookY: na ? -0.3 : 0.9, liftR: na ? 1 : 0.6, brow: na ? 0 : 0.5, mond: -0.5, blink: T.knipper(t, 49.3, 51.3, 53.3) } }), { x: X, y: 905, s: 0.8 });
  return T.camera(achter + grond + man + g(V.brievenbussen({ post: [0, in2 ? 1 : 0], klep: [t > 49.7 && t < 50.5 ? 1 : 0, t > 50.5 && t < 52.4 ? 1 : 0] }), { x: X, y: 908, s: 1.12 }), { z: sl(t, [[S.post, 1], [51.9, 1.05], [52.5, 1]]), cx: 640, cy: 260 });
}

const SHOTS = [[S.maal, kaart], [S.strook, maaltijd], [S.straat, strook], [S.trots, plakken], [S.blok, trots], [S.gezin, straat], [S.werk, gezin], [S.deel, werk], [S.heer, aandeel], [S.post, heer], [Infinity, post]];
export const frame = (t) => kader(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels), D.DEFS_WEST, FORMAAT);
