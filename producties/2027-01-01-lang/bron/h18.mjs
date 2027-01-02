// Hoofdstuk 18: ELEVEN DAYS EARLIER. Scène 51 de lange tafel (0 - 14.35), 52 de draaideur (14.35 - 30.3), 53 de kaart (30.3 - eind).
// De tafel heeft dezelfde kaders als in h7 (TAFEL_KADER). Kelly zit nu op de stoel waar Featherstone zat. De pruik hangt aan een stoel en niemand ziet hem.
// De daad is niet te zien: alleen de draaideur die blijft draaien en stilvalt. De nieuwe baas is een schim op een stoel, en in de rechtszaal loopt hij vrij naar buiten.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
import { TAFEL_KADER as KT } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[17];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  gast: 2.7, rit: 4.95, pakt: 7.6, foto: 9.45, zacht: 11.5, knikt: 13.0,
  draai: 14.35, deur: 14.5, krant: 16.0, volgt: 18.0, stil: 21.05, stoel: 22.4, jury: 25.3, vrij: 27.35,
  kaart: 30.3, pieren: 35.95, bond: 36.6, vriend: 37.35, lade: 38.35, rood: 40.9,
};

// ==================== Scène 51: de lange tafel ====================
const X = { man: 120, coonan: 1560, kelly: 1850 }, Y = 1010, SC = 0.8, BLAD = -385, ZIT = { houding: 'zit', zitH: 290 };
const naar = (svg, k, dz = 0, dx = 0, dy = 0) => cam(svg, k.z + dz, k.cx + dx, k.cy + dy);
const gast = (wie, x, q = {}, { b = 60, op = true } = {}) => { const Z = { ...ZIT, benen: false, draai: 0, ...q }; return { wie, x, op, P: { ...Z, ...(op ? Q.H.tafel(wie, Z, BLAD, b) : {}), ...q } }; };
const gedekt = (t, zonder) => [-240, 300, 700, 1160, 2180].map((x, i) => g(V2.kaars({ t: t + i }), { x, y: 698 })).join('') + [120, 480, 960, 1260, 1560, 1850].map((x) => (zonder.includes(`bord${x}`) ? '' : g(V2.bord(), { x, y: 716, s: 1.1 })) + (zonder.includes(`vork${x}`) ? '' : g(V2.vork(), { x: x - 112, y: 702, s: 0.5, r: 24 })) + (zonder.includes(`glas${x}`) ? '' : g(V2.wijnglas(), { x: x + 110, y: 694, s: 0.95 }))).join('');
// De pruik over de knop van een lege stoel
const PRUIK = g(V.pruik({ scheef: 8 }), { x: 1030, y: 520, s: 0.62, r: 14 });
function tafel(t, gasten, { zonder = [], op = '', pruik = true } = {}) {
  const d = D2.decorH({ t }), plek = (q) => ({ x: q.x, y: Y, s: SC });
  return d.achter + (pruik ? PRUIK : '') + gasten.map((q) => g(q.wie(q.P), plek(q))).join('') + d.tafel + gedekt(t, zonder) + gasten.filter((q) => q.op).map((q) => g(q.wie({ ...q.P, tussen: '', deel: 'voor', rand: (600 - Y) / SC }), plek(q))).join('') + op;
}
const man = (t, q = {}, o = {}) => gast(Q.gambinoman, X.man, { draai: 0.35, adem: Math.sin(t * 1.7), ...q, kop: { look: 0.8, lid: 0.3, blink: T.knippert(t, 3), ...(q.kop ?? {}) } }, { b: 80, ...o });
const jimmy = (t, q = {}, o = {}) => gast(P.coonan, X.coonan, { draai: -0.3, adem: Math.sin(t * 2.3), ...q, kop: { look: -0.7, mond: 0.9, blink: T.knippert(t, 1), ...(q.kop ?? {}) } }, { b: 90, ...o });
const kevin = (t, q = {}, o = {}) => gast(P.kelly, X.kelly, { draai: -0.3, adem: Math.sin(t * 2), ...q, kop: { look: -0.7, blink: T.knippert(t, 6), ...P.kauwen(t), ...(q.kop ?? {}) } }, { b: 60, ...o });
const inT = (X0, x, y) => [(x - X0) / SC, (y - Y) / SC];
// De foto ligt eerst met de beeldzijde naar beneden
const dicht = (x, y, r = 0) => g(p([[-62, -70], [62, -70], [62, 70], [-62, 70]], '#f6efdc', 6) + f([[20, -67], [59, -67], [59, 67], [0, 67]], '#cfc4a6'), { x, y, sy: 0.3, r });
// Een man met een bouwhelm: met opzet een algemeen gezicht
const BOUW = (q) => P.figuur({ bouw: 'gewoon', dracht: 'hemd', jas: 'wit', das: 'petrol', onder: 'wit', broek: 'bruin', huid: 'licht', haar: 'grijs', kapsel: 'kort', hoed: 'helm', w: 64, kin: 42, rond: 1, ...q });
const portret = V2.foto({ kruis: true, erin: g(BOUW({ benen: false, kop: { mond: 0.4 } }), { y: 950 * 0.42 - 154, s: 0.42 }) });
const duim = (x, y, s = 1) => g(p([[-26, 16], [-20, -8], [4, -22], [22, -16], [20, -2], [2, 4], [-4, 20]], P.HUID.licht[0], 5), { x, y, s });
const KR = { r: [70, BLAD - 10], handR: 'plat', hrR: 38 };
function dis(t) { // Niemand weet iets. Jimmy lacht om zijn eigen grap, Kevin kauwt, en achter hen hangt de pruik
  const lach = Math.abs(Math.sin(t * 8)) * (1 - prog(t, 1.9, 2.4));
  return naar(tafel(t, [man(t, { kop: { look: 0.9 } }), jimmy(t, { ky: -lach * 9, kr: -3, kop: { mond: 1, look: 0.6, blink: t < 1.9 ? 1 : 0 } }), kevin(t, { kop: { look: t > 2.2 ? -0.8 : -0.5 } })]), KT.totaal, sl(t, [[0, 0], [M.gast, 0.06]]));
}
function schuift(t) { // Hij veegt zijn mond af en legt een foto neer, met de beeldzijde naar beneden
  const haal = sl(t, [[3.0, 0], [3.35, 1]]), neer = sl(t, [[3.35, 0], [3.75, 1]]), duw = sl(t, [[4.2, 0], [4.55, 1, 'snel']]), fx = lerp(lerp(150, 236, neer), 300, duw), fy = lerp(lerp(900, 600, haal), 700, neer);
  const a = man(t, { r: t < 3.0 ? [84, BLAD - 10] : inT(X.man, fx, t < 3.35 ? fy - 20 : fy - 24), handR: neer > 0.5 ? 'plat' : 'greep', leun: duw * 5, kop: { look: neer < 1 ? 0.4 : 0.9, lookY: neer < 1 ? 0.8 : 0, blink: T.knipper(t, 3.9) } }, { op: true });
  const s = tafel(t, [a], { zonder: ['bord120', 'vork120', 'glas120', 'bord480', 'vork480'], op: neer > 0.3 ? dicht(fx + 46, fy + 4) + g(Q.gambinoman({ ...a.P, deel: 'voor', rand: -900 }), { x: X.man, y: Y, s: SC }) : '' });
  return naar(s, KT.links, (t - M.gast) * 0.06);
}
function rit(t) { // De foto glijdt langs de hele tafel. Jimmy knikt al voordat iemand hem heeft omgedraaid
  const k = smooth(prog(t, 4.98, 6.35)), x = lerp(346, 1712, k), kn = t > 5.9 ? Math.max(0, Math.sin((t - 5.9) * 17)) : 0;
  const j = jimmy(t, { ky: kn * 20, kr: -kn * 4, kop: { look: t < 6.4 ? -0.9 : 0.4, lookY: t < 6.4 ? 0.3 : 0.8, mond: 1, blink: T.knipper(t, 7.1) } }), K = kevin(t, { kop: { look: sl(t, [[6.35, -0.9], [6.5, -0.5], [6.95, -0.5], [7.1, -0.95, 'snel']]), lookY: t > 6.0 && t < 7.0 ? 0.9 : 0, liftL: t > 7.05 ? 1 : 0, blink: T.knipper(t, 6.95) } });
  return cam(tafel(t, [man(t, { r: [170, BLAD - 10] }), j, K], { zonder: [480, 960, 1260, 1560, 1850].flatMap((q) => [`bord${q}`, `vork${q}`]), op: dicht(x, 706, Math.sin(k * 9) * 5) }), sl(t, [[M.rit, 1.55], [5.5, 1.35], [6.5, 1.6], [M.pakt, 1.72]]), sl(t, [[M.rit, 330], [5.05, 340], [6.4, 1690]]), 505);
}
function pakt(t) { // Kevin draait hem om. Jimmy knikt nog steeds
  const op = sl(t, [[7.75, 0], [8.25, 1]]), om = prog(t, 8.05, 8.3), x = lerp(1712, 1790, op), y = lerp(700, 560, op), kn = Math.max(0, Math.sin((t - 5.9) * 17)) * (1 - prog(t, 8.6, 8.9));
  const j = jimmy(t, { ky: kn * 20, kr: -kn * 4, draai: 0.1, kop: { look: 0.9, lookY: 0.4, mond: 1, blink: T.knipper(t, 8.9) } }), K = kevin(t, { l: inT(X.kelly, lerp(1750, x - 44, prog(t, 7.6, 7.75)), y + lerp(-10, 50, op)), handL: 'greep', voorL: true, ...KR, kop: { look: -0.5, lookY: 0.7, blink: T.knipper(t, 8.5) } });
  const blad = op < 0.15 ? dicht(x, 706) : g(om < 0.5 ? p([[-96, -106], [96, -106], [96, 126], [-96, 126]], '#f6efdc', 6) : portret, { x, y: y - 40, s: 0.72, sx: Math.max(0.05, Math.abs(1 - om * 2)), r: -4 });
  return cam(tafel(t, [j, K], { zonder: [960, 1260, 1560, 1850].flatMap((q) => [`bord${q}`, `vork${q}`]), op: (op >= 0.15 ? g(P.kelly({ ...K.P, deel: 'voor', rand: -900 }), { x: X.kelly, y: Y, s: SC }) : '') + blad + (op >= 0.15 ? duim(x - 44, y + 44) : '') }), 1.8 + (t - M.pakt) * 0.05, 1715, 490);
}
// Losse arm in Kevins zwarte leer
const leer = (o, x, y, s) => g(P.losseArm({ lijn: 0.55, ...o, wie: 'bokun' }).split(P.STOF.wijn[0]).join(P.STOF.zwart[0]).split(P.STOF.wijn[1]).join(P.STOF.zwart[1]).split(P.HUID.roze[0]).join(P.HUID.licht[0]).split(P.HUID.roze[1]).join(P.HUID.licht[1]), { x, y, s });
function foto(t) { // De foto zelf
  const u = t - M.foto, d = D2.decorH({ t });
  return cam(cam(d.achter, 2.0, 1700, 300) + rect(-200, -200, 2320, 1480, '#1a0a14', 0.45) + g(P.dun(portret, 0.5), { x: 960, y: 440, s: 3.3, r: -3 + Math.sin(t * 1.6) * 1.2 }) + leer({ van: 62, hand: 'greep', knik: 1 }, 1290, 800, 2.5), 1.0 + u * 0.05, 960, 480);
}
function zacht(t) { // Wel pijn, maar niet te veel: hij schudt met één vinger
  const v = sl(t, [[11.65, 0], [11.95, 1, 'snel'], [12.85, 1], [13.0, 0.9]]), w = t > 12.35 ? Math.sin((t - 12.35) * 15) * 26 : 0;
  return naar(tafel(t, [man(t, { r: [lerp(80, 176 + w, v), lerp(BLAD - 10, -650, v)], handR: v > 0.3 ? 'wijs' : 'plat', hrR: v > 0.3 ? -38 : 38, kr: w * 0.06, kop: { look: 0.9, liftR: v, mond: -0.4, blink: T.knipper(t, 11.8, 12.6) } })], { zonder: ['glas120'] }), KT.links, 0.3 + (t - M.zacht) * 0.08, -40, -40);
}
function knikt(t) { // Veel te snel, en Kevin stopt de foto in zijn jas
  const kn = Math.max(0, Math.sin((t - 13) * 24)), weg = smooth(prog(t, 13.15, 13.6)), x = lerp(1790, 1838, weg), y = lerp(560, 590, weg);
  const K = kevin(t, { l: inT(X.kelly, x - 44, y + 50 - weg * 20), handL: 'greep', voorL: true, ...KR, kop: { look: -0.9, blink: T.knipper(t, 13.7) } });
  return cam(tafel(t, [jimmy(t, { ky: kn * 26, kr: -kn * 5, kop: { look: -0.95, mond: 1, liftL: 0.5, liftR: 0.5 } }), K], { zonder: ['bord1560', 'vork1560', 'bord1850', 'vork1850'], op: g(P.kelly({ ...K.P, deel: 'voor', rand: -900 }), { x: X.kelly, y: Y, s: SC }) + (weg < 0.85 ? g(portret, { x, y: y - 40 + weg * 30, s: 0.72 * (1 - weg * 0.5), r: -4 - weg * 20, sx: 1 - weg * 0.5 }) + duim(x - 44 + weg * 10, y + 44 - weg * 20) : '') }), 1.8 + (t - M.knikt) * 0.08, 1690, 480);
}

