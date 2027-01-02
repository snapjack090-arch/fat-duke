// Hoofdstuk 5: THE STOCK CLERK. Scène 11 keuken (0 - 11.0), 12 magazijn en thuis (11.0 - 24.9), 13 stoep, zaal en ziekenhuis (24.9 - 40.95), 14 bar (40.95 - eind).
// Scène 13 is sober: geen grap, geen daad in beeld, geen effect. De teller boven NOT GUILTY klapt hier voor het eerst, naar 1.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import { ledemaat, hand } from '../../../assets/spoor-figuur.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[4];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  leger: 5.95, spiegel: 9.2, magazijn: 10.98, heli: 11.0, tellen: 14.0, thuis: 15.45, trap: 18.55, hosp1: 21.7, hosp2: 23.25,
  stoep: 24.9, zaal: 29.6, teller: 31.05, gang: 32.6, naam: 37.1, vrij: 40.95, kruk: 43.5, samen: 46.2, arm: 48.65,
};

// ==================== Scène 11: negen kinderen, één brood ====================
// Het brood gaat de tafel langs, komt bijna bij de kleinste en verdwijnt weer
function keuken(t) {
  const d = D2.decorI({ vol: true, t }), bx = sl(t, [[0, 750], [0.9, 750], [1.3, 940], [2.0, 940], [2.4, 1130], [2.9, 1130], [3.3, 1320], [3.65, 1320], [4.05, 1500], [4.72, 1500], [5.05, 1330, 'snel']]);
  const s = 0.95, br = lerp(1, 0.62, prog(t, 1, 4));
  const eet = (i) => { const k = Math.max(0, Math.sin(t * 2.6 + i * 1.9)); return k; };
  const kinderen = D2.PLEK_KIND.slice(0, 8).map((x, i) => {
    const naar = bx - x, pakt = Math.abs(naar) < 190, k = eet(i), rechts = naar >= 0, rel = naar / s, w = Q.gezin.basis[i], m = P.maat(w, { houding: 'zit', zitH: 290 });
    const hL = [-62, -372], hR = [lerp(62, 30, k), lerp(-372, m.mond + 26, k)], grijp = [clamp(rel, -165, 165) + (rechts ? -52 : 52), -392];
    return g(Q.gezin(i, { houding: 'zit', zitH: 290, l: pakt && !rechts ? grijp : hL, r: pakt && rechts ? grijp : hR, handL: 'greep', handR: 'greep', vastR: !(pakt && rechts) && k > 0.05 ? g(p([[-20, -16], [20, -18], [24, 12], [-18, 16]], '#eebb7c', 4), { y: -14 }) : '', draai: clamp(naar / 900, -0.4, 0.4), kop: { look: clamp(naar / 260, -0.95, 0.95), lookY: 0.7, blink: T.knippert(t, i + 2), mond: 0.4 } }), { x, y: 1010, s });
  }).join('');
  // De kleinste: alleen ogen en haar boven tafel, en dan een hand
  const op = sl(t, [[3.5, 0], [4.0, 1], [5.1, 1], [5.95, 0.35]]), reik = sl(t, [[3.9, 0], [4.62, 1], [4.95, 1], [5.1, 0.92], [5.95, 0.9]]), tik = t > 5.1 ? Math.abs(Math.sin((t - 5.1) * 9)) * 16 : 0;
  const kl = g(Q.featherstoneKind({ houding: 'zit', zitH: 290, draai: -0.25, l: [lerp(-70, -152, reik), lerp(-470, -712, reik) + tik * 1.6], handL: reik > 0.2 ? 'open' : 'rust', voorL: true, r: [36, -330], kop: { look: -0.95, lookY: 0.3, wide: t > 4.75 ? 0.55 : 0.25, blink: T.knipper(t, 2.6, 5.45), brow: t > 4.75 ? -1 : -0.6 } }), { x: 1728, y: 1262 - op * 34, s });
  const dek = D2.PLEK_KIND.slice(0, 8).map((x) => g(V2.bord(), { x, y: 706, s: 0.95 })).join('') + g(V2.pan({ t }), { x: 655, y: 694, s: 0.7 }) + g(V2.brood(), { x: bx, y: 696, s: 0.95 * br, sx: 1 });
  return cam(d.achter + kinderen + kl + d.tafel + dek, sl(t, [[0, 1.4], [3.6, 1.5], [4.6, 1.72], [5.95, 1.8]]), sl(t, [[0, 640], [0.5, 650], [3.7, 1340], [4.6, 1430], [5.95, 1445]]), sl(t, [[0, 590], [3.6, 600], [4.6, 596], [5.95, 600]]));
}

