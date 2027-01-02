// Hoofdstuk 7: TEN PERCENT. Scène 18 = het diner (0 - 25.5), scène 19 = de regel en de eerste barst (25.5 - eind). De tijd begint op 0.
// De lange tafel heeft vaste kaders (TAFEL_KADER). Hoofdstuk 18 gebruikt dezelfde: importeer ze uit dit bestand.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[6];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = { bestek: 5.7 }; // moment dat ook het geluid gebruikt
const S = { zit: 4.15, peper: 5.55, rit: 11.35, geld: 14.35, naam: 17.75, brauw: 20.25, tien: 21.95, regel: 25.5, stempel: 27.25, drie: 30.95, mickey: 32.0, jimmy: 33.1, lijst: 34.5, kopie: 38.7, proost: 40.75, hekel: 42.2, bord: 44.0, barst: 45.8 };

// ==================== De tafel ====================
// Vaste kaders voor de lange tafel (h7 en h18). totaal: beide uiteinden; links: het hoofd van de tafel; rechts: de twee gasten; rit: van links naar rechts langs de tafel
export const TAFEL_KADER = { totaal: { z: 0.82, cx: 985, cy: 560 }, links: { z: 1.45, cx: 250, cy: 500 }, rechts: { z: 1.45, cx: 1700, cy: 500 } };
const X = D2.PLEK_H, KT = TAFEL_KADER, Y = 1010, SC = 0.8, BLAD = -385;
const naar = (svg, k, dz = 0, dx = 0, dy = 0) => cam(svg, k.z + dz, k.cx + dx, k.cy + dy);
// Gast aan de andere kant van de tafel. hand: de onderarmen liggen op het blad; anders geeft P zelf l en r
const gast = (wie, x, q = {}, { b = 60, op = true, dy = 0 } = {}) => { const Z = { houding: 'zit', zitH: 290, benen: false, draai: 0, ...q }; return { wie, x, op, dy, P: { ...Z, ...(op ? Q.H.tafel(wie, Z, BLAD, b) : {}), ...q } }; };
const servetje = (x) => g(p([[-52, 2], [-44, -26], [44, -26], [52, 2]], '#f4ead2', 6) + f([[14, -23], [41, -23], [48, -1], [18, -1]], '#cfc6b4') + p([[-48, -12], [-44, -26], [44, -26], [48, -12]], '#a82434', 4), { x, y: 706 });
// Zelf gedekt, zodat glazen en borden opgepakt kunnen worden. zonder: lijst van wat weg is, bijvoorbeeld 'glas1560'
const dek = (t, zonder = []) => [-240, 300, 700, 1160, 2180].map((x, i) => g(V2.kaars({ t: t + i }), { x, y: 698 })).join('') + [480, 960].map(servetje).join('') +
  [120, 480, 960, 1260, 1560, 1850].map((x) => (zonder.includes(`bord${x}`) ? '' : g(V2.bord(), { x, y: 716, s: 1.1 })) + (zonder.includes(`vork${x}`) ? '' : g(V2.vork(), { x: x - 112, y: 702, s: 0.5, r: 24 })) + (zonder.includes(`glas${x}`) ? '' : g(V2.wijnglas(), { x: x + 110, y: 694, s: 0.95 }))).join('');
// Lagen: muur, lijven, tafel, armen, gedekt, erop
function tafel(t, gasten, { zonder = [], op = '', onder = '', leeg = false } = {}) {
  const d = D2.decorH({ t }), plek = (q) => ({ x: q.x, y: Y + q.dy, s: SC });
  return d.achter + gasten.map((q) => g(q.wie(q.P), plek(q))).join('') + d.tafel + onder + gasten.filter((q) => q.op).map((q) => g(q.wie({ ...q.P, servet: false, tussen: '', deel: 'voor', rand: (600 - Y) / SC }), plek(q))).join('') + (leeg ? '' : dek(t, zonder)) + op;
}
// Het prijskaartje aan Jimmy's mouw, met een dollarteken
const kaartje = (r = 0) => line([[28, -60], [44, -34]], 4, '#f4ead2') + g(V2.prijskaartje({ r }), { x: 44, y: -38, s: 0.78 });
// Zelfde kaartje als zijn hand omhoog is: het hangt dan onder de manchet
const kaartjeOp = (r = 0) => line([[30, 26], [48, 44]], 4, '#f4ead2') + g(V2.prijskaartje({ r }), { x: 48, y: 38, s: 0.95 });
const servetOp = (wie, q, k = 1) => { const m = P.maat(wie, { houding: 'zit', zitH: 290, ...q }), y = m.kin + 8 + (1 - k) * 190, x = m.x; return p([[x - 46, y], [x + 46, y], [x + 78, y + 112], [x + 8, y + 156], [x - 66, y + 118]], '#f4ead2', 6) + f([[x + 14, y + 3], [x + 43, y + 3], [x + 73, y + 110], [x + 12, y + 148]], '#b9ad90') + line([[x - 22, y + 20], [x - 28, y + 100]], 4, '#cfc4a6'); };
const paul = (t, q = {}, o = {}) => gast(Q.castellano, X.castellano, { servet: true, draai: 0.35, adem: Math.sin(t * 1.7), ...q, kop: { look: 0.8, blink: T.knippert(t, 3), ...(q.kop ?? {}) } }, { b: 84, ...o });
const jimmy = (t, q = {}, o = {}) => gast(Q.coonanPak, X.coonan, { draai: -0.3, adem: Math.sin(t * 2.3), vastR: kaartje(Math.sin(t * 2) * 5), ...q, kop: { look: -0.7, blink: T.knippert(t, 1), ...(q.kop ?? {}) } }, { b: 90, ...o });
const mickey = (t, q = {}, o = {}) => gast(Q.featherstonePak, X.featherstone, { draai: -0.3, adem: Math.sin(t * 2), ...q, kop: { look: -0.7, brow: -0.1, blink: T.knippert(t, 6), ...(q.kop ?? {}) } }, { b: 52, ...o });
// Losse arm in de kleur van de eigenaar
const verf = (svg, van, naar2) => svg.split(van[0]).join(naar2[0]).split(van[1]).join(naar2[1]);
const ARM = { paul: [P.STOF.zwart, P.HUID.olijf], jimmy: [P.STOF.grijs, P.HUID.roze], mickey: [P.STOF.bruin, P.HUID.licht] };
const arm = (wie, o, x, y, s = 1.2, r = 0) => g(verf(verf(P.losseArm({ lijn: 0.8, ...o, wie: 'pak' }), P.STOF.marine, ARM[wie][0]), P.HUID.licht, ARM[wie][1]), { x, y, s, r });

