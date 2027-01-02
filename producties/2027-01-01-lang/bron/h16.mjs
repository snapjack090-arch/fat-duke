// Hoofdstuk 16: GUILTY. Scène 45 de rechtszaal (0 - 16.3), 46 de cel (16.3 - 33.2), 47 de speelkaart (33.2 - eind).
// De teller blijft op 3 en de deur NOT GUILTY gaat op slot, in het kader van h10. Daarna is het beeld sober.
// Dat zijn bende hem erin luisde is zijn eigen conclusie: daarom staan de namen alleen op zijn muur, in zijn krijt. Hij streept niets door en we zien geen daad.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[15];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  klaar: 4.3, jury: 7.9, hoop: 10.35, hamer: 11.4, klop: 12.05, slot: 12.56, gezicht: 14.35,
  cel: 16.3, bak: 20.15, lunch: 22.3, krijt: 24.5, een: 26.85, twee: 28.4, drie: 30.45, niemand: 31.5,
  koning: 33.3, kaart: 36.7, draai: 38.2, regel: 40.85, tralies: 43.2,
};

// ==================== Scène 45: de rechtszaal ====================
const wacht = (t, e = {}) => g(Q.zaalwacht({ draai: -0.3, kop: { look: -0.8, blink: T.knippert(t, 6) }, ...e }), { x: 1735, y: 892, s: 0.4 });
const STOEL = { kleur: ['#a8643a', '#64341f', '#d99a5c'] };
function deur(t) { // Begint op de teller met de 3. Dan trekt het beeld open: hij staat al half op
  const d = D.decorD({ teller: 3 }), k = smooth(prog(t, 2.3, 3.5)), op = sl(t, [[2.9, 0.25], [3.3, 0.55]]);
  const F = g(Q.featherstonePak({ houding: 'zit', zitH: lerp(290, 400, op), leun: 8, draai: 0.45, kop: { look: 0.9, lookY: -0.3, mond: 0.3, blink: T.knipper(t, 3.0) } }), { x: 960, y: 1000, s: 0.72 });
  return cam(d.achter + d.balie + wacht(t, { kop: { look: -0.8, blink: T.knipper(t, 1.9, 3.6) } }) + g(V2.stoel(STOEL), { x: 945, y: 1000, s: 0.72 }) + F, lerp(2.0, 1.22, k), lerp(1545, 1290, k), lerp(405, 560, k));
}
function klaar(t) { // Jasje dicht, das recht, een knikje naar de zaalwacht. Drie keer ging het goed
  const u = t - M.klaar, d = D.decorD({ teller: 3 }), das = sl(t, [[4.5, 0], [4.85, 1], [5.9, 1], [6.2, 0]]), ruk = das > 0.9 ? Math.sin(t * 13) * 6 : 0, kn = hob(t, 6.55, 6.9), kijk = sl(t, [[6.15, 0.1], [6.3, 0.95, 'snel']]);
  const F = g(Q.featherstonePak({ houding: 'zit', zitH: 372 + kn * 14, leun: 6, draai: kijk * 0.45, l: [lerp(-120, -16, das), lerp(-400, -610, das)], r: [lerp(120, 36, das), lerp(-400, -640 + ruk, das)], handL: 'greep', handR: das > 0.4 ? 'greep' : 'rust', voorL: das > 0.3, voorR: das > 0.3, kop: { look: kijk, lookY: das > 0.5 ? 0.6 : 0, mond: 0.45, brow: -0.2, blink: T.knipper(t, 5.2, 6.2, 7.3) } }), { x: 960, y: 1000, s: 0.72 });
  return cam(d.achter + d.balie + wacht(t, { ky: hob(t, 7.0, 7.3) * 10, kop: { look: -0.9, lookY: 0.2, liftL: t > 6.9 ? 1 : 0, blink: T.knipper(t, 5.6) } }) + g(V2.stoel(STOEL), { x: 945, y: 1000, s: 0.72 }) + F, 1.55 + u * 0.03, sl(t, [[M.klaar, 1120], [6.0, 1130], [7.0, 1330], [M.jury, 1340]]), sl(t, [[M.klaar, 560], [7.0, 570], [M.jury, 570]]));
}
function jury(t) { // Twaalf schimmen. Niemand kijkt hem aan; een voor een slaan ze hun ogen neer
  const u = t - M.jury, d = D.decorD({ licht: 'donker' });
  return cam(cam(d.achter, 1.5, 420, 430) + D.gloed(960, 300, 900, 'warm', 0.35) + g(Q.jury({ t, look: -0.5, knik: (i) => smooth(prog(t, 8.25 + ((i * 5) % 12) * 0.14, 8.55 + ((i * 5) % 12) * 0.14)) * 0.9 }), { x: 960, y: 1020, s: 1.26 }), 1.05 + u * 0.04, 960 + u * 18, 560);
}
const pakKop = (t, e) => Q.nahoofd('featherstonePak', e);
const muurD = (x = 0) => cam(D.decorD({ teller: 3 }).achter, 2.1, 1250 + x, 420);
function hoop(t) { // Zijn gezicht, net voor het woord valt
  const u = t - M.hoop;
  return cam(muurD() + g(pakKop(t, { look: 0.5, lookY: 0, draai: 0.2, brow: -0.5, mond: 0.35, lid: 0.15, blink: T.knipper(t, 10.95), ky: Math.sin(t * 5) * 3 }), { x: 800, y: 790, s: 0.84 }), 1.02 + u * 0.06, 900, 530);
}
const hamer = () => p([[-12, 0], [12, 0], [14, 330], [-14, 330]], KW.hout, 8) + f([[3, 4], [9, 4], [11, 326], [3, 326]], KW.houtS) + p([[-130, -72], [130, -72], [130, 72], [-130, 72]], '#8a5436', 9) + f([[-126, 22], [126, 22], [126, 68], [-126, 68]], '#4f2a20') + [-1, 1].map((z) => p([[z * 130, -84], [z * 92, -84], [z * 92, 84], [z * 130, 84]], KW.goud, 7)).join('');
const kleed = (svg, van, naar) => P.STOF[van].reduce((q, c, i) => q.split(c).join(P.STOF[naar][i]), svg);
function klap(t) { // Zelfde hamer als in hoofdstuk 6 en 10
  const na = t > M.klop ? Math.exp(-(t - M.klop) * 9) * 9 : 0, r = t > 11.85 && t < M.klop ? lerp(30, -2, easeIn(prog(t, 11.85, M.klop))) : sl(t, [[M.hamer, -6], [11.5, -8], [11.85, 30], [M.klop, -2], [12.15, 5], [12.3, 2]]), [dx, dy] = T.schok(t, M.klop, 9), d = D.decorD({});
  let s = T.camera(d.achter, { z: 1.9, cx: 760, cy: 380, naarX: 960, naarY: 330 }) + rect(-100, 730, 2120, 500, '#b4713f') + line([[-100, 730], [2020, 730]], 9) + rect(-100, 735, 2120, 24, '#d99a5c') + f([[1400, 760], [2020, 760], [2020, 1230], [1200, 1230]], '#7c4528') + f(V.veelhoek(770, 838, 250, 18, 0, 46), INK, 0.35) + p([[560, 790], [960, 790], [990, 850], [530, 850]], '#8a5436', 9) + f([[820, 794], [956, 794], [984, 846], [850, 846]], '#4f2a20');
  s += g(g(hamer(), { r: -90, y: 0, x: -520 }) + kleed(g(P.losseArm({ lijn: 0.6, wie: 'pak', van: 20, hand: 'greep' }), { x: -215, y: 0, s: 2.1 }), 'marine', 'zwart'), { x: 1290, y: 710 - na, r });
  return cam(s, 1.02 + (t - M.hamer) * 0.03, 960, 540, { dx, dy });
}
const SLOT = { x: D.DEUR_D.x + 86, y: D.DEUR_D.y - 202 };
function slot(t) { // De zaalwacht hangt een slot aan de deur. De teller blijft op 3
  const d = D.decorD({ teller: 3 }), komt = smooth(prog(t, 12.6, 13.05)), dicht = easeOut(prog(t, 13.15, 13.28)), weg = smooth(prog(t, 13.5, 13.95)), tril = t > 13.28 ? Math.exp(-(t - 13.28) * 7) * Math.sin((t - 13.28) * 30) * 7 : 0;
  const hx = lerp(lerp(1690, SLOT.x + 20, komt), 1690, weg), hy = lerp(lerp(700, SLOT.y + 16, komt), 700, weg), X = 1745, Y = 892, s = 0.4;
  const W = g(Q.zaalwacht({ draai: -0.5, l: [(hx - X) / s, (hy - Y) / s], handL: weg > 0.4 ? 'rust' : 'greep', voorL: true, kop: { look: -0.9, lookY: 0.5 * (1 - weg), mond: -0.3, blink: T.knipper(t, 13.6) } }), { x: X, y: Y, s });
  const los = komt < 1 ? [hx - 20, hy - 16] : [SLOT.x, SLOT.y];
  return cam(d.achter + g(V2.hangslot({ open: 1 - dicht }), { x: los[0], y: los[1], r: tril }) + W, lerp(1.9, 2.15, smooth(prog(t, M.slot, M.gezicht))), 1560, sl(t, [[M.slot, 590], [13.4, 590], [M.gezicht, 520]]));
}
function gezicht(t) { // Achter hem de deur met het slot. De glimlach zakt weg. Daarna niets
  const k = smooth(prog(t, 14.45, 15.0)), u = t - M.gezicht, d = D.decorD({ teller: 3, slot: true });
  return cam(cam(d.achter, 1.45, 1210, 560) + g(pakKop(t, { look: lerp(0.9, 0, smooth(prog(t, 14.85, 15.1))), lookY: k * 0.5, draai: lerp(0.45, 0, k), brow: lerp(-0.3, -0.9, k), mond: lerp(0.35, -0.6, k), lid: lerp(0.1, 0.35, k), ky: k * 18, blink: T.knipper(t, 14.8, 15.75) }), { x: 690, y: 800, s: 0.84 }), 1.02 + u * 0.05, 860, 530);
}