// ==================== Scène 52: de draaideur ====================
// Hoek van de deur: rustig rond, daarna uitdraaien tot hij om M.stil stilstaat
const HOEK = (t) => { const a = 19.2, v = 150, d = M.stil - a; return t < a ? 20 + (t - M.draai) * v : 20 + (a - M.draai) * v + v * d * 0.5 * (1 - (1 - prog(t, a, M.stil)) ** 2); };
const DD = D2.DRAAIDEUR, DEUR = (t, binnen = '') => g(D2.draaideur({ hoek: -HOEK(t), binnen }), { x: DD.x, y: DD.y });
const LS = 0.56, loopX = (wie, x0, v, t, t0) => x0 + v * Math.max(0, t - t0), fase = (h, x, x0) => Math.abs(x - x0) / (P.STAP * (h / 430) * LS);
// Iemand loopt naar de deur en gaat erin op. dir: 1 van links, -1 van rechts
function ingaan(wie, h, x0, t0, dir, t, q = {}) {
  const v = 330, x = x0 + dir * v * (t - t0), aan = (DD.x - dir * 150 - x0) / (dir * v) + t0;
  if (t < t0) return { buiten: '', binnen: '' };
  if (x * dir < (DD.x - dir * 150) * dir) return { buiten: g(wie({ houding: 'loop', draai: dir * 0.8, fase: fase(h, x, x0), ...q }), { x, y: 888, s: LS }), binnen: '' };
  const k = prog(t, aan, aan + 0.62); return { buiten: '', binnen: k < 1 ? V2.tint(g(wie({ houding: 'loop', draai: dir * 0.8, fase: fase(h, x, x0), ...q }), { x: lerp(-dir * 120, dir * 20, k), y: -4, s: 0.5 }), '#3c5a6c', k * 0.95) : '' };
}
function ochtend(t) { // De deur draait al voor een vroege kantoorman
  const d = D2.decorKantoor({ t }), a = ingaan((q) => P.buurt(0, q), 430, 1290, 14.0, -1, t);
  return cam(d.achter + DEUR(t, a.binnen) + a.buiten + d.voor, 1.32 + (t - M.draai) * 0.04, 960, 560);
}
const KX = 500;
const kelly = (t, { k = 180, hoog = 0, ...q } = {}) => g(P.kelly({ l: [-128, -585], r: [128, -585], handL: 'greep', handR: 'greep', ...q, kop: { ...P.kauwen(t), ...(q.kop ?? {}) } }), { x: KX, y: 890, s: LS }) + g(g(V2.krant(), { sx: Math.cos((k * Math.PI) / 180) >= 0 || true ? 1 : 1, r: k }), { x: KX, y: 575 + hoog, s: 0.47 }) + g(P.kelly({ l: [-128, -585], r: [128, -585], handL: 'greep', handR: 'greep', deel: 'voor', rand: -610 }), { x: KX, y: 890, s: LS });
function krant(t) { // Hij leest de krant ondersteboven. Een dame houdt haar hoofd scheef om mee te lezen
  const d = D2.decorKantoor({ t }), st = 16.55, x0 = 205, aan = Math.min(t, st), x = x0 + 250 * (aan - 15.9) + 0, loopt = t < st, scheef = sl(t, [[16.65, 0], [16.95, 1]]), ziet = sl(t, [[17.2, 0], [17.35, 1, 'snel']]), om = sl(t, [[17.45, 0], [17.7, 1, 'snel']]);
  const dame = g(P.buurt(4, { houding: loopt ? 'loop' : 'sta', draai: 0.7, fase: fase(440, x, x0), kr: scheef * 26, kx: scheef * 12, kop: { look: 0.9, lookY: -0.1, liftL: scheef, blink: T.knipper(t, 16.6, 17.5) } }), { x: x - 40, y: 894, s: LS });
  return cam(d.achter + DEUR(t) + dame + kelly(t, { k: 180 - om * 180, hoog: ziet * 16, kop: { look: sl(t, [[17.15, 0.9], [17.3, -0.95, 'snel'], [17.72, -0.95], [17.85, 0.95, 'snel']]), wide: ziet * (1 - om) * 0.6, lid: ziet * (1 - om) > 0.4 ? 0 : 0.45, blink: T.knipper(t, 16.35, 17.72) } }) + d.voor, 1.72 + (t - M.krant) * 0.03, 500, 540);
}
const OC = (q) => P.figuur({ bouw: 'gewoon', dracht: 'regenjas', jas: 'grijs', onder: 'wit', broek: 'marine', huid: 'licht', haar: 'grijs', kapsel: 'kort', rug: true, ...q });
function volgt(t) { // Stil beeld op de deur. Een man gaat naar binnen, Kelly erachteraan. De deur draait, en draait, en staat stil
  const d = D2.decorKantoor({ t }), a = ingaan(OC, 430, 1330, 17.6, -1, t), b = ingaan(P.kelly, 490, KX, 18.75, 1, t, { kop: { look: 0.9, ...P.kauwen(t) } });
  const val = prog(t, 18.6, 18.95), ligt = val >= 1, blad = g(V2.krant(), { x: KX - 10 - val * 40, y: lerp(575, 905, easeIn(val)), s: 0.47, sy: lerp(1, 0.3, val), r: val * 14 });
  const dx = 300 - 250 * (t - M.volgt), dame = dx > -60 ? g(P.buurt(4, { houding: 'loop', draai: -0.8, fase: fase(440, dx, 300), kop: { look: -0.8 } }), { x: dx, y: 894, s: LS }) : ''; // de dame loopt verder
  return cam(d.achter + DEUR(t, a.binnen + b.binnen) + dame + (ligt ? blad : '') + a.buiten + (t < 18.6 ? kelly(t, { k: 0, kop: { look: sl(t, [[18.0, 0.95], [18.5, 0.5]]), blink: T.knipper(t, 18.3) } }) : t < 18.75 ? g(P.kelly({ draai: 0.5, kop: { look: 0.9 } }), { x: KX, y: 890, s: LS }) : b.buiten) + (val > 0 && !ligt ? blad : '') + d.voor, 1.2 + smooth(prog(t, 19.3, M.stoel)) * 0.22, lerp(900, 950, smooth(prog(t, 19.3, M.stoel))), 560);
}
// De nieuwe baas: dezelfde stoel, een andere man. Alleen een schim, zonder gezicht
const BAAS = (q) => P.figuur({ bouw: 'groot', dracht: 'pak', jas: 'zwart', broek: 'zwart', haar: 'grijs', kapsel: 'achterover', w: 62, kin: 42, ...q });
function stoel(t) {
  const zak = smooth(prog(t, 23.35, 23.95)), dx = lerp(300, 0, smooth(prog(t, 22.65, 23.4))), loopt = t < 23.4, ligt = smooth(prog(t, 24.2, 24.6)), Z = { houding: loopt ? 'loop' : 'zit', draai: loopt ? -0.8 : lerp(-0.2, 0.3, zak), ...(loopt ? { fase: (300 - dx) / (P.STAP * SC) } : { zitH: lerp(430, 290, zak), l: [-90, lerp(-430, BLAD - 10, ligt)], r: [90, lerp(-430, BLAD - 10, ligt)], handL: 'plat', handR: 'plat' }) };
  const d = D2.decorH({ t }), fig = (q = {}) => Q.schim(BAAS({ ...Z, ...q }), { kleur: '#120c1e', rand: '#6a4a68' }), donker = (s) => V2.tint(s, '#8a7aa8', 0.7);
  const servet = g(p([[-52, 2], [-34, -60], [0, -92], [34, -60], [52, 2]], '#f4ead2', 6) + f([[6, -84], [31, -58], [48, -1], [14, -1]], '#b9ad90'), { x: 120, y: 706 });
  return naar(donker(d.achter) + D.gloed(120, 330, 420, 'warm', 0.45) + (t > 22.65 ? g(fig(), { x: X.man + dx, y: Y - (loopt ? 40 : lerp(40, 0, zak)), s: SC }) : '') + donker(d.tafel) + [-240, 300].map((x, i) => g(V2.kaars({ t: t + i }), { x, y: 698 })).join('') + servet + (ligt > 0.3 ? g(fig({ deel: 'voor', rand: (600 - Y) / SC }), { x: X.man, y: Y, s: SC }) : ''), KT.links, -0.1 + (t - M.stoel) * 0.07, -60, -50);
}
function jury(t) { // Jaren later: twaalf schimmen zijn het eens
  const d = D.decorD({ licht: 'donker' }), u = t - M.jury;
  return cam(d.achter + D.gloed(960, 420, 760, 'warm', 0.5) + g(Q.jury({ knik: (i) => hob(t, 26.1 + (i % 6) * 0.09 + Math.floor(i / 6) * 0.14, 26.55 + (i % 6) * 0.09 + Math.floor(i / 6) * 0.14), look: 0.6, t }), { x: 960, y: 1010, s: 1 }), 1.06 + u * 0.04, 960, 590);
}
// Alleen het deurblad, zodat de schim erachter verdwijnt (zelfde rekenwerk als in h6)
function deurblad(k) {
  const { x, y } = D.DEUR_D, w = 110, h = 430, L = lerp(w, -w * 0.72, k), dy = 34 * k, pt = (u, v) => [x + lerp(-w, L, u), y + lerp(-h, 0, v) + lerp(0, lerp(-dy * 0.5, dy, v), u)], pan = (a, b, c, e, kl) => p([pt(a, b), pt(c, b), pt(c, e), pt(a, e)], kl, 5);
  return p([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], '#8a4f32', 7) + f([pt(0.72, 0.01), pt(0.98, 0.01), pt(0.98, 0.99), pt(0.6, 0.99)], '#55301f') + pan(0.14, 0.07, 0.86, 0.4, '#dfe9df') + pan(0.14, 0.5, 0.86, 0.92, '#55301f') + ell(...pt(0.9, 0.53), 11 * (1 - k * 0.5), 11, KW.goud, 4);
}
function vrij(t) { // De deur gaat open en de schim loopt naar buiten
  const open = easeOut(prog(t, 27.5, 27.95)) * (1 - smooth(prog(t, 29.55, 30.05))), d = D.decorD({ deur: open }), a = 27.55, v = 1.35, f0 = Math.max(0, t - a) * v, s = 0.4, x = 1120 + P.STAP * (460 / 430) * s * f0, y = lerp(900, 868, prog(t, a, 29.2)), inDeur = x > 1440, fig = Q.schim(BAAS({ houding: 'loop', draai: 0.8, fase: f0 }), { kleur: '#120c1e', rand: '#4a3a68' });
  const q = x < 1620 ? g(fig, { x, y, s }) : '';
  return cam(d.achter + (inDeur && q ? `<svg x="1387" y="380" width="220" height="520" viewBox="1387 380 220 520">${q}</svg>` : q) + (inDeur ? deurblad(open) : ''), 1.5 + (t - M.vrij) * 0.05, 1390, 560);
}