// ==================== Scène 18 ====================
function aankomst(t) { // zelfde stand als het slot van h6; Castellano eet al, de twee gasten lopen achter de tafel langs
  const k = smooth(prog(t, 1.5, 3.3)), dx = lerp(1180, 0, k), loopt = k < 1, neer = smooth(prog(t, 3.35, 3.8)), snij = Math.sin(t * 9) * (t < 4 ? 10 : 2);
  const loper = (wie, x, hoog, q) => { const fase = (1180 - dx) / (P.STAP * (hoog / 430) * SC); return loopt ? { wie, x: x + dx, op: false, dy: -40, P: { houding: 'loop', draai: -0.8, fase, benen: false, ...q } } : { wie, x, op: false, dy: lerp(-40, 0, neer), P: { houding: 'zit', zitH: lerp(hoog - 30, 290, neer), benen: false, draai: -0.3, ...q } }; };
  const eter = gast(Q.castellano, X.castellano, { servet: true, draai: 0.2, l: [-70, BLAD - 24 + snij * 0.4], r: [64 + snij, BLAD - 24], handL: 'greep', handR: 'greep', vastL: g(V2.vork(), { r: 200, s: 0.9 }), vastR: g(V2.mes(), { r: 160, s: 0.9 }), kop: { look: t > 2.9 ? 0.9 : 0, lookY: t > 2.9 ? 0 : 1, liftL: t > 2.9 ? 0.8 : 0, blink: T.knipper(t, 2.8) } });
  eter.P = { ...eter.P, l: [-70, BLAD - 24 + snij * 0.4], r: [64 + snij, BLAD - 24] };
  const svg = tafel(t, [eter, loper(Q.coonanPak, X.coonan, 332, { vastR: kaartje(Math.sin(t * 9) * 14), kop: { look: -0.8, mond: 1 } }), loper(Q.featherstonePak, X.featherstone, 450, { kop: { look: t > 3.3 ? -0.6 : 0.5, brow: -0.5, blink: T.knipper(t, 3.5) } })], { zonder: ['vork120'] });
  return cam(svg, sl(t, [[0, 1.18], [1.9, KT.totaal.z]]), sl(t, [[0, 1010], [1.9, KT.totaal.cx]]), sl(t, [[0, 540], [1.9, KT.totaal.cy]]));
}
function gezeten(t) { // de twee gasten: Jimmy glundert, Mickey heeft last van zijn das
  const u = t - S.zit, das = sl(u, [[0.1, 0], [0.35, 1], [1.05, 1], [1.3, 0]]), ruk = Math.sin(u * 22) * 8 * das;
  const m = mickey(t, { r: [lerp(52, 30, das) + ruk, lerp(BLAD - 10, -560, das)], handR: das > 0.3 ? 'greep' : 'plat', kr: das * (4 + ruk * 0.3), kop: { look: -0.2, lookY: 0.4, brow: -0.7, mond: -0.5, blink: T.knipper(u, 0.7) } });
  return naar(tafel(t, [jimmy(t, { kr: -2, kop: { mond: 1, blink: T.knipper(u, 0.3) } }), m]), KT.rechts, u * 0.05);
}
const pepermolen = (k) => p([[-22, 0], [22, 0], [15, -40], [24, -92], [-24, -92], [-15, -40]], KW.hout, 6) + f([[5, -3], [18, -3], [11, -40], [20, -89], [7, -89]], KW.houtS) + g(p([[-26, -94], [26, -94], [20, -128], [-20, -128]], '#8a5436', 6) + f([[6, -97], [22, -97], [17, -125], [6, -125]], '#4f2a20') + ell(0, -138, 11, 11, KW.goud, 5), { x: Math.sin(k) * 5 });
function peper(t) { // bestek neer, de ober maalt peper, en stopt zodra hij één vinger ziet
  const neer = easeIn(prog(t, S.peper, M.bestek)), ving = sl(t, [[8.35, 0], [8.65, 1, 'snel'], [9.55, 1], [9.95, 0]]), komt = easeOut(prog(t, 6.25, 6.7)), weg = easeIn(prog(t, 8.85, 9.4)), maalt = t > 6.8 && t < 8.6, k = maalt ? t * 22 : 0;
  const veeg = sl(t, [[10.05, 0], [10.35, 1], [10.85, 1], [11.15, 0]]), hx = 74 + (maalt ? Math.sin(k) * 3 : 0), hy = 560;
  const q = { kop: { look: t < 6.5 ? 0.8 : t < 9.5 ? -0.3 : 0.9, lookY: t > 6.6 && t < 8.3 ? 1 : 0.1, liftL: ving * 0.8, brow: 0.2, blink: T.knipper(t, 6.45, 8.25, 10.0, 11.0) }, kr: veeg * 3 };
  const a = paul(t, q); a.P.l = [-84, BLAD - 24 * (1 - neer) - 8]; a.P.handL = 'plat';
  a.P.r = [lerp(lerp(112, 196, ving), 50, veeg), lerp(lerp(BLAD - 8 - 24 * (1 - neer), -640, ving), -716, veeg)]; a.P.handR = ving > 0.25 ? 'wijs' : veeg > 0.1 ? 'greep' : 'plat'; a.P.hrR = ving > 0.25 ? -38 : 0; a.P.voorR = veeg > 0.1 || undefined; if (veeg > 0.1) a.P.vastR = p([[-30, -20], [26, -26], [34, 34], [4, 60], [-32, 40]], '#f4ead2', 5);
  const bestek = g(V2.vork(), { x: 92, y: lerp(676, 708, neer), s: 0.75, r: 78 }) + g(V2.mes(), { x: 150, y: lerp(672, 712, neer), s: 0.75, r: 82 });
  const korrels = t > 6.9 && t < 9.0 ? Array.from({ length: 16 }, (_, i) => { const v = ((t * 2.2 + i / 16) % 1), aan = t - v / 2.2 > 6.85 && t - v / 2.2 < 8.58; return aan ? ell(hx + (V.rnd(i * 3) - 0.5) * 30, lerp(hy + 42, 704, v), 2.6, 2.6, INK) : ''; }).join('') : '';
  const ox = lerp(-640, -150, komt) - weg * 560, loopt = (t < 6.68 || t > 8.9), ober = weg < 1 ? { wie: Q.barman, x: ox, op: false, dy: -25, P: { benen: false, houding: loopt ? 'loop' : 'sta', draai: t > 8.95 ? -0.7 : 0.5, fase: Math.abs(ox) / (P.STAP * SC), r: loopt ? [t > 8.95 ? -60 : 150, -560] : [(hx + 150) / SC, (hy + 18 - 985) / SC], l: [-96, -470], handR: 'greep', vastR: g(pepermolen(k), { y: 20, s: 1.3 }), voorR: true, kop: { look: t > 8.6 && t < 8.95 ? 0.9 : 0.5, lookY: maalt ? 0.8 : 0, wide: t > 8.6 && t < 9 ? 1 : 0, lid: 0, brow: t > 8.6 ? -0.9 : 0.1 } } } : null;
  return naar(tafel(t, ober ? [ober, a] : [a], { zonder: ['vork120'], op: bestek + korrels + (maalt || t < 8.9 && t > 6.68 ? g(Q.barman({ ...ober.P, deel: 'voor', rand: -900 }), { x: ober.x, y: Y - 25, s: SC }) : '') }), KT.links, sl(t, [[S.peper, 0], [8.4, 0.1], [8.9, 0.2, 'snel'], [S.rit, 0.26]]), sl(t, [[8.4, 0], [8.9, -60, 'snel']]), sl(t, [[8.4, 0], [8.9, -50, 'snel']]));
}
function rit(t) { // langs de hele tafel, naar het prijskaartje aan zijn mouw
  const k = smooth(prog(t, S.rit, 13.0)), weg = smooth(prog(t, 13.95, 14.2)), zw = Math.sin(t * 7) * 16 * Math.exp(-Math.max(0, t - 12.9) * 0.9);
  const j = jimmy(t, { vastR: kaartjeOp(zw), kop: { look: sl(t, [[13.6, -0.7], [13.75, 0.3, 'snel']]), lookY: t > 13.65 ? 1 : 0, mond: 0.9 - prog(t, 13.65, 13.8) * 1.1, blink: T.knipper(t, 13.58) } });
  j.P.hrR = 0; j.P.r = [lerp(62 + Math.sin(t * 7) * 5 * (1 - weg), 150, weg), lerp(-570, -240, weg)]; j.P.handR = 'greep'; if (weg > 0.25) j.op = false; if (weg > 0.5) j.P.vastR = '';
  const m = mickey(t, { kop: { look: sl(t, [[12.95, -0.7], [13.1, -0.95, 'snel']]), lookY: t > 13.0 && t < 13.7 ? 1 : 0.1, wide: t > 13.0 && t < 13.5 ? 0.3 : 0, liftL: 0.9 * prog(t, 13.1, 13.25), brow: -0.2, blink: T.knipper(t, 13.0, 14.1) } });
  return cam(tafel(t, [paul(t), j, m], { zonder: ['glas1560'] }), sl(t, [[S.rit, 1.45], [12.0, 1.3], [13.15, 2.05]]), lerp(190, 1735, k), sl(t, [[S.rit, 480], [12, 560], [13.15, 520]]));
}
function geld(t) { // het geld glijdt over het hele laken; Jimmy slaat zijn hand erop
  const duw = easeOut(prog(t, 14.4, 14.75)), k = sl(t, [[14.62, 0], [16.15, 1, 'snel']]), x = lerp(360, 1480, k), pak = sl(t, [[16.0, 0], [16.2, 1, 'snel']]), haal = smooth(prog(t, 16.75, 17.25));
  const gx = lerp(x, 1548, haal), a = paul(t, { kop: { lookY: 0.4 } }, { op: true }); a.P.r = [lerp(110, 196, duw), BLAD - 6]; a.P.handR = 'plat'; a.P.hrR = lerp(38, 0, duw);
  const j = jimmy(t, { leun: -4 * pak * (1 - haal), kop: { look: lerp(-0.9, 0, haal), lookY: pak, mond: 0.4 + 0.6 * pak, blink: T.knipper(t, 16.7) } }); j.P.l = [lerp(-102, (gx - X.coonan) / SC - 20, pak), lerp(BLAD - 10 - hob(t, 15.8, 16.2) * 130, BLAD - 64, pak)];
  const m = mickey(t, { kop: { look: -0.9, lookY: 0.7, brow: 0.3, blink: T.knipper(t, 16.9) } });
  const st = g(V2.geldstapel(6), { x: gx, y: 726, s: 0.85 }), hnd = pak > 0.5 ? g(Q.coonanPak({ ...j.P, deel: 'voor', rand: (600 - Y) / SC }), { x: X.coonan, y: Y, s: SC }) : '';
  return cam(tafel(t, [a, j, m], { zonder: ['bord480', 'bord960', 'bord1260', 'bord1560', 'vork1260', 'vork1560'], op: st + hnd }), sl(t, [[S.geld, 1.5], [15.2, 1.35], [16.3, 1.5], [S.naam, 1.6]]), sl(t, [[S.geld, 330], [14.62, 340], [16.25, 1590], [S.naam, 1640]]), sl(t, [[S.geld, 530], [S.naam, 510]]));
}
function naam(t) { // hij kijkt de kunst af: servet in de kraag, handen gevouwen, kin omhoog
  const k = smooth(prog(t, 18.55, 19.05)), pakt = smooth(prog(t, 18.2, 18.5)), klaar = smooth(prog(t, 19.15, 19.45)), q = { draai: -0.3 }, m0 = P.maat(Q.coonanPak, { houding: 'zit', zitH: 290, ...q });
  const j = jimmy(t, { ky: -klaar * 7, kr: klaar * -2, tussen: k > 0.02 ? servetOp(Q.coonanPak, q, k) : '', kop: { look: sl(t, [[18.1, -0.9], [18.25, 0, 'snel'], [19.3, 0], [19.45, -0.9, 'snel']]), lookY: t > 18.2 && t < 19.3 ? 0.8 : 0, mond: lerp(0.5, -0.3, klaar), lid: klaar * 0.35, brow: klaar * 0.2, blink: T.knipper(t, 18.15, 19.4) } });
  const hy = lerp(BLAD - 10, m0.kin + 60, k), open = pakt * (1 - klaar); j.P.l = [lerp(-102, -72, open), lerp(BLAD - 10, hy, open)]; j.P.r = [lerp(78, 60, open), lerp(BLAD - 10, hy, open)]; if (open > 0.2) { j.P.handL = j.P.handR = 'greep'; }
  const m = mickey(t, { kr: -3 * prog(t, 19.5, 19.8), kop: { look: sl(t, [[18.5, -0.6], [18.7, -0.95, 'snel']]), liftL: prog(t, 19.5, 19.65), brow: 0.2, mond: -0.6, blink: T.knipper(t, 18.6, 19.55) } });
  return naar(tafel(t, [j, m]), KT.rechts, (t - S.naam) * 0.07, -(t - S.naam) * 14);
}
function brauw(t) { // het origineel: één wenkbrauw, daarna een klein knikje
  const op = sl(t, [[20.5, 0], [20.95, 1]]), knik = hob(t, 21.25, 21.65);
  return naar(tafel(t, [paul(t, { ky: knik * 12, kr: knik * 2, kop: { look: 0.9, liftR: op, liftL: op * 0.2, lid: 0.35 - op * 0.15, blink: T.knipper(t, 20.4, 21.3), mond: -0.2 } })], { zonder: ['vork120'] }), KT.links, 0.45 + (t - S.brauw) * 0.08, -60, -50);
}
function tien(t) { // tien bundeltjes op een rij; een vork uit de verte neemt er één
  const x0 = 1290, st = 82, steek = easeOut(prog(t, 22.35, 22.85)), weg = smooth(prog(t, 23.05, 23.95)), vx = lerp(lerp(560, x0 - 50, steek), 300, weg), oog = lerp(-0.2, -0.95, weg);
  const rij = Array.from({ length: 10 }, (_, i) => { const er = easeOut(prog(t, S.tien - 0.1 + i * 0.03, S.tien + 0.06 + i * 0.03)), x = i === 0 && weg > 0 ? vx + 50 : x0 + i * st; return g(V2.geldstapel(7), { x, y: 722 - (i === 0 ? hob(t, 23.0, 23.3) * 10 : 0), s: 0.4 * er }); }).join('');
  const q = { draai: -0.3 }, kijk = sl(t, [[24.1, 0], [24.3, 1, 'snel']]), haal = hob(t, 24.5, 25.2);
  const j = jimmy(t, { tussen: servetOp(Q.coonanPak, q), ky: -haal * 12, kr: haal * 4, kop: { look: lerp(oog, 0.9, kijk), lookY: lerp(0.9, 0, kijk), mond: lerp(0.2, 1, prog(t, 24.2, 24.4)), liftL: kijk * 0.8, liftR: kijk * 0.8, blink: T.knipper(t, 22.9, 24.15) } }, { op: false });
  j.P.l = [-120, -250]; j.P.r = [120, -250];
  const m = mickey(t, { kop: { look: lerp(oog, -0.95, kijk), lookY: lerp(0.9, 0, kijk), brow: 0.4 + kijk * 0.5, mond: -0.7, blink: T.knipper(t, 23.1, 24.6) } }, { op: false }); m.P.l = [-90, -250]; m.P.r = [90, -250];
  const vork = weg < 1 && steek > 0 ? g(V2.vork(), { x: vx, y: 708, s: 1.15, r: 84 }) + arm('paul', { van: 184, hand: 'greep', knik: -1 }, vx - 46, 712, 1.25) : '';
  return cam(tafel(t, [j, m], { leeg: true, op: rij + vork }), 1.72 + (t - S.tien) * 0.03, 1665, 535);
}