// Het wervingsbureau: hoed van vader, een kist en een diepe frons
const SERGEANT = { bouw: 'breed', dracht: 'overhemd', jas: ['#7b8552', '#474e30', '#a3ab77'], onder: 'wit', broek: 'bruin', huid: 'midden', haar: 'grijs', kapsel: 'kort', hoed: 'leger', snor: 'borstel', bril: 'half', w: 66, kin: 48 };
const JONG = { kapsel: 'kort', hoed: undefined, dracht: 'pak', jas: 'camel', das: 'wijn', onder: 'wit', broek: 'camel', bouw: { ...P.BOUW.smal, SW: 126, aw: 35, sz: 26, hs: 0.86, ml: 30 }, pand: 0.3 };
function werving(t) {
  const u = t - M.leger, zak = sl(t, [[7.1, 0], [7.32, 1, 'snel'], [7.75, 1], [8.0, 0, 'snel']]), duw = sl(t, [[7.35, 0], [7.65, 1], [8.05, 1], [8.35, 0]]), teen = sl(t, [[6.1, 0], [6.5, 1], [6.95, 1], [7.1, 0.3], [8.3, 0.3], [8.6, 1]]);
  let s = rect(-400, -400, 2720, 1300, '#7d8a66') + rect(-400, 560, 2720, 340, '#55613f') + line([[-400, 560], [2320, 560]], 7) + rect(-400, 890, 2720, 500, '#6a5040') + line([[-400, 890], [2320, 890]], 7);
  // meetlat aan de muur
  s += p([[1560, 90], [1640, 90], [1640, 890], [1560, 890]], '#f4ead2', 6) + Array.from({ length: 20 }, (_, i) => line([[1564, 130 + i * 38], [1564 + (i % 4 ? 26 : 52), 130 + i * 38]], 4)).join('') + p([[1552, 262], [1690, 262], [1690, 278], [1552, 278]], KW.rood, 5);
  s += p([[190, 120], [520, 120], [520, 440], [190, 440]], '#4a3a30', 7) + rect(206, 136, 298, 288, '#9fb8c4') + f([[206, 424], [206, 330], [300, 250], [380, 320], [430, 290], [504, 360], [504, 424]], '#55613f') + line([[355, 136], [355, 424]], 5);
  const X = 1320, Y = 872 - teen * 12, sc = 0.72, m = P.maat(P.featherstone, {}), dr = -0.35;
  const hand = [lerp(122, 66, duw), lerp(-430, m.kin - 120 + 40 * (1 - prog(t, 7.6, 8)), duw)];
  const kist = V.blok(X - 120, 872, 240, 62, KW.hout, 6) + line([[X - 116, 904], [X + 116, 904]], 4) + f([[X + 60, 876], [X + 116, 876], [X + 116, 930], [X + 50, 930]], KW.houtS);
  const man = g(P.featherstone({ ...JONG, wallen: false, tatoeage: '', draai: dr, l: [-130, -430], r: hand, handR: duw > 0.4 ? 'plat' : 'rust', voorR: false, kop: { look: -0.7, brow: 0.9, mond: -0.8, lid: 0.1, blink: zak > 0.5 ? 1 : T.knipper(t, 8.7) } }) + g(V.vilthoed().split(KW.hoed).join('#9a7448').split(KW.hoedS).join('#5c4028').split('#1d1526').join('#3f281e').split('#6f6482').join('#c9a270'), { x: m.x + dr * 8, y: m.kin - lerp(160, 92, zak), s: 0.9, sy: lerp(1, 1.34, zak), r: -3 + zak * 6 }), { x: X, y: Y, s: sc });
  const schrijft = t < 6.9 || t > 7.95, kijk = t > 6.9 && t < 7.95;
  const serg = g(P.figuur({ ...SERGEANT, houding: 'zit', zitH: 290, draai: kijk ? 0.5 : 0.2, l: [-90, -392], handL: 'plat', r: [70 + (schrijft ? Math.sin(t * 9) * 16 : 0), -396], handR: 'schrijf', vastR: g(V.potlood({ kleur: 'bruin' }), { x: -14, y: 16, s: 0.5 }), kop: { look: kijk ? 0.9 : 0.3, lookY: kijk ? 0 : 1, liftL: kijk ? 1 : 0, mond: -0.3, blink: T.knipper(t, 6.3, 7.85) } }), { x: 690, y: 1010, s: 0.84 });
  const J = D2.decorJ(), form = p([[610, 690], [790, 690], [812, 708], [590, 708]], KW.creme, 4) + line([[640, 698], [760, 698]], 3, KW.papierS);
  return cam(s + kist + man + serg + J.tafel + form, sl(u, [[0, 1.12], [1.1, 1.18], [1.5, 1.5], [3.3, 1.58]]), sl(u, [[0, 990], [1.1, 1000], [1.5, 1120], [3.3, 1110]]), sl(u, [[0, 540], [1.1, 520], [1.5, 420], [3.3, 425]]));
}

