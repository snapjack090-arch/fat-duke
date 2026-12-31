// Hoofdstuk 14: THE SECOND PHASE. Scène 51-54, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, mix, silhouet, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[13];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, K = V.K, rnd = V.rnd;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const reeks = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

// Momenten die ook het geluid gebruikt
export const M = {
  slag: 2.45, paf: [3.2, 3.68], cabine: 3.86, gat: 3.95, kijkL: 4.6, kijkR: 5.15, zak: 5.85,
  golf: 6.85, draai: 7.2, berg: 8.75, top: 10.55, monteur: 12.3, bied: 13.5, neem: 14.15, buig: 14.5, weg: 15.05,
  donker: 16.2, nacht: 16.85, kijken: 17.75, adem: 18.75, koren: 19.4, beurt: [19.45, 20.1, 20.75, 21.4],
  tak: 22.0, hef: 23.5, schot: 24.39, breuk: 24.52, plof: 24.9, neus: 25.3, trom: 27.45, stil: 28.2, rug: 29.05,
  duw: 30.75, kurk: 32.5, plop: 32.85, brug: 33.45, gras: 35.6, vinger: 36.7, alles: 38.3, tel: 40.45, hand: [40.65, 40.9, 41.15, 41.4, 42.0], om: 42.4,
  vlag: 43.05, plant: 43.6, achteruit: 44.95,
};
const BE = ['breed', 'gewoon', 'smal', 'gewoon', 'dik', 'breed', 'smal'], BR = ['gewoon', 'breed', 'smal', 'gewoon', 'dik', 'smal', 'breed'];
// Alle kleuren een stuk naar één tint (nacht, tegenlicht)
const tint = (svg, C, k) => (k <= 0 ? svg : svg.replace(/#([0-9a-f]{6})\b/gi, (_, h) => '#' + [0, 2, 4].map((i, j) => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), C[j], k)).toString(16).padStart(2, '0')).join('')));
const NACHT = [9, 14, 30], ROOD = [40, 14, 34];
const SOK = Q.stok();
const wie = (kant, id, o) => (kant === 'erie' ? Q.erieMan : Q.ramseyMan)(id, o);
const maat = (kant, id) => Q.MAAT[(kant === 'erie' ? BE : BR)[id]];
// Vechter: k 0 = stok hoog, 1 = stok neer. dir 1 naar rechts, -1 naar links
function mep(kant, id, dir, k, extra = {}) {
  const A = maat(kant, id), h = mix([A.sx + A.arm * 0.2, A.sy - A.arm * 0.62], [A.sx + A.arm * 0.72, A.sy + A.arm * 0.12], k), r = lerp(-18, 66, k) * dir, n = dir > 0 ? 'R' : 'L';
  return wie(kant, id, { draai: dir * 0.5, leun: dir * lerp(-4, 9, k), [n.toLowerCase()]: [dir * h[0], h[1]], ['hand' + n]: 'greep', ['vast' + n]: g(SOK, { r }), ...extra, kop: { look: dir * 0.9, brow: 1, open: 0.35 + 0.5 * k, ...(extra.kop ?? {}) } });
}
const tikster = (x, y, u) => (u <= 0 || u >= 1 ? '' : reeks(7, (i) => { const a = i * 0.9 + 0.3, r = 18 + 60 * easeOut(u), q = r + 26 * (1 - u); return line([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * q, y + Math.sin(a) * q]], 7, '#ffd45e'); }));
const revolver = () => p([[-14, 40], [10, 40], [16, 0], [-8, -6]], K.hout, 5) + p([[-14, -4], [-14, -34], [92, -34], [92, -14], [40, -12], [30, 0]], '#6b7386', 5) + p([[14, -38], [44, -38], [44, -8], [14, -8]], '#aeb6c4', 4) + line([[16, 4], [30, 14], [34, -2]], 4);
const knal = (u) => (u <= 0 || u >= 1 ? '' : (u < 0.22 ? p(Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = i % 2 ? 34 : 92; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#ffd45e', 5) + ell(0, 0, 26, 26, '#fff6cc') : '') + reeks(5, (i) => f(V.veelhoek((rnd(i) - 0.5) * 90 * u + 26 * u, -120 * u * rnd(i + 3) - 20, 18 + 38 * u, 8, i), '#c8bcc4', 0.7 * (1 - u))));
// De botsing van hoofdstuk 13: zelfde plek, zelfde kanteling
const E1 = 725, R1 = 1305;
const wrak = (extra = '') => g(D.locomotief({ kleur: 'groen', kapot: true }), { x: R1 + 12, y: 920, s: 0.5, sx: -1, r: -5 }) + g(D.locomotief({ kleur: 'rood', kapot: true }), { x: E1, y: 905, s: 0.5 }) + extra;
const wolk = (t, a, b, x, y, s, zaad, dir = 1) => (t <= a || t > b ? '' : g(V2.vloekwolk({ zaad, dir }), { x, y, s: s * Math.max(0.05, backOut(prog(t, a, a + 0.14))), r: Math.sin(t * 40) * 2.5 * (1 - prog(t, a, a + 0.5)) }));
const HS = {}, decor = (m) => (HS[m] ??= D2.decorH({ moment: m, t: 0 }));

// ==================== Scène 51: het gevecht ====================
const BEEN = ['bruin', 'zwart', 'blauw'].map((kleur) => silhouet(V2.benen({ kleur }), '#150814'));
function benen(t) { // laag, tussen de benen door
  const d = decor('schemer'), per = 0.62, tik = (a) => { const c = ((t + a) % per) / per; return c < 0.35 ? easeIn(c / 0.35) : 1 - smooth((c - 0.35) / 0.65); };
  const paar = (x, e, r, a, s, y) => { const b = 150 * s / 0.62; return g(mep('erie', e, 1, tik(a)), { x: x - b, y: y - 10 * bult(tik(a), 0, 1), s }) + g(mep('ramsey', r, -1, tik(a + 0.2)), { x: x + b, y, s }) + tikster(x, y - 800 * s, prog((t + a) % per, 0.2, 0.42)); };
  const w = d.achter + d.spoor + wrak() + d.voor + paar(430, 2, 5, 0.1, 0.56, 985) + paar(1480, 0, 1, 0.4, 0.56, 985) + paar(960, 3, 0, 0, 0.72, 1040);
  const voor = [[90, 3.1], [1830, 3.3], [1250, 2.6]].map(([x, s], i) => { const q = (t * 1.5 + i * 0.37) % 1, dy = q < 0.5 ? 0 : -60 * Math.sin((q - 0.5) * 2 * Math.PI), dx = 60 * Math.sin(t * 4.5 + i); return g(BEEN[i], { x: x + dx + (i === 2 ? lerp(900, -1600, prog(t, 0.9, 2.4)) : 0), y: 1130 + dy, s, sx: i % 2 ? -1 : 1, r: dx * 0.04 }); }).join('');
  return cam(w, sl(t, [[0, 1.25], [M.slag, 1.45]]), 960 + Math.sin(t * 5) * 14, 700 + Math.abs(Math.sin(t * 7.3)) * 16, { r: Math.sin(t * 4.1) * 1.6 }) + voor;
}
const BLOK = '#1a0a1a', RAND = '#e8824a';
const WORP = [['steen', 520, 1420, 520, 0.05, 1], ['pet', 1120, 620, 620, 0.1, 1.05], ['stok', 700, 1300, 560, 0.25, 1.1], ['steen', 1500, 560, 640, 0.35, 1], ['pet', 1360, 1080, 480, 0.55, 0.9], ['steen', 380, 1200, 600, 0.6, 1], ['pet', 900, 1500, 540, 0.0, 0.95], ['stok', 1420, 760, 640, 0.65, 1]];
function slag(t) { // silhouetten tegen de rode lucht: stokken, stenen, petten, revolvers
  const d = decor('schemer'), u = t - M.slag, golf = 26 * Math.sin(t * 6);
  const blok = (kant, x0, dir, z) => Q.groep({ kant, n: 8, rijen: 2, houding: 'sla', stok: 0.85, dir, t: t * 1.25, x0, stap: 104, y: 985, s: 0.44, diep: 34, zaad: z, detail: BLOK, rand: RAND });
  const v = WORP.map(([s, x0, x1, h, a, dd], i) => { const k = prog(u, a - 0.25, a - 0.25 + dd); if (k <= 0 || k >= 1) return ''; const o = { x: lerp(x0, x1, k), y: 690 - h * 3.6 * k * (1 - k), r: (i % 2 ? -1 : 1) * 700 * k }; return s === 'steen' ? g(V2.steen(i), { ...o, s: 1.2 }) : s === 'pet' ? g(V2.petje(), { ...o, s: 0.62 }) : g(SOK, { ...o, s: 0.8 }); }).join('');
  // op beide tenders staat een man die in de lucht schiet
  const schutter = (x, dir, a, id, kant) => { const k = sl(t, [[a - 0.4, 0.4], [a - 0.15, 1, 'snel']]), A = Q.MAAT.breed, h = [dir * (A.sx + 60), A.sy - 270 * k - 10 + 26 * bult(t, a, a + 0.25)], n = dir > 0 ? 'R' : 'L', s = 0.44; return g(silhouet(wie(kant, id, { [n.toLowerCase()]: h, ['hand' + n]: 'greep', ['vast' + n]: g(revolver(), { r: -88 * dir, sx: dir, s: 1.3 }), draai: dir * 0.4 }), BLOK), { x, y: 790, s }) + g(knal(prog(t, a, a + 0.7)), { x: x + h[0] * s, y: 790 + h[1] * s - 72, s: 0.8 }); };
  const w = d.achter + d.spoor + schutter(E1 - 300, 1, M.paf[0], 0, 'erie') + schutter(R1 + 310, -1, M.paf[1], 1, 'ramsey') + wrak() + d.voor + blok('erie', 120 + golf, 1, 2) + blok('ramsey', 1010 + golf, -1, 5) + v + tikster(960 + golf, 640, prog((t * 2.1) % 1, 0, 0.5)) + tikster(560, 700, prog((t * 1.7 + 0.4) % 1, 0, 0.5)) + tikster(1390, 690, prog((t * 1.9 + 0.7) % 1, 0, 0.5));
  return cam(w, lerp(1.22, 1.08, smooth(prog(u, 0, 1.4))), 960 + Math.sin(t * 6) * 8, 640, { r: Math.sin(t * 5) * 0.8, ...stoot(t, t < M.paf[1] ? M.paf[0] : M.paf[1], 9) });
}
function cabine(t) { // één kogel, links erin, rechts eruit
  const d = decor('schemer'), na = t > M.gat + 0.03, Y = 470, A = Q.MAAT.breed;
  const volk = g(Q.groep({ kant: 'erie', n: 6, rijen: 2, houding: 'sla', stok: 0.9, t: t * 1.2, x0: 380, stap: 110, y: 780, s: 0.42, detail: BLOK, rand: RAND }) + Q.groep({ kant: 'ramsey', n: 6, rijen: 2, houding: 'sla', stok: 0.9, dir: -1, t: t * 1.2, x0: 1010, stap: 110, y: 780, s: 0.42, zaad: 4, detail: BLOK, rand: RAND }), { x: 20 * Math.sin(t * 5) });
  const kijk = sl(t, [[M.kijkL, 0], [M.kijkL + 0.14, -1, 'snel'], [M.kijkR, -1], [M.kijkR + 0.16, 1, 'snel'], [M.zak - 0.12, 1], [M.zak, 0, 'snel']]), voel = sl(t, [[5.45, 0], [5.65, 1, 'snel']]), zak = sl(t, [[M.zak, 0], [M.zak + 0.5, 1]]);
  const man = g(Q.machinist({ draai: kijk * 0.35, kr: kijk * 4, l: mix([-A.sx - 20, -470], [-86, -790], voel), r: mix([A.sx + 20, -470], [86, -790], voel), handL: voel > 0.5 ? 'plat' : 'greep', handR: voel > 0.5 ? 'plat' : 'greep', voorL: voel > 0.4, voorR: voel > 0.4, ky: -16 * bult(t, M.gat, M.gat + 0.3), kop: { look: kijk, wide: na ? 1 : 0, brow: na ? -1 : 0.3, liftL: na ? 0.6 : 0, liftR: na ? 0.6 : 0, open: na && t < M.kijkL ? 0.25 : t > M.zak ? 0.3 : 0, mond: -0.5, blink: T.knipper(t, 4.32, 4.4, M.kijkR - 0.05, 6.4) } }), { x: 960, y: 1375 + 235 * zak });
  const streep = t > M.gat - 0.03 && t < M.gat + 0.08 ? line([[300, Y - 10], [1640, Y + 4]], 12, '#fff6cc') : '';
  const gaten = na ? g(V2.kogelgat(), { x: 650, y: Y - 8, s: 1.15 }) + g(V2.kogelgat(), { x: 1270, y: Y + 2, s: 1.15, r: 40 }) : '', q = t - M.gat;
  const scherf = na && q < 0.8 ? [650, 1270].map((x, j) => reeks(7, (i) => g(p([[-7, 5], [0, -10], [8, 5]], '#dff0f4', 3), { x: x + (rnd(i + j * 9) - 0.4) * 300 * q, y: Y - 160 * rnd(i) * q + 900 * q * q, r: q * 700 + i * 50 }))).join('') : '';
  return cam(cam(d.achter, 1.1, 1000, 560) + volk + V2.cabinekader({ hendel: 0.4 + 0.1 * Math.sin(t * 20) }) + gaten + man + streep + scherf, sl(t, [[M.cabine, 1.12], [M.kijkL, 1.28], [M.zak, 1.34], [M.golf, 1.12]]), 960 + kijk * 26, sl(t, [[M.cabine, 520], [M.zak, 545], [M.golf, 600]]), stoot(t, M.gat, 13));
}
function golf(t) { // een golf rode halsdoeken keert om
  const d = decor('schemer'), v = 640;
  const loper = (i) => { const r = i % 3, x0 = 330 + ((i * 137) % 900) + r * 20, a = M.draai + 0.12 - (x0 / 1500) * 0.25 + rnd(i) * 0.15, w = Math.max(0, t - a), s = [0.4, 0.46, 0.52][r], y = [900, 965, 1030][r], id = (i * 3) % 7, dist = v * (0.9 + 0.25 * rnd(i * 7)) * w, sch = prog(t, M.golf + 0.05, M.golf + 0.2);
    const fig = w > 0 ? Q.erieMan(id, { houding: 'ren', draai: -0.8, fase: dist / (761 * s * (maat('erie', id).H / 430)) + rnd(i), kop: { look: i % 4 === 0 ? 0.9 : -0.9, wide: 1, brow: -1, open: 0.8 } }) : Q.erieMan(id, { draai: 0.4, stok: i % 2 === 0, ky: -14 * bult(t, M.golf + 0.1, M.golf + 0.3), kop: { look: 0.9, wide: sch, brow: -sch, open: 0.4 * sch } });
    const stok = i % 2 === 0 && w > 0 && w < 0.75 ? g(SOK, { x: x0 + 40 + 120 * w, y: Math.min(y - 8, y - 330 * s - 260 * w + 1500 * w * w), r: 20 + 500 * Math.min(w, 0.5), s }) : '';
    return [y, g(fig, { x: x0 - dist, y, s }) + stok]; };
  const volk = Array.from({ length: 21 }, (_, i) => loper(i)).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join(''), va = v * Math.max(0, t - M.draai + 0.3);
  const ver = g(Q.groep({ kant: 'erie', n: 12, rijen: 2, houding: 'ren', dir: -1, afstand: va, t, x0: 520, stap: 74, y: 842, s: 0.36, diep: 18, detail: 'ver' }), { x: -va });
  const verbaasd = [[1, 1390, 1000], [4, 1530, 1035], [0, 1660, 990], [3, 1800, 1030]].map(([id, x, y], n) => { const k = sl(t, [[7.75 + n * 0.08, 0], [8.0 + n * 0.08, 1]]), A = maat('ramsey', id); return g(mep('ramsey', id, -1, k * 0.5, k > 0.6 ? { l: [-A.sx - 40, A.sy + 200], vastL: g(SOK, { r: -20 }), leun: 0, kop: { look: -0.9, brow: -0.6, wide: 0.6, open: 0.3, liftL: 1, blink: T.knipper(t, 8.2 + n * 0.09) } } : {}), { x: x - 26 * bult(t, 7.2, 7.8), y, s: 0.52 }); }).join('');
  const stof = reeks(6, (i) => g(V.stofwolk(prog(t, M.draai + i * 0.13, M.draai + 0.9 + i * 0.13), { richting: -20, zaad: i + 2, kleur: '#9a6a70' }), { x: 1150 - i * 170, y: 1030, s: 0.9 }));
  return cam(d.achter + ver + d.spoor + wrak() + d.mond + d.rots + d.voor + stof + volk + verbaasd, 1.16, sl(t, [[M.golf, 1010], [M.draai + 0.2, 1000], [M.berg, 860]]), 640, { dy: t > M.draai ? Math.sin(t * 46) * 4 : 0 });
}
// De omtrek van de heuvel uit decorHdoorsnede, van rechts (waar ze vandaan komen) naar links
const HEUVEL = D2.decorHdoorsnede({ open: 0, moment: 'schemer' }).achter, RUG = [[1740, 800], [1590, 650], [1450, 520], [1290, 340], [1130, 250], [980, 200], [820, 240], [640, 330], [470, 500], [330, 640], [180, 800]];
const LEN = RUG.slice(1).map((q, i) => Math.hypot(q[0] - RUG[i][0], q[1] - RUG[i][1])), TOP = LEN.slice(0, 5).reduce((a, b) => a + b, 0);
const opHeuvel = (d) => { if (d < 0) return [1740 - d, 802, 0]; let i = 0; while (i < LEN.length - 1 && d > LEN[i]) d -= LEN[i++]; const k = d / LEN[i], a = RUG[i], b = RUG[i + 1]; return k > 1 ? [180 - (d - LEN[i]), 802, 0] : [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.abs((b[1] - a[1]) / (b[0] - a[0]))]; };
function berg(t) { // recht over de berg
  const u = t - M.berg, s = 0.1, v = 235;
  const lopers = reeks(64, (i) => { const dist = 1180 - i * 34 - rnd(i) * 30 + v * (0.92 + 0.16 * rnd(i * 5)) * u, [x, y, h] = opHeuvel(dist), klim = dist > 0 && dist < TOP && h > 0.95 && i % 3 === 0; return x < 60 || x > 2150 ? '' : g(Q.verreMan('erie', (i * 3) % 7, { houding: klim ? 'klim' : 'ren', dir: -1, fase: dist / (761 * s) + rnd(i), t }), { x, y: y + 5 + (i % 3) * 7 - (klim ? 5 * Math.abs(Math.sin(t * 14 + i)) : 0), s }); });
  // eentje blijft op de top staan, hijgt, kijkt om, en gaat dan toch
  const q = sl(t, [[M.berg, TOP - 330], [M.top - 0.15, TOP - 14], [11.75, TOP - 14], [12.3, TOP + 150]]), [x, y] = opHeuvel(q), rust = t > M.top - 0.15 && t < 11.75, ss = 0.155, hijg = Math.sin(t * 11), om = sl(t, [[10.85, -1], [11.0, 1, 'snel'], [11.45, 1], [11.6, -1, 'snel']]);
  const held = g(Q.erieMan(1, rust ? (t < 10.85 ? { houding: 'buk', draai: -0.6, adem: hijg * 2, kop: { open: 0.6 } } : { draai: om * 0.5, l: [-120, -480], r: [120, -480], buigL: 1, buigR: -1, adem: hijg * 2, kop: { look: om, open: 0.4, wide: om > 0 ? 1 : 0, brow: -1 } }) : { houding: 'ren', draai: -0.8, fase: q / (761 * ss), kop: { look: -0.9, open: 0.7, brow: -1, wide: 1 } }), { x, y: y + 4, s: ss });
  const stof = reeks(9, (i) => { const k = (u * 1.3 + i / 9) % 1, [X, Y] = opHeuvel(80 + i * 105); return f(V.veelhoek(X + 20 * k, Y - 4 - 22 * k, 8 + 18 * k, 8, i), '#9a6a70', 0.55 * (1 - k)); });
  return cam(HEUVEL + stof + lopers + held, sl(t, [[M.berg, 1.5], [10.2, 1.14], [M.top, 1.16], [11.2, 2.15], [M.monteur, 2.25]]), sl(t, [[M.berg, 1440], [10.2, 1040], [11.2, 985], [M.monteur, 960]]), sl(t, [[M.berg, 560], [10.2, 480], [11.2, 262], [M.monteur, 255]]), { dy: Math.sin(t * 40) * 2 });
}
function monteur(t) { // hij geeft zijn stok beleefd af
  const d = decor('schemer'), S = 0.95, Y = 1245, MX = 730, RX = 1220, G = [985, 650];
  const naar = (X) => [(G[0] - X) / S, (G[1] - Y) / S], bied = sl(t, [[M.bied, 0], [M.bied + 0.35, 1]]), los = t > M.neem + 0.15, terug = sl(t, [[M.neem + 0.15, 0], [M.neem + 0.4, 1]]), buig = bult(t, M.buig, M.buig + 0.5), ren = Math.max(0, t - M.weg), dist = 1250 * ren;
  const kijkS = t > 12.95 && t < 13.35, hand = mix(mix([175, -870], naar(MX), bied), [70, -520], terug);
  const mo = ren > 0 ? g(Q.monteur({ houding: 'ren', draai: -0.8, fase: dist / (761 * S) + 0.2, kop: { look: -0.9, open: 0.6, wide: 0.8, brow: -0.6 } }), { x: MX - dist, y: Y, s: S })
    : g(Q.monteur({ draai: 0.45, r: hand, handR: 'greep', vastR: los ? '' : g(SOK, { r: lerp(12, 78, bied) }), l: buig > 0.1 ? [-20, -560] : [-150, -470], handL: buig > 0.1 ? 'plat' : 'rust', leun: 14 * buig, kr: 8 * buig, adem: Math.sin(t * 2), kop: { look: kijkS ? 0.3 : 0.9, lookY: kijkS ? -0.6 : 0, brow: -0.6, mond: t > M.bied ? 0.8 : -0.4, liftL: t > M.bied ? 0.6 : 0, blink: T.knipper(t, 12.7, 13.4, 14.4, 14.95) } }), { x: MX, y: Y, s: S });
  const pak = sl(t, [[M.neem - 0.2, 0], [M.neem + 0.08, 1, 'snel']]), eigen = sl(t, [[M.neem + 0.4, 0], [M.neem + 0.75, 1]]), zakt = sl(t, [[M.bied + 0.25, 0], [M.neem, 1]]), A = Q.MAAT.gewoon, tril = t < M.bied + 0.3 ? Math.sin(t * 30) * 7 : 0;
  const lh = mix(mix([-130, -440], naar(RX), pak), [-A.sx - 95, -560], eigen), rh = mix([A.sx + 85, A.sy - 215 + tril], [A.sx + 95, -560], zakt);
  const ra = g(Q.ramseyMan(3, { draai: -0.45, leun: -5 * (1 - zakt), l: lh, handL: pak > 0.2 ? 'greep' : 'rust', vastL: los ? g(SOK, { r: lerp(78, -14, eigen) }) : '', r: rh, handR: 'greep', vastR: g(SOK, { r: lerp(24, 14, zakt) }), adem: Math.sin(t * 2 + 1), kop: { look: t > 15.6 ? 0 : -0.9, lookY: t > M.bied + 0.2 && t < M.weg ? 0.8 : 0, brow: lerp(1, -0.7, zakt), open: t < M.bied + 0.2 ? 0.5 : 0, wide: zakt * 0.5, liftR: zakt, mond: -0.3, blink: T.knipper(t, 13.95, 14.9, 15.55, 15.8) } }), { x: RX, y: Y, s: S });
  const vl = 330 * (t - M.monteur), stroom = g(Q.groep({ kant: 'erie', n: 22, rijen: 2, houding: 'ren', dir: -1, afstand: vl, t, x0: 480, stap: 105, y: 850, s: 0.33, diep: 26, detail: 'ver' }), { x: -vl });
  const stof = ren > 0 ? g(V.stofwolk(prog(ren, 0, 0.8), { richting: -20, kleur: '#9a6a70' }), { x: MX, y: 1000, s: 1.1 }) : '';
  return cam(d.achter + stroom + d.spoor + d.rots, 1.3, 1100, 640) + cam(stof + mo + ra, sl(t, [[M.monteur, 1.0], [M.neem, 1.08], [M.weg, 1.04], [M.donker, 1.1]]), sl(t, [[M.monteur, 975], [M.weg, 985], [M.donker, 1080]]), 560);
}

// ==================== Scène 52: de tweede fase ====================
const licht = (x, y, r, op = 1) => D.gloed(x, y, r, 'warm', op);
const LAMPEN = [[330, 16.75], [1580, 16.95], [560, 17.1], [1370, 17.25], [800, 17.4]];
const RIJEN = [['erie', 5, 210, 985], ['erie', 1, 330, 1010], ['erie', 0, 450, 975], ['erie', 3, 560, 1015], ['erie', 6, 690, 985], ['erie', 2, 800, 1010], ['ramsey', 6, 1130, 985], ['ramsey', 0, 1250, 1015], ['ramsey', 1, 1370, 985], ['ramsey', 5, 1480, 1015], ['ramsey', 3, 1580, 985], ['ramsey', 4, 1700, 1012]];
function donker(t) { // het wordt donker, de een na de ander steekt een lantaarn aan
  const a = decor('schemer'), b = decor('donker'), k = prog(t, M.nacht, M.nacht + 0.45), n = clamp((t - M.donker) / 1.1), laag = (q) => (k <= 0 ? a[q] : b[q]), kl = k > 0.4 ? NACHT : ROOD, s = 0.5;
  const volk = RIJEN.map(([kant, id, x, y], i) => { const z = kant === 'erie' ? 1 : -1, L = LAMPEN.find(([q]) => q === x), aan = L && t > L[1], buur = LAMPEN.some(([q, w]) => Math.abs(q - x) < 170 && t > w), op = sl(t, [[16.4 + rnd(i) * 0.3, 0], [16.8 + rnd(i) * 0.3, 1]]), A = maat(kant, id), n2 = z > 0 ? 'L' : 'R', h = [-z * (A.sx + 40), A.sy + 190];
    const fig = L ? wie(kant, id, { draai: z * 0.4, [n2.toLowerCase()]: h, ['hand' + n2]: 'greep', ['vast' + n2]: g(Q.lantaarn({ aan: aan ? 1 : 0 }), { s: 1.1 }), kop: { look: z * 0.8, brow: 0.4, blink: T.knippert(t, i) } }) : mep(kant, id, z, 0.55 * op, { kop: { look: z * 0.8, brow: lerp(1, -0.4, op), open: 0.5 * (1 - op), blink: T.knippert(t, i) } });
    const lx = x + h[0] * s, ly = y + (h[1] + 80) * s; return [y, (aan ? licht(lx, ly, 230, 0.9) : '') + g(tint(fig, kl, aan ? 0.05 : buur ? 0.3 : lerp(0.35, 0.68, n)), { x, y, s }) + (aan ? licht(lx, ly, 70, 0.9) : '')]; }).sort((q, r) => q[0] - r[0]).map((q) => q[1]).join('');
  const w = (k > 0 && k < 1 ? D2.overvloei(a.achter, b.achter, k) : laag('achter')) + laag('spoor') + tint(wrak(), kl, lerp(0.1, 0.62, n)) + laag('mond') + laag('rots') + laag('voor') + rect(-400, -400, 2800, 1900, '#05060f', 0.45 * n * (1 - k)) + volk;
  return cam(w, sl(t, [[M.donker, 1.04], [M.kijken, 1.14]]), 960, 620);
}
const nachtdecor = (z, cx, cy) => { const b = decor('donker'); return cam(b.achter + b.spoor + tint(wrak(), NACHT, 0.55), z, cx, cy); };
function kijken(t) { // je ziet niets meer; dan maar ademhalen
  const u = t - M.kijken, S = 0.95, Y = 1240, laag = sl(u, [[0.1, 0], [0.55, 1]]), zoek = Math.sin(u * 9), adem = sl(t, [[M.adem, 0], [M.adem + 0.4, 1]]), A = Q.MAAT.gewoon;
  const paar = (kant, id, x, z, n) => { const h = z > 0 ? 'R' : 'L', a = z > 0 ? 'L' : 'R', lamp = [-z * (A.sx + 55), A.sy + 80 - 60 * laag], lx = x + lamp[0] * S, ly = Y + (lamp[1] + 85) * S;
    const o = { draai: z * 0.45, [h.toLowerCase()]: mix([z * (A.sx + 70), A.sy - 190], [z * (A.sx + 70), A.sy + 180], laag), ['hand' + h]: 'greep', ['vast' + h]: g(SOK, { r: z * lerp(20, 30, laag) }), [a.toLowerCase()]: lamp, ['hand' + a]: 'greep', ['vast' + a]: g(Q.lantaarn({ aan: 1 }), { s: 1.05 }), kx: z * 22 * laag * (1 - adem), leun: -z * 6 * adem, ky: -14 * adem, kop: { look: t < M.adem ? z * (0.6 + 0.4 * zoek) : z * 0.9, knijp: t < M.adem ? 0.7 * laag : 0, brow: t < M.adem ? 0.2 : 1, open: t > M.adem + 0.05 ? 0.5 + 0.2 * adem : 0, mond: -0.4, blink: T.knipper(t, 18.25 + n * 0.12) } };
    return licht(lx, ly, 420, 0.8) + g(tint(wie(kant, id, o), NACHT, 0.12), { x, y: Y, s: S }) + licht(lx, ly, 120, 0.9); };
  return cam(nachtdecor(1.35, 1010, 640) + paar('erie', 3, 590, 1, 0) + paar('ramsey', 0, 1330, -1, 1), lerp(1, 1.09, u / 1.65), 960, 550);
}
// Twee koren met elk een dirigent; vanaf M.stil staat alles stil
const KOOR = { erie: [[0, 130, 0], [3, 285, 1], [1, 430, 0], [6, 575, 1]], ramsey: [[6, 1345, 1], [3, 1490, 0], [0, 1640, 1], [1, 1790, 0]] };
function koren(t) {
  const bev = t >= M.stil, tt = bev ? M.beurt[2] + 0.3 : t, nr = bev ? 2 : Math.max(0, M.beurt.filter((q) => tt >= q).length - 1), aan = nr % 2 === 0 ? 'erie' : 'ramsey', a = M.beurt[nr], omhoog = bev ? sl(t, [[M.stil + 0.15, 0], [M.stil + 0.4, 1]]) : 0;
  const koor = (kant) => { const z = kant === 'erie' ? 1 : -1, op = kant === aan || bev, L = KOOR[kant];
    let s = op ? licht(kant === 'erie' ? 350 : 1570, 640, 620, 0.55) : '';
    s += [...L].sort((p1, p2) => p2[2] - p1[2]).map(([id, x, r], j) => { const zing = op ? Math.abs(Math.sin((tt - a) * 13 + j)) : 0, { vastL, vastR, ...b } = Q.pose('vuist', maat(kant, id), { t: tt + j, zij: z });
      return g(tint(wie(kant, id, { ...(op && j % 2 ? b : {}), draai: z * 0.45, leun: z * (op ? 7 : -4), ky: op ? -8 * zing : 0, kr: op ? 0 : -z * 5, kop: { look: lerp(z * 0.9, -z * 0.4, omhoog), lookY: -omhoog, brow: bev ? -1 : 1, wide: bev ? 1 : 0, open: bev ? 0.8 : op ? 0.5 + 0.5 * zing : 0, mond: op ? 0 : -0.8, blink: bev ? T.knipper(t, 28.75 + j * 0.04) : T.knippert(t, id + j) } }), NACHT, op ? 0.06 : 0.7), { x, y: 960 - r * 34, s: 0.62 }); }).join('');
    // dirigent, met zijn gezicht naar het eigen koor
    const A = Q.MAAT.dik, slg = op && !bev ? Math.sin((tt - a) * 15) : 0;
    return s + g(tint(wie(kant, 4, { ...Q.pose('dirigeer', 'dik'), l: [-A.sx - 100, A.sy - (op ? 120 + 70 * slg : -110)], r: [A.sx + 100, A.sy - (op ? 120 - 70 * slg : -110)], draai: -z * 0.55, kop: { look: lerp(-z * 0.9, z * 0.3, omhoog), lookY: -omhoog, brow: op ? 0.8 : 0, lid: op ? 0 : 0.4, wide: bev ? 1 : 0, open: op ? 0.35 : 0, blink: T.knipper(t, 20.05, 21.3) } }), NACHT, op ? 0.12 : 0.62), { x: kant === 'erie' ? 790 : 1130, y: 985, s: 0.6 }); };
  const W = bev ? '' : M.beurt.map((q, i) => (i % 2 ? [1810, 1520] : [110, 400]).map((x, j) => wolk(t, q + 0.05 + j * 0.14, (M.beurt[i + 1] ?? 22.05) - 0.03, x, 318 - j * 14, 0.92, i * 2 + j + 1, i % 2 ? -1 : 1)).join('')).join('');
  return cam(nachtdecor(1.12, 960, 620) + koor('erie') + koor('ramsey') + W, bev ? lerp(1.05, 1.0, prog(t, M.stil, M.rug)) : sl(t, [[M.koren, 1.0], [M.tak, 1.05]]), 960 + (bev ? 0 : sl(t, [[19.4, -20], [20.0, -20], [20.2, 20], [20.65, 20], [20.85, -20], [21.3, -20], [21.5, 20]])), 545);
}
function tak(t) { // een schot in de lucht, en er valt iets naar beneden
  const S = 0.92, Y = 1235, hef = sl(t, [[M.hef, 0], [M.hef + 0.35, 1, 'snel']]), A = Q.MAAT.breed, schok = bult(t, M.schot, M.schot + 0.3), stil = t >= M.schot, val = prog(t, M.breuk, M.plof), ty = lerp(190, 860, val * val) - 26 * bult(t, M.plof, M.plof + 0.16), kijkY = clamp((ty - 400) / 300, -1, 1);
  const beurt = Math.floor((t - M.tak) / 0.42) % 2, E = !stil && (t > M.hef || beurt === 0), R = t < M.hef && beurt === 1, hik = 26 * bult(t, M.schot, M.schot + 0.6);
  const kopS = (z) => ({ look: z * (t > M.breuk ? 0.7 : 0.9), lookY: t > M.breuk ? kijkY : stil ? -1 : 0, wide: stil ? 1 : 0, brow: stil ? -1 : 1, knijp: stil && t < M.schot + 0.12 ? 1 : 0 }), roep = 0.5 + 0.5 * Math.abs(Math.sin(t * 15));
  const er = g(tint(Q.erieMan(0, { ...(E ? Q.pose('vuist', 'breed', { t }) : {}), draai: 0.45, leun: E ? 6 : 0, ky: hik, kop: { ...kopS(1), open: stil ? 0.35 : E ? roep : 0, mond: -0.5, blink: T.knipper(t, 22.55, 25.12) } }), NACHT, 0.12), { x: 470, y: Y, s: S });
  const er2 = g(tint(Q.erieMan(2, { draai: 0.4, kr: stil ? -6 : 0, ky: hik, kop: { ...kopS(1), open: E ? 0.6 : stil ? 0.2 : 0, blink: T.knipper(t, 23.1, 25.18) } }), NACHT, 0.4), { x: 190, y: Y - 40, s: 0.86 });
  const h = mix([-A.sx - 60, A.sy + 230], [-A.sx - 70, A.sy - 268 + 40 * schok], hef);
  const ra = g(tint(Q.ramseyMan(1, { draai: -0.45, l: h, handL: 'greep', vastL: g(revolver(), { sx: -1, r: lerp(-20, 88, hef), s: 1.15 }), leun: R ? -6 : 0, kop: { ...kopS(-1), brow: stil && t < M.breuk ? 0.4 : stil ? -1 : 1, lookY: t > M.hef && !stil ? -0.8 : kopS(-1).lookY, open: R ? roep : t > M.breuk ? 0.3 : 0, blink: T.knipper(t, 22.9, 25.15) } }), NACHT, 0.12), { x: 1400, y: Y, s: S });
  const ra2 = g(tint(Q.ramseyMan(2, { draai: -0.4, kr: stil ? 6 : 0, ky: hik, kop: { ...kopS(-1), open: R ? 0.6 : stil ? 0.2 : 0, blink: T.knipper(t, 22.7, 25.2) } }), NACHT, 0.4), { x: 1720, y: Y - 40, s: 0.86 });
  // dode boom, tak hangt boven het midden
  const boom = p([[1560, 1100], [1590, 500], [1560, 180], [1610, -160], [1690, -160], [1680, 200], [1700, 520], [1760, 1100]], '#1c2438', 7) + p([[1590, 330], [1380, 190], [1130, 150], [1130, 176], [1370, 228], [1590, 400]], '#1c2438', 6) + p([[1400, 200], [1330, 60], [1310, 66], [1370, 210]], '#1c2438', 5);
  const los = g(tint(V2.tak(), NACHT, 0.25), { x: 975 - 30 * val, y: ty, s: 1.75, r: t < M.breuk ? 4 + 3 * schok : 4 + 26 * val - 18 * prog(t, M.plof - 0.05, M.plof) });
  const W = [0, 1, 2].map((i) => { const q = M.tak + 0.04 + i * 0.42; return wolk(t, q, q + 0.4, i % 2 ? 1330 : 520, 318, 1.0, i * 3 + 2, i % 2 ? -1 : 1); }).join('') + wolk(t, M.hef - 0.1, M.schot, 520, 318, 1.0, 9, 1);
  const stof = [-1, 1].map((q) => g(V.stofwolk(prog(t, M.plof, M.plof + 0.7), { richting: q < 0 ? -160 : -20, kleur: '#5a6480' }), { x: 945 + q * 60, y: 880, s: 0.8 })).join('');
  const w = nachtdecor(1.3, 1000, 640) + boom + licht(470, 700, 420, 0.5) + licht(1400, 700, 420, 0.5) + er2 + ra2 + er + ra + los + stof + W + g(knal(prog(t, M.schot, M.schot + 0.8)), { x: 1400 + h[0] * S, y: Y + h[1] * S - 120, s: 1.1 }) + (stil && t < M.schot + 0.09 ? rect(-300, -300, 2600, 1800, '#ffe9a8', 0.28) : '');
  return cam(w, sl(t, [[M.tak, 1.0], [M.schot, 1.05], [M.plof, 1.0], [M.neus, 1.04]]), 960, sl(t, [[M.tak, 550], [M.schot, 535], [M.plof, 555]]), stoot(t, t < M.plof ? M.schot : M.plof, 14));
}
function neus(t) { // neus aan neus; bij de trommels blijft alles hangen, en dan vallen de vloeken naar beneden
  const bev = t >= M.trom, tt = Math.min(t, M.trom - 0.01), S = 1.3, Y = 1590, per = 0.36, n = Math.floor((tt - M.neus) / per), e = n % 2 === 0, stem = Math.abs(Math.sin((tt - M.neus) * 19)), oog = bev ? sl(t, [[M.trom + 0.18, 0], [M.trom + 0.3, 1, 'snel']]) : 0;
  const kop = (z, op) => ({ look: lerp(z * 0.95, -z * 0.5, oog), lookY: -0.9 * oog, brow: bev ? lerp(1, -1, oog) : 1, wide: bev ? 1 : op ? 0.3 : 0, knijp: !op && !bev ? 0.6 : 0, open: bev ? 0.8 : op ? 0.55 + 0.45 * stem : 0, mond: -0.7, blink: bev ? T.knipper(t, 27.95) : 0 });
  const er = g(tint(Q.erieMan(1, { draai: 0.6, leun: e ? 9 : 2, kx: e ? 14 : -10, ky: e && !bev ? -8 * stem : 0, kop: kop(1, e) }), NACHT, e || bev ? 0.05 : 0.3), { x: 560, y: Y, s: S });
  const ra = g(tint(Q.ramseyMan(0, { draai: -0.6, leun: e ? -2 : -9, kx: e ? 10 : -14, ky: !e && !bev ? -8 * stem : 0, kop: kop(-1, !e) }), NACHT, !e || bev ? 0.05 : 0.3), { x: 1360, y: Y, s: S });
  let W = ''; for (let i = Math.max(0, n - 2); i <= n; i++) { const q = M.neus + i * per + 0.03, z = i % 2 ? -1 : 1, val = bev ? Math.max(0, t - M.trom - 0.42 - (n - i) * 0.07) : 0, x = (i % 2 ? 1290 : 630) + z * 120 * (Math.floor(i / 2) % 2); W += g(wolk(bev ? q + 0.6 : t, q, 99, 0, 0, 1.0, i + 4, z), { x, y: 262 + 1500 * val * val, r: val * 60 * z }); }
  return cam(nachtdecor(1.9, 1000, 700) + licht(960, 760, 620, 0.75) + er + ra + W, sl(t, [[M.neus, 1.0], [M.trom - 0.02, 1.1], [M.trom + 0.02, 1.0, 'snel']]), 960, 540, { dy: bev ? 0 : Math.sin(t * 50) * 3 });
}

// ==================== Scène 53: trommels, kurk, brug ====================
const MAAN = f(V.veelhoek(985, 40, 760, 24), '#131d38') + f(V.veelhoek(985, 40, 500, 22), '#1f2e52') + f(V.veelhoek(985, 40, 265, 24), '#e6e0c4') + f(V.veelhoek(1050, -20, 44, 9), '#c9c2a4') + f(V.veelhoek(880, 60, 30, 9), '#c9c2a4');
function rug(t) { // van de mannen naar de heuvelrand
  const u = t - M.rug, stapt = Math.floor(u * 3.6) % 2, k = smooth(prog(t, M.rug + 0.05, M.rug + 0.6));
  const soldaten = reeks(17, (i) => { const [x, y] = D2.HEUVELRUG(0.14 + i * 0.043 + 0.05 * u); return g(V2.trommelaar({ slag: (i + stapt) % 2, met: i % 4 === 3 ? 'geweer' : 'trom', kleur: '#070a16' }), { x, y: y + 12 - 7 * Math.abs(Math.sin(u * 11.3 + i * 0.4)), s: 0.74 }); });
  const ruggen = [1, 0, 3].map((id, n) => g(P.rug({ i: id, hoed: 'pet', rand: '#7f98cc', kijk: [0.4, 0, -0.4][n] }), { x: 480 + n * 480, y: 1150 + 520 * k, s: 1.05 })).join('').replace(/#6d2434/g, '#2f6148');
  return cam(D2.decorHmond({ moment: 'donker', rug: MAAN + soldaten }).achter, lerp(1.3, 1.55, k), 960 + 20 * u, lerp(560, 165, k)) + ruggen;
}
function duwen(t) { // een goederenwagon als kurk
  const u = t - M.duw, b = decor('donker'), dist = 250 * u, wx = 1010 - dist, s = 0.88, ss = 0.52, wand = 250, rand = wx + 282 * s, A = Q.MAAT.gewoon, wenk = Math.sin(t * 8), gx = 720 - 90 * u, lamp = [A.sx + 90, A.sy + 40 + 30 * wenk];
  const man = [1, 0, 6, 5].map((id, n) => g(tint(Q.ramseyMan(id, { houding: 'duw', draai: -0.8, wand, fase: dist / (233 * ss * (maat('ramsey', id).H / 430)) + n * 0.23, kop: { look: -0.8, brow: 1, knijp: 0.6, mond: -0.8, open: n % 2 ? 0.3 : 0 } }), NACHT, 0.16), { x: rand + wand * ss + n * 78, y: 906 + (n % 2) * 16, s: ss })).reverse().join('');
  const gids = licht(gx + lamp[0] * 0.55, 1010 + (lamp[1] + 80) * 0.55, 330, 0.9) + g(tint(Q.ramseyMan(3, { l: [-A.sx - 110, A.sy - 110 + 60 * wenk], handL: 'open', r: lamp, handR: 'greep', vastR: g(Q.lantaarn(), { r: -8 * wenk }), draai: 0.3, kop: { look: 0.9, open: 0.6, brow: 0.6 } }), NACHT, 0.08), { x: gx, y: 1012 - 8 * Math.abs(wenk), s: 0.55 });
  const w = b.achter + b.spoor + licht(wx + 60, 760, 560, 0.35) + g(tint(V2.goederenwagon({ rij: -dist / s }), NACHT, 0.2), { x: wx, y: 905, s }) + b.mond + b.rots + b.voor + man + gids;
  return cam(w, 1.22, lerp(900, 760, prog(u, 0, 1.7)), 670, { dy: Math.sin(t * 24) * 1.5 });
}
function kurk(t) { // plop
  const klaar = t > M.plop + 0.12, veeg = Math.sin(t * 22) * 26, A = Q.MAAT.breed, vast = sl(t, [[M.kurk, 1.02], [M.plop, 1.06], [M.plop + 0.07, 1.2, 'snel'], [M.plop + 0.2, 1.17]]), wip = t > M.plop ? 3 * Math.exp(-(t - M.plop) * 7) * Math.sin((t - M.plop) * 40) : 0;
  const d = D2.decorHmond({ moment: 'donker', inhoud: g(tint(V2.wagonAchter(), NACHT, 0.18), { s: vast, r: wip }) }).achter, duwt = (z, f0) => ({ houding: 'duw', draai: z * 0.8, wand: 260, fase: t * 0.8 + f0, kop: { look: z * 0.8, brow: 1, open: 0.4 } });
  const l = g(tint(Q.ramseyMan(1, klaar ? { draai: 0.3, l: [-20, A.sy + 130 + veeg], r: [30, A.sy + 130 - veeg], handL: 'plat', handR: 'plat', kop: { look: 0.6, mond: 0.8, blink: T.knipper(t, 33.25) } } : duwt(1, 0)), NACHT, 0.1), { x: klaar ? 610 : 640, y: 985, s: 0.6 });
  const r = g(tint(Q.ramseyMan(0, klaar ? { ...Q.pose('zij', 'gewoon'), draai: -0.3, kop: { look: -0.6, mond: 0.8 } } : duwt(-1, 0.4)), NACHT, 0.1), { x: klaar ? 1310 : 1280, y: 985, s: 0.6 });
  const stof = [-1, 1].map((q) => g(V.stofwolk(prog(t, M.plop, M.plop + 0.6), { richting: q < 0 ? -150 : -30, kleur: '#6a7494' }), { x: 960 + q * 190, y: 600, s: 0.8 })).join('');
  return cam(d + licht(960, 760, 560, 0.55) + stof + l + r, sl(t, [[M.kurk, 1.2], [M.plop, 1.3], [M.brug, 1.36]]), 960, 640, stoot(t, M.plop, 10));
}
const PLANKEN = 14;
export const TREK = Array.from({ length: PLANKEN }, (_, i) => M.brug + 0.12 + i * 0.105);
function brug(t) { // plank voor plank, en eentje zit aan de verkeerde kant
  const j = D2.decorJ({ moment: 'nacht', t }), BX = 900, BY = 520, L = 1320, n = Math.round(L / 60), weg = TREK.filter((q) => t > q).length, xi = (i) => BX - L / 2 + (n - 1 - i) * 60 + 28, ss = 0.42, bezig = t < M.brug + 1.6, front = lerp(xi(0), xi(PLANKEN - 1), prog(t, M.brug, TREK.at(-1))) - 60;
  const planken = TREK.map((q, i) => { const u = t - q; if (u < 0 || u > 1.1) return ''; const y = BY + 6 - 420 * u + 1100 * u * u; return y > 760 ? ell(xi(i) + 60, 770, 40 * u + 16, 9, '#7fa0c8') : g(tint(V2.plank({ L: 180 }), NACHT, 0.15), { x: xi(i) + 90 * u, y, r: 420 * u + i * 30, s: 0.55 }); }).join('');
  const ruk = Math.abs(Math.sin((t - M.brug) * 15)), kijkt = { look: 0.9, wide: 0.7, brow: -0.8, open: 0.3, blink: T.knipper(t, 35.35) };
  const slopers = g(tint(Q.ramseyMan(0, bezig ? { houding: 'trek', draai: 0.8, fase: -(t - M.brug) * 1.6, l: [250, -560 - 60 * ruk], r: [220, -600 - 60 * ruk], kop: { brow: 1, look: 0.8 } } : { draai: 0.4, r: [130, -880], handR: 'plat', kop: kijkt }), NACHT, 0.08), { x: front - 120, y: BY - 2, s: ss }) + g(tint(Q.ramseyMan(1, bezig ? { houding: 'buk', draai: 0.8, leun: -16 * ruk, l: [150, -90 - 190 * ruk], r: [190, -100 - 190 * ruk], handL: 'greep', handR: 'greep', kop: { brow: 1, lookY: 1 } } : { ...Q.pose('zij', 'breed'), draai: 0.4, kop: kijkt }), NACHT, 0.08), { x: front, y: BY - 2, s: ss });
  // de man aan de overkant, met de laatste plank in zijn handen
  const X = 1575, merkt = sl(t, [[34.75, 0], [34.95, 1, 'snel']]), A = Q.MAAT.dik, sch = sl(t, [[35.1, 0], [35.3, 1, 'veer']]);
  const eiland = p([[X - 110, BY + 14], [X + 700, BY + 14], [X + 700, 1200], [X - 60, 1200], [X - 40, 800], [X - 90, 640]], '#141d34', 7) + f([[X - 104, BY + 18], [X + 700, BY + 18], [X + 700, BY + 44], [X - 98, BY + 44]], '#22304e');
  const oever = p([[-300, BY + 14], [250, BY + 14], [230, 660], [190, 820], [210, 1200], [-300, 1200]], '#141d34', 7) + f([[-300, BY + 18], [244, BY + 18], [240, BY + 44], [-300, BY + 44]], '#22304e');
  const man = g(tint(Q.ramseyMan(4, { draai: lerp(0.4, -0.45, merkt), l: mix([-60, -430], [-A.sx - 110, A.sy + 90], sch), r: mix([60, -440], [A.sx + 60, A.sy + 160], sch), handL: sch > 0.4 ? 'open' : 'greep', handR: 'greep', vastR: g(V2.plank({ L: 230 }), { x: lerp(-50, 0, sch), r: 6 + 70 * sch }), ky: 12 * sch, kop: { look: lerp(0.8, -0.95, merkt), wide: merkt, brow: -merkt, liftL: sch, liftR: sch, mond: lerp(0.8, -0.8, merkt), blink: T.knipper(t, 34.3, 35.0) } }), NACHT, 0.05), { x: X + 40, y: BY + 14, s: 0.44 });
  const w = j.achter + j.water + g(tint(V2.houtenbrug({ L, weg: weg / n + 0.001, h: 330 }), NACHT, 0.25), { x: BX, y: BY }) + oever + eiland + licht(front, 400, 330, 0.5) + licht(X + 40, 400, 300, 0.45) + planken + slopers + man;
  return cam(w, sl(t, [[M.brug, 1.16], [34.7, 1.1], [35.0, 1.3], [M.gras, 1.36]]), sl(t, [[M.brug, 1010], [34.6, 960], [35.0, 1290], [M.gras, 1300]]), sl(t, [[M.brug, 500], [34.7, 520], [35.0, 470]]));
}

// ==================== Scène 54: wat er gewonnen is ====================
const mistlaag = (t, y0, n = 4, op = 0.3) => reeks(n, (i) => { const X = ((i * 700 + t * 40) % 3000) - 500, y = y0 + i * 62; return f([[X - 460, y], [X - 200, y - 30], [X + 180, y - 22], [X + 500, y + 4], [X + 120, y + 28], [X - 280, y + 24]], '#f0ece0', op); });
function gras(t) { // wat er in het gras is blijven liggen
  const k = smooth(prog(t, M.gras, M.vinger)), d = decor('grauw');
  const s = cam(d.achter + d.spoor + wrak(), 1.35, 1010, 560) + p([[-900, 760], [2900, 760], [2900, 1500], [-900, 1500]], '#7c8672', 6) + reeks(40, (i) => { const x = -700 + rnd(i * 9) * 3400, y = 800 + rnd(i * 4) * 330, h = 22 + rnd(i) * 34; return f([[x - 20, y], [x - 12, y - h * 0.8], [x - 4, y - 5], [x + 2, y - h], [x + 7, y - 4], [x + 20, y - h * 0.7], [x + 22, y]], '#59645a'); });
  const weg = easeIn(prog(t, 36.3, 36.75)), vogel = g(p([[-22, -22], [-52, -34], [-24, -12]], '#3c302e', 4) + ell(0, -18, 26, 17, '#5a4a44', 5) + ell(22, -36, 13, 12, '#5a4a44', 5) + p([[33, -38], [48, -34 + 3 * Math.sin(t * 20)], [33, -31]], '#e0a040', 3) + (weg > 0 ? p([[-10, -26], [-30, -26 - 50 * Math.sin(t * 40)], [12, -26]], '#3c302e', 4) : line([[-4, -2], [-4, 6]], 4) + line([[6, -2], [6, 6]], 4)) + ell(25, -39, 3, 3, INK), { x: 1240 + 260 * weg, y: 768 - 12 * Math.abs(Math.sin(t * 7)) - 560 * weg, s: 1.5 });
  return cam(s + g(SOK, { x: 330, y: 850, r: 78, s: 1.5 }) + g(V2.koplampStuk(), { x: 640, y: 850, s: 1.7 }) + g(V2.petje(), { x: 1240, y: 890, s: 1.6, r: -6 }) + vogel + g(SOK, { x: 1560, y: 900, r: -70, s: 1.5 }) + g(SOK, { x: 1960, y: 830, r: 62, s: 1.4 }) + mistlaag(t, 740), 1.12, lerp(800, 1160, k), 620);
}
const DOEK = '#f4ead2', VERBAND = p([[-15, 6], [15, 6], [18, -58], [0, -76], [-18, -58]], DOEK, 5) + line([[-16, -14], [16, -22]], 4) + line([[-17, -34], [17, -42]], 4) + p([[0, 2], [-30, -12], [-26, 14]], DOEK, 4) + p([[0, 2], [30, -12], [26, 14]], DOEK, 4);
function verband(t) { // één vinger, en alles
  const d = decor('grauw'), S = 0.95, Y = 1240, wijs = sl(t, [[M.alles - 0.1, 0], [M.alles + 0.18, 1, 'snel']]), A = Q.MAAT.gewoon, B = Q.MAAT.breed, toon = bult(t, 37.1, 37.5) + bult(t, 37.6, 38.0), zwaai = sl(t, [[39.15, 0], [39.4, 1, 'snel']]), wieg = Math.sin(t * 2.2);
  const vm = g(Q.vingerMan({ draai: 0.45 * wijs, adem: Math.sin(t * 2), r: mix([170, -800 - 70 * toon], [A.sx + 270, A.sy - 10], wijs), vastR: g(VERBAND, { r: 84 * wijs, s: 1.15 }), kop: { brow: lerp(-1, 0.2, wijs), mond: -1, look: lerp(0.7, 1, wijs), lookY: -0.3 * (1 - wijs), liftL: wijs, blink: T.knipper(t, 37.05, 38.2, 39.6) } }), { x: 560, y: Y, s: S });
  const va = g(Q.verbandMan({ draai: -0.25, kr: 4 * wieg, leun: 2.5 * wieg, r: mix([B.sx + 24, B.sy + 300], [B.sx + 90 + 36 * Math.sin(t * 13), B.sy - 240], zwaai), handR: zwaai > 0.3 ? 'open' : 'rust', kop: { lid: 0.3, look: t < 39.0 ? -0.8 : 0, liftL: zwaai, liftR: zwaai, blink: T.knipper(t, 38.75, 39.9) } }), { x: 1400, y: Y, s: S });
  return cam(d.achter + d.spoor + wrak(), 1.45, 1000, 640) + cam(vm + va, sl(t, [[M.vinger, 1.32], [M.alles - 0.05, 1.36], [M.alles + 0.45, 1.12], [M.tel, 1.18]]), sl(t, [[M.vinger, 470], [M.alles - 0.05, 485], [M.alles + 0.45, 1000], [M.tel, 1040]]), sl(t, [[M.vinger, 500], [M.alles, 500], [M.alles + 0.45, 540]])) + mistlaag(t, 790, 3, 0.22);
}
// De teller van hoofdstuk 12 met zijn lei, nu leeg aan beide kanten
const LEI = p([[-104, -78], [104, -78], [104, 78], [-104, 78]], '#a8683a', 7) + p([[-88, -62], [88, -62], [88, 62], [-88, 62]], '#26343a', 5) + f([[-70, -50], [-30, -50], [-74, 30]], '#3a4c54');
function telling(t) { // iedereen steekt zijn hand op, en de lei blijft leeg
  const d = decor('grauw'), nu = M.hand.filter((q) => t > q).length, sx = Math.max(0.06, Math.abs(Math.cos(prog(t, M.om, M.om + 0.24) * Math.PI))), na = t > M.om + 0.3, B = Q.MAAT.breed, wacht = t > 41.6 && t < M.hand[4];
  const rij = [[5, 860], [3, 1060], [4, 1260], [2, 1460], [9, 1690]].map(([id, x], i) => { const k = sl(t, [[M.hand[i], 0], [M.hand[i] + 0.16, 1, 'veer']]), plek = { x, y: 1090 + (i % 2) * 14, s: 0.72 };
    if (id === 9) return g(Q.verbandMan({ draai: -0.2, leun: 2 * Math.sin(t * 3), r: mix([B.sx + 24, B.sy + 300], [B.sx + 30, B.sy - 285 + 12 * Math.sin(t * 9)], k), handR: k > 0.3 ? 'plat' : 'rust', kop: { look: wacht ? 0.9 : -0.6, wide: wacht ? 1 : 0, lid: wacht ? 0 : 0.3, blink: T.knipper(t, 41.75) } }), plek);
    return g(Q.ramseyMan(id, { ...Q.pose('stem', BR[id], { k }), draai: -0.3, adem: Math.sin(t * 2 + i), kop: { look: wacht ? 0.9 : -0.8, mond: 0.4, open: 0.5 * bult(t, M.hand[i], M.hand[i] + 0.3), blink: T.knipper(t, M.hand[i] - 0.1, 42.3 + i * 0.05) } }), plek); }).join('');
  const tik = Math.max(...M.hand.map((q) => bult(t, q - 0.05, q + 0.2))), leest = t > M.om - 0.15 && !na;
  const man = g(Q.man({ bouw: 'smal', dracht: 'hemd', over: 'vest', vest: 'oker', broek: 'bruin', hoed: 'slap', haar: 'grijs', snor: 'streep', huid: 'licht', draai: na ? 0 : 0.45, l: [-60, -545], handL: 'greep', vastL: g(LEI, { x: 26, y: -66, r: -5, s: 1.25, sx }), voorL: true, r: na ? [200, -560] : [235, -800 - 40 * tik], handR: na ? 'open' : 'wijs', ky: na ? 12 : 0, adem: Math.sin(t * 2), kop: { look: na ? 0 : leest ? -0.3 : clamp(0.5 + nu * 0.12), lookY: leest ? 1 : 0, liftL: na ? 1 : 0, liftR: na ? 1 : 0, open: na ? 0 : tik * 0.4, mond: 0.3, blink: T.knipper(t, 40.6, 42.35, 42.85) } }), { x: 400, y: 1240, s: 0.95 });
  return cam(d.achter + d.spoor + wrak(), 1.3, 1060, 640) + cam(rij + man, sl(t, [[M.tel, 1.0], [M.om, 1.03], [M.vlag, 1.06]]), sl(t, [[M.tel, 975], [M.om, 975], [M.vlag, 985]]), 555) + mistlaag(t, 800, 3, 0.2);
}
const WAGON = g(V2.wagonAchter(), { s: 1.17 }), GRAUW = D2.decorHmond({ moment: 'grauw', inhoud: WAGON }).achter;
function vlag(t) { // trots op de vastgelopen wagon
  const k = sl(t, [[M.vlag, 0], [M.plant - 0.12, 0.25], [M.plant, 1, 'snel']]), vy = lerp(640, 786, k), ju = t > M.plant + 0.12, trots = t > 44.0, px = 975, s = 0.62, X = 830, Y = 985, A = Q.MAAT.breed, tril = t > M.plant ? 6 * Math.exp(-(t - M.plant) * 6) * Math.sin((t - M.plant) * 38) : 0;
  const planter = g(Q.ramseyMan(1, { draai: ju ? 0.2 : 0.5, r: trots ? [A.sx + 20, A.sy + 210] : [(px - X) / s, (vy - 150 - Y) / s], handR: 'greep', ...(trots ? { buigR: -1 } : {}), l: [-A.sx - 10, A.sy + 200], handL: 'greep', buigL: 1, leun: ju ? -5 * smooth(prog(t, 44.0, 44.3)) : 4, kop: { look: ju ? 0 : 0.9, lookY: ju ? -0.4 : 0, brow: ju ? 0 : 1, mond: ju ? 1 : -0.3, blink: T.knipper(t, 43.4, 44.3) } }), { x: X, y: Y, s });
  const volk = [[0, 330, 1], [4, 560, 1], [3, 1290, -1], [2, 1470, -1], [6, 1660, -1]].map(([id, x, z], i) => { const a = M.plant + 0.08 + i * 0.05, j = t > a, q = j ? Q.pose('juich', BR[id], { k: prog(t, a, a + 0.12) }) : {}; return g(Q.ramseyMan(id, { ...q, draai: z * 0.35, kop: { look: z * 0.8, ...(q.kop ?? {}), blink: T.knipper(t, 43.3 + i * 0.06) } }), { x, y: 1000 - (j ? 34 * Math.abs(Math.sin((t - a) * 8)) : 0), s: 0.6 }); }).join('');
  const pet = [420, 1380, 1620].map((x, i) => { const u = t - M.plant - 0.15 - i * 0.07; return u < 0 ? '' : g(V2.petje(), { x: x + 40 * u, y: 420 - 620 * u + 640 * u * u, r: 420 * u, s: 0.6 }); }).join('');
  return cam(GRAUW + g(V2.vlag({ t }), { x: px, y: vy, s: 1.1, r: tril }) + volk + planter + pet + mistlaag(t, 830, 3, 0.22), sl(t, [[M.vlag, 1.35], [M.plant, 1.28], [44.0, 1.0]]), 960, sl(t, [[M.vlag, 640], [M.plant, 630], [44.0, 540]]), stoot(t, M.plant, 9));
}
// Achteruit langs het spoor, alles op echte diepte: Z = afstand tot de camera, en Z = 1 is de plek uit vlag()
const HZ = 560, gy = (Z) => HZ + 300 / Z, G54 = { bed: '#5c5654', h: '#6d7a70', hS: '#4d5a58', gras: '#59645a', paal: '#4a5654' };
// De heuvel met tunnelmond uit decorHmond, zonder lucht en rails, met een voet op de grond
const HEUVEL2 = (() => {
  const kaal = D2.decorHmond({ moment: 'grauw' }).achter, i0 = kaal.lastIndexOf('<', kaal.indexOf(`fill="${G54.h}"`)), i1 = kaal.lastIndexOf('<', kaal.indexOf(`fill="${G54.bed}"`));
  if (i0 < 0 || i1 <= i0) throw new Error('heuvel niet gevonden in decorHmond');
  return `<clipPath id="h14heuvel"><polygon points="-500,-200 2420,-200 2420,860 -500,860"/></clipPath><g clip-path="url(#h14heuvel)">${kaal.slice(i0, i1)}</g>` + f([[-498, 560], [-498, 860], [-900, 860]], G54.h) + f([[2418, 560], [2418, 860], [2820, 860]], G54.hS) + line([[-900, 860], [-500, 560]], 8) + line([[2420, 560], [2820, 860]], 8);
})();
const LUCHT = (() => { const a = D2.decorHeinde({ moment: 'grauw', palen: false }).achter; return a.slice(0, a.lastIndexOf('<', a.indexOf(`fill="${G54.bed}"`))); })();
const afstand = (t) => 1 + 1.25 * Math.max(0, t - M.achteruit - 0.2);
function achteruit(t) { // steeds verder weg, tot er alleen nog rails zijn
  const Z = afstand(t), q = 1 / Z, klein = { x: 960 * (1 - q), y: HZ * (1 - q), s: q }, a = gy(Z) - HZ;
  let s = LUCHT + f([[956, HZ], [964, HZ], [1660, 1300], [260, 1300]], G54.bed) + g(HEUVEL2, klein) + f([[960 - 230 * q, gy(Z)], [960 + 230 * q, gy(Z)], [1660, 1300], [260, 1300]], G54.bed);
  const dw = 0.17; for (let n = 1; n <= Math.floor((Z - 0.4) / dw); n++) { const zz = Z - n * dw, y = gy(zz); if (y > 1200) break; const w = 220 / zz, y2 = y + 16 / zz; s += p([[960 - w, y], [960 + w, y], [960 + w * 1.03, y2], [960 - w * 1.03, y2]], '#5e3a26', Math.min(6, 0.3 + 2.4 / zz)); }
  s += [-1, 1].map((z) => { const x0 = 960 + z * a * 0.5, x1 = 960 + z * 370, y0 = HZ + a; return f([[x0 - 5 * q, y0], [x0 + 5 * q, y0], [x1 + 17, 1300], [x1 - 17, 1300]], INK) + f([[x0 - 2.5 * q, y0], [x0 + 2.5 * q, y0], [x1 + 9, 1300], [x1 - 10, 1300]], '#c4ccd4'); }).join('');
  s += g(g(WAGON, { x: 960, y: 850 }) + g(V2.vlag({ t }), { x: 975, y: 786, s: 1.1 }), klein);
  const L = []; // alles langs de lijn, van ver naar dichtbij
  for (let n = 0; n < 90; n++) { const zz = Z - 0.1 - n * 0.12; if (zz < 0.42) break; const X = 960 + (n % 2 ? 1 : -1) * (330 + rnd(n * 3) * 800) / zz, h = 26 / zz, y = gy(zz); if (X > -200 && X < 2120) L.push([zz, f([[X - h * 0.7, y], [X - h * 0.3, y - h], [X, y - h * 0.3], [X + h * 0.4, y - h * 1.2], [X + h * 0.7, y]], G54.gras)]); }
  for (let n = 0; n < 7; n++) { const zz = Z - 0.5 - n * 1.5; if (zz > 0.5) L.push([zz, g(D2.telegraafpaal(G54.paal), { x: 960 + 640 / zz, y: gy(zz), s: 1.3 / zz })]); }
  // het volk juicht nog even, kijkt dan langs het lege spoor en laat de armen zakken
  [[0, -500, 0.32], [4, -365, 0.24], [1, -215, 0.3], [3, 265, 0.26], [2, 400, 0.34], [6, 535, 0.28]].forEach(([id, dx, w], i) => { const zz = Z - w, b = 45.7 + i * 0.13, j = 1 - prog(t, b, b + 0.25), sch = i === 2 || i === 4 ? sl(t, [[46.6, 0], [46.8, 1, 'veer'], [47.5, 1], [47.7, 0]]) : 0, h = j > 0 ? Q.pose('juich', BR[id], { k: j, t }) : sch > 0 ? Q.pose('schouders', BR[id], { k: sch }) : {};
    L.push([zz, g(Q.ramseyMan(id, { ...h, draai: dx < 0 ? 0.2 : -0.2, adem: Math.sin(t * 2 + i), kop: { ...(h.kop ?? {}), look: 0, open: 0.7 * j, mond: j > 0 ? 1 : -0.4, brow: j > 0 ? 0 : -0.7, blink: T.knipper(t, 46.2 + i * 0.11, 47.9) } }), { x: 960 + dx / zz * 0.8, y: gy(zz) - (j > 0.5 ? (22 * Math.abs(Math.sin(t * 8 + i))) / zz : 0), s: 0.405 / zz })]); });
  // een verloren pet en, helemaal aan het eind, de kikker op de rail
  const pz = Z - 2.6; if (pz > 0.42) L.push([pz, g(V2.petje(), { x: 960 - 330 / pz, y: gy(pz), s: 0.42 / pz })]);
  const kz = Z - (afstand(DUUR) - 1.02); if (kz > 0.42) L.push([kz, g(V2.kikker({ blink: T.knipper(t, 50.9, 51.05, 51.7), keel: Math.max(0, Math.sin((t - 50.6) * 5.5)), kijk: t < 51.3 ? -1 : 0.6 }), { x: 960 + 150 / kz, y: gy(kz) - 6 / kz, s: 0.8 / kz })]);
  s += L.sort((x, y) => y[0] - x[0]).map((x) => x[1]).join('') + mistlaag(t, 590, 4, 0.24);
  return s + reeks(4, (i) => { const x = lerp(2100, -300, prog(t, 46.8 + i * 0.12, 52.6 + i * 0.2)) + i * 70, y = 210 + i * 34 + 10 * Math.sin(t * 2 + i), v = 13 * Math.sin(t * 13 + i); return line([[x - 26, y - v], [x, y], [x + 26, y - v]], 6, '#3c4650'); });
}

const SHOTS = [[M.slag, benen], [M.cabine, slag], [M.golf, cabine], [M.berg, golf], [M.monteur, berg], [M.donker, monteur], [M.kijken, donker], [M.koren, kijken], [M.tak, koren], [M.neus, tak], [M.stil, neus], [M.rug, koren], [M.duw, rug], [M.kurk, duwen], [M.brug, kurk], [M.gras, brug], [M.vinger, gras], [M.tel, verband], [M.vlag, telling], [M.achteruit, vlag], [Infinity, achteruit]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 14, H.titel, { y: 400 }) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
