// Hoofdstuk 17: SISSY. Scène 48 het kantoor van de aanklager (0 - 16.8), 49 de keuken (16.8 - 28.0), 50 het gesprek (28.0 - eind).
// Spanning: lange blikken, de trillende hand boven het kopje, en steeds terug naar de open tas met de draaiende spoelen.
// Bij "five times" en "it was cruel" is er niets te zien dan het lege kopje en haar gezicht. Het rafelige museumkaartje komt uit h9.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[16];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  trots: 3.2, cel: 5.0, schuif: 10.15, blik: 12.35, knop: 13.45, klik: 13.6, tas: 14.5, keuken: 16.8, suiker: 19.95, schenk: 22.3, dag: 24.35, band1: 26.35, ruis1: 26.4,
  hoed: 28.0, kopje: 30.75, gezicht: 33.2, band2: 36.5, op: 38.1, schim: 40.75, uit: 43.02, ruis2: 43.1,
};
// Losse arm in de kleur van de eigenaar
const verf = (svg, van, naar) => svg.split(van[0]).join(naar[0]).split(van[1]).join(naar[1]);
const ARM = { sissy: [P.STOF.petrol, P.HUID.licht], aanklager: [['#5d7590', '#34475d', '#87a0b8'], P.HUID.licht], bokun: [P.STOF.wijn, P.HUID.roze] };
const arm = (wie, o, x, y, s = 2, r = 0) => { const svg = P.losseArm({ lijn: 0.55, ...o, wie: 'pak' }); return g(verf(verf(wie === 'aanklager' ? svg : svg.split('#f2ecdd').join(ARM[wie][0][1]).split('#aba593').join(ARM[wie][0][1]), P.STOF.marine, ARM[wie][0]), P.HUID.licht, ARM[wie][1]), { x, y, s, r }); };