// De spiegel in de barak: wat hij is en wat hij wil zijn
const baret = (w) => p([[-w - 10, -148], [-w - 16, -182], [-w + 6, -222], [-4, -240], [w + 30, -226], [w + 62, -186], [w + 56, -150], [w + 22, -140], [w + 4, -156]], '#3f7a4c', 6) + f([[24, -236], [w + 28, -222], [w + 57, -185], [w + 52, -153], [w + 24, -145], [w + 8, -160], [30, -190]], '#234a30') + p([[-w - 10, -158], [w + 6, -158], [w + 6, -138], [-w - 10, -138]], '#1b3a24', 5) + p([[-34, -204], [-14, -204], [-14, -176], [-24, -164], [-34, -176]], KW.goud, 4);
const LEGERGROEN = { dracht: 'overhemd', jas: ['#7b8552', '#474e30', '#a3ab77'], broek: ['#7b8552', '#474e30', '#a3ab77'], kapsel: 'kort', wallen: false, tatoeage: '' };
function spiegel(t) {
  const sal = sl(t, [[9.55, 0], [9.9, 1, 'snel']]), sp = { bouw: { ...P.BOUW.smal, SW: 142, aw: 36, T: 340 }, ...LEGERGROEN, benen: false }, m = P.maat(P.featherstone, sp);
  const beeld = rect(-400, -700, 800, 900, '#cfe0d4') + D.stralen(0, -240, '#ffe9a8', 0.5, 16, t * 8) + g(P.featherstone({ ...sp, r: [lerp(150, 88, sal), lerp(-440, m.oog - 44, sal)], handR: 'plat', hrR: sal * -14, voorR: true, kop: { brow: 0.5, mond: 0.9 } }) + g(baret(56), { x: m.x, y: m.kin }), { y: 738, s: 1.05 });
  let s = rect(-400, -400, 2720, 1700, '#5f6a4a') + Array.from({ length: 12 }, (_, i) => line([[-300 + i * 200, -400], [-300 + i * 200, 1300]], 5, '#49533a')).join('');
  s += p([[700, 60], [1280, 60], [1280, 800], [700, 800]], '#8a5436', 9) + `<svg x="724" y="84" width="532" height="692" viewBox="-266 -430 532 692">${beeld}</svg>` + line([[724, 84], [1256, 84], [1256, 776], [724, 776], [724, 84]], 7) + f([[760, 84], [850, 84], [724, 470], [724, 220]], '#ffffff', 0.18);
  const rs = Math.sin(t * 2) * 2; // zelf, van achteren: smal en zonder baret
  return cam(s + g(P.featherstone({ ...LEGERGROEN, rug: true, benen: false, r: [lerp(112, 78, sal), lerp(-440, -890, sal)], handR: 'plat', voorR: false, adem: rs, leun: -1 }), { x: 560, y: 1640, s: 1.35 }), sl(t, [[M.spiegel, 1.04], [M.magazijn, 1.16]]), sl(t, [[M.spiegel, 930], [M.magazijn, 960]]), 500);
}

