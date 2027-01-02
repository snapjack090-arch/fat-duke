// Hoofdstuk 10: THE TATTOO. Scène 26 de rechtszaal (0 - 23.45), 27 de balie (23.45 - 39.85), 28 het formulier en de pruik (39.85 - eind).
// De twee lege getuigenstoelen zijn sober: geen figuren, geen grap, bijna geen beweging. De teller springt hier van 2 naar 3, in het kader van h5 en h6.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import { hand } from '../../../assets/spoor-figuur.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[9];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  twee: 5.45, stoelen: 8.85, hamer: 12.95, klop: 14.1, deur: 14.5, kraag: 15.7, teller: 17.3, mappen: 19.3,
  salon: 23.45, biljet: 27.5, kijk: 29.45, arm: 32.35, schrijf: 34.8, blok: 37.55, potlood: 38.8, form: 39.85, pruik: 43.5,
};

// ==================== Scène 26: de rechtszaal ====================
const rechter = (t, e = {}) => P.figuur({ bouw: 'vrouw', dracht: 'toga', jas: 'zwart', onder: 'wit', huid: 'midden', haar: 'grijs', kapsel: 'rol', bril: 'half', w: 56, kin: 31, lippen: true, benen: false, l: [-90, -470], r: [90, -470], handL: 'plat', handR: 'plat', kop: { look: 0.6, lookY: 0.2, blink: T.knippert(t, 5) }, ...e });
const coonan = (q) => Q.coonanPak({ kaartje: false, jas: 'zwart', broek: 'zwart', ...q });
function zaal(t) { // Begint op de teller, die nog op 2 staat, en trekt open tot twee beklaagden
  const d = D.decorD({ teller: 2 }), kijk = sl(t, [[3.6, -0.7], [3.85, 0.9, 'snel'], [4.5, 0.9], [4.75, -0.7]]);
  const C = g(coonan({ draai: -0.35, l: [-130, -330], r: [130, -330], kop: { look: -0.7, mond: 1, blink: T.knipper(t, 3.3, 4.9) } }), { x: 950, y: 1000, s: 0.8 });
  const F = g(Q.featherstonePak({ draai: kijk > 0 ? 0.3 : -0.3, kop: { look: kijk, lookY: kijk > 0 ? -0.5 : 0.1, brow: -0.5, blink: T.knipper(t, 3.9) } }), { x: 1185, y: 1000, s: 0.8 });
  return cam(d.achter + g(rechter(t), { x: 660, y: 830, s: 0.66 }) + d.balie + C + F, sl(t, [[0, 2.0], [2.3, 1.95], [3.6, 1.12], [M.twee, 1.16]]), sl(t, [[0, 1510], [2.3, 1500], [3.6, 1010], [M.twee, 1030]]), sl(t, [[0, 440], [2.3, 440], [3.6, 530], [M.twee, 520]]));
}
function twee(t) { // Coonan trekt zijn manchet recht en lacht met alleen zijn mond. Featherstone ziet het
  const u = t - M.twee, d = D.decorD({ teller: 2 }), man = sl(t, [[5.7, 0], [6.1, 1], [7.0, 1], [7.4, 0]]), zie = sl(t, [[6.5, 0], [6.7, 1, 'snel'], [7.9, 1], [8.1, 0]]), trek = man > 0.9 ? Math.sin(t * 12) * 7 : 0;
  const C = g(coonan({ draai: lerp(-0.25, 0.3, smooth(prog(t, 7.3, 7.7))), l: [lerp(-130, -6, man), lerp(-330, -452, man)], r: [lerp(130, 58 + trek, man), lerp(-330, -446, man)], handL: 'greep', handR: man > 0.5 ? 'greep' : 'rust', kop: { look: t > 7.5 ? 0.9 : -0.3, mond: 1, blink: T.knipper(t, 6.3, 8.3) } }), { x: 860, y: 1000, s: 0.8 });
  const F = g(Q.featherstonePak({ draai: lerp(0, -0.45, zie), ky: hob(t, 8.1, 8.4) * 8, kop: { look: lerp(0, -0.9, zie), lookY: lerp(0.5, 0.2, zie), brow: -0.7, mond: -0.3, blink: T.knipper(t, 6.05, 7.3, 8.5) } }), { x: 1120, y: 1000, s: 0.8 });
  return cam(d.achter + d.balie + C + F, 1.75 + u * 0.05, 1000, 450);
}
function stoelen(t) { // Twee lege stoelen. Meer niet
  const u = t - M.stoelen, d = D.decorD({ teller: 2 });
  return cam(D2.leegD(d.achter + d.balie) + g(D2.getuigenstoelenD(), { x: 1040, y: 930, s: 0.9 }), 1.5 + u * 0.03, sl(t, [[M.stoelen, 1030], [11.4, 1045], [M.hamer, 1110]]), 690);
}
const hamer = () => p([[-12, 0], [12, 0], [14, 330], [-14, 330]], KW.hout, 8) + f([[3, 4], [9, 4], [11, 326], [3, 326]], KW.houtS) + p([[-130, -72], [130, -72], [130, 72], [-130, 72]], '#8a5436', 9) + f([[-126, 22], [126, 22], [126, 68], [-126, 68]], '#4f2a20') + [-1, 1].map((z) => p([[z * 130, -84], [z * 92, -84], [z * 92, 84], [z * 130, 84]], KW.goud, 7)).join('');
const kleed = (svg, van, naar) => P.STOF[van].reduce((q, c, i) => q.split(c).join(P.STOF[naar][i]), svg);
function klap(t) { // Zelfde hamer als in hoofdstuk 6
  const na = t > M.klop ? Math.exp(-(t - M.klop) * 9) * 9 : 0, r = sl(t, [[M.hamer, -6], [13.55, -8], [13.9, 30], [M.klop, -2], [14.2, 5], [14.35, 2]]), rr = t > 13.9 && t < M.klop ? lerp(30, -2, easeIn(prog(t, 13.9, M.klop))) : r, [dx, dy] = T.schok(t, M.klop, 9), d = D.decorD({});
  let s = T.camera(d.achter, { z: 1.9, cx: 760, cy: 380, naarX: 960, naarY: 330 }) + rect(-100, 730, 2120, 500, '#b4713f') + line([[-100, 730], [2020, 730]], 9) + rect(-100, 735, 2120, 24, '#d99a5c') + f([[1400, 760], [2020, 760], [2020, 1230], [1200, 1230]], '#7c4528') + f(V.veelhoek(770, 838, 250, 18, 0, 46), INK, 0.35) + p([[560, 790], [960, 790], [990, 850], [530, 850]], '#8a5436', 9) + f([[820, 794], [956, 794], [984, 846], [850, 846]], '#4f2a20');
  s += g(g(hamer(), { r: -90, y: 0, x: -520 }) + kleed(g(P.losseArm({ lijn: 0.6, wie: 'pak', van: 20, hand: 'greep' }), { x: -215, y: 0, s: 2.1 }), 'marine', 'zwart'), { x: 1290, y: 710 - na, r: rr });
  return cam(s, 1.02 + (t - M.hamer) * 0.03, 960, 540, { dx, dy });
}
// Alleen het deurblad, zodat wie erdoor loopt erachter verdwijnt. Zelfde rekenwerk als deurNG()
function deurblad(k) {
  const { x, y } = D.DEUR_D, w = 110, h = 430, X = lerp(w, -w * 0.72, k), dy = 34 * k, pt = (u, v) => [x + lerp(-w, X, u), y + lerp(-h, 0, v) + lerp(0, lerp(-dy * 0.5, dy, v), u)], pan = (a, b, c, e, kl) => p([pt(a, b), pt(c, b), pt(c, e), pt(a, e)], kl, 5);
  return p([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], '#8a4f32', 7) + f([pt(0.72, 0.01), pt(0.98, 0.01), pt(0.98, 0.99), pt(0.6, 0.99)], '#55301f') + pan(0.14, 0.07, 0.86, 0.4, '#dfe9df') + pan(0.14, 0.5, 0.86, 0.92, '#55301f') + ell(...pt(0.9, 0.53), 11 * (1 - k * 0.5), 11, KW.goud, 4);
}
const wacht = (t, e = {}) => g(Q.zaalwacht({ draai: -0.3, kop: { look: -0.8, blink: T.knippert(t, 6) }, ...e }), { x: 1735, y: 892, s: 0.4 });
function deur(t) { // Featherstone mag door de deur. Coonan wil mee, maar een hand pakt hem bij zijn kraag
  const d = D.decorD({ teller: 2, deur: 1 }), s = 0.4, a = M.deur - 0.25;
  const fF = (t - a) * 1.5, xF = 1290 + P.STAP * (450 / 430) * s * fF, yF = lerp(890, 868, prog(t, a, 15.4)), F = xF < 1620 ? `<svg x="1100" y="380" width="507" height="520" viewBox="1100 380 507 520">${g(Q.featherstonePak({ houding: 'loop', draai: 0.7, fase: fF, kop: { look: 0.8, brow: -0.5 } }), { x: xF, y: yF, s })}</svg>` : '';
  const grijp = t >= M.kraag, fC = Math.min(t, M.kraag) - a, sleep = easeIn(prog(t, 16.15, 17.05)), xC = 1085 + P.STAP * (332 / 430) * s * fC * 2.2 - sleep * 620, ruk = grijp ? Math.exp(-(t - M.kraag) * 6) * Math.sin((t - M.kraag) * 20) : 0, yC = 892;
  const C = g(coonan({ houding: grijp && sleep < 0.01 ? 'sta' : 'loop', fase: sleep > 0.01 ? -sleep * 3.4 : fC * 2.2, draai: 0.6, leun: grijp ? -7 - ruk * 8 : 3, l: grijp ? [-150, -420 - Math.sin(t * 15) * 26] : [-130, -330], r: grijp ? [188, -520 + Math.sin(t * 13) * 24] : [138, -340], handL: grijp ? 'open' : 'rust', handR: grijp ? 'open' : 'rust', kop: { look: 0.9, mond: grijp ? -0.6 : 1, wide: grijp ? 0.8 : 0, brow: grijp ? -0.8 : 0.3, blink: T.knipper(t, 16.0) } }), { x: xC, y: yC, s });
  const komt = prog(t, 14.75, M.kraag), xR = lerp(790, xC - 138, komt) - ruk * 6, k = smooth(prog(t, M.kraag - 0.3, M.kraag)), rl = komt < 1 || sleep > 0.01;
  const R = g(Q.rechercheurBuiten({ houding: rl ? 'loop' : 'sta', fase: komt < 1 ? (xR - 790) / (P.STAP * s) : -sleep * 2.6, draai: 0.6, l: [-130, -440], r: [lerp(126, (xC - 42 - xR) / s, k), lerp(-440, -640, k)], handR: k > 0.5 ? 'greep' : 'rust', kop: { look: 0.8, mond: -0.3, blink: T.knipper(t, 15.3, 16.6) } }), { x: xR, y: 896, s });
  return cam(d.achter + F + deurblad(1) + wacht(t, { kop: { look: t < 15.5 ? -0.5 : -0.95, liftL: t > 16.2 ? 1 : 0, blink: T.knipper(t, 15.2, 16.7) } }) + C + R, sl(t, [[M.deur, 1.5], [M.teller, 1.56]]), sl(t, [[M.deur, 1350], [15.6, 1310], [M.teller, 1290]]), sl(t, [[M.deur, 530], [M.teller, 536]]));
}
function teller(t) { // 2 wordt 3. De zaalwacht kijkt ernaar, en dan naar ons
  const d = D.decorD({ teller: 3, tellerVorig: 2, rol: smooth(prog(t, 18.0, 18.32)), deur: 1 - smooth(prog(t, 17.4, 17.9)) });
  return cam(d.achter + wacht(t, { ky: hob(t, 18.35, 18.6) * -4, kop: { look: sl(t, [[18.75, -0.9], [18.9, 0, 'snel']]), lookY: t < 18.75 ? -1 : 0, liftL: 1, liftR: 1, blink: T.knipper(t, 17.7, 19.0) } }), 2.0 + (t - M.teller) * 0.08, 1545, 405);
}
// Drie mappen, drie keer hetzelfde stempel. Het andere stempel is nooit gebruikt
const groen = '#2f7a4c';
const map = () => f(V2.q4(-190, -230, 410, 500), INK, 0.35) + p([[-200, -240], [-190, -282], [-50, -282], [-36, -240], [200, -240], [200, 250], [-200, 250]], '#c49a50', 8) + p(V2.q4(-200, -228, 400, 478), '#d9b36a', 8) + f([[90, -224], [196, -224], [196, 246], [30, 246]], '#a07a38') + [0, 1, 2].map((i) => line([[-150, -170 + i * 30], [90 - i * 50, -170 + i * 30]], 7, '#8d7a62')).join('');
const stempel = (k) => (k <= 0 ? '' : g(`<rect x="-166" y="-54" width="332" height="108" fill="none" stroke="${groen}" stroke-width="10"/>` + text('NOT GUILTY', 0, 29, 78, { fill: groen, sw: 0, ls: 2 }), { y: 70, r: -9, s: lerp(1.7, 1, easeOut(k)) }));
const blokG = () => f(V2.q4(-150, -80, 330, 190), INK, 0.35) + p(V2.q4(-165, -95, 330, 190), '#8a5436', 8) + f([[70, -91], [161, -91], [161, 91], [30, 91]], '#4f2a20') + p(V2.q4(-136, -62, 272, 124), KW.creme, 6) + text('GUILTY', 0, 33, 90, { fill: KW.roodS, sw: 0, ls: 4 }) + g(V2.spinnenweb({ R: 150 }), { x: -165, y: -95 }) + g(V2.spinnenweb({ R: 120 }), { x: 165, y: 95, r: 180 });
function mappen(t) {
  const bg = rect(-300, -300, 2600, 1700, '#b4713f') + [60, 300, 560, 800, 1020].map((y, i) => line([[-280, y], [2280, y + (i % 2 ? 16 : -12)]], 6, '#96592f')).join('') + f([[1500, -300], [2300, -300], [2300, 1400], [1100, 1400]], '#7c4528', 0.45);
  const M3 = [0, 1, 2].map((i) => { const a = 19.42 + i * 0.36, k = easeOut(prog(t, a, a + 0.36)), b = 20.75 + i * 0.4, x = 330 + i * 455; return k <= 0 ? '' : g(map() + stempel(prog(t, b, b + 0.14)), { x, y: lerp(-420, 440, k) + hob(t, b + 0.1, b + 0.25) * 8, r: [-3, 2, -1.5][i] + (1 - k) * 8, s: 0.94 }); }).join('');
  const spin = smooth(prog(t, 22.1, 23.1)), sx = 1688 + 90 * spin, sy = 360 - 40 * spin, poot = Math.sin(t * 22) * 4;
  const S = g([-1, 1].map((z) => [0, 1, 2].map((i) => line([[0, 0], [z * (16 + i * 4), -12 + i * 10 + poot * (i % 2 ? 1 : -1)], [z * (26 + i * 3), -6 + i * 12]], 3.5)).join('')).join('') + ell(0, 0, 11, 14, INK), { x: sx, y: sy, r: 60 });
  return cam(bg + M3 + g(blokG(), { x: 1690, y: 450, r: 4 }) + S, sl(t, [[M.mappen, 1], [21.85, 1.03], [22.7, 1.75], [M.salon, 1.85]]), sl(t, [[M.mappen, 850], [21.85, 900], [22.7, 1600], [M.salon, 1625]]), sl(t, [[M.mappen, 510], [21.85, 520], [22.7, 480], [M.salon, 475]]));
}

