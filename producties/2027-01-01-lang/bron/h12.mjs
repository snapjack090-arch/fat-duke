// Hoofdstuk 12: THE MESSAGE. Scène 32 de bezoekkamer (0 - 19.45), 33 de keuken (19.45 - 29.0), 34 de bezoekkamer met Kelly (29.0 - eind).
// Het speelgoedscheepje (de pieren) gaat van Edna naar Featherstone, terug, en belandt bij Kelly. De dood van Leone is niet te zien: dan zien we alleen een lege pier in de sneeuw.
// VAST KADER voor h12, h15 en h25: kaderF(...) hieronder, dus D2.decorF() zonder camera. Gevangene links, bezoeker rechts.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[11];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  edna: 5.6, straat: 7.95, geld: 12.55, dood: 17.35, keuken: 19.45, nee: 22.95, terug: 25.2, hout: 25.43,
  bar: 29.0, kelly: 32.75, pier: 35.7, heeft: 39.8, twee: 41.35, leeg: 45.9,
};

// ==================== F. De bezoekkamer, vast kader ====================
const S = 0.85, FY = 1010, RAND = (640 - 90 - FY) / S;
const ZL = { houding: 'zijzit', zitH: 250, richting: 1, draai: 0.7 }, ZR = { houding: 'zijzit', zitH: 250, richting: -1, draai: -0.7 };
const naarL = (X, Y) => [(X - 560) / S, (Y - FY) / S], naarR = (X, Y) => [(X - 1360) / S, (Y - FY) / S];
// Iemand aan het glas: eerst het hele figuur, na de balie nog eens alleen de arm die op het blad ligt
const plaats = (w, x, e) => ({ lijf: g(w(e), { x, y: FY, s: S }), voor: g(w({ ...e, deel: 'voor', rand: RAND }), { x, y: FY, s: S }) });
export const gevangene = (w, e = {}) => plaats(w, 560, { ...ZL, ...Q.H.bel(w, { ...ZL, ...e }, -1), r: naarL(700, 652), handR: 'plat', ...e });
export const bezoeker = (w, e = {}) => plaats(w, 1360, { ...ZR, ...Q.H.bel(w, { ...ZR, ...e }, 1), l: naarR(1222, 652), handL: 'plat', ...e });
export function kaderF(links, rechts, { dek = '', opt = {} } = {}) {
  const d = D2.decorF(opt); return d.achter + (links?.lijf ?? '') + (rechts?.lijf ?? '') + d.balie + dek + (links?.voor ?? '') + (rechts?.voor ?? '') + d.glas;
}
const glas = (x, spiegeling) => D2.glasvoor({ spiegeling }).split('<ellipse').map((d, i, a) => (i >= a.length - 7 && d.includes('#15202a') ? d.slice(d.indexOf('/>') + 2) : (i ? '<ellipse' : '') + d)).join('') + [0, 1, 2, 3, 4, 5, 6].map((i) => ell(x + (i && Math.cos(i * 1.047) * 46), 640 + (i && Math.sin(i * 1.047) * 46), 9, 9, '#15202a', 3)).join('');
const schip = (x, y, s = 0.6, r = 0) => g(V2.scheepje(), { x, y, s, r });
// De rij wachtende mannen buiten. Af en toe schuift hij een plek op
const WACHT = [(e) => P.buurt(0, e), (e) => Q.klant(0, e), (e) => P.buurt(2, e), (e) => P.buurt(3, e)];
const rij = (t) => WACHT.map((w, i) => { const wip = hob(t, 2.9 + i * 0.16, 3.2 + i * 0.16), op = smooth(prog(t, 2.9 + i * 0.16, 3.2 + i * 0.16)); return g(w({ draai: -0.5, ky: -wip * 8, kop: { look: -0.9, blink: T.knippert(t, i + 3) } }), { x: -128 + i * 86 - op * 14, y: -8 - wip * 3, s: 0.26 }); }).join('');
const knik = (t, ...m) => m.reduce((k, a) => k + hob(t, a, a + 0.34), 0);