// ==================== Scène 46: de cel ====================
const NAMEN = ['KELLY', 'SHANNON', 'BOKUN', 'COONAN'];
const grijs = (s) => V2.tint(s, '#aab2dc', 0.4);
const opBed = (e, x = 620) => grijs(g(Q.featherstoneCel({ houding: 'zit', zitH: 290, ...e }), { x, y: 960, s: 0.8 }));
const celbeeld = (o, man, na = '') => { const d = D2.decorCel({ uur: 21, ...o }); return d.achter + d.bed + man + na + d.deur + d.voor; };
function cel(t) { // De deur schuift dicht. Hij gaat zitten
  const dr = 1 - smooth(prog(t, 16.5, 17.7)), zit = smooth(prog(t, 18.1, 18.7)), kijk = sl(t, [[17.2, 0.9], [17.9, 0.9], [18.1, 0, 'snel']]);
  const man = zit > 0 ? opBed({ zitH: lerp(400, 290, zit), leun: hob(t, 18.1, 18.75) * 9, l: [lerp(-118, -66, zit), lerp(-430, -330, zit)], r: [lerp(118, 66, zit), lerp(-430, -330, zit)], kop: { lookY: 0.7 * zit, lid: 0.35, mond: -0.4, brow: -0.5, blink: T.knipper(t, 18.5, 19.6) } }) : grijs(g(Q.featherstoneCel({ draai: kijk * 0.35, kop: { look: kijk, mond: -0.4, brow: -0.5, blink: T.knipper(t, 17.3) } }), { x: 620, y: 960, s: 0.8 }));
  return cam(celbeeld({ deur: dr }, man), sl(t, [[M.cel, 1.0], [18.2, 1.06], [M.bak, 1.3]]), sl(t, [[M.cel, 980], [18.2, 940], [M.bak, 760]]), sl(t, [[M.cel, 530], [M.bak, 560]]));
}
// Dezelfde tafel, dezelfde houding, hetzelfde kader: eerst de verkeerde man, dan de juiste
const KS = 0.95, KY = 1120, naarK = (X, Y) => [(X - 960) / KS, (Y - KY) / KS], RANDK = (700 - 80 - KY) / KS;
function maaltijd(achter, blad, wie, t, hap, kop, servet, tafel, kleur) {
  const Z = { houding: 'zit', zitH: 290 }, m = P.maat(wie, Z), r = [lerp(naarK(1085, 655)[0], m.x + 50, hap), lerp(naarK(1085, 655)[1], m.mond + 34, hap)], e = { ...Z, l: naarK(770, 672), handL: 'plat', r, handR: 'greep', kop };
  const gerei = g(V2.vork(), { x: -20, y: -8, s: 0.9, r: lerp(-130, -62, hap) });
  const lijf = g(wie({ ...e, vastR: gerei, voorR: true, benen: false }), { x: 960, y: KY, s: KS }) + servet, arm = g(wie({ ...e, vastR: gerei, voorR: true, deel: 'voor', rand: RANDK }), { x: 960, y: KY, s: KS });
  return achter + kleur(lijf) + p([[-200, 690], [2120, 690], [2120, 1300], [-200, 1300]], blad[0], 9) + f([[-200, 740], [2120, 740], [2120, 1300], [-200, 1300]], blad[1]) + line([[-200, 740], [2120, 740]], 6) + tafel + kleur(arm);
}
const kauwt = (t, v) => ({ mond: Math.sin(t * v) * 0.35, open: 0 });
function bak(t) { // Zijn avondeten: een blikken bak. Hij prikt er één keer in
  const hap = sl(t, [[20.6, 0], [21.1, 0.45], [21.5, 0.45], [21.95, 0]]), d = D2.decorCel({ uur: 21 });
  const tafel = V2.tint(p([[810, 716], [1110, 716], [1070, 782], [850, 782]], '#8d97aa', 7) + f([[1000, 720], [1104, 720], [1066, 778], [990, 778]], '#5d6a78') + ell(960, 716, 150, 24, '#a8b1c0', 7) + ell(960, 718, 122, 15, '#8a7f5c', 4), '#8f9ad0', 0.5);
  return cam(maaltijd(cam(d.achter, 1.5, 760, 420), ['#565d72', '#3b4156'], Q.featherstoneCel, t, hap, { lookY: t < 21.2 ? 0.8 : 0.2, lid: 0.4, mond: -0.5, brow: -0.5, blink: T.knipper(t, 20.5, 21.6) }, '', tafel, grijs), 1.28 + (t - M.bak) * 0.02, 960, 585);
}
function lunch(t) { // De juiste man, zelfde plek in beeld. Servet om, en het smaakt
  const hap = sl(t, [[22.45, 0.1], [22.85, 1], [23.05, 1], [23.35, 0], [23.75, 0], [24.15, 1]]), d = D2.decorB({ licht: 'warm', t, kapstok: {} });
  const servet = p([[918, 478], [1002, 478], [1046, 640], [960, 690], [874, 640]], '#f4ead2', 6) + f([[978, 482], [1000, 482], [1042, 638], [966, 682]], '#cbb88e');
  const tafel = ell(960, 742, 190, 34, '#f4ead2', 7) + ell(960, 738, 128, 20, '#cbb88e') + p([[862, 738], [870, 690], [920, 664], [1010, 668], [1054, 700], [1058, 738]], '#9c5a34', 7) + f([[1000, 672], [1050, 702], [1054, 734], [990, 734]], '#6d3a22') + [900, 940, 980].map((x) => line([[x, 690], [x + 16, 722]], 6, '#6d3a22')).join('') + [1080, 1106, 1092].map((x, i) => ell(x, 736 - (i === 2 ? 16 : 0), 15, 13, '#8fb35a', 4)).join('') + g(V2.glas({ vol: 0.8 }), { x: 1330, y: 752, s: 1.9 }) + g(V2.brood(), { x: 560, y: 760, s: 1.15 });
  return cam(maaltijd(cam(d.achter, 1.5, 830, 400), ['#c98a52', '#8a5436'], P.bokun, t, hap, { ...(hap < 0.7 ? kauwt(t, 17) : { mond: 0.4, open: 0.4 }), look: sl(t, [[23.3, 0], [23.5, -0.7]]), lid: 0.1, brow: -0.3, blink: T.knipper(t, 23.1, 23.9) }, servet, tafel, (s) => s), 1.28 + (t - M.lunch) * 0.02, 960, 585);
}
function krijt(t) { // Hij schrijft op de muur. Wie, zien we al; waarom, moet de kijker zelf bedenken
  const k = prog(t, 24.75, 26.5), n = Math.min(5, Math.floor(k * 5.6)), x0 = 330 - 72, bx = lerp(x0 - 14, x0 + 158, clamp(k * 1.05)), by = 250 - clamp(k) * 16 + Math.sin(t * 24) * 20 * (k > 0 && k < 1 ? 1 : 0), d = D2.decorCel({ uur: 21 });
  const X = 560, Y = 1030, s = 0.86, af = smooth(prog(t, 26.5, 26.8));
  const naam = n ? g(text('KELLY'.slice(0, n), 0, 31, 84, { fill: '#e6e2d4', sw: 0, ls: 4, op: 0.85, anchor: 'start' }) + (n > 4 ? line([[-4, 47], [lerp(-4, 168, prog(k, 0.9, 1)), 43]], 4, '#a8a69c') : ''), { x: x0, y: 256, r: -6 }) : '';
  const stuk = p([[-5, -24], [5, -24], [6, 4], [-6, 4]], '#f4ead2', 4);
  const man = grijs(g(Q.featherstoneCel({ rug: true, r: [112, -440], l: [lerp((bx + 26 - X) / s, -122, af), lerp((by + 40 - Y) / s, -432, af)], handL: 'schrijf', vastL: g(stuk, { x: -16, y: -14, r: -24 }), kr: -4 }), { x: X, y: Y, s }));
  return cam(d.achter + naam + d.bed + man, 1.75 + (t - M.krijt) * 0.05, 520, 430);
}
// Zijn hand van dichtbij, n vingers omhoog: 1 wijsvinger, 2 middelvinger erbij, 3 ringvinger erbij
function telhand(n, k = 1) {
  const [h, hs] = P.HUID.licht, V4 = [[-66, 196, -7], [-20, 222, -2], [28, 206, 4], [70, 160, 11]], vinger = ([x, l, r], i) => { const q = i < n - 1 ? 1 : i === n - 1 ? k : 0, L = lerp(52, l, q); return g(p([[-22, 10], [-23, -L + 16], [-12, -L], [12, -L], [23, -L + 16], [22, 10]], h, 8) + f([[6, 6], [6, -L + 6], [11, -L + 3], [19, -L + 17], [18, 6]], hs) + (q > 0.6 ? line([[-10, -L * 0.52], [8, -L * 0.52]], 4, hs) : line([[-12, -L + 22], [10, -L + 22]], 4, hs)), { x, y: -96, r }); };
  return p([[-58, 120], [62, 120], [70, 520], [-70, 520]], h, 9) + f([[22, 126], [58, 126], [66, 516], [20, 516]], hs) + [0, 1, 2, 3].map((i) => vinger(V4[i], i)).join('') + p([[-94, -104], [94, -104], [98, 20], [66, 130], [-60, 130], [-100, 30]], h, 9) + f([[40, -100], [90, -100], [94, 18], [63, 126], [18, 126], [56, 10]], hs) + p([[-98, 44], [-112, -4], [-84, -30], [-30, -8], [26, 0], [34, 30], [10, 46], [-46, 48]], h, 8) + f([[-90, 40], [-46, 44], [8, 42], [30, 28], [-40, 26]], hs) +
    p([[-96, 330], [98, 330], [118, 900], [-116, 900]], '#9aaab4', 9) + f([[30, 335], [94, 335], [113, 895], [36, 895]], '#67757f') + p([[-104, 318], [106, 318], [108, 366], [-106, 366]], '#b9c6cf', 8);
}
const naamrij = (n) => NAMEN.slice(0, n);
function teltKop(t, n, kant, z, cy, X, t0, e) { // Hij telt: de hand vooraan, zijn gezicht erachter, de namen om hem heen
  const k = easeOut(prog(t, t0, t0 + 0.28)), d = D2.decorCel({ uur: 21, namen: naamrij(n + 1) }), u = t - t0;
  const hoofd = grijs(g(Q.nahoofd('featherstoneCel', { look: kant * 0.5, lookY: 0.15, draai: kant * 0.3, lid: 0.3, brow: 0.25, mond: -0.35, ...e }), { x: X, y: 810, s: 0.72 }));
  return cam(cam(d.achter, z, kant > 0 ? 560 : 760, cy) + hoofd + grijs(g(telhand(n, k), { x: X + kant * 470, y: 690 - k * 14, s: 1.05, r: kant * 7 })), 1.02 + u * 0.03, 960 - kant * u * 16, 540);
}
const een = (t) => teltKop(t, 1, 1, 1.5, 300, 700, 27.0, { blink: T.knipper(t, 27.6) });
const twee = (t) => teltKop(t, 2, -1, 1.45, 330, 1230, 28.6, { blink: T.knipper(t, 29.5) });
function drie(t) { // De derde vinger, en dan kijkt hij naar de deur
  return teltKop(t, 3, 1, 1.25, 340, 620, 30.6, { look: sl(t, [[31.0, 0.5], [31.15, 0.95, 'snel']]), lookY: t > 31.05 ? -0.1 : 0.15, blink: T.knipper(t, 31.05) });
}
function niemand(t) { // Een lege gang. Er komt niemand
  const u = t - M.niemand, d = D2.decorCel({ uur: 21, namen: NAMEN });
  return cam(d.achter + d.bed + d.deur + d.voor + opBed({ draai: 0.5, l: [-66, -330], r: [66, -330], kop: { look: 0.9, lid: 0.35, mond: -0.5, brow: -0.6, blink: T.knipper(t, 32.3) } }, 800), sl(t, [[M.niemand, 1.5], [M.koning, 1.36]]), 1250 - u * 30, 500);
}