// ==================== Scène 27: de balie ====================
const BX = 680, FX = 1385;
const balie = (t, zij, hij, extra = '', boven = '') => { const d = D2.decorL({ soort: 'salon', t }); return d.achter + g(Q.baliemedewerkster(zij), { x: BX, y: 1000, s: 0.8 }) + d.tafel + extra + hij + boven; };
const mick = (t, e = {}) => P.featherstone({ mouwop: true, ...e });
const gieter = () => p([[-46, -14], [40, -14], [46, 58], [-50, 58]], '#35618a', 6) + f([[14, -11], [37, -11], [43, 55], [20, 55]], '#1c3552') + line([[-46, 40], [-104, -16]], 17) + line([[-46, 40], [-104, -16]], 8, '#35618a');
function salon(t) { // Ze geeft de plant water. Hij komt binnen en legt een biljet neer
  const a = 23.7, aan = 25.75, fase = Math.max(0, Math.min(t, aan) - a) * 0.95, st = P.STAP * (450 / 430) * 0.8, x0 = FX + st * 0.95 * (aan - a), x = x0 - st * fase, loopt = t < aan, ziet = smooth(prog(t, 24.9, 25.3)), leg = sl(t, [[26.2, 0], [26.7, 1], [27.05, 1], [27.4, 0.75]]), ligt = t > 26.75;
  const giet = 1 - ziet, zij = { draai: lerp(-0.5, 0.4, ziet), l: [lerp(-150, -60, ziet), lerp(-690, -505, ziet)], handL: 'greep', vastL: ziet < 0.4 ? g(gieter(), { y: 20, r: -14 }) : '', r: [70, -500], handR: 'plat', kop: { look: lerp(-0.9, 0.9, ziet), lookY: giet * 0.5, mond: 0.4, blink: T.knipper(t, 24.3, 26.0) } };
  const bx = 1160, hij = g(mick(t, loopt ? { houding: 'loop', draai: -0.75, fase, l: [-118, -440], r: [110, -440], kop: { look: -0.6 } } : { draai: -0.4, l: [lerp(-130, (bx + 26 - FX) / 0.8, leg), lerp(-430, -498, leg)], handL: ligt ? 'plat' : 'greep', leun: -5 * leg, vastL: '', kop: { look: -0.8, lookY: leg > 0.4 && t < 27 ? 0.8 : 0, mond: t > 27 ? 0.7 : 0, blink: T.knipper(t, 26.0, 27.15) } }), { x, y: 1010, s: 0.8 });
  const bil = ligt ? g(V2.biljet({ vals: 1 }), { x: bx - 22, y: 618, s: 0.72, sy: 0.4 }) : leg > 0.02 ? g(V2.biljet({ vals: 1 }), { x: FX + lerp(-130, (bx + 26 - FX) / 0.8, leg) * 0.8 - 30, y: 1010 + lerp(-430, -498, leg) * 0.8, s: 0.55, r: -10 }) : '';
  const water = ziet < 0.3 ? [0, 1, 2].map((i) => { const q = (t * 2.4 + i / 3) % 1; return ell(464 + i * 5 - q * 8, 462 + q * 40, 4, 7, '#a9d2d8', 2.5); }).join('') : '';
  return cam(balie(t, zij, hij, ligt ? bil : '', (ligt ? '' : bil) + water), sl(t, [[M.salon, 1.08], [25.6, 1.1], [26.6, 1.35], [M.biljet, 1.5]]), sl(t, [[M.salon, 900], [25.6, 960], [26.6, 1060], [M.biljet, 1090]]), sl(t, [[M.salon, 545], [25.6, 530], [26.6, 490], [M.biljet, 490]]));
}
const haarArm = (o, groenJas = true) => (groenJas ? kleed(P.losseArm({ wie: 'kaart', ...o }), 'petrol', 'groen') : P.losseArm({ wie: 'kaart', ...o }));
function biljet(t) { // Tegen het licht: roze, en het portret staat scheef
  const u = t - M.biljet, op = smooth(prog(u, 0, 0.55)), licht = op > 0.8, y = lerp(900, 440, op), r = lerp(8, 0, op) + Math.sin(t * 3) * 0.8, kant = Math.sin(t * 2.2) * 4;
  let s = rect(-100, -100, 2120, 1300, '#8fb0a4') + Array.from({ length: 12 }, (_, i) => rect(-60 + i * 180, -100, 90, 1300, '#9cbcae')).join('');
  s += D.gloed(960, 360, 900, 'warm', 1) + g(ell(0, 0, 150, 150, '#fff0c0', 9) + ell(0, 0, 112, 112, '#fffbe6') + line([[0, -150], [0, -600]], 16), { x: 960, y: 330 });
  const b = g(P.dun(V2.biljet({ vals: 1, licht }), 0.45), { s: 5 });
  s += g(b + (licht ? g(f([[-95, -42], [95, -42], [95, 42], [-95, 42]], '#fff0c0', 0.18), { s: 5 }) : '') + g(haarArm({ lijn: 0.55, van: 112, hand: 'greep' }), { x: -452, y: 90, s: 2 }) + g(haarArm({ lijn: 0.55, van: 68, hand: 'greep', knik: -1 }), { x: 452, y: 90, s: 2 }), { x: 960 + kant, y, r });
  return cam(s, 1 + u * 0.05, 960, 540);
}
function kijk(t) { // Biljet, gezicht, onderarm. Hij bestudeert het plafond
  const op = 1 - smooth(prog(t, 31.5, 31.9)), naar = sl(t, [[29.75, 0], [29.9, 1, 'snel'], [30.5, 1], [30.62, 0, 'snel'], [30.95, 0], [31.07, 1, 'snel'], [31.55, 1], [31.7, 2, 'snel']]), snap = t > 31.9;
  const zij = { draai: naar > 0.5 ? 0.45 : 0.2, l: [-70, -505], handL: 'plat', r: [lerp(96, 118, op), lerp(-560, -742, op)], handR: 'greep', vastR: g(V2.biljet({ vals: 1, licht: true }), { s: 0.72, x: 6, y: -34, r: 4 }), voorR: true, kr: naar > 1.5 ? 4 : 0, kop: { look: naar < 0.5 ? 0.75 : 0.95, lookY: naar > 1.5 ? 0.9 : naar > 0.5 ? 0 : 0.15, brow: naar > 1.5 ? -0.6 : 0.7, liftR: naar > 1.5 ? 1 : 0, mond: naar > 1.5 ? 0.6 : -0.3, blink: T.knipper(t, 30.55, 31.6) } };
  const tik = t < 31.9 ? Math.max(0, Math.sin(t * 13)) * 4 : 0, hij = g(mick(t, { draai: snap ? -0.4 : 0.15, l: [-236, -492 - tik], handL: 'plat', leun: -4, r: [110, -440], kr: snap ? -4 : 0, kop: { look: snap ? -0.9 : sl(t, [[30.0, 0.3], [30.15, 0.8, 'snel'], [31.1, 0.8], [31.25, 0.2]]), lookY: snap ? 0.9 : -0.95, mond: snap ? 0 : 0.5, brow: snap ? -0.8 : -0.4, blink: T.knipper(t, 29.8, 31.0, 32.1) } }), { x: FX, y: 1010, s: 0.8 });
  return cam(balie(t, zij, hij), sl(t, [[M.kijk, 1.42], [31.5, 1.48], [M.arm, 1.62]]), sl(t, [[M.kijk, 1010], [31.5, 1020], [M.arm, 1070]]), sl(t, [[M.kijk, 450], [M.arm, 470]]));
}
// De onderarm van dichtbij: dezelfde arm en hetzelfde kader als in hoofdstuk 5. hx, hy is de hand
function onderarm(hx, hy, { draai = 0, handS = 'plat', vlak = 0, naam = true } = {}) {
  const K = P.STOF.spijker, h = P.HUID.licht, a = [hx - 760, hy + vlak], dx = hx - a[0], dy = hy - a[1], hoek = (Math.atan2(dy, dx) * 180) / Math.PI, L = Math.hypot(dx, dy), pt = (k, v) => [a[0] + dx * k - (dy / L) * v, a[1] + dy * k + (dx / L) * v], w0 = 112, w1 = 66, m = 0.3;
  let s = p([pt(0.1, -w0), pt(0.45, -w0 * 0.98), pt(1, -w1), pt(1, w1), pt(0.45, w0 * 0.92), pt(0.1, w0)], h[0], 9) + f([pt(0.1, w0 * 0.42), pt(0.45, w0 * 0.4), pt(1, w1 * 0.4), pt(1, w1 - 4), pt(0.45, w0 * 0.92 - 4), pt(0.1, w0 - 4)], h[1]);
  if (naam) { const [tx, ty] = pt(0.655, 34); s += text('MICKEY', tx, ty, 128, { fill: '#27406b', sw: 0, ls: 6, r: hoek + 1 }); }
  s += p([pt(-0.9, -170), pt(m - 0.05, -w0 * 1.26), pt(m - 0.05, w0 * 1.2), pt(-0.9, 190)], K[0], 9) + f([pt(-0.9, 60), pt(m - 0.05, 40), pt(m - 0.05, w0 * 1.16), pt(-0.9, 184)], K[1]) + [0.1, 0.2].map((q) => line([pt(m - q - 0.04, -w0 * 1.02), pt(m - q - 0.07, 0), pt(m - q - 0.03, w0 * 0.9)], 7, K[1])).join('') + p([pt(m - 0.06, -w0 * 1.34), pt(m + 0.035, -w0 * 1.3), pt(m + 0.035, w0 * 1.24), pt(m - 0.06, w0 * 1.28)], K[2], 9);
  return s + g(P.dun(hand(handS, h[0], h[1], false), 0.6), { x: hx, y: hy, s: 3.1, r: hoek + draai });
}
const blad = () => rect(-300, -300, 2600, 1700, '#f0dcc4') + rect(-300, -300, 2600, 400, '#5f7f78') + rect(-300, 100, 2600, 26, '#3c5450') + line([[-300, 126], [2300, 126]], 9) + f([[1480, 130], [2300, 130], [2300, 1400], [1180, 1400]], '#c3a888') + [[260, 260, 420], [1080, 330, 300], [200, 880, 360], [1260, 900, 420]].map(([x, y, b]) => line([[x, y], [x + b, y + 6]], 6, '#d8c0a2')).join('');
function arm(t) {
  const u = t - M.arm, tik = u > 0.5 && u < 1.7 ? Math.max(0, Math.sin(u * 15)) * 7 : 0;
  return cam(blad() + g(V2.plantje(), { x: 1720, y: 330, s: 1.7 }) + f(V.veelhoek(935, 800, 470, 20, 0, 40), INK, 0.25) + onderarm(1235, 640, { vlak: 130, draai: -tik, handS: 'greep' }), sl(u, [[0, 1.08], [0.35, 1.14], [2.45, 1.4]]), sl(u, [[0, 940], [2.45, 900]]), sl(u, [[0, 600], [2.45, 655]]));
}
const schrijfblok = (k, s) => g(V2.notitieblok({ k }), { s });
function schrijf(t) { // Ze schrijft het op. Hij leunt over de balie en helpt met de spelling
  const buig = smooth(prog(t, 35.5, 36.0)), wijs = t > 36.1 && t < 37.3 ? Math.max(0, Math.sin((t - 36.1) * 9)) * 16 : 0, schr = t < 36.0 || t > 36.9 ? Math.sin(t * 17) * 9 : 0, px = 962, py = 590, kn = t > 36.95 ? hob(t, 37.0, 37.3) : 0;
  const zij = { draai: 0.45, l: [-76, -498], handL: 'plat', r: [(px + 22 + schr - BX) / 0.8, (py - 24 - 1000) / 0.8], handR: 'schrijf', vastR: g(V.potlood({ kleur: 'bruin' }), { x: -14, y: 16, s: 0.5 }), voorR: true, leun: 7, kop: { look: t > 36.1 && t < 36.9 ? 0.95 : 0.8, lookY: t > 36.1 && t < 36.9 ? 0 : 1, liftR: t > 36.1 && t < 36.9 ? 1 : 0, mond: 0.4, blink: T.knipper(t, 35.3, 36.5) } };
  const hij = g(mick(t, { leun: -13 * buig, draai: -0.5, l: [lerp(-236, (px + 84 - FX) / 0.8, buig), lerp(-492, (py - 40 - 1010) / 0.8, buig) - wijs], handL: buig > 0.5 ? 'wijs' : 'plat', r: [110, -440], kr: kn * -6, ky: kn * 8, kop: { look: -0.9, lookY: 0.9, mond: buig * 0.9, brow: -0.3, blink: T.knipper(t, 35.1, 36.4) } }), { x: FX, y: 1010, s: 0.8 });
  const pad = g(schrijfblok(clamp(t < 36.0 ? prog(t, 34.9, 36.0) * 0.5 : 0.5), 0.46), { x: px, y: py + 26, r: -4, sy: 0.62 }), pen = '';
  const z = Q.baliemedewerkster, voor = g(z({ ...zij, deel: 'voor', rand: -800 }), { x: BX, y: 1000, s: 0.8 });
  return cam(balie(t, zij, '', pad + pen + voor, hij), sl(t, [[M.schrijf, 1.5], [35.6, 1.55], [M.blok, 1.7]]), 1030, sl(t, [[M.schrijf, 460], [M.blok, 475]]));
}
function blok(t) { // MICK... en dan wijst hij aan hoe het verder gaat
  const S = 3.0, X = 860, Y = 610, K = t < 38.12 ? 4 : t < 38.3 ? 5 : 6, duw = smooth(prog(t, 37.6, 37.8)) * (1 - easeIn(prog(t, 38.35, 38.7))), tik = t > 37.8 && t < 38.2 ? Math.max(0, Math.sin((t - 37.8) * 16)) * 20 : 0, st = prog(t, M.potlood, 39.25), letter = 26.5;
  const A = [-92, 16], B = [lerp(-92, -92 + 6 * letter, st), 14 - st * 4], punt = t < 38.0 ? [-92 + 4 * letter + 6, -6] : t < 38.3 ? [-92 + (K - 0.4) * letter, -18 + Math.sin(t * 40) * 10] : t < M.potlood ? [lerp(-92 + 6 * letter, -92, smooth(prog(t, 38.4, M.potlood))), lerp(-10, 14, prog(t, 38.4, M.potlood))] : B;
  const weg = easeIn(prog(t, 39.35, 39.8)), wx = X + punt[0] * S + weg * 200, wy = Y + punt[1] * S + weg * 260;
  const s = blad() + f(V2.q4(X - 310, Y - 430, 680, 930), INK, 0.3) + g(P.dun(V2.notitieblok({ k: K / 6 }), 0.5), { x: X, y: Y, s: S }) + (st > 0 ? line([[X + A[0] * S, Y + A[1] * S], [X + B[0] * S, Y + B[1] * S]], 11, '#27406b') : '');
  const pen = g(V.potlood({ kleur: 'bruin' }), { x: wx, y: wy, s: 1.25 }) + g(haarArm({ lijn: 0.55, van: 48, hand: 'schrijf' }), { x: wx + 66, y: wy - 96, s: 1.9 });
  const wijs = g(P.losseArm({ wie: 'featherstone', lijn: 0.55, van: 8, hand: 'wijs', knik: -1 }), { x: lerp(2250, X + (-92 + 5.2 * letter) * S + 150, duw) + tik, y: lerp(380, Y - 120, duw), s: 1.9 });
  return cam(s + pen + wijs, 1.04 + (t - M.blok) * 0.02, 960, 540);
}