// ==================== Scène 32 ====================
function bezoek(t) { // Coonan telt zijn opdrachten af op het blad. Edna knikt bij elke
  const tel = [3.0, 3.9, 4.8], tik = tel.reduce((k, a) => k + hob(t, a, a + 0.3), 0), n = tel.filter((a) => t > a + 0.15).length, kn = knik(t, 3.35, 4.25, 5.1);
  const C = gevangene(Q.coonanCel, { r: naarL(694 + n * 14, 622 - tik * 34), handR: 'wijs', kr: tik * 2, adem: Math.sin(t * 1.8), kop: { look: 0.9, mond: 0.9, blink: T.knipper(t, 2.7, 4.6) } });
  const E = bezoeker(P.edna, { ky: kn * 11, kr: -kn * 4, kop: { look: -0.9, blink: T.knipper(t, 3.1, 5.0) } });
  return kaderF(C, E, { opt: { rij: rij(t), t } });
}
function edna(t) { // Niets op papier. Ze tikt tegen haar slaap
  const e = { benen: false, draai: 0.05 }, m = P.maat(P.edna, e), op = sl(t, [[6.0, 0], [6.45, 1], [7.3, 1], [7.75, 0]]), tik = op > 0.95 ? Math.max(0, Math.sin(t * 15)) * 12 : 0, kn = knik(t, 5.75, 7.45);
  const sp = g(Q.coonanCel({ benen: false, draai: 0.4, ...Q.H.bel(Q.coonanCel, e, -1), kop: { look: 0.6, mond: 0.9 } }), { x: 420, y: 1560, s: 1.4 });
  return cam(D2.achterglas() + g(P.edna({ ...e, ...Q.H.bel(P.edna, e, -1), r: [lerp(150, m.x + m.oorX + 32 + tik, op), lerp(-430, m.oog - 30, op)], handR: op > 0.4 ? 'wijs' : 'rust', hrR: op > 0.4 ? -75 : 0, voorR: op > 0.4, ky: kn * 10, kr: kn * 3, kop: { look: -0.15, liftR: op > 0.9 ? 0.8 : 0, mond: op > 0.9 ? 0.4 : -0.1, blink: T.knipper(t, 6.2, 7.4) } }), { x: 1010, y: 1640, s: 1.5 }) + glas(1560, sp), 1.02 + (t - M.edna) * 0.03, 980, 520);
}
function straat(t) { // Edna loopt de hele rij voorbij. De boodschap is voor de man op de trap
  const d = D.decorC({ t, licht: 'grijs', bord: '', raamvrouw: '' }), B = D.BORDES_C, s = 0.44, st = P.STAP * (440 / 430) * s, aan = 11.15, v = 1.12, fase = (Math.min(t, aan) - M.straat) * v, xE = B.x + 185, x = xE + st * v * (aan - M.straat) - st * fase, loopt = t < aan;
  const hoed = (i) => hob(t, 8.25 + i * 0.42, 8.95 + i * 0.42);
  const man = WACHT.slice(0, 3).map((w, i) => { const mx = xE + 470 - i * 135, lk = clamp((x - mx) / 90, -0.95, 0.95); return g(w({ draai: lk * 0.5, r: [lerp(126, 84, hoed(i)), lerp(-440, -560, hoed(i))], handR: hoed(i) > 0.3 ? 'open' : 'rust', kop: { look: lk, brow: lk > 0.8 ? -0.7 : 0, mond: lk > 0.8 ? -0.8 : 0.2, blink: T.knippert(t, i) } }), { x: mx, y: 842, s: 0.4 }); }).join('');
  const ziet = sl(t, [[10.9, 0], [11.2, 1]]);
  const F = g(P.featherstone({ houding: 'zit', zitH: 200, leun: 2, draai: 0.45 * ziet, l: [-62, -385], r: [62, -385], kop: { look: 0.9 * ziet, lookY: lerp(1, -0.5, ziet), lid: 0.35, brow: -0.5 * ziet, blink: T.knipper(t, 9.4, 11.0) } }), { x: B.x - 40, y: 890, s: 0.5 });
  const E = g(P.edna({ houding: loopt ? 'loop' : 'sta', draai: -0.75, fase, r: [loopt ? 118 : 104, -450], handR: 'greep', vastR: g(Q.tas(), { s: 0.9 }), kop: { look: -0.9, lookY: loopt ? 0 : 0.7, blink: T.knipper(t, 9.0, 10.6, 11.7) } }), { x, y: 898, s });
  return cam(d.achter + man + F + E + d.voor, sl(t, [[M.straat, 1.7], [M.geld, 1.95]]), sl(t, [[M.straat, B.x + 440], [aan, B.x + 150], [M.geld, B.x + 130]]), 668);
}
function geld(t) { // Drie stapels, en er verdwijnt steeds een beetje. Alleen een mouw, geen gezicht
  const neem = [13.75, 14.95, 16.1], X = [1010, 1300, 1590], vol = [7, 9, 8];
  let s = rect(-400, -400, 2720, 1100, '#4b6472') + Array.from({ length: 15 }, (_, i) => line([[-300 + i * 180, -400], [-300 + i * 180, 620]], 5, '#3f5663')).join('');
  s += p(V2.q4(380, 60, 1160, 360), '#8fa4a0', 8) + `<svg x="410" y="90" width="1100" height="300" viewBox="410 90 1100 300">${rect(400, 80, 1120, 320, '#a8bcc4') + D.skyline(330, '#7f97a4', { x0: 380, x1: 1540, h: 130, zaad: 6, b: 90, raam: '' }) + rect(400, 300, 1120, 100, '#55727f') + line([[400, 300], [1520, 300]], 5) + g(V2.scheepje(), { x: 760 + (t - M.geld) * 14, y: 330, s: 0.9 }).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#3f5663"')}</svg>` + line([[960, 90], [960, 390]], 11) + line([[410, 90], [1510, 90], [1510, 390], [410, 390], [410, 90]], 8);
  s += rect(-400, 640, 2720, 900, '#a8643a') + f([[-400, 640], [2320, 640], [2320, 676], [-400, 676]], '#d99a5c') + line([[-400, 640], [2320, 640]], 9) + [740, 830, 1000].map((y, i) => line([[-300 + i * 400, y], [500 + i * 500, y + 5]], 6, '#7f4426')).join('') + f([[1500, 676], [2320, 676], [2320, 1500], [1200, 1500]], '#64341f', 0.45);
  s += f(V.veelhoek(610, 846, 210, 18, 0, 30), INK, 0.3) + schip(600, 850, 1.7);
  s += X.map((x, i) => { const n = vol[i] - (t > neem[i] ? 2 : 0); return f(V.veelhoek(x + 10, 848, 130, 16, 0, 24), INK, 0.3) + g(P.dun(V2.geldstapel(n), 0.7), { x, y: 850, s: 1.4 }); }).join('');
  let arm = '';
  neem.forEach((a, i) => { if (t < a - 0.55 || t > a + 0.5) return; const k = t < a ? smooth(prog(t, a - 0.55, a - 0.05)) : 1 - easeIn(prog(t, a + 0.05, a + 0.5)), top = 850 - vol[i] * 20, hx = lerp(2150, X[i] + 50, k), hy = lerp(520, top - 10, k); arm += (t > a ? g(P.dun(V2.biljet(), 0.7), { x: hx - 40, y: hy + 26, s: 1.15, sy: 0.6, r: -8 }) : '') + g(P.losseArm({ wie: 'pak', lijn: 0.6, van: 340, knik: -1, hand: 'greep' }), { x: hx, y: hy, s: 1.8 }); });
  return cam(s + arm, 1.03 + (t - M.geld) * 0.02, 980, 560);
}
// Coonan recht door het glas. In scène 34 nog eens, met Featherstone in de weerschijn
function doorGlas(t, kop, spiegeling, z, e = {}) {
  const b = { benen: false, ...e };
  return cam(D2.achterglas() + g(Q.coonanCel({ ...b, ...Q.H.bel(Q.coonanCel, b, 1), adem: Math.sin(t * 1.6), kop }), { x: 920, y: 1560, s: 1.5 }) + glas(440, spiegeling), z, 950, 520);
}
function dood(t) { // De lach gaat weg. Meer gebeurt er niet
  const k = sl(t, [[17.75, 0], [18.25, 1]]);
  return doorGlas(t, { look: 0.3, mond: lerp(0.9, -0.15, k), brow: k * 0.7, lid: 0.2 + k * 0.12, blink: T.knipper(t, 17.6, 19.0) }, g(P.edna({ benen: false, draai: -0.4, kop: { look: -0.7 } }), { x: 1470, y: 1640, s: 1.4 }), 1.02 + (t - M.dood) * 0.05, { ky: k * 8 });
}

