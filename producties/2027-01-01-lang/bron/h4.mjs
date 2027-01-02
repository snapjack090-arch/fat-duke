// Hoofdstuk 4: THE ROOFTOP. Scène 8 = het dak (0 - 10.7), scène 9 = rook en straat (10.7 - 30.2), scène 10 = de cel (30.2 - eind). De tijd begint op 0.
// De bundel blijft dicht en wijst nooit naar iemand. Van het schieten zien we alleen rook boven een dakrand, ver weg. Niemand wordt geraakt.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[3];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
export const M = { rateling: 10.85, celdeur: 39.5 }; // momenten die ook het geluid gebruikt
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const S = { haak: 4.2, neer: 6.6, kijk: 9.35, rook: 10.7, straat: 12.15, rand: 15.1, foto: 19.75, label: 23.0, ploeg: 24.55, label2: 25.75, cel: 30.2, kaart: 34.2, uit: 38.1 };

// ==================== Scène 8: het dak ====================
// De bundel, vastgehouden aan het linker- of rechtereind. (0,0) = het punt waar hij vastzit
const sleep = (x, y, r, s = 1.6) => g(g(V2.bundel(), { x: -278, y: 60, sx: -1 }), { x, y, r, s });
function dak(t) { // rukje voor rukje over het grind
  const n = 1.15, k = Math.max(0, t - 0.1) / n, i = Math.floor(k), q = k - i, ruk = smooth(prog(q, 0.3, 0.85)), gaat = i + ruk, x = 560 + gaat * 145, span = hob(q, 0.05, 0.9), st = 145 / (P.STAP * (330 / 430) * 0.95);
  const d = D2.decorDak({ t }), y = 1000, s = 0.95;
  const gx = x - 150 * s, gy = y - 300 * s;
  const man = Q.coonanDak({ houding: 'loop', draai: 0.75, fase: gaat * st, leun: 9 + span * 9, l: [-150, -300], r: [-118, -322], handL: 'greep', handR: 'greep', kop: { look: q < 0.25 ? -0.9 : 0.8, brow: 0.9, mond: -0.6, knijp: span * 0.6, blink: T.knippert(t, 2) } });
  return cam(d.achter + g(V2.antenne(), { x: 1560, y: 930, s: 1 }) + sleep(gx, gy, -15 + Math.sin(ruk * 9) * 1.2) + g(man, { x, y, s }) + d.voor, 1.05 + t * 0.03, sl(t, [[0, 900], [S.haak, 960]]), 560);
}
function haak(t) { // zijn hak blijft achter de antenne hangen
  const u = t - S.haak, d = D2.decorDak({ t }), stap = prog(u, 0, 0.45), val = sl(u, [[0.45, 0], [0.75, 1, 'snel'], [1.25, 1], [1.5, 0]]), zw = u > 0.45 ? Math.exp(-(u - 0.45) * 1.6) * Math.cos((u - 0.45) * 15) : 0, betrapt = prog(u, 1.55, 1.65);
  const an = u > 0.45 ? 9 + zw * 17 : 0, x = 1170 + smooth(stap) * 70 + val * 40;
  const armen = val > 0.02 ? { l: [lerp(-132, -250, val), lerp(-322, -690 + Math.sin(u * 24) * 60, val)], r: [lerp(132, 250, val), lerp(-322, -690 - Math.sin(u * 24) * 60, val)], handL: 'open', handR: 'open' } : u < 0.45 ? {} : { l: [-132, -322], r: [132, -322] };
  const kijk = sl(u, [[1.6, 0], [1.75, -0.95, 'snel'], [2.0, -0.95], [2.12, 0.95, 'snel']]);
  const man = Q.coonanDak({ ...(u < 0.45 ? { houding: 'loop', draai: 0.75, fase: 0.1 + stap * 0.35 } : { draai: lerp(0.5, 0, betrapt) + kijk * 0.4 }), leun: val * 21, ...armen, kop: { look: kijk, wide: val > 0.3 ? 1 : 0, lid: 0, open: val * 0.5, brow: val > 0.3 ? -0.8 : 0.4, mond: -0.7, blink: T.knipper(u, 1.5) } });
  return cam(d.achter + g(V2.bundel(), { x: 520, y: 950, s: 1.6, sx: -1 }) + g(V2.antenne(), { x: 1420, y: 935, s: 1.1, r: an }) + g(man, { x, y: 950, s: 0.95 }), 1.02 + u * 0.03, 1060, 592);
}
const HOED = (t, v = 62, x0 = 560) => { const x = x0 + (t - S.neer) * v; return { hoeden: [[x, 384, 0, 0], [x - 118, 318, 1, 0], [x - 92, 452, 2, 0], [x + 116, 330, 3, 0]], fase: (t - S.neer) * 1.5 }; };
function neer(t) { // over zijn schouder: hoeden in het lantaarnlicht
  const u = t - S.neer, d = D2.decorDakneer(HOED(t, 88, 720)), z = sl(u, [[0, 1.25], [2.75, 1.7]]);
  return cam(d.achter + d.voor, z, sl(u, [[0, 900], [2.75, 940]]), sl(u, [[0, 500], [2.75, 430]])) + g(Q.coonanDak({ rug: true, benen: false, adem: Math.sin(t * 3), l: [-140, -470], r: [140, -470], kr: sl(u, [[0, -4], [1, 2], [2.7, 7]]), kx: sl(u, [[0, -6], [2.7, 10]]) }), { x: 330 - u * 14, y: 1900 + u * 30, s: 1.75 });
}
const randman = (x, y, kop = {}, Z = {}) => g(Q.coonanDak({ benen: false, kop, ...Z }), { x, y, s: 1.0 });
function kijk(t) { // zijn gezicht boven de rand: één oog dicht, tong tussen de tanden
  const u = t - S.kijk, d = D2.decorDakrand({ t }), k = smooth(prog(u, 0.15, 0.7)), man = Q.coonanDak({ benen: false, kr: k * -7, ky: k * 12, kop: { lookY: 1, knijp: 0.4 + k * 0.6, brow: 1, mond: -0.8, blink: T.knipper(u, 0.18) } });
  return cam(d.achter + g(man, { x: 960, y: 1185, s: 1 }) + d.voor, 1.75 + u * 0.14, 960, 425);
}