// ==================== Scène 48: het kantoor ====================
const JS = 0.8, JR = (668 - 90 - 1010) / JS, ZIT = { houding: 'zit', zitH: 290 }, SX = 640, AX = 1290;
const inJ = (X, x, y) => [(x - X) / JS, (y - 1010) / JS];
function kantoor(t, { S = {}, A = {}, op = '', voor = '', opA = true }) {
  const d = D2.decorJ({ t }), L = [[P.sissy, SX, { draai: 0.4, ...Q.H.tafel(P.sissy, { ...ZIT, draai: 0.4 }, -412, 46), ...S }], [Q.aanklager, AX, { draai: -0.4, ...Q.H.tafel(Q.aanklager, { ...ZIT, draai: -0.4 }, -412, 70), ...A }]];
  return d.achter + L.map(([w, x, q]) => g(w({ ...ZIT, ...q }), { x, y: 1010, s: JS })).join('') + d.tafel + op + L.slice(0, opA ? 2 : 1).map(([w, x, q]) => g(w({ ...ZIT, ...q, deel: 'voor', rand: JR }), { x, y: 1010, s: JS })).join('') + voor;
}
// De gewonnen zaak: een dichte map met een rode stempel, rechtop in zijn handen
const map = (x, y, s = 1, r = 0) => g(p([[-120, -84], [-40, -84], [-26, -104], [50, -104], [62, -84], [120, -84], [120, 84], [-120, 84]], '#d9b268', 7) + f([[66, -80], [116, -80], [116, 80], [40, 80]], '#a8803c') + g(`<rect x="-92" y="-38" width="184" height="76" fill="#f4ead2" stroke="#a82434" stroke-width="7"/>` + text('GUILTY', 0, 24, 62, { fill: '#a82434', sw: 0, ls: 2 }), { r: -7 }), { x, y, s, r });
// Vingers om de zijkanten van de map, over de map heen
const vingers = (x, y, s, r, links = true, rechts = true) => g([links && -1, rechts && 1].filter(Boolean).map((z) => [0, 1, 2, 3].map((i) => p([[z * 128, -20 + i * 17], [z * 96, -18 + i * 17], [z * 90, -11 + i * 17], [z * 96, -4 + i * 17], [z * 128, -3 + i * 17]], i % 2 ? '#e2b08e' : P.HUID.licht[0], 4)).join('')).join(''), { x, y, s, r });
function probleem(t) { // Hij legt zijn gewonnen zaak netjes recht. Zij wacht
  const recht = Math.sin(t * 7) * 6 * (1 - prog(t, 1.2, 1.8));
  return cam(kantoor(t, {
    S: { kop: { look: 0.85, lid: 0.15, brow: -0.5, blink: T.knippert(t, 2) }, adem: Math.sin(t * 2) },
    A: { l: inJ(AX, 1176 + recht, 620), r: inJ(AX, 1404 + recht, 620), handL: 'greep', handR: 'greep', kop: { look: -0.1, lookY: 0.9, mond: 0.5, blink: T.knipper(t, 2.5) } },
    opA: false, op: map(1290 + recht, 618, 0.95, recht * 0.5) + vingers(1290 + recht, 618, 0.95, recht * 0.5) + g(V2.handtas(), { x: 480, y: 702, s: 0.5 }),
  }), sl(t, [[0, 1.0], [M.trots, 1.14]]), sl(t, [[0, 960], [M.trots, 1000]]), sl(t, [[0, 540], [M.trots, 520]]));
}
function trots(t) { // Hij wipt de map trots op en neer. Dan kijkt hij op, en de trots is weg
  const tik = hob(t, 3.45, 3.68) + hob(t, 3.72, 3.95), zak = smooth(prog(t, 4.35, 4.8)), y = 618 + zak * 34;
  return cam(kantoor(t, {
    S: { kop: { look: 0.9 } },
    A: { l: inJ(AX, 1176, 620 + zak * 40), r: inJ(AX, 1404, 620 + zak * 40), handL: 'greep', handR: 'greep', ky: zak * 6 - tik * 5, kop: { look: sl(t, [[4.2, -0.1], [4.35, -0.95, 'snel']]), lookY: sl(t, [[4.2, 0.9], [4.35, 0, 'snel']]), mond: lerp(0.9, -0.7, zak), brow: -zak * 0.5, liftL: lerp(0.5, 0, zak), liftR: lerp(0.5, 0, zak), blink: T.knipper(t, 4.15) } },
    opA: false, op: map(1290, y - tik * 12, 0.95, -zak * 5) + vingers(1290, y - tik * 12, 0.95, -zak * 5),
  }), 1.9 + (t - M.trots) * 0.05, 1270, 505);
}
// Elke gevangene zegt het, met precies hetzelfde gebaar
const GEV = ['#8fa0ad', '#54636f', '#bccad2'], HEMD = { dracht: 'overhemd', jas: GEV, broek: ['#6f8290', '#3f4d59', '#93a5b1'], hoed: undefined, bril: undefined, das: undefined };
const RIJ = [(q) => P.buurt(0, { ...q, ...HEMD }), (q) => P.buurt(2, { ...q, ...HEMD }), (q) => Q.klant(0, { ...q, ...HEMD }), (q) => Q.featherstoneCel(q), (q) => P.buurt(3, { ...q, ...HEMD }), (q) => P.buurt(5, { ...q, ...HEMD }), (q) => Q.klant(2, { ...q, ...HEMD })];
function cel(t) {
  const u = t - M.cel, terug = smooth(prog(t, 7.75, 8.7)), donker = (k) => (svg, q) => g(k < 1 ? V2.tint(svg, '#1c2533', 0.94 * (1 - k)) : svg, q); // eerst staat alleen Mickey in het licht
  const licht = sl(t, [[8.0, 0], [8.35, 1]]), man = (w, i) => {
    const samen = i === 3 ? sl(t, [[5.35, 0], [5.75, 1], [6.7, 1], [7.0, 0.25], [7.35, 1]]) : sl(t, [[8.55, 0], [8.8, 1, 'snel']]), nee = t > 8.9 ? Math.sin((t - 8.9) * 11) * (1 - prog(t, 9.7, 10.1)) : i === 3 ? Math.sin((t - 5.7) * 9) * hob(t, 5.7, 6.8) : 0;
    return donker(i === 3 ? 1 : licht)(w({ l: [lerp(-112, -158, samen), lerp(-420, -560, samen)], r: [lerp(112, 158, samen), lerp(-420, -560, samen)], handL: samen > 0.4 ? 'open' : 'rust', handR: samen > 0.4 ? 'open' : 'rust', ky: -samen * 4, draai: nee * 0.35, kop: { look: nee * 0.4, brow: -0.9 * samen, mond: -0.5, lid: 0.2, open: 0, blink: T.knippert(t, i * 2 + 1) } }), { x: 960 + (i - 3) * 292, y: 1060, s: 0.82 });
  };
  const muur = rect(-500, -400, 2920, 1400, '#4f6068') + Array.from({ length: 12 }, (_, r) => line([[-500, -360 + r * 120], [2420, -360 + r * 120]], 4, '#435259')).join('') + Array.from({ length: 12 }, (_, r) => Array.from({ length: 13 }, (_, k) => line([[-460 + k * 230 + (r % 2) * 115, -360 + r * 120], [-460 + k * 230 + (r % 2) * 115, -240 + r * 120]], 4, '#435259')).join('')).join('') + rect(-500, 960, 2920, 400, '#333c46') + line([[-500, 960], [2420, 960]], 7) + D.gloed(960, 260, 760, 'koud', 0.5);
  const tralies = Array.from({ length: 22 }, (_, i) => { const x = -571 + i * 146; return p([[x - 9, -400], [x + 9, -400], [x + 9, 1300], [x - 9, 1300]], '#232a34', 5) + line([[x - 3, -400], [x - 3, 1300]], 4, '#5f6e7e'); }).join('') + [150, 905].map((y) => p([[-500, y], [2420, y], [2420, y + 24], [-500, y + 24]], '#232a34', 5)).join('');
  return cam(muur + RIJ.map(man).join('') + tralies, lerp(2.15 + Math.min(u, 2.7) * 0.05, 0.94, terug), 960, lerp(470, 545, terug));
}
function schuift(t) { // De recorder glijdt naar haar toe. Ze deinst terug alsof het een slang is
  const x = lerp(1130, 850, smooth(prog(t, 10.5, 11.5))), weg = sl(t, [[10.7, 0], [11.1, 1, 'snel']]), los = smooth(prog(t, 11.55, 11.95));
  return cam(kantoor(t, {
    S: { leun: -9 * weg, l: inJ(SX, 560, 690), r: inJ(SX, lerp(740, 676, weg), 690), handR: weg > 0.5 ? 'greep' : 'plat', kop: { look: 0.85, lookY: 0.8, wide: weg, lid: 0, brow: lerp(-0.4, -0.9, weg), blink: T.knipper(t, 10.45) } },
    A: { leun: -7 * (1 - los), l: inJ(AX, lerp(x + 92, 1180, los), lerp(660, 688, los)), handL: 'plat', hrL: -30, kop: { look: -0.85, lookY: 0.3, brow: -0.2, blink: T.knipper(t, 11.6) } },
    op: g(V2.bandrecorder({ aan: false }), { x, y: 708, s: 0.6 }),
  }), sl(t, [[M.schuif, 1.5], [M.blik, 1.78]]), sl(t, [[M.schuif, 1010], [M.blik, 800]]), 500);
}
// Gezicht heel dichtbij, met de kamer vaag erachter
const gezicht = (achter, wie, q, { x = 960, y = 800, s = 0.9, k = 0, voor = '' } = {}) => cam(cam(achter.svg, 2.2, achter.cx, achter.cy ?? 330) + rect(-200, -200, 2320, 1480, '#1a0f14', 0.42) + g(Q.nahoofd(wie, q), { x, y, s }) + voor, 1 + k, 960, 480);
function blik(t) { // "His wife wasn't." Van de recorder omhoog, recht vooruit
  const op = sl(t, [[12.75, 0], [12.95, 1, 'snel']]);
  return gezicht({ svg: D2.decorJ({ t }).achter, cx: 640 }, 'sissy', { look: lerp(0.5, 0, op), lookY: lerp(1, 0, op), lid: lerp(0.25, 0, op), wide: op * 0.35, brow: -0.7, mond: -0.25, blink: T.knipper(t, 12.68) }, { k: (t - M.blik) * 0.05 });
}
function knop(t) { // De klik
  const X = 960, Y = 850, s = 3.7, in2 = sl(t, [[13.45, 0], [13.58, 1, 'snel'], [13.78, 1], [14.2, 0]]), aan = t >= M.klik, draai = aan ? (t - M.klik) * 120 : 0, bx = X - 97 * s, by = Y - 32 * s;
  const tafel = rect(-300, -300, 2600, 900, '#5f7060') + rect(-300, 560, 2600, 900, '#a86f48') + f([[1300, 560], [2300, 560], [2300, 1400], [1000, 1400]], '#7a4a30', 0.6) + line([[-300, 560], [2300, 560]], 8);
  return cam(tafel + f(V.veelhoek(X + 20, Y + 4, 600, 50, 0, 30), INK, 0.35) + g(P.dun(V2.bandrecorder({ draai, aan }), 0.5), { x: X, y: Y, s }) + (aan ? D.gloed(X + 116 * s, Y - 30 * s, 130, 'rood', 0.75) : '') + arm('aanklager', { van: 196, hand: 'wijs', knik: -1 }, bx - 8 - (1 - in2) * 120, by - (1 - in2) * 110, 1.9), 1.0 + (t - M.knop) * 0.05, 960, 560);
}
// ---------- Recht in de open handtas ----------
// rec: 0 = recorder zit erin, 1 = nog buiten beeld. kaart: 0..1 schuift opzij
function tasBinnen({ draai = 0, vol = 0.3, rec = 0, aan = true, kaart = 1, hand = '', schud = 0 } = {}) {
  const K = ['#8a2f42', '#52172a', '#b9566a'], MOND = [[230, 190], [520, 96], [1400, 96], [1690, 190], [1790, 560], [1660, 900], [260, 900], [130, 560]], rand = (d) => MOND.map(([x, y]) => [960 + (x - 960) * (1 + d / 830), 500 + (y - 500) * (1 + d / 400)]);
  let s = rect(-300, -300, 2600, 1700, K[0]) + f([[1400, -300], [2300, -300], [2300, 1400], [1750, 1400], [1790, 560]], K[1]) + line([[-60, 300], [60, 620], [40, 1000]], 8, K[2]);
  s += p(rand(46), KW.goud, 9) + f([[1500, 120], [1740, 160], [1845, 560], [1700, 940], [1560, 940]], '#9c6614', 0.7) + p(MOND, '#3a1220', 9) + f([[230, 194], [520, 100], [1400, 100], [1686, 194], [1700, 300], [1400, 220], [520, 220], [216, 300]], '#1d0810') + [420, 760, 1100, 1440].map((x) => line([[x, 230], [x + (x - 960) * 0.06, 880]], 5, '#4f1a2c')).join('');
  // wat er altijd al in zat: sleutels, lippenstift, zakdoek
  s += g(p([[-130, -60], [20, -90], [120, -20], [90, 90], [-90, 100]], '#e9e2d0', 6) + f([[30, -60], [112, -18], [84, 84], [20, 88]], '#b5ab94') + line([[-90, -30], [20, 10], [-20, 80]], 5, '#b5ab94'), { x: 330, y: 330, r: -12, s: 1.1 });
  s += g(p([[-26, -10], [26, -10], [26, 90], [-26, 90]], KW.goud, 6) + p([[-20, -10], [20, -10], [20, -52], [-6, -70], [-20, -44]], '#c9303f', 6) + f([[6, -6], [22, -6], [22, 86], [6, 86]], '#9c6614'), { x: 1610, y: 700, r: 28, s: 1.3 });
  s += g(V2.museumkaartje({ rafel: 1 }), { x: lerp(1330, 1452, kaart), y: lerp(560, 430, kaart), s: 1.75, r: lerp(18, 64, kaart) });
  const rx = 800 + schud, ry = lerp(812, -140, rec);
  s += rec < 1 ? f(V.veelhoek(rx + 30, ry - 190, 480, 300, 0, 26), '#12040a', 0.45) + g(P.dun(V2.bandrecorder({ draai, vol, aan }), 0.5), { x: rx, y: ry, s: 2.95, r: -4 }) + (aan ? D.gloed(rx + 335, ry - 112, 120, 'rood', 0.7) : '') : '';
  return s + hand;
}
const lip = () => p([[-300, 905], [260, 905], [1660, 905], [2300, 905], [2300, 1500], [-300, 1500]], '#8a2f42', 9) + line([[200, 912], [1720, 912]], 20, KW.goud) + f([[1500, 926], [2300, 926], [2300, 1500], [1400, 1500]], '#52172a');
function inTas(t) { // De recorder zakt naast het museumkaartje. Haar hand blijft even liggen
  const u = t - M.tas, zak = 1 - smooth(prog(u, 0.05, 0.85)), los = smooth(prog(u, 1.15, 1.75)), ry = lerp(812, -140, zak), tr = Math.sin(t * 34) * 4 * hob(u, 0.7, 1.4), draai = (t - M.klik) * 120;
  const hnd = arm('sissy', { van: 285, hand: 'plat', knik: 1, hr: 60 }, lerp(830, 900, los) + tr, ry - 500 - los * 420, 2.5);
  return cam(tasBinnen({ draai, rec: zak, kaart: smooth(prog(u, 0.55, 0.95)) }) + lip() + hnd, 1.0 + u * 0.035, 1000, 520);
}