// ==================== Scène 12: het magazijn ====================
const sok = () => p([[-16, -66], [18, -66], [18, -6], [52, 14], [50, 36], [26, 42], [-14, 16]], '#e9dfc4', 5) + f([[6, -63], [15, -63], [15, -4], [49, 15], [47, 33], [28, 20], [4, 2]], '#b3a688') + line([[-15, -50], [17, -50]], 6, '#b8434e') + line([[-15, -38], [17, -38]], 4, '#b8434e');
const klembord = () => p([[-50, -62], [50, -62], [56, 66], [-54, 66]], '#8a5436', 5) + p([[-41, -48], [41, -48], [46, 56], [-44, 56]], KW.creme, 4) + [0, 1, 2, 3].map((i) => line([[-30, -28 + i * 20], [24, -28 + i * 20]], 3.5, '#8d7a62')).join('') + p([[-18, -74], [18, -74], [18, -54], [-18, -54]], KW.staal, 4);
function magazijn(t) {
  const heli = lerp(-250, 290, prog(t, 10.9, 12.75)), diep = smooth(prog(t, 12.3, 15.45)), d = D2.decorMagazijn({ diep: lerp(0.0, 0.95, diep), heli: t < 12.9 ? heli : undefined, t });
  const om = t > 12.72, s = lerp(0.92, 0.78, diep), x = lerp(620, 690, diep), y = lerp(1060, 1000, diep);
  const til = sl(t, [[13.0, 0], [13.35, 1], [13.95, 1], [14.2, 0.1]]), schr = t > 14.15 ? Math.sin(t * 16) * 9 : 0;
  const man = om
    ? g(Q.featherstoneJong({ draai: 0.3, l: [-96, -590], handL: 'greep', vastL: g(klembord(), { x: 26, y: -4, r: -4 }), r: til > 0.15 ? [lerp(60, 172, til), lerp(-560, -700, til)] : [-10 + schr, -612], handR: til > 0.15 ? 'greep' : 'schrijf', vastR: til > 0.15 ? g(sok(), { y: 96, s: 1.7 }) : '', voorR: false, kr: til * 4, kop: { look: til > 0.5 ? 0.9 : -0.2, lookY: til > 0.5 ? 0.2 : 1, mond: -0.5, lid: 0.3, blink: T.knipper(t, 13.1, 14.6) } }), { x, y, s })
    : g(Q.featherstoneJong({ rug: true, l: [-120, -450], r: [sl(t, [[11.6, 118], [12.1, 150]]), sl(t, [[11.6, -450], [12.1, -760], [12.72, -700]])], handR: 'open', kr: clamp(heli / 60, -4, 5), kx: clamp(heli / 40, -6, 6) }), { x, y, s });
  const doos = (X, Y, k) => g(V2.bewijsdoos({ tekst: '' }), { x: X, y: Y, s: k });
  const open = om ? g(p([[-120, -130], [120, -130], [150, -170], [-90, -170]], '#5c3e22', 6) + [-60, -10, 44].map((q) => g(sok(), { x: q, y: -138, s: 1.05, r: q * 0.2 })).join('') + V.blok(-120, -130, 240, 130, '#c9a06a', 7) + f([[50, -126], [116, -126], [116, -4], [30, -4]], '#8f6a3c') + V.blok(-60, -92, 90, 40, KW.creme, 4), { x: lerp(1010, 980, diep), y: lerp(1010, 915, diep), s: lerp(1.05, 0.85, diep) }) : doos(330, 1080, 1.1) + doos(330, 930, 1.05);
  return cam(d.achter + man + open, sl(t, [[M.magazijn, 1.55], [12.6, 1.4], [13.3, 1.15], [M.thuis, 1]]), sl(t, [[M.magazijn, 850], [12.7, 830], [13.3, 800], [M.thuis, 900]]), sl(t, [[M.magazijn, 440], [13.3, 520], [M.thuis, 540]]));
}
// Thuis, 1967: een man met een plunjezak in een straat die gewoon doorgaat
const plunje = () => p([[-34, -10], [-44, 50], [-46, 190], [-30, 214], [34, 214], [48, 190], [44, 50], [34, -10], [0, -28]], '#6f7a4c', 6) + f([[16, -18], [32, -8], [41, 50], [45, 188], [32, 210], [10, 210]], '#3f472b') + line([[-40, 30], [42, 30]], 5, '#3f472b');
const THUIS = { ...LEGERGROEN, dracht: 'windjack', streep: ['#7b8552', '#474e30'], onder: 'creme', broek: 'zwart', kapsel: 'veer', wallen: true };
function thuis(t) {
  const d = D.decorC({ t, licht: 'grijs', bord: '', raamvrouw: '' }), s = 0.46, loopt = t < 17.55, fase = Math.min(t - M.thuis, 2.1) * 0.92, x = 1060 - P.STAP * (450 / 430) * s * fase;
  const op = smooth(prog(t, 17.75, 18.2));
  const man = g(P.featherstone({ ...THUIS, houding: loopt ? 'loop' : 'sta', draai: -0.7, fase, ...(loopt ? { r: [126, -450] } : { l: [-112, -440], r: [118, -445] }), handR: 'greep', vastR: g(plunje(), { y: 8 }), kop: { look: -0.6, lookY: lerp(0.9, -0.8, op), lid: 0.35, brow: -0.6, mond: -0.4, blink: T.knipper(t, 16.6, 18.3) } }), { x, y: 896, s });
  const ander = g(P.buurt(1, { houding: 'loop', draai: 0.8, fase: (t - M.thuis) * 1.05 }), { x: 1290 + P.STAP * (440 / 430) * 0.4 * (t - M.thuis) * 1.05, y: 872, s: 0.4 });
  return cam(d.achter + ander + man + d.voor, 1.5 + 0.05 * (t - M.thuis), sl(t, [[M.thuis, 860], [17.6, 640], [M.trap, 630]]), 660);
}
// Op de stoep voor de deur: het ontslagpapier, dichtgevouwen
const papier = (k) => p([[-54, -36], [54, -36], [56, 34], [-54, 36]], KW.creme, 5) + (k > 0.5 ? line([[0, -34], [0, 34]], 3, '#b9ad90') : '') + [0, 1, 2].map((i) => line([[-40, -18 + i * 17], [lerp(38, -8, k), -18 + i * 17]], 3.5, '#8d7a62')).join('');
function trap(t) {
  const u = t - M.trap, d = D.decorC({ t, licht: 'grijs', bord: '', raamvrouw: '' }), vouw = smooth(prog(u, 1.2, 1.7)), zucht = hob(u, 1.7, 2.9), B = D.BORDES_C;
  const man = g(P.featherstone({ ...THUIS, houding: 'zit', zitH: 200, leun: 2, l: [-56, -395], r: [56, -395], handL: 'greep', handR: 'greep', tussen: '', ky: 8 + zucht * 5, adem: zucht * 2, kop: { look: sl(u, [[0, 0], [1.8, 0], [2.2, 0.8]]), lookY: u < 1.9 ? 1 : 0.2, lid: 0.45, brow: -0.8, mond: -0.5, blink: T.knipper(t, 19.3, 20.2, 21.1) } }) + g(papier(vouw), { y: -392, sx: lerp(1, 0.55, vouw) }) + g(P.featherstone({ ...THUIS, houding: 'zit', zitH: 200, leun: 2, l: [lerp(-60, -34, vouw), -395], r: [lerp(60, 34, vouw), -395], handL: 'greep', handR: 'greep', deel: 'voor', rand: -440 }), {}), { x: B.x - 70, y: 890, s: 0.5 });
  return cam(d.achter + g(plunje(), { x: B.x + 150, y: 790, s: 0.5 }) + man + d.voor, 2.15 + u * 0.09, B.x - 20 + u * 6, 655 - u * 6);
}
// Het ziekenhuis van buiten: hij gaat naar binnen in het voorjaar en komt er in de winter uit. Zelfde kader
function ziekenhuis(t) {
  const W = t >= M.hosp2, u = t - (W ? M.hosp2 : M.hosp1), muur = W ? '#8f9cab' : '#c3c2a4', muurS = W ? '#66737f' : '#94936f', gras = W ? '#dfe6ea' : '#7f9a68';
  let s = rect(-400, -400, 2720, 1700, W ? '#a9b8c6' : '#bcd3cb') + p([[-400, 130], [2320, 130], [2320, 800], [-400, 800]], muur, 7) + p([[-400, 96], [2320, 96], [2320, 142], [-400, 142]], muurS, 6);
  for (let i = -1; i < 9; i++) for (const y of [210, 480]) { const x = 60 + i * 250; if (x > 820 && x < 1200 && y > 400) continue; s += p([[x, y], [x + 120, y], [x + 120, y + 190], [x, y + 190]], '#e4e2d0', 6) + rect(x + 12, y + 12, 96, 166, (i * 3 + y) % 4 === 0 && W ? '#f0c878' : '#5d7480') + line([[x + 60, y + 10], [x + 60, y + 180]], 5) + line([[x + 10, y + 95], [x + 110, y + 95]], 5); }
  s += p([[850, 800], [850, 400], [960, 340], [1070, 400], [1070, 800]], muurS, 7) + rect(884, 440, 152, 360, '#2f4048') + p([[884, 440], [960, 440], [960, 800], [884, 800]], '#5f8278', 6) + p([[960, 440], [1036, 440], [1036, 800], [960, 800]], '#4f7068', 6) + [914, 992].map((x) => p([[x - 14, 480], [x + 32, 480], [x + 32, 610], [x - 14, 610]], '#dfe9df', 5)).join('');
  s += rect(-400, 800, 2720, 700, gras) + line([[-400, 800], [2320, 800]], 7) + p([[870, 800], [1050, 800], [1180, 1240], [740, 1240]], W ? '#b9c2c9' : '#cdbb94', 5) + p([[820, 790], [1100, 790], [1120, 822], [800, 822]], '#d8d4c0', 6);
  const tak = line([[1500, 880], [1496, 560], [1420, 430]], 30) + line([[1500, 880], [1496, 560], [1420, 430]], 18, '#6a4a38') + line([[1496, 590], [1590, 440]], 24) + line([[1496, 590], [1590, 440]], 13, '#6a4a38') + [[1420, 430, 1380, 340], [1420, 430, 1460, 330], [1590, 440, 1650, 350], [1590, 440, 1570, 320]].map(([a, b, c, e]) => line([[a, b], [c, e]], 9)).join('');
  const boom = W ? tak : tak + p([[1290, 420], [1330, 270], [1480, 190], [1640, 220], [1740, 340], [1710, 470], [1560, 540], [1370, 520]], '#6a9a5c', 7) + f([[1560, 205], [1638, 224], [1735, 340], [1705, 466], [1558, 535], [1600, 380]], '#44704a');
  const sneeuw = W ? Array.from({ length: 34 }, (_, i) => { const y = (V.rnd(i * 3) * 1100 + t * 90) % 1100; return ell(V.rnd(i * 7) * 1900 + Math.sin(t + i) * 20, y, 5, 5, '#ffffff'); }).join('') : '';
  const fase = u * 0.95, st = P.STAP * (450 / 430) * 0.44;
  const man = g(P.featherstone({ houding: 'loop', draai: W ? -0.8 : 0.8, fase, ...(W ? { ...THUIS, jas: 'marine', streep: P.STOF.marine } : THUIS), handR: 'greep', r: [W ? 96 : 108, -440], vastR: g(plunje(), { s: 0.75, y: 6 }), kop: { lookY: 1, lid: 0.4, brow: -0.7, mond: -0.5 } }), { x: W ? 860 - st * fase : 540 + st * fase, y: 905, s: 0.44 });
  return cam(s + boom + man + sneeuw, 1.25 + u * 0.04, W ? 850 : 860, 630);
}