// ==================== Scène 9: niemand geraakt ====================
function rook(t) { // ver weg: rook boven een dak, duiven weg, de was wappert door
  const u = t - S.rook, d = D.decorC({ t, licht: 'nacht', bord: false }), dx = Math.sin(u * 60) * (u > 0.15 && u < 1.0 ? 1.6 : 0);
  const wolk = [0, 1, 2, 3].map((i) => g(V2.rook(prog(u, 0.12 + i * 0.22, 1.7 + i * 0.3), { b: 330, n: 3 }), { x: 850 + i * 34, y: -338, s: 0.8 })).join('');
  const duif = [0, 1, 2, 3, 4].map((i) => { const a = 0.18 + i * 0.05, v = u - a, x0 = 200 + i * 78; return v <= 0 ? g(V.duif({ i }), { x: x0, y: -286, s: 0.5 }) : g(V.duif({ i, vlieg: v * 5 + i * 0.3 }), { x: x0 - v * (150 + i * 30), y: -286 - v * (150 + i * 26), s: 0.5, sx: -1, r: 10 }); }).join('');
  return cam(d.achter + duif + wolk, 1.5 + u * 0.05, 760, -230, { dx });
}
const WIE = [[1, -330, 0.8], [2, -170, 0.4], [3, 185, -0.3]];
function straat(t) { // iedereen staat er nog precies zo
  const u = t - S.straat, d = D.decorC({ t, licht: 'nacht', bord: false }), bevr = u < 0.55, om = smooth(prog(u, 1.5, 1.75)), klop = u > 0.75 && u < 1.45 ? Math.sin((u - 0.75) * 18) * 26 : 0, kl = smooth(prog(u, 0.55, 0.75)) * (1 - smooth(prog(u, 1.45, 1.65)));
  const sch = (x) => f(V.veelhoek(x + 12, 884, 52, 14, 0, 9), INK, 0.4);
  const mannen = WIE.map(([i, dx, dr], n) => { const op = smooth(prog(u, 1.9 + n * 0.16, 2.1 + n * 0.16)), voel = smooth(prog(u, 0.6 + n * 0.12, 0.8 + n * 0.12)) * (1 - op); return sch(960 + dx) + g(Q.sixties(i, { draai: dr * (1 - op), adem: Math.sin(t * 3 + n), ...(i === 2 ? { l: [lerp(-96, -40, voel), lerp(-370, -480, voel)], r: [lerp(96, 44, voel), lerp(-370, -520, voel)], handL: 'plat', handR: 'plat' } : {}), ky: op * -6, kr: op * (dx < 0 ? 5 : -5) + (1 - op) * voel * 3, kop: { wide: bevr ? 0.9 : 0, lid: 0, look: op ? 0 : (bevr ? 0 : n === 1 ? 0 : dx < 0 ? 0.8 : -0.8), lookY: lerp(voel, -1, op), liftL: op, liftR: op, brow: bevr ? -0.8 : -0.2, blink: T.knipper(u, 0.5 + n * 0.1, 1.7) } }), { x: 960 + dx, y: 884, s: 0.52 }); });
  const sp = sch(960) + g(P.spillane({ draai: lerp(0.15, 0, om), adem: Math.sin(t * 2), l: [-122, -486], r: [lerp(122, -76, kl), lerp(-486, -690, kl) + klop], handR: kl > 0.4 ? 'plat' : 'rust', kr: om * -6, ky: om * -8, kop: { look: kl > 0.3 ? -0.8 : 0, lookY: lerp(kl, -1, om), liftL: om, liftR: om, mond: 0.4, brow: -0.1, blink: T.knipper(u, 0.45, 1.5, 2.5) } }), { x: 960, y: 890, s: 0.54 });
  return cam(d.achter + mannen.join('') + sp + d.voor + g(V2.rook(0.45 + u * 0.3, { b: 900, n: 9 }), { x: 960, y: 470, s: 1.2 }), 1.46 + u * 0.05, 965, 640);
}
// Zijn nieuwe vrienden: vier koppen boven de dakrand
const MAAT = [{ bouw: 'gewoon', dracht: 'leer', jas: 'zwart', onder: 'wit', haar: 'zwart', kapsel: 'kuif', huid: 'licht', w: 60, kin: 37 }, { bouw: 'groot', dracht: 'trui', jas: 'groen', onder: 'creme', haar: 'bruin', kapsel: 'kort', hoed: 'pet', huid: 'roze', w: 67, kin: 48, stoppels: true }, { bouw: 'smal', dracht: 'overhemd', jas: 'mosterd', ruit: true, haar: 'bruin', kapsel: 'scheiding', huid: 'midden', bril: true, w: 56, kin: 30 }, { bouw: 'gewoon', dracht: 'windjack', jas: 'roest', streep: ['#e6d3ac', '#a48c64'], onder: 'wit', haar: 'blond', kapsel: 'borstel', huid: 'licht', w: 62, kin: 40 }];
const MX = [470, 720, 1205, 1455];
// kop i op ooghoogte; op 0..1 uit de rand omhoog. K: extra houding per man
const maten = (t, op, K = () => ({})) => MAAT.map((B, i) => { const m = P.maat(B), y0 = 545 - m.kin * 0.72, k = op(i); return k <= 0.01 ? '' : g(P.figuur({ ...B, benen: false, adem: Math.sin(t * 2 + i), ...K(i) }), { x: MX[i], y: lerp(y0 + 290, y0, k), s: 0.72 }); }).join('');
const CY = 545 - P.maat(Q.coonanDak).kin * 0.78;
const jim = (zak, Z) => g(Q.coonanDak({ benen: false, ...Z }), { x: 960, y: CY + zak * 250, s: 0.78 });
function rand(t) { // hij zakt langzaam weg; dan komt er gezelschap
  const u = t - S.rand, d = D2.decorDakrand({ t }), zak = sl(u, [[0.35, 0], [1.1, 0.42], [1.35, 0.42], [2.1, 1.02], [3.35, 1.02], [3.75, 0.5], [4.0, 0.5], [4.3, 0, 'veer']]), terug = u > 2.9;
  const op = (i) => backOut(prog(u, [2.45, 2.75, 2.95, 3.15][i], [2.75, 3.05, 3.25, 3.45][i])), naar = u > 3.4;
  return cam(d.achter + g(V2.rook(0.35 + u * 0.22, { b: 380, n: 7 }), { x: 960, y: 500 }) + maten(t, op, (i) => ({ draai: naar ? (i < 2 ? 0.5 : -0.5) : 0, kop: { look: naar ? (i < 2 ? 0.9 : -0.9) : 0, lookY: naar ? 0.5 : 0, liftL: 0.5, mond: 0.3, blink: T.knippert(t, i) } })) +
    jim(zak, { kop: terug ? { look: sl(u, [[3.75, -0.9], [3.95, -0.9], [4.1, 0.9, 'snel'], [4.4, 0.9], [4.5, 0]]), wide: u < 4.15 ? 0.8 : 0, lid: 0, brow: u < 4.15 ? -0.6 : 0.6, mond: u > 4.3 ? 0.9 : -0.3 } : { look: 0, lookY: 1, brow: -0.9, lid: 0, wide: u < 0.9 ? 0.9 : 0, mond: -1, blink: T.knipper(u, 0.25, 1.2) } }) + d.voor, sl(u, [[0, 1.85], [2.1, 1.9], [3.3, 1.42], [4.65, 1.48]]), 960, sl(u, [[0, 430], [2.1, 455], [3.3, 440]]));
}
const poseren = (t, K, J = {}) => { const d = D2.decorDakrand({ t }); return cam(d.achter + maten(t, () => 1, K) + jim(0, J) + d.voor, 1.48, 960, 440); };

