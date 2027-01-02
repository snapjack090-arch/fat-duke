// Hoofdstuk 15: THE FAVOR. Scène 42 de bezoekkamer (0 - 14.3), 43 de bar met Hogan (14.3 - 33.7), 44 Bokun alleen aan de bar (33.7 - eind).
// Wat Hogan vertelt is zijn getuigenis en niet bewezen. Wat erin gezegd zou zijn, staat daarom op papier als potloodschets: schets() hieronder, ook bruikbaar voor h21.
// De lok van de pruik hangt onder de hoed aan de kapstok. Alleen Billy ziet hem. In de spiegel heeft hij de pruik op.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
import { kaderF, gevangene, bezoeker } from './h12.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[14];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  hogan: 5.45, eed: 7.2, bang: 9.2, billy: 14.3, fluister: 17.3, schets: 20.35, slik: 21.75, glas: 22.35, vriend: 24.4, lok: 27.0, jas: 29.1,
  alleen: 33.7, dicht: 37.5, spiegel: 40.8, telkens: 43.0, leeg: 46.95,
};

// ==================== Scène 42: de bezoekkamer, zelfde kader als h12 ====================
function bezoek(t) { // Featherstone zit nu links. Hogan kijkt om, en buigt dan naar het glas. Buiten staat niemand meer in de rij
  const om = sl(t, [[2.3, 0], [2.5, 1, 'snel'], [3.3, 1], [3.5, 0, 'snel']]), buig = smooth(prog(t, 3.7, 4.3));
  const F = gevangene(Q.featherstoneCel, { adem: Math.sin(t * 1.7), kop: { look: 0.9, lookY: t > 1.4 && t < 2.2 ? 0.7 : 0, brow: -0.6, mond: -0.3, blink: T.knipper(t, 2.0, 3.9, 5.1) } });
  const HG = bezoeker(P.hogan, { leun: -9 * buig, draai: lerp(-0.7, 0.1, om), kop: { look: lerp(-0.9, 0.95, om), brow: -0.9, blink: T.knipper(t, 2.7, 4.5) } });
  return kaderF(F, HG, { opt: { t } });
}
const glas = (x, spiegeling) => D2.glasvoor({ spiegeling }).split('<ellipse').map((d, i, a) => (i >= a.length - 7 && d.includes('#15202a') ? d.slice(d.indexOf('/>') + 2) : (i ? '<ellipse' : '') + d)).join('') + [0, 1, 2, 3, 4, 5, 6].map((i) => ell(x + (i && Math.cos(i * 1.047) * 46), 640 + (i && Math.sin(i * 1.047) * 46), 9, 9, '#15202a', 3)).join('');
function hogan(t) { // Hogan door het glas
  const b = { benen: false, leun: 2 }, om = sl(t, [[5.9, 0], [6.05, 1, 'snel'], [6.6, 1], [6.75, 0, 'snel']]);
  const sp = g(Q.featherstoneCel({ benen: false, draai: 0.4, ...Q.H.bel(Q.featherstoneCel, b, -1), kop: { look: 0.6 } }), { x: 420, y: 1600, s: 1.4 });
  return cam(D2.achterglas() + g(P.hogan({ ...b, ...Q.H.bel(P.hogan, b, 1), draai: om * 0.5, kop: { look: lerp(-0.4, 0.95, om), blink: T.knipper(t, 6.3, 7.0) } }), { x: 1000, y: 1480, s: 1.55 }) + glas(1500, sp), 1.02 + (t - M.hogan) * 0.03, 970, 530);
}
function eed(t) { // Later, onder ede. Zijn mouw is te lang: hij moet hem eerst omlaag schudden
  const d = D.decorD({}), op = sl(t, [[6.95, 0], [7.45, 1]]), sch = t > 7.9 && t < 8.45 ? Math.sin((t - 7.9) * 23) * 14 : 0, zak = smooth(prog(t, 8.1, 8.45)), kijkt = t > 7.85 && t < 8.6;
  const fig = P.hogan({ benen: false, r: [170 + sch, lerp(-430, -760, op)], handR: 'open', hrR: op > 0.5 ? -4 : 0, mouwlang: lerp(-52, 13, zak), draai: -0.15, kop: { look: kijkt ? 0.9 : -0.4, lookY: kijkt ? -0.5 : 0, mond: t > 8.6 ? 0.1 : -0.6, blink: T.knipper(t, 8.55) } });
  return cam(d.achter + d.balie + g(fig, { x: 1180, y: 1085, s: 0.8 }) + d.stoel, 1.75 + (t - M.eed) * 0.05, 1180, 560);
}
function bang(t) { // Featherstone door het glas. Hij kijkt om naar de deur, en dan naar Hogan
  const b = { benen: false }, om = sl(t, [[10.1, 0], [10.3, 1, 'snel'], [11.2, 1], [11.4, 0, 'snel']]), dicht = smooth(prog(t, 11.7, 12.4)), kn = hob(t, 13.3, 13.7);
  const sp = g(P.hogan({ benen: false, draai: -0.4, ky: kn * 16, ...Q.H.bel(P.hogan, { benen: false, draai: -0.4 }, 1), kop: { look: -0.7, blink: T.knipper(t, 10.7, 12.9) } }), { x: 1460, y: 1500, s: 1.45 });
  const F = Q.featherstoneCel({ ...b, ...Q.H.bel(Q.featherstoneCel, b, -1), leun: dicht * 3, draai: -om * 0.5, adem: Math.sin(t * 3) * 1.4, kop: { look: lerp(0.35, -0.95, om), brow: -0.9, mond: -0.5, lid: 0.1, wide: dicht * 0.35, blink: T.knipper(t, 9.8, 10.35, 11.45, 12.8) } });
  return cam(D2.achterglas() + g(F, { x: 860, y: 1640, s: 1.5 }) + glas(300, sp), lerp(1.02, 1.2, prog(t, M.bang, M.billy)), lerp(960, 920, dicht), lerp(530, 480, dicht));
}