// ==================== Scène 53: de kaart ====================
const WIJK = D.ZICHT.wijk, EIND = [950, 400, 1.9];
// Elk geel raam heeft zijn eigen moment: k 0 = alles donker, 1 = alles aan. Het raam van Sissy is altijd rood
const LAMP53 = D2.lampjes53(1, 0);
function kaartbeeld(t, zicht, k) { let n = 0; const d = D.decorE({ zicht, grens: [1, 1, 1, 1], huizen: 1, namen: 0, lampjes: LAMP53 }); return { d, svg: D2.kaartNacht(d.achter.replace(/#ffdc7a/g, (m) => (V.rnd(n++ * 3 + 1) < k ? m : '#2c2438'))) }; }
const rood = (d, zicht, t, maat) => { const [x, y] = D2.raamSissy(d, zicht), aan = Math.sin(t * 4) > -0.5; return aan ? D.gloed(x, y, maat, 'rood', 0.9) : D.gloed(x, y, maat * 0.6, 'rood', 0.35); };
const valt = (t, a) => { const q = prog(t, a, a + 0.24), na = t - a - 0.24; return -330 * (1 - easeIn(q)) - (na > 0 ? Math.abs(Math.sin(na * 17)) * 12 * Math.exp(-na * 9) : 0); };
function kaart(t) { // Overal gaan lampjes aan. Dan drie dingen op de kaart: de pieren, de bond en een vriend
  const k = prog(t, 30.35, 34.6), zicht = sl(t, [[M.kaart, [1020, 690, 0.52]], [35.0, [1020, 690, 0.58]], [M.lade, [1020, 690, 0.6]]]), { d, svg } = kaartbeeld(t, zicht, k);
  const ding = (a, x, y, b, s) => (t > a ? f(V.veelhoek(x + 10, y + 4, b, 20, 0, 12), INK, 0.45) + g(s, { x, y: y + valt(t, a) }) : '');
  return cam(svg + ding(M.pieren, 520, 300, 150, g(V2.scheepje(), { s: 1.25 })) + ding(M.bond, 1000, 560, 150, g(V2.bouwhelm(), { s: 1.35 })) + ding(M.vriend, 1480, 830, 170, g(V2.stempel(), { s: 1.05 })), 1, 960, 540);
}
function lade(t) { // Hun geheimen: een spoel met een label, in een bureaula die dichtgaat
  const k = 1 - smooth(prog(t, 39.95, 40.55)), yF = lerp(470, 800, k), b = lerp(560, 690, k), u = t - M.lade, vak = (x, y, w, h, c, s) => p([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 8) + f([[x + w * 0.8, y + 4], [x + w - 4, y + 4], [x + w - 4, y + h - 4], [x + w * 0.72, y + h - 4]], s);
  const spoel = ell(0, 0, 210, 116, '#15101c', 7) + ell(0, -12, 210, 116, '#c9ced8', 7) + [0, 1, 2].map((i) => { const a = i * 2.09 + 0.5; return ell(Math.cos(a) * 112, -12 + Math.sin(a) * 62, 52, 30, '#4f2a22', 5); }).join('') + ell(0, -12, 34, 19, '#2b3145', 5);
  const label = line([[150, 20], [236, 74]], 5, '#f4ead2') + g(p([[-96, 0], [-70, -52], [150, -52], [150, 52], [-70, 52]], '#f4ead2', 7) + f([[90, -48], [146, -48], [146, 48], [70, 48]], '#cbb88e') + ell(-66, 0, 9, 9, INK) + line([[-36, -22], [118, -22]], 9, '#a82434') + line([[-36, 4], [96, 4]], 7, '#8d7a62') + line([[-36, 28], [70, 28]], 7, '#8d7a62'), { x: 320, y: 96, r: 12, sy: 0.8 });
  const binnen = p([[960 - 520, 250], [960 + 520, 250], [960 + b, yF + 30], [960 - b, yF + 30]], '#1c2230', 8) + f([[960 - 500, 256], [960 + 500, 256], [960 + 520, 330], [960 - 520, 330]], '#0e121b') + [0, 1, 2].map((i) => p([[470 + i * 10, yF - 420 + i * 34], [1450 - i * 10, yF - 420 + i * 34], [1470 - i * 10, yF - 300 + i * 34], [450 + i * 10, yF - 300 + i * 34]], i % 2 ? '#c49a52' : '#d9b268', 6)).join('');
  const s = rect(-300, -300, 2600, 1800, '#3f4a5e') + binnen + g(spoel + label, { x: 880, y: yF - 150 }) + vak(330, -300, 1260, 550, '#8d97aa', '#5b6580') + line([[330, 250], [1590, 250]], 12) + vak(960 - b - 40, yF, (b + 40) * 2, 400, '#8d97aa', '#5b6580') + p([[820, yF + 60], [1100, yF + 60], [1100, yF + 130], [820, yF + 130]], KW.creme, 6) + line([[850, yF + 86], [1060, yF + 86]], 7, '#a82434') + line([[850, yF + 108], [1000, yF + 108]], 6, '#8d7a62');
  const duw = smooth(prog(t, 39.5, 39.9));
  return cam(s + (duw > 0 ? g(P.losseArm({ wie: 'pak', van: 24, hand: 'plat', lijn: 0.55, knik: 1 }), { x: lerp(2200, 1420, duw), y: lerp(980, yF + 40, duw), s: 2.3 }) : ''), 1.02 + u * 0.03, 960, 520);
}
function slot(t) { // De lampjes van de wijk gaan uit, één voor één. Het rode blijft branden
  const k = smooth(prog(t, 40.95, 42.7)), zicht = D.zichtMix([1020, 690, 0.66], EIND, k), { d, svg } = kaartbeeld(t, zicht, 1 - prog(t, 41.4, 42.95));
  return svg + rect(-10, -10, 1940, 1100, '#05040a', 0.28 * prog(t, 41.4, 42.95)) + rood(d, zicht, t, lerp(60, 150, k));
}

const SHOTS = [[M.gast, dis], [M.rit, schuift], [M.pakt, rit], [M.foto, pakt], [M.zacht, foto], [M.knikt, zacht], [M.draai, knikt], [M.krant, ochtend], [M.volgt, krant], [M.stoel, volgt], [M.jury, stoel], [M.vrij, jury], [M.kaart, vrij], [M.lade, kaart], [M.rood, lade], [Infinity, slot]];
export const SNEDEN = SHOTS.slice(0, -1).map(([tot]) => tot); // voor de controle
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