// ==================== Scène 33: de keuken, op tafelhoogte ====================
const KS = 0.8, KR = (668 - 90 - 1010) / KS, EX = 590, SX = 950, MX = 1330;
const inK = (X, x, y) => [(x - X) / KS, (y - 1010) / KS];
function keuken(t, { E = {}, Z = {}, F = {}, bx, by = 704, bs = 0.8, achterTafel = false }) {
  const d = D2.decorI({ t }), ZT = { houding: 'zit', zitH: 290 }, L = [[P.sissy, SX, { l: [-66, -330], r: [66, -330], ...Z }], [P.edna, EX, { draai: 0.45, buigL: 0.45, l: [-92, -412], r: [40, -412], handL: 'plat', handR: 'plat', ...E }], [P.featherstone, MX, { draai: -0.45, buigR: -0.45, l: [-60, -412], r: [96, -412], handL: 'plat', handR: 'plat', ...F }]];
  const lijf = L.map(([w, x, q]) => g(w({ ...ZT, ...q }), { x, y: 1010, s: KS })).join(''), voor = L.slice(1).map(([w, x, q]) => g(w({ ...ZT, ...q, deel: 'voor', rand: KR }), { x, y: 1010, s: KS })).join('');
  const sch = bx === undefined ? '' : schip(bx, by, bs);
  return d.achter + lijf + (achterTafel ? sch : '') + d.tafel + g(V2.koffiekopje({ t }), { x: MX + 130, y: 702, s: 0.72 }) + (achterTafel ? '' : sch) + voor + d.lamp;
}
function aanbod(t) { // Edna zet het scheepje neer en geeft het een duw
  const op = sl(t, [[19.5, 0], [19.95, 1]]), neer = sl(t, [[19.95, 0], [20.3, 1]]), duw = sl(t, [[20.95, 0], [21.25, 1, 'snel']]), glij = easeOut(prog(t, 21.05, 22.5)), b0 = 690;
  const bx = lerp(b0, 1140, glij), by = t < 19.95 ? lerp(672, 610, op) : lerp(610, 704, neer), los = smooth(prog(t, 21.35, 21.8));
  const hx = t < 21.35 ? Math.min(bx - 58, 760) : lerp(760, 640, los), hy = t < 21.35 ? by - 50 : lerp(654, 680, los);
  return cam(keuken(t, {
    bx, by, achterTafel: t < 19.95,
    E: { r: inK(EX, hx, hy), handR: los > 0.5 ? 'plat' : 'greep', leun: duw * (1 - los) * 5, kop: { look: 0.9, lookY: 0.4, blink: T.knipper(t, 20.5, 22.2) } },
    Z: { draai: clamp((bx - SX) / 500, -0.5, 0.5), kop: { look: clamp((bx - SX) / 150, -0.95, 0.95), lookY: 0.9, brow: -0.6, mond: -0.3, blink: T.knipper(t, 20.1) } },
    F: { kop: { look: -0.8, lookY: 0.8, blink: T.knipper(t, 20.8) } },
  }), sl(t, [[M.keuken, 2.0], [21.0, 2.05], [22.6, 1.85]]), sl(t, [[M.keuken, 800], [21.0, 820], [22.5, 1090]]), 560);
}
function nee(t) { // Hij kijkt naar het scheepje, dan op, en schudt zijn hoofd
  const op = sl(t, [[24.0, 0], [24.25, 1]]), sch = t > 24.5 ? Math.sin((t - 24.5) * 9.5) * (1 - prog(t, 24.9, 25.25)) : 0, d = D2.decorI({ t });
  const s = cam(d.achter, 2.1, 1120, 400) + g(Q.nahoofd('featherstone', { look: lerp(-0.85, -0.6, op), lookY: lerp(1, -0.1, op), draai: -0.35 + sch * 0.35, lid: lerp(0.4, 0.28, op), brow: -0.4, mond: -0.35, blink: T.knipper(t, 23.3, 24.05) }), { x: 1180, y: 800, s: 0.84 });
  return cam(s + p([[-200, 930], [2120, 930], [2120, 1300], [-200, 1300]], '#c98a52', 9) + f([[-200, 975], [2120, 975], [2120, 1300], [-200, 1300]], '#a8643a') + P.dun(schip(440, 952, 2.5), 0.6), 1.02 + (t - M.nee) * 0.035, 960, 540);
}
function terug(t) { // Hij schuift het scheepje terug. Sissy kijkt van de een naar de ander
  const glij = easeOut(prog(t, M.hout, 26.5)), b0 = 1140, pak = sl(t, [[27.75, 0], [28.1, 1]]), hef = sl(t, [[28.15, 0], [28.6, 1]]), bx = lerp(lerp(b0, 760, glij), 690, hef), by = lerp(704, 744, hef) - hob(t, 28.15, 28.6) * 120, los = smooth(prog(t, 26.05, 26.4));
  const fx = t < 26.05 ? Math.max(bx + 62, 1060) : lerp(1060, MX - 60, los), fy = t < 26.05 ? 652 : lerp(652, 680, los);
  const kijk = t < 26.5 ? clamp((bx - SX) / 150, -0.95, 0.95) : sl(t, [[26.55, -0.95], [26.7, 0.95, 'snel'], [27.35, 0.95], [27.5, -0.95, 'snel'], [28.25, -0.95], [28.4, 0.95, 'snel']]);
  const leeg = sl(t, [[26.6, 0], [26.8, 1]]), slok = sl(t, [[27.0, 0], [27.35, 0]]);
  return cam(keuken(t, {
    bx: hef >= 1 ? undefined : bx, by, bs: 0.8 - 0.36 * prog(hef, 0.5, 1), achterTafel: t > 28.38,
    E: { r: pak > 0 ? inK(EX, lerp(610, bx - 52, pak), lerp(680, by - 48, pak)) : inK(EX, 610, 680), handR: pak > 0.5 && hef < 1 ? 'greep' : 'plat', draai: 0.45, kop: { look: 0.95, lookY: t < 26.6 || (pak > 0 && hef < 0.9) ? 0.8 : -0.1, mond: -0.4, brow: leeg * 0.6, blink: T.knipper(t, 26.55, 28.7) } },
    Z: { draai: kijk * 0.35, kop: { look: kijk, lookY: t < 26.5 ? 0.8 : 0.1, wide: t > 26.5 ? 0.35 : 0, brow: -0.8, mond: -0.3, blink: T.knipper(t, 27.0) } },
    F: { l: inK(MX, fx, fy), handL: los > 0.5 ? 'plat' : 'greep', leun: -5 * (1 - los) + slok, kop: { look: -0.9, lookY: t < 26.3 ? 0.8 : 0, lid: 0.3, mond: -0.2, blink: T.knipper(t, 26.2, 28.0) } },
  }), sl(t, [[M.terug, 2.05], [25.6, 2.0], [26.9, 1.52], [M.bar, 1.6]]), sl(t, [[M.terug, 1120], [25.5, 1100], [26.7, 950], [M.bar, 945]]), sl(t, [[M.terug, 560], [25.6, 560], [26.9, 500], [M.bar, 490]]));
}