// ==================== Scène 13: sober. Muziek valt weg ====================
function stoep(t) { // Alleen de deur. Hij zwaait uit en de kleur trekt weg
  const u = t - M.stoep, k = smooth(prog(t, 26.9, 29.2)), deur = clamp(0.42 + 0.42 * Math.exp(-u * 0.42) * Math.cos(u * 2.6) - 0.3 * prog(u, 2.2, 4.2));
  const d = D2.decorStoep({ deur, kleurloos: k, t });
  return cam(V2.ontkleur(d.achter, k) + d.voor, 1.05 + u * 0.1, lerp(1000, 1170, smooth(prog(u, 0, 4.7))), lerp(560, 590, prog(u, 0, 4.7)));
}
const KOUD = 0.7;
function zaal(t) { // De teller springt voor het eerst: 1. Geen grap, geen geluid
  const u = t - M.zaal, d = D.decorD({ teller: 1, tellerVorig: 0, rol: smooth(prog(t, M.teller, M.teller + 0.3)) }), koel = (s) => V2.ontkleur(V2.tint(s, '#c4d4e0', 0.7), KOUD);
  const rug = koel(g(Q.zaalwacht({ rug: true, benen: false }), { x: 1180, y: 1330, s: 0.95 }) + g(Q.featherstonePak({ rug: true, benen: false, kr: sl(t, [[M.teller + 0.2, 4], [M.teller + 0.7, -3]]), ky: sl(t, [[M.teller + 0.2, 10], [M.teller + 0.7, 0]]), adem: Math.sin(t * 2) }), { x: 1400, y: 1390, s: 0.95 }));
  return cam(koel(d.achter) + rug, 1.5 + u * 0.05, 1420, 470 - u * 6);
}
const PATIENT = (i, E) => P.figuur({ ...[{ bouw: 'oma', haar: 'grijs', kapsel: 'rol', bril: true, lippen: true }, { bouw: 'gewoon', haar: 'zwart', kapsel: 'kort', huid: 'donker', snor: 'borstel' }][i], dracht: 'overhemd', jas: ['#b8ccd0', '#74898f', '#dce8ea'], broek: ['#a9bfc4', '#6a8087', '#cddcdf'], onder: 'wit', ...E });
function gang(t) { // Gewone mensen die gewoon ziek zijn, en hij op de rand van een bed
  const u = t - M.gang, d = D2.decorGang({ kleurloos: 0.55 }), q = (s) => V2.ontkleur(s, 0.5), zh = 0.34, Y = 742;
  const oma = g(V2.klapstoel(), { x: 640, y: Y, s: zh }) + g(PATIENT(0, { houding: 'zit', zitH: 205, l: [-46, -300], r: [46, -300], handL: 'greep', handR: 'greep', tussen: g(V2.krant(), { y: -320, s: 0.5 }), kop: { lookY: 1, blink: T.knippert(t, 4) } }), { x: 640, y: Y, s: zh });
  const heer = g(PATIENT(1, { houding: u < 2.6 ? 'loop' : 'sta', draai: u < 2.6 ? -0.8 : -0.4, fase: u * 0.55, kop: { look: -0.5, blink: T.knippert(t, 7) } }), { x: 1330 - P.STAP * zh * Math.min(u, 2.6) * 0.55, y: Y - 8, s: zh });
  const ax = sl(t, [[32.6, 1750], [34.9, 1290], [36.2, 1290]]), lo = t < 34.9, glas = t > 35.5;
  const arts = g(Q.arts({ houding: lo ? 'loop' : 'sta', draai: -0.7, fase: (1750 - ax) / (P.STAP * (440 / 430) * 0.72), ...(lo ? {} : { l: sl(t, [[34.95, [-110, -470]], [35.35, [-205, -600]], [35.55, [-205, -600]], [36.0, [-104, -440]]]) }), handL: glas ? 'rust' : 'greep', vastL: glas ? '' : g(V2.glas({ soort: 'laag', vol: 0 }), { y: 22 }), kop: { look: -0.6, lookY: 0.5, mond: 0.4, brow: -0.3, blink: T.knipper(t, 35.8) } }), { x: ax, y: 985, s: 0.78 });
  const neem = sl(t, [[35.25, 0], [35.5, 1], [35.8, 1], [36.3, 0]]);
  const man = g(Q.featherstoneZiek({ houding: 'zit', zitH: 330, l: [-40, -350], r: [lerp(44, 205, neem), lerp(-350, -585, neem)], handL: 'rust', handR: neem > 0.3 || glas ? 'greep' : 'rust', vastR: glas ? g(V2.glas({ soort: 'laag', vol: 0 }), { y: 22 }) : '', draai: neem * 0.35, ky: lerp(14, 4, neem), adem: Math.sin(t * 1.6), kop: { look: neem * 0.8, lookY: lerp(1, 0.2, neem), lid: 0.4, brow: -0.6, mond: -0.3, blink: T.knipper(t, 33.5, 34.9, 36.6) } }), { x: 960, y: 980, s: 0.8 });
  return cam(d.achter + q(heer + oma) + d.bed + q(man + arts), sl(u, [[0, 1.5], [4.5, 1.08]]), 960 + u * 8, sl(u, [[0, 470], [4.5, 545]]));
}