// Het dossier: bureau, map, foto van het dak, en een etiket dat steeds een andere naam krijgt
const BUREAU = rect(-300, -300, 2520, 1700, '#5f4632') + Array.from({ length: 16 }, (_, i) => line([[V.rnd(i * 5) * 1900 - 150, -40 + i * 76], [V.rnd(i * 5) * 1900 + 300, -36 + i * 76]], 5, '#4a3424')).join('');
const MAP = p([[250, 40], [620, 40], [660, 90], [1650, 90], [1650, 1000], [250, 1000]], '#d9b36a', 9) + f([[1560, 95], [1645, 95], [1645, 995], [1460, 995]], '#b8914e') + p([[300, 120], [1600, 120], [1600, 960], [300, 960]], '#efe6cc', 6) + [0, 1, 2, 3, 4, 5].map((i) => line([[1250, 190 + i * 44], [1250 + [290, 250, 300, 210, 280, 160][i], 190 + i * 44]], 7, '#c9b98c')).join('');
const FK = { x: 360, y: 150, b: 830, h: 467 }; // plek van de foto in de map (16:9)
const fotoIn = (svg, { x, y, b, h } = FK, rnd2 = 16) => rect(x - rnd2 + 8, y - rnd2 + 10, b + rnd2 * 2, h + rnd2 * 2, INK, 0.35) + p([[x - rnd2, y - rnd2], [x + b + rnd2, y - rnd2], [x + b + rnd2, y + h + rnd2], [x - rnd2, y + h + rnd2]], '#f6efdc', 6) + `<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 1920 1080">${svg}</svg>`;
const pose = () => V2.ontkleur(poseren(0, () => ({ kop: { mond: 0.2, liftL: 0.3 } }), { kop: { mond: 0.9, brow: 0.6 } }), 0.55);
const clip = () => p([[700, 96], [700, 190], [724, 190], [724, 104], [748, 104], [748, 214], [684, 214], [684, 96]], '#a8b1c0', 4);
const LX = 775, LY = 800;
const etiket = (b = 400, svg = '', r = 0, x = LX, y = LY) => g(f([[-b + 10, -62], [b + 12, -62], [b + 12, 78], [-b + 10, 78]], INK, 0.3) + V.blok(-b, -70, b * 2, 140, '#fbf4e2', 6) + line([[-b + 20, 50], [b - 20, 50]], 4, '#a82434') + svg, { x, y, r });
// Tekst die letter voor letter verschijnt; x0 is de linkerkant. breedte: ongeveer per letter
const schrijf = (s, k, x0, maat) => { const n = Math.round(k * s.length); return n ? text(s.slice(0, n), x0, maat * 0.36, maat, { anchor: 'start', fill: '#2b2238', sw: 0, ls: 2 }) : ''; };
const streep = (x0, x1, k, y = 0) => (k > 0 ? line([[x0, y + 8], [lerp(x0, x1, k), y + 8 - 16 * k]], 15, '#a82434') : '');
const pen = (x, y, kleur = 'bruin') => g(V.potlood({ kleur }), { x, y, s: 1.3 }) + g(P.losseArm({ wie: 'pak', van: 34, knik: 1, hand: 'schrijf', lijn: 0.7 }), { x: x + 64, y: y - 92, s: 1.9 });
function foto(t) { // het dak wordt een foto in een map
  const u = t - S.foto, k = smooth(prog(u, 0.35, 1.15)), K = { x: lerp(0, FK.x, k), y: lerp(0, FK.y, k), b: lerp(1920, FK.b, k), h: lerp(1080, FK.h, k) }, et = backOut(prog(u, 2.0, 2.3)), arm = sl(u, [[1.45, [2300, 900]], [1.95, [LX + 330, LY + 30]], [2.35, [LX + 330, LY + 30]], [2.95, [1900, 1020]]]);
  const fl = 1 - prog(u, 0.02, 0.35), exh = u > 1.1;
  return cam(BUREAU + MAP + fotoIn(u < 0.35 ? poseren(0, () => ({ kop: { mond: 0.2, liftL: 0.3 } }), { kop: { mond: 0.9, brow: 0.6 } }) : pose(), K, 16) + (exh ? clip() : '') + (u > 1.45 ? (et > 0 ? etiket(400, '', lerp(-7, 0, et)) : etiket(400, '', -7, arm[0] - 330, arm[1] - 30)) + g(P.losseArm({ wie: 'pak', van: 24, hand: 'plat', lijn: 0.7 }), { x: arm[0], y: arm[1], s: 1.9 }) : ''), sl(u, [[0, 1], [1.2, 1], [3.25, 1.1]]), 960, sl(u, [[0, 540], [1.2, 540], [3.25, 570]])) + (fl > 0 ? rect(0, 0, 1920, 1080, '#fff8e6', fl * 0.85) : '');
}
const basis = () => BUREAU + MAP + fotoIn(pose()) + clip();
const N1 = "COONAN'S CREW", N2 = 'WESTSIDE IRISH MOB', N3 = 'THE WESTIES';
function label(t) { // eerste naam
  const u = t - S.label, k = prog(u, 0.2, 1.25), x = LX - 350 + k * 735;
  return cam(basis() + etiket(400, schrijf(N1, k, -355, 118)) + pen(x, LY + 20 + Math.sin(u * 34) * 12 * (k < 1 ? 1 : 0)), 1.62 + u * 0.05, 900, 680);
}
function ploeg(t) { // de anderen horen de naam, en kijken naar Coonan
  const u = t - S.ploeg, kk = (i) => smooth(prog(u, 0.3 + [0.1, 0, 0.05, 0.18][i], 0.5 + [0.1, 0, 0.05, 0.18][i])), merk = prog(u, 0.85, 0.95);
  return cam(poseren(t, (i) => ({ draai: kk(i) * (i < 2 ? 0.55 : -0.55), kop: { look: kk(i) * (i < 2 ? 0.95 : -0.95), lid: 0.35 * kk(i), mond: -0.9 * kk(i), brow: 0.5 * kk(i) } }), { kr: -3, ky: -10 * (1 - merk), kop: { mond: 1 - merk * 1.3, brow: lerp(0.2, -0.7, merk), look: merk ? -0.8 : 0, liftL: 0.6, blink: T.knipper(u, 0.75) } }), 1.1 + u * 0.04, 960, 520);
}
function label2(t) { // de naam gaat eraf, de volgende past niet
  const u = t - S.label2, n3 = u > 1.78;
  if (!n3) {
    const s1 = prog(u, 0.05, 0.25), nw = backOut(prog(u, 0.38, 0.55)), k = prog(u, 0.6, 1.4), s2 = prog(u, 1.52, 1.72), lengte = 941;
    const px = u < 0.38 ? lerp(LX - 360, LX + 385, s1) : u < 1.48 ? LX - 350 + k * lengte : lerp(LX - 360, LX + 600, s2), py = u < 0.38 || u > 1.5 ? LY : LY + 20 + Math.sin(u * 36) * 12;
    return cam(basis() + etiket(400, schrijf(N1, 1, -355, 118) + streep(-365, 385, s1)) + (nw > 0 ? etiket(400, schrijf(N2, k, -355, 118) + streep(-365, 600, s2), lerp(8, -1.5, nw), LX + 6, LY - 8) : '') + pen(px, py, u < 0.38 || u > 1.48 ? 'rood' : 'bruin'), 1.45 + u * 0.03, 990, 680);
  }
  const v = u - 1.78, nw = backOut(prog(v, 0, 0.16)), k = prog(v, 0.2, 1.15), weg = easeIn(prog(v, 1.3, 1.9)), onder = prog(v, 1.2, 1.4);
  return cam(basis() + etiket(400, schrijf(N1, 1, -355, 118) + streep(-365, 385, 1)) + etiket(400, schrijf(N2, 1, -355, 118) + streep(-365, 600, 1), -1.5, LX + 6, LY - 8) + etiket(530, schrijf(N3, k, -312, 132) + (onder > 0 ? line([[-312, 58], [lerp(-312, 312, onder), 56]], 10, '#a82434') : ''), lerp(6, 0.8, nw), LX + 115, LY - 14) + pen(LX - 195 + k * 625 + weg * 900, LY + 20 + (k < 1 ? Math.sin(v * 36) * 12 : 0) + weg * 300), sl(v, [[0, 1.45], [1.2, 1.5], [2.67, 1.12]]), sl(v, [[0, 960], [1.2, 940], [2.67, 960]]), sl(v, [[0, 690], [1.2, 690], [2.67, 575]]));
}