// ==================== Scène 49 en 50: de keuken ====================
const KS = 0.8, KR = (668 - 90 - 1010) / KS, WX = 690, BX = 1250;
const inK = (X, x, y) => [(x - X) / KS, (y - 1010) / KS];
const spoelen = (t) => (t - M.klik) * 90, vol = (t) => 0.3 + prog(t, M.klik, DUUR) * 0.35;
// De tas op de stoel vooraan: laag, tussen hen in. De recorder en het kaartje steken eruit
const TAS = (t, aan = true) => V2.handtas({ open: 1, erin: g(V2.bandrecorder({ draai: spoelen(t), vol: vol(t), aan }), { x: -24, y: 58, s: 0.66, r: -5 }) + g(V2.museumkaartje({ rafel: 1 }), { x: 92, y: -8, s: 0.46, r: 64 }) });
const suikerpot = () => p([[-46, -50], [46, -50], [36, 0], [-36, 0]], '#4f8f9e', 6) + f([[14, -47], [42, -47], [33, -4], [10, -4]], '#2c5d6a') + [[-24, -54], [4, -60], [28, -53], [-6, -48]].map(([x, y], i) => p([[x - 12, y - 10], [x + 12, y - 10], [x + 12, y + 10], [x - 12, y + 10]], i % 2 ? '#fffaf0' : '#f4ead2', 4)).join('');
const suikerklont = (x, y) => p([[x - 11, y - 9], [x + 11, y - 9], [x + 11, y + 10], [x - 11, y + 10]], '#fffaf0', 4);
function keuken(t, { S = {}, B = {}, opS = true, opB = true, tas = true, kopB = 1, kopS = 1, koffie = '', schaduw = '', wieB = true, dek = '', erop = '', bij = { x: 0 } }) {
  const d = D2.decorI({ t, tas: tas ? TAS(t) : '' }), achter = S.houding === 'sta' ? d.achter.replace(POT_FORNUIS, '') : d.achter, Z = { ...ZIT, draai: 0.4, l: [-96, -412], r: [70, -412], handL: 'plat', handR: 'plat', ...S }, W = { ...ZIT, draai: -0.4, l: [-90, -412], r: [110, -412], handL: 'plat', handR: 'plat', ...B }, pl = (x) => ({ x, y: 1010, s: KS });
  return achter + schaduw + g(P.sissy(Z), pl(WX)) + (S.houding === 'sta' ? '' : rok()) + (wieB ? g(P.bokun(W), pl(BX + bij.x)) : '') + d.tafel + g(suikerpot(), { x: 1010, y: 704, s: 0.8 }) + dek + (kopB ? g(V2.koffiekopje({ vol: kopB === 2 ? 1 : 0, t: kopB === 2 ? t : undefined }), { x: 1110, y: 704, s: 0.72 }) : '') + (kopS ? g(V2.koffiekopje({ vol: 0 }), { x: 830, y: 704, s: 0.72 }) : '') + (opS ? g(P.sissy({ ...Z, deel: 'voor', rand: KR }), pl(WX)) : '') + (opB && wieB ? g(P.bokun({ ...W, deel: 'voor', rand: KR }), pl(BX + bij.x)) : '') + koffie + d.lamp + d.voor + erop;
}
// Zittend heeft de jurk in beeld geen rok: die tekenen we hier onder het tafelblad
const rok = () => [-32, 24].map((x) => p([[WX + x - 11, 850], [WX + x + 13, 850], [WX + x + 11, 984], [WX + x - 9, 984]], P.HUID.licht[0], 5) + f([[WX + x + 3, 850], [WX + x + 11, 850], [WX + x + 9, 982], [WX + x + 3, 982]], P.HUID.licht[1])).join('') + p([[WX - 74, 690], [WX + 74, 690], [WX + 86, 872], [WX - 82, 872]], P.STOF.petrol[0], 6) + f([[WX + 20, 692], [WX + 71, 692], [WX + 82, 869], [WX + 26, 869]], P.STOF.petrol[1]);
// De pot op het fornuis verdwijnt zolang zij hem vasthoudt
const POT_FORNUIS = V2.tint(g(V2.koffiepot(), { x: 1580, y: 506, s: 0.8 }), '#f4d0a8', 0.6);
const pot = (r = 0) => g(V2.koffiepot(), { sx: -1, x: 74, y: 84, s: 0.72, r });
function komt(t) { // Van de draaiende spoelen omhoog naar de tafel. Billy schuift aan, Sissy komt met de koffie
  const u = t - M.keuken, zit = smooth(prog(t, 17.5, 18.05)), stap = smooth(prog(t, 17.9, 18.7)), schenk = smooth(prog(t, 19.0, 19.4)), d = { x: lerp(40, 0, zit) };
  const B = { houding: 'zit', zitH: lerp(400, 290, zit), draai: lerp(-0.15, -0.4, zit), l: zit > 0.8 ? inK(BX, lerp(1180, 1168, zit), 684) : [-116, -520], r: zit > 0.8 ? [110, -412] : [116, -520], kop: { look: -0.85, mond: 0.6, brow: -0.2, blink: T.knipper(t, 18.1, 19.5) } };
  const hx = lerp(790, 946, stap), hy = lerp(590, 545, schenk) + Math.sin(u * 7) * 5 * hob(t, 17.9, 18.7), S = { houding: 'sta', draai: 0.45, kx: 0, r: inK(WX, hx, hy), handR: 'greep', vastR: pot(-schenk * 16), voorR: true, l: [-104, -520], handL: 'rust', kop: { look: 0.8, lookY: t > 18.9 ? 0.7 : 0, mond: 0.5, brow: -0.6, blink: T.knipper(t, 18.3) } };
  const k = smooth(prog(t, 17.15, 18.5));
  return cam(keuken(t, { S, B, bij: d, opS: false, opB: zit > 0.8, kopB: 1, koffie: '', erop: '' }), lerp(2.25, 1.0, k) + Math.max(0, t - 18.5) * 0.04, 960, lerp(850, 560, k));
}
function suiker(t) { // Zijn hand zakt naar de open tas, aarzelt, en neemt een suikerklontje
  const x = sl(t, [[20.05, 1150], [20.55, 1040], [20.95, 992], [21.45, 992], [21.7, 1012, 'snel'], [21.95, 1012], [22.3, 1100]]), y = sl(t, [[20.05, 684], [20.55, 620], [20.95, 738], [21.45, 746], [21.7, 640, 'snel'], [21.95, 644], [22.3, 606]]), open = t > 20.6 && t < 21.55, heeft = t > 21.82, leun = sl(t, [[20.05, -3], [20.9, -11], [21.5, -11], [22.2, -6]]), bij = { x: -36 }, X = BX - 36;
  const B = { draai: -0.45, leun, l: inK(X, x, y), handL: open ? 'open' : 'greep', r: inK(X, 1330, 684) };
  const s = keuken(t, { B, bij, S: { houding: 'sta', draai: 0.45, l: [-104, -520], handL: 'rust', r: inK(WX, 905 + (t > 20.9 && t < 21.7 ? Math.sin(t * 36) * 2 : 0), 560), handR: 'greep', vastR: pot(0), voorR: true }, opB: false, opS: false });
  return cam(s + (heeft ? suikerklont(x - 4, y + 16) : '') + g(P.bokun({ ...ZIT, ...B, deel: 'voor', rand: -900 }), { x: X, y: 1010, s: KS }), 1.75 + (t - M.suiker) * 0.06, 985, 730);
}
function schenkt(t) { // De trillende hand boven het kopje
  const u = t - M.schenk, KX = 1090, KY = 872, tril = sl(u, [[0, 0.25], [0.5, 1], [1.3, 1.25], [1.75, 0.2], [2.05, 0.1]]), jx = (Math.sin(t * 41) * 7 + Math.sin(t * 57) * 5) * tril, jy = Math.cos(t * 47) * 5 * tril, giet = u > 0.28 && u < 1.62, vul = prog(u, 0.28, 1.62), hef = smooth(prog(u, 1.6, 1.95));
  const r = lerp(28, 6, hef), a = (r * Math.PI) / 180, s = 2.7, PX = 585 + jx - hef * 40, PY = 570 + jy - hef * 50, punt = (x, y) => [PX + (Math.cos(a) * x - Math.sin(a) * y) * s, PY + (Math.sin(a) * x + Math.cos(a) * y) * s];
  const [tx, ty] = punt(108, -156), [hx, hy] = punt(-108, -112), boven = KY - 74 * 4.1;
  let b = rect(-300, -300, 2600, 1000, '#c98a44') + Array.from({ length: 14 }, (_, i) => f([[i * 190 - 220, 60 + (i % 3) * 120], [i * 190 - 206, 80 + (i % 3) * 120], [i * 190 - 220, 100 + (i % 3) * 120], [i * 190 - 234, 80 + (i % 3) * 120]], '#dba860')).join('') + rect(-300, 420, 2600, 300, '#dccaa6') + line([[-300, 420], [2300, 420]], 16, '#3f7a6a') + rect(-300, 700, 2600, 800, '#f0dfc0') + Array.from({ length: 8 }, (_, i) => f([[-160 + i * 330, 700], [10 + i * 330, 700], [-20 + i * 372, 1400], [-240 + i * 372, 1400]], '#c9515a', 0.75)).join('') + rect(-300, 800, 2600, 46, '#c9515a', 0.5) + line([[-300, 700], [2300, 700]], 8);
  const straal = giet ? `<path d="M${tx - 8} ${ty + 8} Q${tx + 16} ${ty + 40} ${lerp(tx, KX, 0.6) + jx} ${boven + 26} L${lerp(tx, KX, 0.6) + jx + 15} ${boven + 26} Q${tx + 36} ${ty + 30} ${tx + 12} ${ty - 4} Z" fill="#4a2a1c" stroke="${INK}" stroke-width="4"/>` : '';
  const val = prog(u, 1.12, 1.36), drup = u > 1.12 && val < 1 ? ell(KX - 262, lerp(boven + 30, KY - 24, easeIn(val)), 9, 14, '#4a2a1c', 4) : '', vlek = u >= 1.36 ? ell(KX - 262, KY - 20, 24 * easeOut(prog(u, 1.36, 1.5)) + 4, 7, '#4a2a1c') : '';
  return cam(b + f(V.veelhoek(KX + 20, KY + 4, 350, 60, 0, 30), INK, 0.3) + g(P.dun(V2.koffiekopje({ vol: vul, t: u > 0.5 ? t : undefined }), 0.5), { x: KX, y: KY, s: 4.1 }) + vlek + straal + drup + g(P.dun(V2.koffiepot(), 0.5), { x: PX, y: PY, s, sx: -1, r }) + arm('sissy', { van: 188, hand: 'greep', knik: -1 }, hx, hy, 2.3), 1.0 + u * 0.03, 960, 540);
}
function dag(t) { // Ze vraagt het alsof het een gewone dag is. Hij haalt zijn schouders op
  const u = t - M.dag, scheef = smooth(prog(u, 0.15, 0.55)), wip = hob(t, 25.2, 25.75), slok = sl(t, [[25.75, 0], [26.1, 1]]), m = P.maat(P.bokun, { ...ZIT, draai: -0.4 }), br = [lerp(-170, m.x - 26, slok), lerp(-420, m.mond + 42, slok)];
  return cam(keuken(t, {
    S: { kr: scheef * 5, l: inK(WX, 590, 684), r: inK(WX, 790, 684), kop: { look: 0.9, mond: lerp(0.2, 3, scheef), brow: -0.9, lid: 0, wide: 0.15, blink: T.knipper(t, 24.9, 25.95) } },
    B: { ky: -wip * 9, l: br, handL: 'greep', vastL: slok > 0.02 || t > 25.7 ? g(V2.koffiekopje({ vol: 1 }), { x: 8, y: 44, s: 0.9 }) : '', voorL: true, r: [lerp(110, 176, wip), lerp(-412, -500, wip)], handR: wip > 0.3 ? 'open' : 'plat', kop: { look: -0.9, mond: 0.5, liftL: wip, liftR: wip, blink: T.knipper(t, 25.15) } },
    opB: true, kopB: t > 25.7 ? 0 : 2,
  }), 1.55 + u * 0.05, 965, 480);
}
// De spoelen in de tas. Rustig, en steeds dichterbij
const band = (t, t0, z = 1.0, o = {}) => cam(tasBinnen({ draai: spoelen(t), vol: vol(t), ...o }) + lip(), z + (t - t0) * 0.06, 960, 540);
function gebaren(t) { // "He described the disguise." Hoed op, snor erbij
  const Z = { ...ZIT, draai: -0.25 }, k = sl(t, [[28.55, 0], [28.95, 1, 'snel'], [29.55, 1], [29.8, 0]]), sn = sl(t, [[29.75, 0], [29.95, 1]]), trek = prog(t, 30.0, 30.5) * 0.5, tr = Math.sin(t * 20) * 3 * (k > 0.95 ? 1 : 0), hoed = Q.H.hoed(P.bokun, Z, k), snor = Q.H.snor(P.bokun, Z, trek);
  const B = { ...Z, ...hoed, kop: { look: -0.75, mond: 0.9, brow: -0.2, liftL: 0.5, liftR: 0.5, blink: T.knipper(t, 28.45, 29.75) } };
  B.l = [lerp(-110, hoed.l[0] + tr, k), lerp(-412, hoed.l[1], k)]; B.r = sn > 0 ? [lerp(hoed.r[0], snor.r[0], sn), lerp(hoed.r[1], snor.r[1], sn)] : [lerp(110, hoed.r[0] + tr, k), lerp(-412, hoed.r[1], k)]; B.handL = k > 0.3 ? 'greep' : 'plat'; B.handR = sn > 0.4 ? 'schrijf' : k > 0.3 ? 'greep' : 'plat'; if (sn > 0) B.voorR = true;
  const ja = hob(t, 29.1, 29.5);
  return cam(keuken(t, { S: { ky: ja * 8, r: inK(WX, 800, 684), kop: { look: 0.95, mond: 2.2, brow: -0.9, wide: 0.2, lid: 0, blink: T.knipper(t, 29.3) } }, B, opB: k < 0.2 && sn === 0, kopB: 2 }), sl(t, [[M.hoed, 1.6], [M.kopje, 1.78]]), sl(t, [[M.hoed, 1010], [M.kopje, 1090]]), 440);
}
function roert(t) { // Ze roert in een kopje dat al lang leeg is. Bij "five times" houdt de lepel op
  const u = t - M.kopje, KX = 980, KY = 850, stop = 32.25, a = Math.min(t, stop) * 5.2 + easeOut(prog(t, stop, stop + 0.35)) * 0.6, s = 5.2, top = KY - 74 * s, lx = KX + Math.cos(a) * 130, ly = top + Math.sin(a) * 30, tr = t > stop ? Math.sin(t * 37) * 4 : 0, hx = lx + 120 + tr, hy = ly - 235;
  const b = rect(-300, -300, 2600, 1700, '#f0dfc0') + Array.from({ length: 7 }, (_, i) => f([[-260 + i * 370, -300], [-70 + i * 370, -300], [-90 + i * 384, 1400], [-290 + i * 384, 1400]], '#c9515a', 0.72)).join('') + [-160, 200, 560, 920].map((y) => rect(-300, y, 2600, 150, '#c9515a', 0.34)).join('');
  const kop = P.dun(V2.koffiekopje({ vol: 0 }), 0.42), ring = ell(KX, top + 12, 40 * s, 7.5 * s, '#d6c8a4') + ell(KX + 14, top + 24, 24 * s, 3.6 * s, '#a98d6c') + ell(KX + 14, top + 24, 20 * s, 2.5 * s, '#d6c8a4');
  const lepel = line([[lx, ly + 24], [hx, hy]], 22) + line([[lx, ly + 24], [hx, hy]], 11, KW.staal);
  const voorrand = `<path d="M${KX - 50 * s} ${top} A${50 * s} ${12 * s} 0 0 0 ${KX + 50 * s} ${top} L${KX + 47 * s} ${top + 52} A${47 * s} ${12 * s} 0 0 1 ${KX - 47 * s} ${top + 52} Z" fill="#f4ead2"/><path d="M${KX - 50 * s} ${top} A${50 * s} ${12 * s} 0 0 0 ${KX + 50 * s} ${top}" fill="none" stroke="${INK}" stroke-width="7"/>`;
  return cam(b + f(V.veelhoek(KX + 30, KY + 6, 450, 84, 0, 30), INK, 0.3) + g(kop, { x: KX, y: KY, s }) + ring + lepel + voorrand + arm('sissy', { van: 318, hand: 'schrijf', knik: 1 }, hx, hy, 2.6), 1.02 + u * 0.045, 990, 560);
}
const muurI = (t) => ({ svg: D2.decorI({ t }).achter, cx: 690, cy: 330 });
function luistert(t) { // Alleen haar gezicht. Ze blijft glimlachen zolang het gaat
  const u = t - M.gezicht, weg = sl(t, [[33.3, 0], [34.0, 0.75], [35.3, 1]]), knik = hob(t, 35.45, 35.95), slik = hob(t, 34.75, 35.05), terug = smooth(prog(t, 35.9, 36.25));
  return gezicht(muurI(t), 'sissy', { look: sl(t, [[34.3, 0.55], [34.45, 0.1, 'snel'], [35.3, 0.1], [35.45, 0.55, 'snel']]), lookY: sl(t, [[34.3, 0], [34.45, 0.7, 'snel'], [35.3, 0.7], [35.45, 0, 'snel']]), wide: 0.25 + 0.25 * hob(t, 33.3, 34.3), lid: 0, brow: lerp(-0.6, -1, weg), mond: lerp(lerp(1.1, -1.8, weg), 1.3, terug), ky: knik * 18 + slik * 7, kr: 2, draai: 0.12, blink: T.knipper(t, 34.28, 35.38, 36.1) }, { x: 940, k: 0.02 + u * 0.05 });
}
function opstaan(t) { // Hij bedankt voor de koffie. Ze lacht tot hij zich omdraait
  const sta = smooth(prog(t, 38.35, 38.85)), draai = sl(t, [[39.55, -0.3], [39.8, 0.8, 'snel']]), weg = Math.max(0, t - 39.75), loopt = t > 39.75, fase = weg * 1.35, x = P.STAP * KS * fase, zwaai = hob(t, 38.95, 39.55), klaar = sl(t, [[39.95, 0], [40.35, 1]]);
  const B = loopt ? { houding: 'loop', draai: 0.8, fase, l: undefined, r: undefined, handL: 'rust', handR: 'rust', kop: { look: 0.8, mond: 0.5 } } : { houding: sta > 0.95 ? 'sta' : 'zit', zitH: lerp(290, 400, sta), draai, l: [lerp(-90, -170, zwaai), lerp(-412, -640, zwaai)], r: [110, lerp(-412, -430, sta)], handL: zwaai > 0.3 ? 'open' : 'rust', handR: 'rust', kop: { look: -0.8, mond: 0.9, blink: T.knipper(t, 38.9) } };
  if (loopt) { delete B.l; delete B.r; }
  return cam(keuken(t, { S: { ky: hob(t, 39.0, 39.35) * 9, l: inK(WX, 600, 684), r: inK(WX, 790, 684), kop: { look: sl(t, [[39.8, 0.85], [40.4, 0.95]]), lookY: -0.25 * (1 - klaar), mond: lerp(3, -1.5, klaar), brow: -0.9, blink: T.knipper(t, 38.6, 40.0) } }, B, bij: { x }, opB: false, kopB: 2 }), 1.28 + (t - M.op) * 0.02, sl(t, [[M.op, 960], [39.7, 975], [M.schim, 1000]]), 500);
}
function schim(t) { // "the man in the wig": hij is al weg, maar zijn schaduw op de muur draagt nog steeds de pruik
  const u = t - M.schim, fase = u * 0.8, x = 1190 + fase * P.STAP * 0.98, zak = smooth(prog(t, 41.5, 42.3));
  const sch = D.schaduwOp(P.bokunVermomd({ houding: 'loop', draai: 0.8, fase }), { x, y: 1120, s: 0.98, kleur: '#3a1c22', op: 0.72 });
  return cam(keuken(t, { S: { ky: zak * 16, leun: 0, draai: lerp(0.4, 0.15, zak), l: inK(WX, 600, 684), r: inK(WX, 780, 684), kop: { look: lerp(0.95, 0.55, zak), lookY: zak, mond: -2, brow: -0.9, lid: zak * 0.2, blink: T.knipper(t, 41.45, 42.5) } }, wieB: false, schaduw: sch, kopB: 2 }), 1.06 + u * 0.03, 965, 560);
}
function uit(t) { // Nog één keer de band. Dan haar vinger op de knop, en de spoelen staan stil
  const u = t - M.uit, stop = 44.42, komt = sl(t, [[43.7, 0], [44.15, 0.8], [44.3, 0.8], [stop, 1, 'snel']]), tr = Math.sin(t * 39) * 5 * (t < stop ? 1 : 0), T2 = Math.min(t, stop), aan = t < stop;
  const s = 2.95, a = (-4 * Math.PI) / 180, kx = -97 * s, ky = -34 * s, bx = 800 + Math.cos(a) * kx - Math.sin(a) * ky, by = 812 + Math.sin(a) * kx + Math.cos(a) * ky;
  return cam(tasBinnen({ draai: spoelen(T2), vol: vol(T2), aan }) + lip() + (komt > 0 ? arm('sissy', { van: 200, hand: 'wijs', knik: -1 }, lerp(-260, bx - 6, komt) + tr, lerp(430, by, komt) + tr * 0.6, 1.9) : ''), 1.06 + u * 0.05, 930, 560);
}

const SHOTS = [[M.trots, probleem], [M.cel, trots], [M.schuif, cel], [M.blik, schuift], [M.knop, blik], [M.tas, knop], [M.keuken, inTas], [M.suiker, komt], [M.schenk, suiker], [M.dag, schenkt], [M.band1, dag], [M.hoed, (t) => band(t, M.band1)], [M.kopje, gebaren], [M.gezicht, roert], [M.band2, luistert], [M.op, (t) => band(t, M.band2, 1.16)], [M.schim, opstaan], [M.uit, schim], [Infinity, uit]];
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