// ==================== Scène 47: de speelkaart ====================
const achterkant = (t) => g(Q.featherstoneCel({ benen: false, kop: { look: 0, lid: t > 39.5 ? 0.05 : 0.3, wide: t > 39.5 ? 0.35 : 0, brow: -0.6, mond: -0.5, blink: T.knipper(t, 39.45, 40.3) } }), { y: 385, s: 0.5 });
function koning(t) { // Hij zit op bed met een kaart. De vier namen staan er allemaal
  const op = sl(t, [[33.5, 0], [34.0, 1]]), kijk = sl(t, [[34.6, 0], [34.8, 1, 'snel'], [35.7, 1], [35.9, 0, 'snel']]);
  const man = opBed({ l: [-66, -330], r: [lerp(66, 96, op), lerp(-330, -520, op)], handR: 'greep', voorR: true, vastR: g(V2.speelkaart({}), { x: 6, y: -56, s: 0.42, r: 6 }), draai: 0.15, kop: { look: lerp(0.6, -0.7, kijk), lookY: lerp(0.7, -0.9, kijk), lid: 0.3, mond: -0.4, brow: lerp(-0.2, 0.5, kijk), blink: T.knipper(t, 34.65, 35.75) } });
  return cam(celbeeld({ namen: NAMEN }, man), sl(t, [[M.koning, 1.35], [M.kaart, 1.75]]), sl(t, [[M.koning, 680], [M.kaart, 660]]), sl(t, [[M.koning, 470], [M.kaart, 445]]));
}
const greepArm = (e) => kleed(P.losseArm({ wie: 'featherstone', lijn: 0.55, hand: 'greep', ...e }), 'spijker', 'grijs');
function kaart(t) { // De koning. Hij draait hem om, en dan staat hij er zelf op
  const k = smooth(prog(t, M.draai, M.draai + 0.45)), u = t - M.kaart, til = hob(t, M.draai - 0.1, M.draai + 0.5) * 26, zw = Math.sin(t * 1.7) * 1.1, d = D2.decorCel({ uur: 21, namen: NAMEN });
  const krt = g(P.dun(V2.speelkaart({ k, achter: achterkant(t) }), 0.6), { x: 960, y: 450 - til, s: 2.05, r: zw + 2 });
  const bg = V2.tint(cam(d.achter, 2.3, 700, 330), '#7f88b8', 0.5);
  return cam(bg + D.gloed(960, 430, 700, 'koud', 0.5) + krt + grijs(g(greepArm({ van: 62 }), { x: 1120 + Math.sin(k * Math.PI) * -70, y: 770 - til, s: 1.9 })), sl(t, [[M.kaart, 1.0], [38.1, 1.08], [39.0, 1.12], [M.regel, 1.2]]), 960, sl(t, [[M.kaart, 540], [39.0, 530], [M.regel, 515]]));
}
function regel(t) { // Hij kijkt de namen langs. Hij streept er niet één door: het krijt legt hij weg
  const d = D2.decorCel({ uur: 21, namen: NAMEN }), u = t - M.regel, kijk = sl(t, [[40.95, -0.9], [41.5, -0.3], [42.0, 0.4], [42.4, 0.85]]), weg = smooth(prog(t, 42.35, 42.75));
  const man = grijs(g(Q.featherstoneCel({ rug: true, benen: false, draai: kijk * 0.7, kx: kijk * 10, kr: kijk * 4, ky: weg * 10, adem: Math.sin(t * 2) }), { x: 890, y: 2290, s: 1.75 }));
  return cam(cam(d.achter, 1.5, 690 + u * 20, 330) + man, 1.02 + u * 0.02, 960, 530);
}
function tralies(t) { // De aanklager staat aan de andere kant. Hij geeft de koning door de tralies heen
  const d = D2.decorCel({ uur: 21, namen: NAMEN }), geef = sl(t, [[43.95, 0], [44.5, 1]]), pakt = sl(t, [[44.45, 0], [44.85, 1]]), over = t > 44.95, terug = smooth(prog(t, 45.0, 45.5)), om = sl(t, [[46.0, 0], [46.2, 1, 'snel']]);
  const FX = 1235, AX = 1740, s = 0.84, fy = 1000, kx = 1488, ky = 445, krt = g(V2.speelkaart({}), { s: 0.4, x: 4, y: -40, r: 8 });
  const A = V2.tint(g(Q.aanklager({ draai: -0.55, l: [lerp(lerp(-110, (kx + 34 - AX) / s, pakt), -88, terug), lerp(lerp(-440, (ky + 30 - 985) / s, pakt), -560, terug)], handL: 'greep', vastL: over ? krt : '', voorL: true, kop: { look: -0.85, lookY: terug > 0.6 ? 0.8 : 0, liftR: t > 45.4 ? 1 : 0, brow: 0.2, blink: T.knipper(t, 43.7, 45.45, 46.6) } }), { x: AX, y: 985, s }), '#c8b8b0', 0.35);
  const F = grijs(g(Q.featherstoneCel({ draai: lerp(0.6, 0.1, om), l: [-104, -440], r: [lerp(lerp(112, (kx - FX) / s, geef), 112, terug), lerp(lerp(-470, (ky - fy) / s, geef), -440, terug)], handR: terug > 0.5 ? 'rust' : over ? 'open' : 'greep', vastR: over ? '' : krt, voorR: true, kop: { look: lerp(0.9, -0.9, om), lookY: lerp(0, -0.3, om), lid: 0.25, brow: -0.5, mond: -0.4, blink: T.knipper(t, 43.6, 45.2, 46.05) } }), { x: FX, y: fy, s }));
  return cam(d.achter + A + d.bed + d.deur + d.voor + F, sl(t, [[M.tralies, 1.28], [45.2, 1.36], [DUUR, 1.18]]), sl(t, [[M.tralies, 1470], [45.2, 1480], [DUUR, 1300]]), sl(t, [[M.tralies, 490], [45.2, 480], [DUUR, 500]]));
}

const SHOTS = [[M.klaar, deur], [M.jury, klaar], [M.hoop, jury], [M.hamer, hoop], [M.slot, klap], [M.gezicht, slot], [M.cel, gezicht], [M.bak, cel], [M.lunch, bak], [M.krijt, lunch], [M.een, krijt], [M.twee, een], [M.drie, twee], [M.niemand, drie], [M.koning, niemand], [M.kaart, koning], [M.regel, kaart], [M.tralies, regel], [Infinity, tralies]];
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