// ==================== De bar: 1971 en daarna, en 1975 ====================
const KLANT = [[520, (q) => P.buurt(5, q)], [960, (q) => Q.klant(0, { ...q })], [1180, (q) => Q.sixties(2, { hoed: 'klep', ...q })], [1400, (q) => P.buurt(0, q)]];
const zitB = (w, x, q = {}) => g(w({ houding: 'zit', zitH: 370, ...q }), { x, y: 950, s: 0.8 });
function naam(t) { // Iemand noemt de naam. Het gesprek stopt en iedereen kijkt naar de deur
  const d = D2.decorB({ licht: 'laat', kapstok: { hoed: true }, t }), stil = 37.95, schrik = (i) => sl(t, [[stil + i * 0.09, 0], [stil + 0.3 + i * 0.09, 1, 'snel']]), q = (s) => V2.ontkleur(V2.tint(s, '#a4acd8', 0.45), 0.35);
  const bar = g(Q.barman({ draai: -0.3 * schrik(0), l: [-50, -505], r: [70 + (t < stil ? Math.sin(t * 9) * 26 : 20), -500], handL: 'greep', handR: 'plat', vastL: g(V2.glas({ vol: 0 }), { y: 34 }), kop: { look: lerp(0.3, -0.9, schrik(0)), lookY: lerp(1, 0, schrik(0)), wide: schrik(0) * 0.3, brow: -0.5 * schrik(0), blink: T.knipper(t, 37.5, 39.5) } }), { x: 760, y: 900, s: 0.76 });
  const wie = KLANT.slice(1).map(([x, w], i) => { const k = schrik(i + 1), pr = t < stil ? Math.sin(t * 7 + i * 2) : 0, hoed = i === 1 ? sl(t, [[39.0, 0], [39.4, 1], [40.1, 1], [40.5, 0]]) : 0; return zitB(w, x, { draai: lerp([0.45, -0.45, -0.3][i], -0.6, k), r: i === 1 ? [lerp(70, 90, hoed), lerp(-400, -838, hoed)] : [110, -430 + pr * 26], handR: hoed > 0.3 ? 'greep' : pr > 0 ? 'open' : 'rust', kr: pr * 2 + hoed * 4, kop: { look: lerp([0.9, -0.9, -0.9][i], -0.95, k), brow: -0.8 * k, mond: lerp(0.6, -0.7, k), open: t < stil ? Math.max(0, pr) * 0.35 * (i === 1 ? 1 : 0) : 0, wide: k * 0.3, blink: T.knippert(t, i + 3) } }); }).join('');
  return cam(d.achter + q(bar) + d.toog + d.krukken + q(wie) + d.voor, sl(t, [[M.naam, 1.3], [stil, 1.34], [39.0, 1.16], [M.vrij, 1.1]]), sl(t, [[M.naam, 1090], [stil, 1070], [39.2, 850], [M.vrij, 830]]), 520);
}
const KRUKKEN = [520, 960, 1180, 1400];
const coonanZit = (t, e = {}) => zitB(P.coonan, 960, { adem: Math.sin(t * 1.9), ...e });
const stapx = (t, x) => lerp(x, 715, prog(t, 44.0, 44.5));
function binnen(t) { // 1975. Hij loopt naar binnen en er wordt ruimte gemaakt. Coonan zet een kruk klaar
  const d = D2.decorB({ t, krukken: [960, 1400], kapstok: { hoed: true } }), start = 41.0, aan = 42.7, F = Math.min(t, aan) - start, fase = Math.max(0, F) * 1.02, st = P.STAP * (450 / 430) * 0.82, x = -20 + st * fase, loopt = t < aan;
  const sch = sl(t, [[M.kruk, 0], [M.kruk + 0.42, 1]]), kx = lerp(850, 742, sch);
  const weg = sl(t, [[41.6, 0], [43.1, 1]]), faseK = weg * 2; // klant op de middelste kruk pakt zijn glas en vertrekt
  const k3 = weg < 0.02 ? zitB(KLANT[2][1], 1180, { draai: -0.4, kop: { look: -0.9, brow: -0.8, wide: 0.3 } }) : g(KLANT[2][1]({ houding: 'loop', draai: 0.8, fase: faseK, kop: { look: weg < 1 ? 0.5 : -0.9, brow: -0.9, mond: -0.7 } }), { x: 1180 + P.STAP * (360 / 430) * 0.8 * faseK, y: 985, s: 0.8 });
  const k4 = zitB(KLANT[3][1], 1400, { draai: sl(t, [[41.9, -0.5], [42.3, 0.5]]), kop: { look: sl(t, [[41.9, -0.9], [42.3, 0.9]]), lookY: t > 42.3 ? 0.8 : 0, brow: -0.6, mond: -0.5, blink: T.knippert(t, 9) } });
  const bar = g(Q.barman({ draai: -0.3, l: [-60, -505], r: [60, -505], handL: 'plat', handR: 'plat', kop: { look: -0.9, lookY: 0.3, brow: -0.4, blink: T.knipper(t, 42.6) } }), { x: 1290, y: 900, s: 0.76 });
  const reik = sl(t, [[43.05, 0], [43.4, 1], [44.0, 1], [44.5, 0]]), C = coonanZit(t, { draai: -0.45, leun: -7 * reik, l: [lerp(-76, clamp((kx - 905) / 0.8, -250, -70), reik), lerp(-400, -372, reik)], handL: reik > 0.5 ? 'plat' : 'rust', kop: { look: -0.9, mond: 1, blink: T.knipper(t, 41.9, 44.7) } });
  // zitten: van staan naar de kruk
  const zit = smooth(prog(t, 44.5, 44.95)), kalm = { look: 0.6, lookY: 0.2, mond: -0.2, blink: T.knipper(t, 42.2, 44.2, 45.4) };
  const man = loopt ? g(P.featherstone({ houding: 'loop', draai: 0.75, fase, kop: kalm }), { x, y: 990, s: 0.82 }) : zit <= 0 ? g(P.featherstone({ houding: t > 44.0 ? 'loop' : 'sta', fase: fase + (stapx(t, x) - x) / st, draai: 0.5, kop: { ...kalm, lookY: t > M.kruk ? 1 : 0.2 }, ky: t > M.kruk ? 5 : 0 }), { x: stapx(t, x), y: 990, s: 0.82 }) : g(P.featherstone({ houding: 'zit', zitH: lerp(430, 370, zit), draai: 0.45, kop: kalm }), { x: lerp(715, 742, zit), y: lerp(985, 950, zit), s: lerp(0.82, 0.8, zit) });
  const kruk = g(V2.barkruk(), { x: kx, y: 950, r: sch > 0 && sch < 1 ? -3 : 0 });
  return cam(d.achter + bar + d.toog + d.krukken + kruk + k3 + k4 + C + man + d.voor, sl(t, [[M.vrij, 1.1], [43.1, 1.12], [43.5, 1.34], [M.samen, 1.46]]), sl(t, [[M.vrij, 830], [41.6, 830], [43.1, 850], [43.5, 790], [M.samen, 850]]), sl(t, [[M.vrij, 520], [43.1, 530], [43.5, 525], [M.samen, 490]]));
}
function samen(t) { // Twee glazen. Coonan lacht alleen met zijn mond
  const d = D2.decorB({ t, krukken: [742, 960, 1400], kapstok: { hoed: true } }), geef = sl(t, [[46.4, 0], [46.9, 1], [47.15, 1], [47.5, 0]]), heeft = t > 47.08, proost = sl(t, [[47.7, 0], [48.1, 1], [M.arm, 1]]), bier = (v = 0.8) => g(V2.glas({ vol: v }), { y: 48, s: 1.35 });
  const C = coonanZit(t, { draai: -0.4, l: heeft && geef < 0.05 ? [-90, -420] : [lerp(-92, -168, geef), lerp(-520, -600, geef)], handL: heeft && geef < 0.3 ? 'rust' : heeft ? 'open' : 'greep', vastL: heeft ? '' : bier(), r: [lerp(128, 120, proost), lerp(-520, -700, proost)], handR: 'greep', vastR: bier(), kop: { look: -0.9, mond: 1, blink: T.knipper(t, 47.3) } });
  const F = zitB(P.featherstone, 742, { draai: 0.4, l: [-96, -400], r: heeft ? [lerp(104, 112, proost), lerp(-590, -560, proost)] : [lerp(86, 108, geef), lerp(-400, -600, geef)], handR: 'greep', vastR: heeft ? bier() : '', kop: { look: 0.8, lookY: proost > 0.5 ? 0.9 : 0.1, brow: -0.2, mond: -0.15, blink: T.knipper(t, 46.7, 48.2) } });
  const ver = zitB(KLANT[3][1], 1400, { draai: 0.5, kop: { look: sl(t, [[47.4, 0.9], [47.6, -0.9, 'snel'], [48.0, -0.9], [48.2, 0.9]]), lookY: 0.5, brow: -0.6, mond: -0.5, blink: T.knippert(t, 9) } });
  return cam(d.achter + d.toog + d.krukken + ver + C + F, sl(t, [[M.samen, 1.75], [M.arm, 1.95]]), sl(t, [[M.samen, 860], [M.arm, 850]]), sl(t, [[M.samen, 400], [M.arm, 420]]));
}
// De arm op de bar. De mouw schuift omhoog terwijl hij naar zijn glas reikt: MICKEY
function onderarm(t) {
  const u = t - M.arm, r = sl(u, [[0, 0], [0.25, 0], [0.95, 1]]), K = P.STOF.spijker, h = P.HUID.licht, hx = lerp(900, 1235, r), hy = lerp(668, 640, r), a = [hx - 760, hy + 130], dx = hx - a[0], dy = hy - a[1], hoek = (Math.atan2(dy, dx) * 180) / Math.PI, draai = sl(u, [[2.9, 0], [3.3, 7], [3.9, -5], [4.5, 0]]);
  const L = Math.hypot(dx, dy), mouw = lerp(0.86, 0.3, sl(u, [[0.25, 0], [1.05, 1]])), pt = (k, v) => { const ux = dx / L, uy = dy / L; return [a[0] + dx * k - uy * v, a[1] + dy * k + ux * v]; };
  let s = D2.decorToog() + f(V.veelhoek(hx - 300, 800, 470, 20, 0, 40), INK, 0.28);
  const glas = g(P.dun(V2.glas({ vol: 0.75 }), 0.75), { x: 1360, y: 800, s: 3.3, r: draai * 0.25 });
  const w0 = 112, w1 = 66, onder = [pt(0.1, -w0), pt(0.45, -w0 * 0.98), pt(1, -w1), pt(1, w1), pt(0.45, w0 * 0.92), pt(0.1, w0)];
  s += p(onder, h[0], 9) + f([pt(0.1, w0 * 0.42), pt(0.45, w0 * 0.4), pt(1, w1 * 0.4), pt(1, w1 - 4), pt(0.45, w0 * 0.92 - 4), pt(0.1, w0 - 4)], h[1]);
  const [tx, ty] = pt(0.655, 34); s += text('MICKEY', tx, ty, 128, { fill: '#27406b', sw: 0, ls: 6, r: hoek + 1 });
  // mouw van spijkerstof, in plooien opgeschoven
  const kr = 1 - prog(mouw, 0.3, 0.86), m = [pt(-0.6, -170), pt(mouw - 0.05, -w0 * lerp(1.0, 1.26, kr)), pt(mouw - 0.05, w0 * lerp(1.0, 1.2, kr)), pt(-0.6, 190)];
  s += p(m, K[0], 9) + f([pt(-0.6, 60), pt(mouw - 0.05, 40), pt(mouw - 0.05, w0 * lerp(0.96, 1.16, kr)), pt(-0.6, 184)], K[1]) + [0.1, 0.2].map((q) => line([pt(mouw - q - 0.04, -w0 * 1.02), pt(mouw - q - 0.07, 0), pt(mouw - q - 0.03, w0 * 0.9)], 7 * kr + 0.5, K[1])).join('') + p([pt(mouw - 0.06, -w0 * lerp(1.06, 1.34, kr)), pt(mouw + 0.035, -w0 * lerp(1.02, 1.3, kr)), pt(mouw + 0.035, w0 * lerp(1.0, 1.24, kr)), pt(mouw - 0.06, w0 * lerp(1.04, 1.28, kr))], K[2], 9);
  const hnd = P.dun(hand(r > 0.9 ? 'greep' : 'open', h[0], h[1], false), 0.6);
  return cam(s + (r > 0.9 ? glas + g(hnd, { x: hx, y: hy, s: 3.1, r: hoek + draai * 0.4 }) : g(hnd, { x: hx, y: hy, s: 3.1, r: hoek }) + glas), sl(u, [[0, 1.08], [1.2, 1.14], [4.93, 1.42]]), sl(u, [[0, 940], [1.2, 930], [4.93, 900]]), sl(u, [[0, 600], [1.2, 600], [4.93, 655]]));
}

const SHOTS = [[M.leger, keuken], [M.spiegel, werving], [M.magazijn, spiegel], [M.thuis, magazijn], [M.trap, thuis], [M.hosp1, trap], [M.stoep, ziekenhuis], [M.zaal, stoep], [M.gang, zaal], [M.naam, gang], [M.vrij, naam], [M.samen, binnen], [M.arm, samen], [Infinity, onderarm]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