// ==================== De bar ====================
const nacht = (s) => V2.ontkleur(V2.tint(s, '#aab2dc', 0.35), 0.15);
const zitK = (w, x, e) => g(w({ houding: 'zit', zitH: 370, ...e }), { x, y: 950, s: 0.8 });
const bier = (vol, s = 1.35) => g(V2.glas({ vol }), { y: 48, s });
const bar = (t, { jas = 0, spiegel = '' } = {}) => D2.decorB({ licht: 'laat', t, krukken: [520, 740, 960, 1180], spiegel, kapstok: { lok: 1, jas, hoed: true } });
const BX = 1180, HX = 960;
function billy(t) { // Billy drinkt. Hogan komt erbij zitten en kijkt om
  const d = bar(t), dr = sl(t, [[14.5, 0], [14.9, 1], [15.4, 1], [15.8, 0]]), a = 14.3, aan = 16.1, loopt = t < aan, st = P.STAP * (360 / 430) * 0.8, v = 1.35, fase = (Math.min(t, aan) - a) * v, x = HX - st * v * (aan - a) + st * fase, op = smooth(prog(t, 16.15, 16.6)), m = P.maat(P.bokun, { houding: 'zit', zitH: 370 });
  const B = zitK(P.bokun, BX, { draai: lerp(0.1, -0.35, smooth(prog(t, 16.2, 16.6))), l: [-92, -405], r: [lerp(104, m.x + 34, dr), lerp(-450, m.mond + 26, dr)], handR: 'greep', vastR: bier(lerp(0.75, 0.55, prog(t, 14.9, 15.5))), voorR: dr > 0.4, kr: dr * -3, kop: { look: t > 16.3 ? -0.9 : 0.3, blink: dr > 0.9 ? 1 : T.knipper(t, 16.25, 17.0) } });
  const HG = loopt ? g(P.hogan({ houding: 'loop', draai: 0.8, fase, kop: { look: t > 15.1 && t < 15.6 ? -0.9 : 0.8 } }), { x, y: 1000, s: 0.8 }) : zitK(P.hogan, HX, { zitH: lerp(330, 370, op), ky: -hob(t, 16.15, 16.6) * 20, draai: 0.4, l: [-90, -400], r: [80, -400], kop: { look: t > 16.7 && t < 17.1 ? -0.95 : 0.8, blink: T.knipper(t, 16.65) } });
  return cam(d.achter + d.toog + d.krukken + nacht(HG + B), sl(t, [[14.3, 1.3], [16.2, 1.34], [M.fluister, 1.5]]), sl(t, [[14.3, 1060], [16.2, 1090], [M.fluister, 1080]]), sl(t, [[14.3, 520], [16.2, 510], [M.fluister, 470]]));
}
const paar = (t, B, HG) => { const d = bar(t); return d.achter + d.toog + d.krukken + nacht(zitK(P.bokun, BX, B) + zitK(P.hogan, HX + 20, HG)); };
function fluister(t) { // Hogan fluistert. Het glas blijft halverwege hangen
  const Z = { houding: 'zit', zitH: 370 }, k = smooth(prog(t, 17.35, 17.75)), m = P.maat(P.bokun, Z), dr = sl(t, [[17.9, 0], [18.5, 0.55], [19.1, 0.55], [19.8, 1]]), ziet = prog(t, 18.9, 19.1);
  const B = { draai: -0.1, leun: -4 * k, l: [-92, -405], r: [lerp(104, m.x + 34, dr), lerp(-450, m.mond + 26, dr)], handR: 'greep', voorR: dr > 0.4, vastR: bier(0.55), kop: { look: -0.85, lookY: 0.1, brow: lerp(0, -0.5, ziet), liftR: ziet, wide: 0.3 * ziet, mond: -0.1, blink: T.knipper(t, 18.2, 19.5) } };
  const HG = { ...(k > 0.5 ? Q.H.fluister(P.hogan, Z, 1) : { draai: 0.5, r: [80, -400] }), leun: 7 * k, l: [-90, -400], kr: Math.sin(t * 9) * 1.2, kop: { look: 0.9, mond: -0.2, open: k > 0.5 ? 0.12 + 0.1 * Math.sin(t * 15) : 0, blink: T.knipper(t, 18.7, 20.0) } };
  return cam(paar(t, B, HG), sl(t, [[M.fluister, 2.0], [M.schets, 2.15]]), 1085, sl(t, [[M.fluister, 350], [M.schets, 335]]));
}
// Potloodschets op papier: alle vlakken worden papiertinten, alle lijnen potlood
const hex = (v) => Math.round(v).toString(16).padStart(2, '0');
export const schets = (svg) => svg.replace(/stroke="#[0-9a-fA-F]{6}"/g, 'stroke="#4d433c"').replace(/fill="#([0-9a-fA-F]{6})"/g, (_, h) => {
  const [r, gr, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), k = clamp(0.12 + ((0.3 * r + 0.59 * gr + 0.11 * b) / 255) * 1.15);
  return `fill="#${hex(lerp(126, 244, k))}${hex(lerp(114, 232, k))}${hex(lerp(102, 208, k))}"`;
});
const vel = (binnen, { x = 960, y = 490, b = 1180, h = 800, r = -1.5 } = {}) => g(f(V2.q4(-b / 2 + 20, -h / 2 + 24, b, h), INK, 0.35) + p(V2.q4(-b / 2, -h / 2, b, h), '#f4e8d0', 7) + binnen, { x, y, r });
const houtblad = () => rect(-300, -300, 2600, 1700, '#6d4230') + [70, 330, 610, 860, 1010].map((y, i) => line([[-280, y], [2280, y + (i % 2 ? 14 : -10)]], 6, '#51301f')).join('') + f([[1500, -300], [2300, -300], [2300, 1400], [1150, 1400]], '#3b2119', 0.45);
const arcering = (x, y, b, h, n = 12) => Array.from({ length: n }, (_, i) => line([[x + (b / n) * i, y + h], [x + (b / n) * i + 34, y]], 3, '#a4937c')).join('');
const potlood = (x, y) => g(V.potlood({ kleur: 'bruin' }), { x, y, s: 1.2 }) + g(P.losseArm({ wie: 'pak', lijn: 0.6, van: 40, hand: 'schrijf' }), { x: x + 62, y: y - 92, s: 1.8 });
function gunst(t) { // De gunst, zoals Hogan hem vertelde: Billy staat op en steekt zijn hand op
  const op = sl(t, [[20.45, 0], [20.95, 1, 'veer']]), hk = sl(t, [[20.95, 0], [21.25, 1, 'snel']]);
  const B = g(P.bokun({ benen: false, l: [-100, -430], r: [lerp(110, 165, hk), lerp(-430, -860, hk)], handR: hk > 0.5 ? 'open' : 'rust', kop: { look: 0.2, mond: 0.4, brow: -0.3 } }), { y: lerp(745, 650, op), s: 0.9 });
  const hek = p([[-588, 250], [588, 250], [588, 290], [-588, 290]], '#a88a62', 6) + f([[-584, 292], [584, 292], [584, 396], [-584, 396]], '#8a6f50') + Array.from({ length: 13 }, (_, i) => line([[-540 + i * 90, 292], [-540 + i * 90, 396]], 6)).join('');
  return cam(houtblad() + vel(arcering(-500, -300, 380, 360) + arcering(180, -260, 330, 300) + schets(B + hek)), 1.04 + (t - M.schets) * 0.03, 960, 510);
}
function slik(t) { // Hij verslikt zich. Het glas klapt op de toog. Hogan klopt hem op zijn rug
  const m = P.maat(P.bokun, { houding: 'zit', zitH: 370 }), neer = easeIn(prog(t, 22.08, M.glas)), na = t > M.glas, hoest = [21.85, 22.55, 23.05, 23.5].reduce((k, a) => k + hob(t, a, a + 0.28), 0), helpt = t > 22.5 && t < 23.9, klop = helpt ? Math.max(0, Math.sin((t - 22.6) * 9)) : 0, rust = smooth(prog(t, 23.75, 24.1)), dek = smooth(prog(t, 22.45, 22.65)) * (1 - rust), [dx, dy] = T.schok(t, M.glas, 5);
  const B = { draai: 0.1, leun: 4 + hoest * 5, kr: hoest * 6, ky: hoest * 9, l: [-92, -405], r: na ? [lerp(lerp(150, m.x + 26, dek), 104, rust), lerp(lerp(-440, m.mond + 12, dek), -440, rust)] : [lerp(m.x + 34, 150, neer), lerp(m.mond + 26, -440, neer)], handR: 'greep', voorR: dek > 0.3 || (!na && neer < 0.6), vastR: na ? '' : bier(0.45), kop: { look: 0.5, wide: rust > 0.5 ? 0.2 : 1, lid: 0, brow: -0.8, mond: -0.5, open: hoest * 0.35, blink: hoest > 0.75 ? 1 : 0 } };
  const HG = { draai: 0.5, leun: 4, l: [-90, -400], r: helpt ? [120 + klop * 34, -560] : [80, -400], handR: 'plat', kop: { look: 0.9, liftL: 1, blink: T.knipper(t, 22.4, 23.9) } };
  const spat = t > 21.85 && t < 22.4 ? Array.from({ length: 7 }, (_, i) => { const u = t - 21.85 - i * 0.02, r = 5 + (i % 3) * 2; return u > 0 ? ell(1205 + u * (420 + i * 110), 372 - u * (330 - i * 90) + u * u * 900, r, r, '#e0a23c', 2.5) : ''; }).join('') : '';
  const los = na ? nacht(g(V2.glas({ vol: 0.45 }), { x: BX + 150, y: 548, s: 1.08 })) : '', d = bar(t);
  return cam(d.achter + d.toog + d.krukken + los + nacht(zitK(P.hogan, HX + 20, HG) + zitK(P.bokun, BX, B)) + spat, 2.05 - (t - M.slik) * 0.05, 1140, 385, { dx, dy });
}
function vriend(t) { // Een nuttige leugen: de tekenaar geeft Billy een heiligenkrans. Alleen op papier
  const weg = easeIn(prog(t, 26.38, 26.7));
  const k = prog(t, 25.35, 26.35), n = Math.max(2, Math.round(k * 26)), pt = (i) => { const a = -2.6 + (i / 25) * Math.PI * 2; return [222 + Math.cos(a) * 130, -322 + Math.sin(a) * 30]; }, pad = k > 0 ? Array.from({ length: n }, (_, i) => pt(i)) : [];
  const F = g(P.featherstone({ benen: false, draai: 0.35, r: [285, -660], handR: 'plat', voorR: true, l: [-110, -430], kop: { look: 0.8, brow: -0.6, mond: 0.2 } }), { x: -235, y: 935, s: 1.22 }), B = g(P.bokun({ benen: false, draai: -0.35, l: [-60, -440], r: [108, -430], kop: { look: k > 0.5 ? 0 : -0.8, lookY: k > 0.5 ? -0.9 : 0, mond: 0.5, brow: -0.4, blink: T.knipper(t, 25.9) } }), { x: 235, y: 935, s: 1.22 });
  const e = k > 0 ? pt(k * 25) : [lerp(620, 111, smooth(prog(t, 24.9, 25.35))), lerp(-200, -337, smooth(prog(t, 24.9, 25.35)))];
  return cam(houtblad() + vel(arcering(-540, -330, 300, 420) + `<svg x="-586" y="-396" width="1172" height="792" viewBox="-586 -396 1172 792">${schets(B + F)}</svg>` + (pad.length ? line(pad, 15) + line(pad, 7, '#d9a83a') : '')) + potlood(964 + e[0] + weg * 620, 490 + e[1] - weg * 120), 1.06 + (t - M.vriend) * 0.03, 980, 500);
}
function lok(t) { // Van Billy's gezicht naar de kapstok. De hoed, en daaronder een lok
  const k = smooth(prog(t, 27.75, 28.35)), zie = sl(t, [[27.35, -0.5], [27.5, 0.95, 'snel']]);
  const B = { draai: zie > 0 ? 0.4 : -0.2, l: [-92, -405], r: [104, -430], kop: { look: zie, wide: zie > 0 ? 1 : 0, lid: 0, brow: -0.8, mond: -0.5, blink: T.knipper(t, 27.25) } };
  return cam(paar(t, B, { draai: 0.4, l: [-90, -400], r: [80, -400], kop: { look: 0.8 } }), lerp(2.35, 2.5, k), lerp(1150, 1790, k), lerp(330, 430, k) + Math.max(0, t - 28.35) * 8);
}
function jas(t) { // Hij loopt erheen en schuift zijn jas ervoor. Hogan let niet op
  const d0 = 29.1, aan = 30.15, v = 1.3, st = P.STAP * 0.8, xE = 1560, fase = (Math.min(t, aan) - d0) * v, x = xE - st * v * (aan - d0) + st * fase, loopt = t < aan, reik = sl(t, [[30.2, 0], [30.55, 1]]), duw = sl(t, [[30.85, 0], [31.45, 1]]), terug = smooth(prog(t, 31.75, 32.1)), jx = duw * 110, d = bar(t, { jas: jx }), k = reik * (1 - terug);
  const arm = loopt ? {} : { l: [-104, -440], r: [lerp(112, (1692 + jx - xE) / 0.8, k), lerp(-440, -570, k)], handR: k > 0.4 ? 'greep' : 'rust' };
  const B = g(P.bokun({ houding: loopt ? 'loop' : 'sta', fase, draai: loopt ? 0.75 : lerp(-0.25, 0, terug), ...arm, kop: { look: loopt ? 0.8 : -0.9, lookY: !loopt && terug < 0.5 ? -0.3 : 0, brow: -0.7, wide: !loopt && terug < 0.5 ? 0.5 : 0, mond: terug > 0.5 ? 0.7 : -0.2, blink: T.knipper(t, 30.7, 31.9, 32.15, 32.9) } }), { x, y: 1000, s: 0.8 });
  const wijs = sl(t, [[29.5, 0], [29.8, 1], [31.2, 1], [31.5, 0]]), zie = t > 32.2, HG = zitK(P.hogan, HX + 20, { draai: zie ? 0.5 : -0.2, l: [-90, -400], r: [lerp(80, 150, wijs), lerp(-400, -560 + Math.sin(t * 8) * 12, wijs)], handR: wijs > 0.5 ? 'open' : 'rust', kop: { look: zie ? 0.95 : -0.5, lookY: zie ? 0 : -0.5, mond: 0.1, blink: T.knipper(t, 30.3, 32.1) } });
  return cam(d.achter + d.toog + d.krukken + nacht(HG + B), sl(t, [[M.jas, 1.32], [30.2, 1.4], [31.5, 1.75], [33.0, 1.6]]), sl(t, [[M.jas, 1330], [30.2, 1400], [31.5, 1560], [33.0, 1500]]), sl(t, [[M.jas, 500], [30.2, 480], [31.5, 430], [33.0, 440]]));
}