// ==================== Scène 28: het formulier, en wat erachter hangt ====================
const VORM = [[330, 372], [620, 372], [860, 392], [1190, 440], [1290, 352], [1420, 334], [1560, 392], [1616, 490], [1614, 600], [1490, 684], [1330, 692], [1190, 626], [860, 672], [620, 704], [330, 704]];
function formulier(t) { // De arm wordt overgetrokken, als een hand op de kleuterschool
  const u = t - M.form, neer = easeOut(prog(u, 0, 0.4)), k = prog(t, 40.45, 43.15) * (VORM.length - 1), i = Math.floor(k), L = VORM.slice(0, i + 1); if (i < VORM.length - 1) L.push([lerp(VORM[i][0], VORM[i + 1][0], k - i), lerp(VORM[i][1], VORM[i + 1][1], k - i)]);
  const pt = k > 0 ? L.at(-1) : [lerp(900, VORM[0][0], smooth(prog(t, 40.05, 40.4))), lerp(-120, VORM[0][1], smooth(prog(t, 40.05, 40.4)))], tr = k > 0 && k < VORM.length - 1 ? Math.sin(t * 26) * 2 : 0;
  const s = rect(-300, -300, 2600, 1700, '#7a4a30') + [80, 980].map((y) => line([[-280, y], [2280, y + 10]], 7, '#5c3626')).join('') + f(V2.q4(190, 130, 1600, 890), INK, 0.35) + g(P.dun(V2.formulier(), 0.5), { x: 960, y: 540, s: 2.08 });
  return cam(s + g(onderarm(1300, 538, { vlak: 0, handS: 'open' }), { x: lerp(-900, 0, neer) }) + (k > 0 ? line(L, 11, '#27406b') : '') + g(V.potlood({ kleur: 'bruin' }), { x: pt[0], y: pt[1] + tr, s: 1.2 }) + g(P.losseArm({ wie: 'pak', lijn: 0.6, van: 300, knik: -1, hand: 'schrijf' }), { x: pt[0] + 62, y: pt[1] - 92 + tr, s: 1.8 }), sl(t, [[M.form, 1.0], [M.pruik, 1.1]]), sl(t, [[M.form, 940], [M.pruik, 980]]), 540);
}
function pruik(t) { // Langzaam weg van de arm, naar het haakje achter hem. Niemand kijkt die kant op
  const d = D2.decorL({ soort: 'salon', t, pruik: V2.tint(V.pruik(), '#a8a4c0', 0.55) }), X = 1290, s = 0.8, hx = 1010, tr = t < 45.2 ? Math.sin(t * 9) * 12 : 0;
  const rech = g(Q.rechercheur({ draai: 0.4, leun: 5, l: [70, -500], handL: 'plat', r: [(hx + 40 + tr - 700) / s, -520], handR: 'schrijf', vastR: g(V.potlood({ kleur: 'bruin' }), { x: -14, y: 16, s: 0.5 }), kop: { look: 0.8, lookY: 1, blink: T.knipper(t, 44.1, 45.6) } }), { x: 700, y: 1000, s });
  const man = g(mick(t, { draai: -0.45, leun: -5, l: [(hx + 50 - X) / s, -494], handL: 'plat', r: [112, -440], kop: { look: -0.85, lookY: 0.8, lid: 0.4, mond: -0.4, blink: T.knipper(t, 43.9, 45.0) } }), { x: X, y: 1010, s });
  const vel = p([[860, 606], [1120, 606], [1136, 632], [846, 632]], KW.creme, 5), k = smooth(prog(t, 44.3, 47.6)), donker = f([[1706, -400], [2420, -400], [2420, 890], [1740, 890]], '#141a28', 0.8);
  return cam(d.achter + donker + rech + d.tafel + vel + man, lerp(1.72, 2.2, k) + prog(t, 47.6, DUUR) * 0.06, lerp(1060, 1690, k), lerp(470, 372, k));
}

const SHOTS = [[M.twee, zaal], [M.stoelen, twee], [M.hamer, stoelen], [M.deur, klap], [M.teller, deur], [M.mappen, teller], [M.salon, mappen], [M.biljet, salon], [M.kijk, biljet], [M.arm, kijk], [M.schrijf, arm], [M.blok, schrijf], [M.form, blok], [M.pruik, formulier], [Infinity, pruik]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