// ==================== Scène 19 ====================
const STEMPEL = (x, y = 722, s = 0.8, r = 0) => g(f(V.veelhoek(8, 0, 152, 16, 0, 12), '#8d8474', 0.5) + V2.stempel(), { x, y, s, r });
// Alleen de voet van de stempel, over de hand heen: de hand houdt het handvat vast, de tekst blijft leesbaar
const VOET = (x, y, s) => g(V2.stempel().replace(/^(<polygon[^>]*\/>){2}/, ''), { x, y, s });
function regel(t) { // nog één ding: vinger omhoog, en dan komt de stempel onder de tafel vandaan
  const v = sl(t, [[25.6, 0], [25.9, 1, 'snel'], [26.35, 1], [26.6, 0]]), on = easeOut(prog(t, 26.55, 26.8)), neer = smooth(prog(t, 26.85, 27.1)), x = lerp(262, 300, on), y = sl(t, [[26.55, 1010], [26.82, 640, 'snel'], [27.08, 722]]);
  const a = paul(t, { kop: { look: 0.9, liftR: v * 0.7, blink: T.knipper(t, 25.75, 26.6) }, ky: neer * 5 }); a.P.r = t < 26.58 ? [lerp(112, 196, v), lerp(BLAD - 8, -640, v)] : [(x - X.castellano) / SC, (y - 178 - Y) / SC]; a.P.handR = v > 0.25 ? 'wijs' : t < 26.58 ? 'plat' : 'greep'; a.P.hrR = v > 0.25 ? -38 : 0;
  const st = t > 26.58 ? STEMPEL(x, y) + g(Q.castellano({ ...a.P, servet: false, deel: 'voor', rand: -700 }), { x: X.castellano, y: Y, s: SC }) + VOET(x, y, 0.8) : '';
  return naar(tafel(t, [a], { zonder: ['glas120', 'vork120', 'bord120'], op: st }), KT.links, 0.12 + (t - S.regel) * 0.05);
}
function schuift(t) { // de stempel glijdt langzaam langs alle lege stoelen
  const k = smooth(prog(t, 27.45, 30.1)), x = lerp(300, 1704, k), rem = Math.exp(-Math.max(0, t - 30.1) * 9) * Math.sin(Math.max(0, t - 30.1) * 30) * 1.2;
    const j = jimmy(t, { tussen: servetOp(Q.coonanPak, { draai: -0.3 }), kop: { look: lerp(-0.95, 0.7, prog(t, 29.5, 30.1)), lookY: 0.9, mond: 0.5, blink: T.knipper(t, 30.3) } }), m = mickey(t, { kop: { look: lerp(-0.95, -0.7, prog(t, 29.5, 30.1)), lookY: 1, brow: -0.4, blink: T.knipper(t, 30.2) } });
  const a = paul(t, { kop: { look: 0.9, lookY: 0.3, blink: T.knipper(t, 27.7) } }); a.P.r = [Math.max(76, Math.min(200, (x - 242) / SC)), BLAD - 20]; a.P.hrR = 0;
  return cam(tafel(t, [a, j, m], { zonder: ['glas120', 'bord120', 'vork120', ...[480, 960, 1260, 1560, 1850].flatMap((q) => [`bord${q}`, `vork${q}`])], op: STEMPEL(x, 728, 0.8 + 0.14 * k, rem) }), sl(t, [[S.stempel, 1.65], [28.5, 1.6], [30.2, 1.95], [S.drie, 2.08]]), sl(t, [[S.stempel, 250], [27.45, 250], [30.1, 1704]]), sl(t, [[S.stempel, 500], [30.1, 520]]));
}
// Gezicht heel dichtbij, met de eetzaal vaag erachter
const gezicht = (wie, q, { x = 960, cx = 960, s = 0.95, y = 800, u = 0, extra = '', servet = '' } = {}) => cam(cam(D2.decorH({ t: u, stoelen: [] }).achter, 2.3, cx, 250) + rect(-200, -200, 2320, 1480, '#1a0a14', 0.5) + g(Q.nahoofd(wie, q) + servet, { x, y, s }) + extra, 1 + u * 0.035, 960, 480);
// Groot servet in de kraag; bedekt bij Jimmy ook de coltrui van het grote hoofd, want hier draagt hij een pak
const DOEK = p([[-236, 30], [236, 30], [300, 400], [-300, 400]], '#f4ead2', 10) + f([[60, 35], [231, 35], [294, 396], [70, 396]], '#b9ad90') + line([[-130, 70], [-160, 380]], 7, '#cfc4a6') + line([[-236, 30], [236, 30]], 10);
function drie(t) { const u = t - S.drie, k = hob(u, 0.35, 0.8); return gezicht('castellano', { look: 0.7, draai: 0.25, ky: k * 22, lid: 0.35 + k * 0.3, liftL: 0, mond: -0.4, blink: T.knipper(u, 0.16) }, { x: 820, cx: 300, u, servet: DOEK }); }
function blikM(t) { const u = t - S.mickey; return gezicht('featherstonePak', { look: sl(u, [[0, -0.5], [0.42, -0.5], [0.56, -1, 'snel']]), lookY: sl(u, [[0, 1], [0.42, 1], [0.56, 0, 'snel']]), draai: sl(u, [[0.4, -0.05], [0.65, -0.4]]), brow: -0.5, liftL: 0.5 * prog(u, 0.5, 0.65), wide: 0.2, lid: 0, mond: -0.5, blink: T.knipper(u, 0.38) }, { x: 1080, cx: 1850, u }); }
function blikJ(t) { const u = t - S.jimmy; return gezicht('coonan', { look: sl(u, [[0, -0.9], [0.7, -0.9], [0.85, 0.9, 'snel']]), draai: -0.2, mond: sl(u, [[0.1, 0.1], [0.55, 1]]), kr: -1.5, blink: T.knipper(u, 0.66) }, { x: 840, cx: 1500, u, servet: DOEK }); }
function lijst(t) { // vier dingen op een rij: servet (naam), geld (lening), vork met één briefje (percentage), stempel (toestemming)
  const d = D2.decorH({ t, stoelen: [1260, 1560, 1850] }), pl = [1240, 1480, 1716, 1990], op = [34.72, 35.25, 35.95, 36.95];
  const val = (i) => { const q = prog(t, op[i], op[i] + 0.22), na = t - op[i] - 0.22; return { er: t > op[i], y: -250 * (1 - easeIn(q)) - (na > 0 ? Math.abs(Math.sin(na * 18)) * 9 * Math.exp(-na * 9) : 0) }; };
  const ding = [() => g(p([[-58, 0], [-34, -96], [0, -128], [34, -96], [58, 0]], '#f4ead2', 7) + f([[6, -116], [31, -94], [53, -4], [14, -4]], '#b9ad90') + p([[-50, -30], [-45, -52], [45, -52], [50, -30]], '#a82434', 5), { s: 1.05 }), () => g(V2.geldstapel(7), { s: 0.95 }), () => g(V2.bord(), { s: 1.35, y: 4 }) + g(V2.biljet(), { x: 2, y: -46, s: 0.62, r: -8 }) + g(V2.vork(), { x: 76, y: -66, s: 0.95, r: -58 }), () => STEMPEL(0, 0, 0.92)];
  const svg = d.achter + d.tafel + [1130, 2140].map((x, i) => g(V2.kaars({ t: t + i }), { x, y: 698 })).join('') + ding.map((m, i) => { const v = val(i); return v.er ? f(V.veelhoek(pl[i] + 8, 724, 74, 14, 0, 8), '#8d8474', 0.45) + g(m(), { x: pl[i], y: 722 + v.y }) : ''; }).join('');
  return cam(svg, sl(t, [[S.lijst, 1.85], [S.kopie, 1.6]]), sl(t, [[S.lijst, 1420], [35.3, 1440], [36.2, 1560], [37.1, 1640], [S.kopie, 1650]]), sl(t, [[S.lijst, 590], [S.kopie, 560]]));
}
const GLAS = (r = 0) => g(V2.wijnglas(), { y: 34, s: 1.0, r });
function kopie(t) { // het hele kader: twee keer precies dezelfde man, met dezelfde slok op hetzelfde moment
  const h = sl(t, [[38.95, 0], [39.35, 1], [39.55, 1], [39.85, 1.35], [40.3, 1.35]]), drink = prog(t, 39.55, 39.85), hef = (a, m, sch) => { a.P.r = [lerp(118, lerp(170, m.x + 30, drink), Math.min(1, h)), lerp(BLAD - 30, lerp(-610, m.mond + 46, drink), Math.min(1, h))]; a.P.handR = 'greep'; a.P.voorR = true; a.P.vastR = GLAS(-drink * 38) + sch; a.P.kr = -drink * 5; };
  const a = paul(t, { kop: { look: 0.6, blink: T.knipper(t, 39.6) } }), j = jimmy(t, { draai: -0.35, tussen: servetOp(Q.coonanPak, { draai: -0.35 }), kop: { look: -0.6, mond: 0.5, blink: T.knipper(t, 39.6) } });
  hef(a, P.maat(Q.castellano, a.P), ''); hef(j, P.maat(Q.coonanPak, j.P), kaartje(Math.sin(t * 8) * 10));
  const m = mickey(t, { kop: { look: sl(t, [[39.5, -0.5], [39.65, -1, 'snel'], [40.2, -1], [40.35, 0.1, 'snel']]), lookY: t > 40.25 ? 0.8 : 0, brow: 0.2, mond: -0.7, blink: T.knipper(t, 39.45, 40.3) } });
  return naar(tafel(t, [a, j, m], { zonder: ['glas120', 'glas1560'] }), KT.totaal, (t - S.kopie) * 0.01);
}
function proost(t) { // dolgelukkig: het prijskaartje hangt in zijn wijn
  const u = t - S.proost, h = sl(u, [[0, 0.2], [0.35, 1, 'snel']]), klok = hob(u, 0.6, 0.95), q = { draai: -0.1 };
  const j = jimmy(t, { ...q, tussen: servetOp(Q.coonanPak, q), ky: -klok * 9, kr: 3, kop: { look: -0.5, mond: 1, liftL: 0.6, liftR: 0.6, blink: T.knipper(u, 0.55) } }); j.P.r = [196, lerp(-420, -640, h) - klok * 14]; j.P.handR = 'greep'; j.P.voorR = true;
  j.P.vastR = '';
  // het glas over de hand heen: het kaartje hangt over de rand, met de onderkant in de wijn
  const gl = g(V2.wijnglas({ vol: 0.6 }) + line([[6, -8], [31, -60], [27, -127], [2, -118]], 3, '#f4ead2') + g(V2.prijskaartje({ r: Math.sin(t * 9) * 5 }), { x: 0, y: -132, s: 0.56 }) + f([[-24, -96], [24, -96], [22, -80], [10, -62], [-10, -62], [-22, -80]], '#8e1f33', 0.72), { x: X.coonan + j.P.r[0] * SC + 6, y: Y + j.P.r[1] * SC + 34, s: 1.35 });
  const m = mickey(t, { kop: { look: -0.9, lookY: 0.2, brow: 0.5, mond: -0.8, blink: T.knipper(u, 0.9) } });
  return cam(tafel(t, [j, m], { zonder: ['glas1560'], op: gl + g(Q.coonanPak({ ...j.P, servet: false, tussen: '', deel: 'voor', rand: -900 }), { x: X.coonan, y: Y, s: SC }) }), 2.05 + u * 0.06, 1670, 470);
}
function hekel(t) { const u = t - S.hekel; return gezicht('featherstonePak', { look: sl(u, [[0.5, -1], [0.66, 0, 'snel']]), lookY: sl(u, [[0.5, 0], [0.66, 1, 'snel']]), draai: sl(u, [[0.5, -0.4], [0.8, 0]]), brow: sl(u, [[0, 0.1], [0.5, 0.9]]), lid: 0.2, knijp: 0.35 * prog(u, 0.2, 0.6), mond: -0.9, kr: sl(u, [[0.9, 0], [1.5, 2.5]]), blink: T.knipper(u, 0.48, 1.3) }, { x: 1010, cx: 1850, u }); }
function bord(t) { // de wijk zelf, met een prijskaartje eraan
  const u = t - S.bord, B = D.BORD_C, d = D.decorC({ t, licht: 'avond', tijd: '1985' }), val = easeIn(prog(u, 0.12, 0.4)), zw = Math.sin(u * 5.2) * 15 * Math.exp(-Math.max(0, u - 0.4) * 0.7), x = B.x + 205, y = B.y + 40;
  const k = line([[x, y - 74], [x, y]], 5, '#f4ead2') + g(line([[0, 0], [0, 30]], 6, '#f4ead2') + g(V2.prijskaartje(), { s: 1.9 }), { x, y: y - 4 - (1 - val) * 330, r: val >= 1 ? zw : 0 });
  const loop = (i, x0, v) => { const x = x0 + v * u, s = 0.38; return g(P.buurt(i, { houding: 'loop', draai: v > 0 ? 0.8 : -0.8, fase: Math.abs(x) / (P.STAP * s * ([430, 440, 460, 490, 440, 360][i] / 430)) }), { x, y: 880, s }); };
  return cam(d.achter + d.bord + loop(1, 950, 110) + loop(3, 1780, -95) + k + d.voor, 1.72 + u * 0.06, B.x - 10, B.y + 110);
}
const scheur = (k) => { const L = [[-74, 3], [-40, -9], [-16, 2], [8, -12], [34, 1], [76, -10]], n = k * 5, i = Math.min(4, Math.floor(n)), pt = [...L.slice(0, i + 1), [lerp(L[i][0], L[i + 1][0], n - i), lerp(L[i][1], L[i + 1][1], n - i)]]; return k > 0 ? line(pt, 6) + (k > 0.5 ? line([[-16, 2], [-4, 13]], 4) + line([[34, 1], [26, 11]], 4) : '') : ''; };
function barst(t) { // Jimmy zet de stempel trots op het bord tussen hen in. Het bord krijgt een barst
  const u = t - S.barst, neer = easeIn(prog(u, 0.25, 0.5)), k = smooth(prog(u, 0.5, 1.25)), los = smooth(prog(u, 0.95, 1.35)), cx = 1705, bx = cx, sy = lerp(645, 712, neer), stx = lerp(1610, bx - 78, neer);
  const weg = smooth(prog(u, 1.7, 2.15)), q = { draai: -0.1 - los * 0.25 };
  const j = jimmy(t, { ...q, tussen: servetOp(Q.coonanPak, q), kop: { look: lerp(0.5, -0.9, los), lookY: lerp(0.7, 0, los), mond: 1, blink: T.knipper(u, 1.0, 2.6) } });
  const gr = [(stx - X.coonan) / SC, (sy - 150 - Y) / SC]; j.P.r = [lerp(gr[0], 100, los), lerp(gr[1], BLAD - 10, los)]; j.P.handR = los < 0.6 ? 'greep' : 'plat'; j.P.voorR = true;
  const m = mickey(t, { draai: lerp(-0.25, 0.45, weg), kx: weg * 14, kop: { look: sl(u, [[0.5, -0.8], [0.7, -0.7], [1.7, -0.7], [1.95, 0.9, 'snel']]), lookY: sl(u, [[0.4, 0.3], [0.6, 1, 'snel'], [1.7, 1], [1.95, 0.1, 'snel']]), brow: 0.6, mond: -0.9, blink: T.knipper(u, 0.55, 1.72, 3.0) } }); m.x += weg * 46;
  const bordje = g(g(P.dun(V2.bord() + g(scheur(k), { x: 6, y: -6, sy: 0.72, s: 0.62 }), 0.5), { s: 2.7 }), { x: bx, y: 742 });
  const st = STEMPEL(stx, sy + 12, 0.66), jarm = g(Q.coonanPak({ ...j.P, servet: false, tussen: '', deel: 'voor', rand: -720 }), { x: X.coonan, y: Y, s: SC });
  return cam(tafel(t, [j, m], { zonder: ['bord1560', 'bord1850', 'vork1560', 'vork1850', 'glas1560'], op: bordje + st + (los < 1 ? jarm + VOET(stx, sy + 12, 0.66) : '') }), sl(u, [[0, 1.75], [0.6, 1.8], [1.7, 1.95], [3.5, 2.08]]), sl(u, [[1.7, 1705], [3.5, 1735]]), sl(u, [[0, 520], [1.7, 530], [3.5, 535]]));
}

const SHOTS = [[S.zit, aankomst], [S.peper, gezeten], [S.rit, peper], [S.geld, rit], [S.naam, geld], [S.brauw, naam], [S.tien, brauw], [S.regel, tien], [S.stempel, regel], [S.drie, schuift], [S.mickey, drie], [S.jimmy, blikM], [S.lijst, blikJ], [S.kopie, lijst], [S.proost, kopie], [S.hekel, proost], [S.bord, hekel], [S.barst, bord], [Infinity, barst]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