// ==================== Scène 44: de spiegel ====================
function alleen(t) { // Op de rug gezien. Het spiegelbeeld drinkt met hem mee. Nog niets aan de hand
  const dr = sl(t, [[34.5, 0], [35.1, 1], [35.8, 1], [36.3, 0]]), m = P.maat(P.bokun, { houding: 'zit', zitH: 370 }), ms = P.maat(P.bokun, {}), kr = dr * -3;
  const sp = g(P.bokun({ benen: false, l: [-96, -445], r: [lerp(112, ms.x + 36, dr), lerp(-470, ms.mond + 24, dr)], handR: 'greep', vastR: bier(0.45), voorR: dr > 0.3, kr, kop: { lookY: 0.3, brow: -0.4, mond: -0.4, blink: dr > 0.9 ? 1 : T.knipper(t, 34.3, 36.8) } }), { x: -40, y: 560, s: 0.68, sx: -1 }), d = bar(t, { jas: 110, spiegel: sp });
  const rug = zitK(P.bokun, 740, { rug: true, l: [-96, -415], r: [lerp(112, 96, dr), lerp(-450, m.mond + 60, dr)], handR: 'greep', vastR: bier(0.45), armAchterR: dr > 0.15, kr });
  return cam(d.achter + d.toog + d.krukken + nacht(g(V2.glas({ vol: 0.1 }), { x: 1010, y: 548, s: 1.08 }) + rug), sl(t, [[M.alleen, 1.2], [M.dicht, 1.5]]), sl(t, [[M.alleen, 900], [M.dicht, 870]]), sl(t, [[M.alleen, 500], [M.dicht, 420]]));
}
function dicht(t) { // Zijn gezicht van dichtbij. Achter hem de kapstok, met de jas er nu voor
  const u = t - M.dicht, slikt = hob(t, 39.3, 39.7), kijk = sl(t, [[38.1, 0], [38.25, 0.9, 'snel'], [38.9, 0.9], [39.05, 0, 'snel'], [40.2, 0], [40.35, -0.6, 'snel']]);
  const bg = V2.tint(rect(-200, -200, 2400, 1500, '#27463f') + Array.from({ length: 14 }, (_, i) => f(V2.q4(-180 + i * 180, -200, 78, 1100), '#2e5249')).join('') + rect(-200, 760, 2400, 600, '#5c3426') + p(V2.q4(-200, 740, 2400, 34), '#a8643a', 7) + g(V2.kapstok({ lok: 1, jas: 110, hoed: true }), { x: 1560, y: 240, s: 1.5 }), '#7f8cc8', 0.75) + D.gloed(420, 120, 620, 'warm', 0.5);
  const kop = nacht(g(Q.nahoofd('bokun', { look: kijk, lookY: u < 0.5 ? 0.6 : 0, brow: -0.8, mond: -0.5, lid: 0.05, wide: t > 39.0 ? 0.5 : 0.2, ky: slikt * 10, draai: kijk * 0.25, blink: T.knipper(t, 38.05, 39.0, 39.75, 40.3) }), { x: 800, y: 800, s: 0.88 }));
  const zw = prog(t, 39.0, 40.6), dr = t > 38.9 ? ell(958, lerp(330, 520, zw * zw), 9, 14, '#cfe8ea', 4) : '';
  return cam(bg + kop + dr, 1.03 + u * 0.035, 900, 520);
}
function spiegelbeeld(t) { // Het spiegelbeeld heeft de pruik op. Billy kijkt weg, het spiegelbeeld niet
  const u = t - M.spiegel, weg = smooth(prog(t, 41.9, 42.2));
  let s = rect(-200, -200, 2400, 1500, '#7a4428') + p(V2.q4(70, 10, 1780, 860), KW.goud, 9) + rect(96, 36, 1728, 808, '#2c4450') + f([[96, 36], [620, 36], [200, 844], [96, 844]], '#3a5664');
  s += g(P.bokunGroot({ pruik: true, look: -0.15, brow: 0.35, mond: lerp(-0.1, 0.25, smooth(prog(t, 42.2, 42.8))) }), { x: 1130, y: 700, s: 0.8 }) + f([[1240, 36], [1360, 36], [940, 844], [820, 844]], '#ffffff', 0.07) + rect(-200, 844, 2400, 700, '#7a4428') + p(V2.q4(-200, 842, 2400, 46), '#c98a52', 8);
  s = V2.tint(s, '#8d99d0', 0.45) + D.gloed(1130, 120, 620, 'warm', 0.4) + V2.tint([0, 1, 2, 3, 4, 12, 13, 14].map((i) => g(V2.fles(i * 3 + 1), { x: 130 + i * 124, y: 846, s: 2.0 })).join(''), '#7f8cc8', 0.6);
  return cam(s + nacht(g(P.bokun({ rug: true, benen: false, draai: -weg * 0.8, kr: -weg * 9, kx: -weg * 26, ky: weg * 12 }), { x: 330 - weg * 60, y: 2260, s: 2 })), 1.02 + u * 0.06, 1010, 510);
}
function telkens(t) { // Elke keer hetzelfde antwoord: drie schetsen, drie keer nee
  const A = [42.82, 44.25, 45.35], HK = [-4, 3, -1.5], XY = [[560, 480], [1370, 500], [965, 500]];
  const bladen = A.map((a, i) => {
    const k = easeOut(prog(t, a, a + 0.3)); if (k <= 0) return '';
    const u = t - a - 0.3, sch = u > 0 ? Math.sin(u * 9) * Math.max(0, 1 - u / 0.95) : 0, F = g(Q.nahoofd('featherstoneCel', { draai: sch * 0.7, look: sch * 0.4, brow: -0.7, mond: -0.35, lid: 0.3, blink: T.knipper(t, a + 0.95) }), { y: 190, s: 0.62 });
    return vel(arcering(-310, -310, 150, 300, 6) + `<svg x="-337" y="-357" width="674" height="714" viewBox="-337 -357 674 714">${schets(F)}</svg>`, { x: XY[i][0], y: lerp(-500, XY[i][1], k), b: 680, h: 720, r: HK[i] + (1 - k) * 9 });
  }).join('');
  return cam(houtblad() + bladen, 1.0 + (t - M.telkens) * 0.02, 960, 510);
}
function leeg(t) { // De kruk is leeg. Het spiegelbeeld zit er nog
  const sp = g(P.bokun({ pruik: true, benen: false, kop: { look: -0.1, brow: 0.3, mond: 0.1 } }), { x: -40, y: 560, s: 0.68, sx: -1 }), d = bar(t, { jas: 110, spiegel: sp }), k = smooth(prog(t, M.leeg, DUUR));
  return cam(d.achter + d.toog + d.krukken + nacht(g(V2.glas({ vol: 0.1 }), { x: 850, y: 548, s: 1.08 })), lerp(1.5, 1.85, k), lerp(870, 925, k), lerp(420, 350, k));
}

const SHOTS = [[M.hogan, bezoek], [M.eed, hogan], [M.bang, eed], [M.billy, bang], [M.fluister, billy], [M.schets, fluister], [M.slik, gunst], [M.vriend, slik], [M.lok, vriend], [M.jas, lok], [M.alleen, jas], [M.dicht, alleen], [M.spiegel, dicht], [M.telkens, spiegelbeeld], [M.leeg, telkens], [Infinity, leeg]];
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