// ==================== Scène 10: de cel ====================
const blad = (t) => { const k = Math.max(0, t - S.cel) / 0.42; return V2.scheurblok({ los: clamp(k % 1, 0.02, 0.98) }) + [1, 2, 3].map((i) => { const a = k - i; return a < 0 ? '' : g(V.blok(-60, -12, 120, 20, '#fbf4e2', 4), { x: ((Math.floor(a) * 47 + i * 61) % 260) - 130, y: 690 + ((i * 17) % 40), r: (i * 23) % 30 - 15 }); }).join(''); };
function cel(t) { // tijd verstrijkt in één beeld: hij traint en wordt breder
  const u = t - S.cel, uur = (u * 24 / 1.0 + 8) % 24, fasen = [[0, 0], [1.0, 0.35], [2.0, 0.7], [3.0, 1]], i = Math.min(3, Math.floor(u)), breed = fasen[i][1], v = u - i, d = D2.decorCel({ uur, kalender: '', namen: [] });
  let man;
  if (i === 0 || i === 3) { const op = (1 - Math.cos(v * Math.PI * 2 * (i ? 1.4 : 1))) / 2, S0 = 0.74, B = P.maat(Q.coonanCel), y = lerp(945, 838, op), gy = (196 - y) / S0; man = g(Q.coonanCel({ breed, l: [-112, gy], r: [112, gy], handL: 'greep', handR: 'greep', voorL: false, voorR: false, kop: { lookY: -0.8, brow: 1, mond: -0.8, knijp: op * 0.7 } }), { x: 1210, y, s: S0 }); }
  else if (i === 1) { const a = Math.max(0, Math.sin(v * 19)), b = Math.max(0, -Math.sin(v * 19)); man = g(Q.coonanCel({ breed, draai: -0.5, leun: -5, l: [lerp(-92, -290, a), lerp(-610, -640, a)], r: [lerp(60, -210, b), lerp(-600, -650, b)], handL: 'greep', handR: 'greep', voorL: true, voorR: true, ky: 10, kop: { look: -0.9, brow: 1, mond: -0.8 } }), { x: 1130, y: 1000 - Math.abs(Math.sin(v * 9.5)) * 12, s: 0.8 }); }
  else { const q = (1 - Math.cos(v * Math.PI * 4)) / 2; man = g(Q.coonanCel({ breed, leun: -4, r: [lerp(178, 196, q), lerp(-345, -590, q)], handR: 'greep', vastR: g(V2.stoel({ kleur: ['#8a5436', '#4f2a20', '#b87a4c'] }), { x: 4, y: 250, s: 0.54 }), kop: { brow: 1, look: 0.7, lookY: 0.4, mond: -1, knijp: q * 0.6 } }), { x: 1080, y: 1000, s: 0.8 }); }
  return cam(d.achter + d.bed + g(blad(t), { x: 770, y: 250 }) + man + d.deur + d.voor, 1.06 + u * 0.03, 1000, 545);
}
// Op de muur: de wijk in krijt. lijnen: k 0..1 voor het raster, rond 0..1 voor de cirkel
const KP = (t) => { const a = []; for (let i = 0; i < 6; i++) a.push([[0, i * 74], [520, i * 74 - 20]]); for (let i = 0; i < 5; i++) a.push([[i * 130, 0 - i * 5], [i * 130 + 14, 372 - i * 5]]); return a; };
const krijt = (k, rond) => { const L = KP(); return L.map((l, i) => { const q = clamp(k * L.length - i); return q > 0 ? line([l[0], [lerp(l[0][0], l[1][0], q), lerp(l[0][1], l[1][1], q)]], 7, '#dcd8ca') : ''; }).join('') + (k > 0.95 ? line([[-70, -20], [-54, 90], [-74, 190], [-50, 290], [-66, 390]], 9, '#9fb6c0') : '') + (rond > 0 ? line(Array.from({ length: 40 }, (_, i) => i / 39).filter((q) => q <= rond).map((q) => { const a = -2.4 + q * 6.6, r = 1 + q * 0.06; return [255 + Math.cos(a) * 318 * r, 172 + Math.sin(a) * 236 * r]; }), 13, '#f4ead2') : ''); };
function kaart(t) { // hij tekent de wijk en zet er een kring om
  const u = t - S.kaart, k = lerp(0.5, 1, prog(u, 0.1, 1.5)), rond = smooth(prog(u, 1.75, 2.75)), d = D2.decorCel({ uur: 11, kalender: '' }), ox = 330, oy = 130;
  const L = KP(), n = Math.min(L.length - 1, Math.floor(k * L.length)), q = clamp(k * L.length - n), a = -2.4 + rond * 6.6, r = 1 + rond * 0.06;
  const punt = u < 1.5 ? [lerp(L[n][0][0], L[n][1][0], q), lerp(L[n][0][1], L[n][1][1], q)] : sl(u, [[1.5, [534, 352]], [1.75, [20, 13]]]), P0 = rond > 0 ? [255 + Math.cos(a) * 318 * r, 172 + Math.sin(a) * 236 * r] : punt;
  const om = smooth(prog(u, 3.0, 3.25)), X = clamp(ox + P0[0] + 150, 590, 870), Y = 1110, s = 0.95, hx = lerp((ox + P0[0] - X) / s, -190, om), hy = lerp((oy + P0[1] - Y) / s, -430, om);
  const Z = om > 0.5 ? { rug: false, draai: 0.4, l: [hx, hy], kop: { look: 0.9, mond: 0.9, brow: 0.6, blink: T.knipper(u, 3.3) } } : { rug: true, l: [hx, hy], armAchterL: true, kr: (P0[0] - 255) * 0.012, kx: (P0[0] - 255) * 0.02 };
  return cam(d.achter + g(krijt(k, rond), { x: ox, y: oy }) + d.bed + g(Q.coonanCel({ adem: Math.sin(t * 2), handL: 'schrijf', vastL: om < 0.5 ? V.blok(-22, -6, 24, 10, '#f4ead2', 3) : '', ...Z }), { x: X, y: Y, s }), 1.3 + u * 0.04, sl(u, [[0, 640], [3.9, 680]]), 470);
}
// De deur gaat open; in de gang staan al mannen te wachten
function uit(t) {
  const u = t - S.uit, open = sl(t, [[M.celdeur, 0], [40.45, 1, 'zacht']]), d = D2.decorCel({ uur: 11, deur: open, kalender: '' }), loopt = t > 40.2, fase = Math.max(0, t - 40.2) * 1.0, x = 1040 + P.STAP * (332 / 430) * 0.8 * fase, hup = (i) => smooth(prog(u, 0.3 + i * 0.14, 0.55 + i * 0.14));
  const gang = [[0, 1535, 0.66], [3, 1698, 0.63], [1, 1866, 0.66]].map(([i, X, s], n) => g(Q.schim(P.figuur({ ...MAAT[i], adem: Math.sin(t * 2 + n), draai: -0.3, l: [-110, -440], r: [110, -440] }), { kleur: '#151a28', rand: '#8a6f4a' }), { x: X + (1 - hup(n)) * 560, y: 925, s })).join('');
  const man = Q.coonanCel({ adem: Math.sin(t * 2), ...(loopt ? { houding: 'loop', draai: 0.8, fase } : { draai: 0.35 * prog(u, 0.5, 0.7) }), kop: { look: 0.9 * prog(u, 0.45, 0.55), mond: lerp(0, 1, prog(t, 39.9, 40.1)), brow: 0.5, blink: T.knipper(t, 38.5, 39.9) } });
  return cam(d.achter + g(krijt(1, 1), { x: 330, y: 130 }) + d.bed + gang + d.deur + d.voor + g(man, { x, y: 1000, s: 0.8 }), sl(u, [[0, 1.08], [3.19, 1.2]]), sl(u, [[0, 1000], [3.19, 1120]]), 545);
}

const SHOTS = [[S.haak, dak], [S.neer, haak], [S.kijk, neer], [S.rook, kijk], [S.straat, rook], [S.rand, straat], [S.foto, rand], [S.label, foto], [S.ploeg, label], [S.label2, ploeg], [S.cel, label2], [S.kaart, cel], [S.uit, kaart], [Infinity, uit]];
export const SNEDEN = Object.values(S);
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