// ==================== Scène 34 ====================
function bar(t) { // Featherstone vertelt het zoals je iets vertelt wat niet doorgaat. Kelly houdt op met kauwen
  const q = (s) => V2.ontkleur(V2.tint(s, '#aab2dc', 0.35), 0.2), d = D2.decorB({ licht: 'laat', t, krukken: [520, 740, 960, 1180], kapstok: { hoed: true } }), stop = 31.25, weer = 32.15, denkt = t > stop, haal = sl(t, [[29.6, 0], [29.95, 1], [30.5, 1], [30.85, 0.2], [31.0, 0.2]]);
  const zit = (w, x, e) => g(w({ houding: 'zit', zitH: 370, ...e }), { x, y: 950, s: 0.8 });
  const F = zit(P.featherstone, 740, { draai: 0.4, l: [lerp(-96, -150, haal), lerp(-400, -520, haal)], r: [lerp(110, 168, haal), lerp(-430, -540, haal)], handL: haal > 0.5 ? 'open' : 'rust', handR: haal > 0.5 ? 'open' : 'rust', ky: haal * 7, kop: { look: t < 31.0 ? 0.85 : 0.1, lookY: t < 31.0 ? 0 : 0.6, brow: -0.5, mond: -0.3, blink: T.knipper(t, 29.5, 30.9, 32.2) } });
  const kauw = t < stop ? P.kauwen(t) : t < weer ? P.kauwen(stop) : P.kauwen(stop + (t - weer) * 2);
  const K = zit(P.kelly, 960, { draai: denkt ? 0 : -0.4, r: [112, -440], handR: 'greep', vastR: g(V2.glas({ vol: 0.6 }), { y: 48, s: 1.35 }), kop: { ...kauw, look: denkt ? sl(t, [[stop, -0.9], [31.5, 0.5]]) : -0.9, lookY: denkt ? -0.6 : 0, lid: denkt ? 0.05 : undefined, liftL: denkt ? 1 : 0, liftR: denkt ? 1 : 0, mond: t > weer ? 0.8 : -0.1, blink: T.knipper(t, 30.1, 32.45) } });
  return cam(d.achter + d.toog + d.krukken + q(F + K), sl(t, [[M.bar, 1.65], [31.0, 1.72], [31.5, 2.1], [M.kelly, 2.18]]), sl(t, [[M.bar, 850], [31.0, 860], [31.5, 945], [M.kelly, 950]]), sl(t, [[M.bar, 430], [31.0, 430], [31.5, 375], [M.kelly, 372]]));
}
function kelly(t) { // Hetzelfde kader. De stoel is van Kelly, en het scheepje staat aan zijn kant
  const ja = knik(t, 34.35, 34.7, 35.05), C = gevangene(Q.coonanCel, { r: naarL(700, 650 - hob(t, 33.5, 33.9) * 40), handR: t > 33.45 && t < 34.0 ? 'wijs' : 'plat', adem: Math.sin(t * 1.8), kop: { look: 0.9, lookY: t < 33.9 ? 0.4 : 0, mond: 0.9, blink: T.knipper(t, 33.2, 34.9) } });
  const K = bezoeker(P.kelly, { ky: ja * 13, kr: -ja * 4, kop: { look: -0.9, lookY: t > 33.6 && t < 34.2 ? 0.9 : 0, mond: t > 34.3 ? 0.8 : 0, blink: T.knipper(t, 33.5, 35.2), ...P.kauwen(t) } });
  return kaderF(C, K, { dek: schip(1120, 684), opt: { rij: rij(t), t } });
}
function pier(t) { // Februari 1984. Een lege pier in de sneeuw. Niemand, geen auto, geen daad
  const u = t - M.pier, W = D.skyline;
  let s = rect(-400, -400, 2720, 1200, '#5a6b86') + rect(-400, 250, 2720, 400, '#71829b') + W(620, '#46566f', { x0: -400, x1: 2320, h: 260, zaad: 11, b: 110, raam: '#d9b878' }) + rect(-400, 612, 2720, 900, '#33465c') + line([[-400, 612], [2320, 612]], 6);
  s += Array.from({ length: 16 }, (_, i) => { const y = 640 + (i % 8) * 26, x = ((V.rnd(i * 5) * 2400 + t * (10 + (i % 3) * 6)) % 2500) - 300; return line([[x, y], [x + 90 + (i % 4) * 30, y]], 5, '#5d7590'); }).join('');
  const dek = [[980, 640], [1180, 640], [2050, 1300], [60, 1300]];
  s += [[1010, 660], [1150, 660], [900, 740], [1262, 740], [740, 850], [1414, 850]].map(([x, y], i) => { const b = 12 + Math.floor(i / 2) * 9; return p(V2.q4(x - b, y - 60 - b * 3, b * 2, 130 + b * 3), '#4a3c40', 6) + p(V2.q4(x - b - 4, y - 66 - b * 3, b * 2 + 8, 14 + b * 0.4), '#eef3f6', 4); }).join('');
  s += p(dek, '#c9d4de', 8) + f([[1120, 645], [1176, 645], [2030, 1296], [1500, 1296]], '#9fafbf') + Array.from({ length: 8 }, (_, i) => { const k = ((i + 1) / 8.5) ** 1.8, y = lerp(640, 1300, k); return line([[lerp(980, 60, k) + 14, y], [lerp(1180, 2050, k) - 14, y]], 3 + k * 4, '#8d9db0'); }).join('');
  s += g(p([[-9, 0], [-6, -330], [6, -330], [9, 0]], '#3b4152', 6) + line([[0, -326], [-54, -350]], 13) + p([[-96, -352], [-46, -366], [-40, -344], [-92, -338]], '#6a7088', 5), { x: 1290, y: 745 }) + D.gloed(1222, 420, 190, 'warm', 0.7);
  s += Array.from({ length: 70 }, (_, i) => { const sn = 70 + (i % 5) * 34, y = ((V.rnd(i * 3) * 1300 + t * sn) % 1300) - 120, r = 3 + (i % 5) * 1.5; return ell(V.rnd(i * 7) * 2200 - 140 + Math.sin(t * 0.9 + i) * 26, y, r, r, '#f4f8fb'); }).join('');
  return cam(s, 1.12 - u * 0.022, 1040, 560);
}
function heeft(t) { // Het scheepje verdwijnt in zijn jas
  const vat = sl(t, [[39.8, 0], [40.1, 1]]), weg = sl(t, [[40.2, 0], [40.75, 1]]), bx = lerp(1120, 1330, weg), by = lerp(684, 600, weg) - hob(t, 40.2, 40.75) * 50, C = gevangene(Q.coonanCel, { kop: { look: 0.9, mond: 0.9 } });
  const in2 = weg >= 1, pat = in2 ? Math.max(0, Math.sin((t - 40.75) * 11)) * 12 : 0, sch = in2 ? '' : schip(bx, by, 0.6 * (1 - weg * 0.25), weg * -14);
  const K = bezoeker(P.kelly, { l: in2 ? naarR(1326 - pat, 612) : naarR(lerp(1222, bx + 36, vat), lerp(652, by - 46, vat)), handL: in2 ? 'plat' : 'greep', kop: { look: in2 ? 0.2 : -0.5, lookY: in2 ? 0 : 0.9, mond: 1, blink: T.knipper(t, 40.9), ...P.kauwen(t * 1.3) } });
  return cam(kaderF(C, K, { opt: { rij: rij(t), t } }) + sch, 1.75 + (t - M.heeft) * 0.05, 1240, 500);
}
function twee(t) { // Coonan en, in de weerschijn, de man die nee zei
  const sch = t > 43.3 && t < 45.1 ? Math.sin((t - 43.3) * 6.5) : 0, k = sl(t, [[43.9, 0], [44.5, 1]]);
  const sp = g(P.featherstone({ benen: false, draai: -0.35 + sch * 0.35, kop: { look: -0.7, lid: 0.3, mond: -0.3, blink: T.knipper(t, 42.6) } }), { x: 1440, y: 1600, s: 1.4 });
  return doorGlas(t, { look: sl(t, [[42.2, -0.2], [42.6, 0.75]]), mond: lerp(0.9, -0.2, k), knijp: k * 0.3, brow: k, blink: T.knipper(t, 41.9, 44.6) }, sp, 1.02 + (t - M.twee) * 0.035, { kr: k * -2 });
}
function leeg(t) { // Beide krukken leeg. Buiten loopt Coonan langs, en de rij gaat achter hem aan
  const s = 0.26, v = 1.25, t0 = 46.9, st = P.STAP * (332 / 430) * s, fase = Math.max(0, t - t0) * v * 1.25, x = -235 + st * fase;
  const mannen = WACHT.map((w, i) => { const mx = -142 + i * 86, ta = t0 + (mx + 265) / (st * v * 1.25), lk = clamp((x - mx) / 40, -0.95, 0.95), f2 = Math.max(0, t - ta - 0.15) * v, lo = f2 > 0; return g(w({ houding: lo ? 'loop' : 'sta', fase: f2, draai: lo ? 0.75 : lk * 0.6, ky: -hob(t, ta - 0.25, ta + 0.1) * 12, kop: { look: lo ? 0.8 : lk, brow: -0.3, blink: T.knippert(t, i + 3) } }), { x: mx + P.STAP * (430 / 430) * s * f2, y: -8, s }); }).join('');
  const C = t > t0 ? g(P.coonan({ houding: 'loop', draai: 0.8, fase, kop: { look: 0.8, mond: 1 } }), { x, y: -2, s: s * 1.08 }) : '';
  const k = smooth(prog(t, 46.5, 48.6)), h = g(Q.hoorn({ snoer: false }), { x: 690, y: 668, s: 0.6, r: 82 });
  return cam(kaderF(null, null, { dek: h, opt: { rij: mannen + C, t, dag: 'dag' } }), lerp(1, 2.35, k) + Math.max(0, t - 48.6) * 0.03, lerp(960, 1660, k), lerp(540, 430, k));
}

const SHOTS = [[M.edna, bezoek], [M.straat, edna], [M.geld, straat], [M.dood, geld], [M.keuken, dood], [M.nee, aanbod], [M.terug, nee], [M.bar, terug], [M.kelly, bar], [M.pier, kelly], [M.heeft, pier], [M.twee, heeft], [M.leeg, twee], [Infinity, leeg]];
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
