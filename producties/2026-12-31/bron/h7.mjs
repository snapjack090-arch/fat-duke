// Hoofdstuk 7: TWO CARETAKERS. Scène 25-28, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, ell, text, kader, lerp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[6];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);

// Momenten die ook het geluid gebruikt
export const M = {
  pop: 2.72, kast: 3.42, dicht: 5.55, neutraal: 7.8, grijp: 8.98, brief: 9.45, fiskkast: 12.1, plof: 12.62, echt: 13.38, graai: 14.2, vang: 14.72,
  klok: 15.25, tik: 15.55, regel: 17.15, wijs: [17.55, 18.35], kaart: 19.3, bord75: 21.0, stil: 22.46, hoed: 23.9, op: 24.4, geef: 24.95, straat: 25.62, weg: 27.1, sprong: 28.75, terug: 29.3, getekend: 31.75, plafond: 32.6,
  doos: 33.95, halvemijl: 34.45, toneel: 36.02, stap: [36.25, 36.85, 37.45, 38.05, 38.65], bots: 39.02, uit: 39.4,
  groen: 40.15, stempel: 43.78, half: 44.45, terugdraai: 44.65, halftien: 45.75, bord: 46.3, fisk: 46.72, twee: 47.5, kraak: 47.95,
  ochtend: 48.2, mars: 49.88, deur: 51.72, stappen: [51.95, 52.45, 52.95, 53.45], sta: 53.5,
};

// ==================== Het bord met twee plankjes aan één haak (ook bruikbaar in hoofdstuk 8) ====================
// a en b: uitslag in graden van FISK en RECEIVER NO. 2. haak: kanteling van het haakje. zak: hoe ver alles doorzakt
const naambord = (tekst, y0, b, h, m) => { const c = '#e2c48c', cs = '#a57a42', touw = [-1, 1].map((s) => [[0, 0], [s * b * 0.6, y0 + 5]]); return touw.map((q) => line(q, 11)).join('') + touw.map((q) => line(q, 4, '#c9a263')).join('') + p([[-b, y0], [b, y0], [b, y0 + h], [-b, y0 + h]], c, 7) + f([[-b + 4, y0 + h - 10], [b - 4, y0 + h - 10], [b - 4, y0 + h - 4], [-b + 4, y0 + h - 4]], cs) + f([[b * 0.62, y0 + 4], [b - 4, y0 + 4], [b - 4, y0 + h - 4], [b * 0.42, y0 + h - 4]], cs, 0.55) + [-1, 1].map((s) => ell(s * b * 0.6, y0 + 11, 6, 6, INK)).join('') + text(tekst, 0, y0 + h / 2 + m * 0.4, m, { fill: '#2a1a14', sw: 0, ls: 2 }); };
const PLANK_FISK = naambord('FISK', 32, 128, 92, 80), PLANK_TWEE = naambord('RECEIVER NO. 2', 128, 214, 82, 62);
export const tweeBazen = ({ a = 0, b = 0, haak = 0, fisk = true, twee = true, zak = 0, tx = 0, ty = 0 } = {}) => V.bordInCharge({ plankjes: [], haak }) + (twee ? g(PLANK_TWEE, { x: tx, y: -34 + zak + ty, r: b }) : '') + (fisk ? g(PLANK_FISK, { x: 0, y: -34 + zak, r: a }) : '');
const kantoor = (o, bord) => { const d = D.decorA({ boeken: 0, bord: false, klok: [8, 0], ...o }); return { ...d, achter: d.achter + g(tweeBazen(bord), D.BORD_A) }; };

// ==================== Scène 25: de poppenkast ====================
const RICHEL = 640;
const DOEK = (() => { let s = rect(-100, 60, 2120, 1000, '#24505c'); for (let i = 0; i < 16; i++) { const a = Math.PI + (i * Math.PI) / 16, b = a + Math.PI / 32; s += f([[960, 700], [960 + Math.cos(a) * 1500, 700 + Math.sin(a) * 1500], [960 + Math.cos(b) * 1500, 700 + Math.sin(b) * 1500]], '#2f6674'); } return s + f([[-100, 700], [300, 610], [640, 690], [1050, 600], [1420, 690], [1760, 620], [2020, 680], [2020, 1000], [-100, 1000]], '#17363f') + rect(-100, 830, 2120, 200, '#7a4a2c') + line([[-100, 830], [2020, 830]], 7); })();
const richel = (zak = 0) => { const y = RICHEL, b = 26, h = zak * 0.55; return [620, 1300].map((x) => p([[x - 20, y + 20], [x + 20, y + 20], [x + 26, 880], [x - 26, 880]], '#8a5030', 6) + f([[x + 4, y + 22], [x + 17, y + 22], [x + 22, 877], [x + 4, 877]], '#532a18')).join('') + p([[540, y], [750, y + h], [960, y + zak], [1170, y + h], [1380, y], [1380, y + b], [1170, y + b + h], [960, y + b + zak], [750, y + b + h], [540, y + b]], '#c98a4c', 7) + f([[543, y + 17], [750, y + 17 + h], [960, y + 17 + zak], [1170, y + 17 + h], [1377, y + 17], [1377, y + 23], [1170, y + 23 + h], [960, y + 23 + zak], [750, y + 23 + h], [543, y + 23]], '#7a4a24'); };
// Twee kartonnen eigenaren die elkaar te lijf gaan, over de richel heen
function vechter(links, t, rust, hoog = 0) {
  const d = links ? 1 : -1, sla = (o) => Math.max(0, Math.sin(t * 8.5 + (links ? 0 : Math.PI) + o)) ** 2, a = rust ? 0 : sla(0), b = rust ? 0 : sla(Math.PI);
  const voor = [d * lerp(150, 350, a), lerp(-600, -800, a)], achter = [d * lerp(110, 300, b), lerp(-540, -900, b)], kop = rust ? { look: d * 0.8, lookY: -hoog, wide: rust, brow: -1, mond: -0.4, open: rust > 0.6 ? 0.7 : 0, blink: T.knippert(t, links ? 1 : 4) } : { look: d, brow: 1, knijp: 0.5, mond: -0.8, open: a > 0.6 ? 0.5 : 0 };
  const P0 = { draai: d * 0.7, leun: d * (2 + 8 * a), handL: 'greep', handR: 'greep', kop, ...(rust ? { l: [-150, -560], r: [150, -560] } : links ? { r: voor, l: achter } : { l: voor, r: achter }) };
  return g(Q.karton(Q.bestuurslid(links ? 'groen' : 'rood', links ? 2 : 0, P0)), { x: 960 - d * 470 + d * 16 * a, y: 895 + (rust ? 0 : Math.abs(Math.sin(t * 8.5)) * -8), s: 0.68, r: d * (rust ? 0 : 5 * a) });
}
const DOOS = V2.kijkdoos();
const beheerder = (x, { bukt = 0, r = 0, y = 0, loop = 0 } = {}) => g(V2.receiverpop({ loop }), { x, y: RICHEL - 2 + y - Math.abs(Math.sin(loop * Math.PI * 2)) * 8 * (1 - bukt), s: 1.28, sy: 1 - 0.36 * bukt, r });
function poppenkast(t) {
  const stil = t >= M.neutraal, nabij = t >= M.dicht && !stil, lx = lerp(730, 960, prog(t, M.kast, 7.7));
  const loopt = t < 7.7, slag = loopt ? Math.max(0, Math.sin(t * 8.5 + 0.35)) ** 2 : 0, bukt = Math.min(1, slag * 2);
  const weg = t > M.grijp + 0.14 ? easeIn(prog(t, M.grijp + 0.14, M.brief - 0.05)) : 0, hand = prog(t, M.grijp - 0.28, M.grijp);
  // neutraal: hij knikt netjes naar links en naar rechts
  const knik = stil ? sl(t, [[M.neutraal, 0], [8.05, -11], [8.3, 0], [8.55, 11], [8.8, 0]]) : 2 * Math.sin(t * 10);
  const pop = beheerder(lx, { bukt, r: weg ? Math.sin(t * 30) * 10 : knik, y: -900 * weg, loop: loopt ? t * 1.7 : weg ? t * 4 : 0 });
  const arm = t > M.grijp - 0.3 ? g(P.losseArm({ wie: 'erie', van: 276, hand: t < M.grijp ? 'open' : 'greep' }), { x: 960, y: RICHEL - 292 - 620 * (1 - easeOut(hand)) - 900 * weg, s: 1.25 }) : '';
  const w = DOEK + richel() + pop + vechter(true, t, stil ? 0.3 + weg * 0.7 : 0) + vechter(false, t, stil ? 0.3 + weg * 0.7 : 0) + arm + DOOS;
  if (nabij) return cam(w, sl(t, [[M.dicht, 1.75], [M.neutraal, 1.95]]), lx, 500);
  return stil ? cam(w, sl(t, [[M.neutraal, 1.2], [M.brief, 1.3]]), 960, 520) : cam(w, sl(t, [[M.kast, 0.98], [M.dicht, 1.1]]), 960, 530);
}
const erieRechter = D.decorE({ gordijn: 'rood' });
function barnardZet(t) {
  // na de titel duikt hij onder de tafel en zet het poppetje neer
  const neer = t >= M.pop - 0.16, op = neer ? 1.15 * (1 - easeOut(prog(t, M.pop - 0.16, M.pop))) : smooth(prog(t, 2.25, M.pop - 0.16)) * 1.15, er = t > 2.3, px = 1215;
  const py = 572 - 230 * op + (neer ? 0 : 240 * (1 - prog(t, 2.3, 2.45))), hx = (px - 960) / 0.85, na = Math.max(0, t - M.pop), los = na > 0.14, k = smooth(prog(na, 0.14, 0.5));
  const pop = er ? g(V2.receiverpop({}), { x: px, y: py, s: 1.1, r: Math.sin(na * 26) * 5 * Math.exp(-na * 6) }) : '';
  const fig = { l: [-210, -548], handL: 'plat', r: los ? [lerp(hx, 160, k), lerp(-830, -548, k) - 60 * Math.sin(k * Math.PI)] : er ? [hx, (py - 1.1 * 235 - 1020) / 0.85] : [190 + 14 * Math.sin(t * 9), -560], handR: los ? (k > 0.8 ? 'plat' : 'open') : er ? 'greep' : 'plat', leun: er ? 3 : 0, adem: Math.sin(t * 2.4), kop: { look: er ? 0.8 : 0.2, lookY: er ? 0.4 : 0, mond: 1, brow: los ? -0.3 : 0.4, blink: T.knipper(t, 1.9, 3.0) } };
  return cam(erieRechter.achter + P.aanTafel(Q.barnard, fig, { x: 960, y: 1020, s: 0.85 }, erieRechter.balie, 560) + pop, sl(t, [[0, 1.02], [2.2, 1.1], [M.kast, 1.34]]), sl(t, [[2.1, 960], [M.kast, 1075]]), sl(t, [[2.1, 540], [M.kast, 440]]), stoot(t, M.pop, 6));
}
// De loge van de Erie, met een klok aan de muur
const loge = (klok, o = {}) => { const d = D2.decorCloge({ licht: 'warm', ...o }); return { ...d, achter: d.achter + g(V.wandklok({ uur: klok[0], minuut: klok[1] }), { x: 880, y: 290, s: 1.05 }) }; };
const L910 = loge([3, 10]);
function schrijven(t) {
  const u = t - M.brief, px = 1110 + ((u * 1.6) % 1) * 90, py = 694 + Math.sin(t * 24) * 3, trots = t > 11.6, s = 0.9, pen = [(px - 1000) / s, (py - 1120) / s];
  const schrijver = Q.erieAdvocaat(0, { draai: 0.2, leun: 5, l: [-10, -430], handL: 'plat', r: trots ? [185, -580 - 30 * easeOut(prog(t, 11.6, 11.8))] : pen, handR: trots ? 'greep' : 'schrijf', vastR: trots ? g(V2.bevelvel({ kruis: true }), { x: 4, y: -52, s: 0.8, r: 4 }) : g(V2.pen(), { s: 0.8 }), kr: trots ? 0 : 6, adem: Math.sin(t * 3), kop: { lookY: trots ? 0 : 1, look: trots ? 0.8 : 0.4, brow: 0.5, mond: trots ? 0.8 : 0, blink: T.knippert(t, 2) } });
  const sh = Q.shearman({ boekje: true, draai: -0.4, r: [150 + 60 * Math.sin(t * 5), -760 - 40 * Math.sin(t * 5 + 1)], handR: 'wijs', adem: Math.sin(t * 2), kop: { look: -0.7, lookY: Math.sin(t * 2.2) > 0.3 ? 1 : 0, open: trots ? 0 : 0.25 + 0.25 * Math.sin(t * 15), blink: T.knippert(t, 6) } });
  const kijker = Q.erieAdvocaat(4, { draai: -0.5, l: [-120, -470], r: [90, -480], handL: 'plat', handR: 'plat', leun: -5, adem: Math.sin(t * 2.4), kop: { look: -0.8, lookY: 0.6, blink: T.knippert(t, 9), mond: 0.5 } });
  const w = L910.achter + g(kijker, { x: 1690, y: 1120, s }) + g(sh, { x: 1360, y: 1120, s }) + g(schrijver, { x: 1000, y: 1120, s }) + L910.meubel + (trots ? '' : g(V2.bevelvel({ kruis: false }), { x: 1150, y: 726, s: 1, sy: 0.17 })) + g(V2.inktpot(), { x: 1480, y: 742, s: 0.7 });
  return cam(w + L910.voor, sl(t, [[M.brief, 1.18], [M.fiskkast, 1.42]]), sl(t, [[M.brief, 1160], [M.fiskkast, 1190]]), sl(t, [[M.brief, 540], [M.fiskkast, 500]]));
}
function fiskInKast(t) {
  const na = t - M.plof, val = prog(t, M.fiskkast, M.plof) ** 2, zak = na < 0 ? 0 : 58 + 30 * Math.exp(-na * 5) * Math.cos(na * 22), y = na < 0 ? lerp(150, RICHEL, val) : RICHEL + zak;
  const fig = Q.fiskX({ steek: true, l: na < 0 ? [-260, -760] : [-190, -330], handL: na < 0 ? 'open' : 'greep', r: na < 0 ? [260, -760] : [330, -650], handR: na < 0 ? 'open' : 'wijs', adem: Math.sin(t * 3), vastR: na > 0.1 ? g(V2.sleutelbos({ draai: t * 620 }), { y: -20, s: 1.35 }) : '', kop: { blij: 1, mond: 1, look: 0, blink: T.knipper(t, 13.0) } });
  const hop = na > 0 ? -60 * bult(na, 0, 0.35) : 0;
  const w = DOEK + richel(zak) + g(vechter(true, t, 1, na < 0 ? 1 : 0) + vechter(false, t, 1, na < 0 ? 1 : 0), { y: hop }) + g(fig, { x: 960, y: y + 4, s: 0.54 }) + (na > 0 && na < 0.5 ? [-1, 1].map((q) => g(V.stofwolk(na * 2, { richting: q }), { x: 960 + q * 190, y: RICHEL + 40, s: 0.9 })).join('') : '') + DOOS;
  return cam(w, sl(t, [[M.fiskkast, 1.08], [M.echt, 1.28]]), 960, 500, stoot(t, M.plof, 26));
}
function fiskEcht(t) {
  const weg = t > M.graai + 0.12, vang = t > M.vang, inn = sl(t, [[13.45, 700], [13.85, 0, 'snel']]), reik = prog(t, M.graai - 0.25, M.graai), reikt = t > M.graai - 0.25;
  const hand = sl(t, [[M.graai + 0.1, [320, -660]], [M.graai + 0.3, [200, -850], 'snel']]), nav = Math.max(0, t - M.vang);
  const fig = Q.fiskX({ steek: true, draai: 0.1, l: [-190, -330], handL: 'greep', r: hand, handR: vang ? 'greep' : 'wijs', adem: Math.sin(t * 3), vastR: g(V2.sleutelbos({ draai: vang ? 12 * Math.exp(-nav * 4) * Math.cos(nav * 20) : t * 620 }), { y: vang ? 0 : -20, s: 1.2 }), kop: { blij: 1, mond: 1, look: t > 13.9 && t < 14.45 ? 0.8 : 0, blink: T.knipper(t, 14.92), liftR: weg ? 1 : 0 } });
  const col = Q.man({ bouw: 'smal', hoed: 'bol', jas: 'grijs', vest: 'oker', broek: 'zwart', haar: 'bruin', snor: 'hang', huid: 'licht', draai: -0.6, l: vang ? [-90, -480] : reikt ? [lerp(-120, -300, reik), lerp(-560, -720, reik)] : [-60, -500], handL: reikt && !vang ? 'open' : 'plat', r: [70, -480], handR: 'plat', leun: reikt && !vang ? -8 : 0, adem: Math.sin(t * 3 + 1), kop: { look: vang ? 0 : -0.8, lookY: vang ? 0.4 : 0, brow: -0.8, mond: vang ? -0.8 : 0.4, blink: T.knipper(t, 14.8) } });
  return cam(L910.achter + g(col, { x: 1450 + inn, y: 1010, s: 0.8 }) + g(fig, { x: 880, y: 1020, s: 0.98 }), sl(t, [[M.echt, 1.1], [M.klok, 1.24]]), 1030, sl(t, [[M.echt, 540], [M.klok, 480]]));
}

// ==================== Scène 26: vijftien minuten ====================
// Blik omhoog: de pupillen beslaan alleen de bovenste helft van het oog
const omhoog = (svg) => svg.replace(/(fill="#f6efdf"\/><polygon points=")([^"]+)"/g, (_, voor, pt) => { const q = pt.split(' ').map((c) => c.split(',').map(Number)), y = q[0][1]; return `${voor}${q.map(([x, v], i) => `${x},${i > 1 ? y + (v - y) * 0.5 : v}`).join(' ')}"`; });
// jonge: { P: houding van de jonge advocaat, heer: extra houding van de twee advocaten }, sh: houding van Shearman
function kamer(t, klok, jonge, sh, { jx = 640, kijk = -0.8 } = {}) {
  const d = loge(klok), s = 0.9, heer = (i, x, y, zaad, o = {}) => g(Q.erieAdvocaat(i, { draai: -0.4, l: [-90, -470], r: [90, -470], handL: 'plat', handR: 'plat', adem: Math.sin(t * 2 + zaad), ...o, kop: { look: kijk, mond: -0.4, blink: T.knippert(t, zaad), ...(o.kop ?? {}) } }), { x, y, s });
  return d.achter + heer(4, 1500, 1120, 3, jonge.heer) + g(Q.shearman({ draai: -0.4, adem: Math.sin(t * 2), ...sh, kop: { look: kijk, blink: T.knippert(t, 7), ...(sh.kop ?? {}) } }), { x: 1190, y: 1120, s }) + d.meubel + heer(2, 1730, 1015, 5, jonge.heer) + g((jonge.omhoog ? omhoog : (q) => q)(Q.jongeAdvocaat({ adem: Math.sin(t * 2.6), ...jonge.P })), { x: jx, y: 1015, s: 0.86 }) + d.voor;
}
const HOEDJE = g(V.strohoed(), { x: 0, y: 6, s: 0.9 }), BLAD = (teken = 0) => g(V2.bevelvel({ teken }), { x: 0, y: teken ? -100 : -58, s: 0.72 });
const metHoed = (o = {}) => ({ hoed: false, draai: 0.4, l: [-20, -420], handL: 'plat', r: [70, -430], handR: 'greep', vastR: HOEDJE, ...o });
function klokshot(t) {
  const na = t - M.tik, min = na > 0 ? 20 + 0.8 * Math.exp(-na * 9) * Math.cos(na * 40) : 19;
  const w = kamer(t, [10, min], { P: metHoed({ kop: { look: 0.6, lookY: 0, blink: T.knipper(t, 16.7) } }) }, { l: [-60, -620], handL: 'greep', vastL: BLAD(), r: [60, -545], handR: 'wijs', kop: { lookY: 0 } });
  return cam(w, sl(t, [[M.klok, 2.35], [15.95, 2.25], [M.regel, 1.16]]), sl(t, [[15.95, 880], [M.regel, 1010]]), sl(t, [[15.95, 290], [M.regel, 500]]));
}
const VILT = rect(-300, -300, 2520, 1700, '#2f6148') + f([[1200, -300], [2220, -300], [2220, 1400], [700, 1400]], '#234a37') + `<rect x="-40" y="-40" width="2000" height="1160" fill="none" stroke="#d9a23c" stroke-width="8"/>`;
const mouwKleur = (svg, c, cs) => svg.replaceAll('#7d2430', c).replaceAll('#43101c', cs);
function regelshot(t) {
  const n = M.wijs.reduce((a, m) => a + bult(t, m - 0.12, m + 0.16), 0), inn = 700 * (1 - easeOut(prog(t, M.regel + 0.02, 17.45)));
  const vel = g(V2.bevelvel({}), { x: 900, y: 420, s: 2.5, r: -3 }), glim = t > M.wijs[0] ? line([[768, 690], [1112, 672]], 13, '#c22436') : '';
  return cam(VILT + vel + glim + g(mouwKleur(P.losseArm({ wie: 'erie', van: 24, hand: 'wijs' }), '#5e2440', '#33132a'), { x: 1245 + inn - 26 * n, y: 700 + inn * 0.3 - 14 * n, s: 1.75 }), sl(t, [[M.regel, 1], [M.kaart, 1.14]]), 960, 540);
}
// Kaart: onderaan de stad, bovenaan de rivier waar Barnard die ochtend was. Zijn stempel staat voor hem
const KAART = rect(-300, -300, 2520, 1700, '#4a2a1e') + p([[250, 40], [1690, 20], [1720, 900], [220, 915]], '#e8d9ae', 8) + f([[1120, 60], [1300, 26], [1690, 24], [1715, 896], [1180, 902], [1080, 640]], '#d6c48f') + [[400, 240], [520, 330], [430, 480], [1450, 260], [1560, 420], [1420, 700]].map(([x, y]) => line([[x - 44, y + 26], [x, y - 26], [x + 44, y + 26]], 5, '#a08a58')).join('') + line([[1010, 40], [1030, 200], [985, 330], [1005, 520], [950, 650], [940, 905]], 44) + line([[1010, 40], [1030, 200], [985, 330], [1005, 520], [950, 650], [940, 905]], 34, '#6fa3b0') + line([[250, 40], [1690, 20]], 8);
function kaartshot(t) {
  const van = [870, 800], naar = [900, 220], k = prog(t, 20.0, 21.35), n = 13, op = (q) => [lerp(van[0], naar[0], q) - 70 * Math.sin(q * 3.1), lerp(van[1], naar[1], q)];
  const stip = Array.from({ length: n }, (_, i) => { const q = 1 - i / n; return q < 1 - k ? '' : line([op(q), op(q - 0.045)], 22) + line([op(q), op(q - 0.045)], 11, '#c22436'); }).join('');
  const bi = 1 - easeOut(prog(t, M.bord75 - 0.35, M.bord75)), los = easeIn(prog(t, M.bord75 + 0.25, M.bord75 + 0.6)), punt = ([x, y]) => ell(x, y, 27, 27, INK) + ell(x, y, 19, 19, '#ffd24a');
  const bord = t > M.bord75 - 0.36 ? g(V2.wegwijzer(), { x: 1330 + bi * 800, y: 700, s: 1.35, r: 4 * Math.exp(-Math.max(0, t - M.bord75) * 5) * Math.sin(t * 24) }) + (los < 1 ? g(mouwKleur(P.losseArm({ wie: 'erie', van: 10, hand: 'greep' }), '#5e2440', '#33132a'), { x: 1330 + (bi + los) * 800, y: 610, s: 1.4 }) : '') : '';
  return cam(KAART + stip + punt(van) + punt(naar) + text('NEW YORK', 620, 822, 74) + g(V.stempel({ tekst: 'JUDGE' }), { x: 760, y: 130, s: 0.95, r: -6 }) + bord, sl(t, [[M.kaart, 1.02], [M.stil, 1.14]]), 960, 500);
}
function stilte(t) { // niemand zegt iets; ogen naar beneden
  const w = kamer(t, [10, 20], { P: metHoed({ kr: 6, ky: 6, l: [10, -470], r: [50, -480], kop: { lookY: 1, look: 0.1, brow: -0.8, mond: -0.5, blink: T.knipper(t, 23.2) } }), heer: { kr: 5, ky: 6, kop: { lookY: 1, look: 0, brow: -0.6 } } }, { l: [-70, -520], handL: 'greep', vastL: BLAD(), r: [80, -470], handR: 'plat', kr: 5, kop: { lookY: 1, look: 0, brow: -0.6 } });
  return cam(w, sl(t, [[M.stil, 1.16], [M.hoed, 1.22]]), 960, 500);
}
function hoedOp(t) {
  const jx = sl(t, [[24.4, 640], [M.geef, 700]]), op = t >= M.op, heeft = t >= M.geef, om = t > 25.3;
  const geef = sl(t, [[24.35, [-70, -560]], [M.geef - 0.08, [-318, -625]], [M.geef + 0.12, [-318, -625]], [25.35, [-120, -480]]]);
  const pak = sl(t, [[M.op, [60, -820]], [M.geef - 0.05, [240, -640]], [M.geef, [240, -640]], [25.35, [150, -520]]]), hr = sl(t, [[M.hoed, [50, -480]], [24.18, [170, -700]], [M.op, [40, -815]]]);
  const jas = op ? { draai: om ? -0.7 : 0.5, l: [-40, -400], handL: 'plat', r: pak, handR: 'greep', vastR: heeft ? BLAD() : '', kop: { look: om ? -0.8 : 0.7, lookY: 0, brow: -0.5, blink: T.knipper(t, 24.6, 25.28) } } : { hoed: false, draai: 0.4, l: [-40, -400], handL: 'plat', r: hr, handR: 'greep', vastR: HOEDJE, kop: { look: 0.3, blink: 0 } };
  const w = kamer(t, [10, 20], { P: jas }, { l: geef, handL: t > M.geef + 0.1 ? 'open' : 'greep', vastL: heeft ? '' : BLAD(), r: [90, -470], handR: 'plat', leun: -5 * bult(t, 24.3, 25.4), kop: { look: -0.8, open: bult(t, 24, 24.8) * 0.4 } }, { jx });
  return cam(w, sl(t, [[M.hoed, 1.3], [M.straat, 1.42]]), 860, 520);
}
const nevel = (svg, k) => (k <= 0.01 ? svg : svg.replace(/#([0-9a-fA-F]{6})/g, (_, h) => `#${[0, 2, 4].map((i, j) => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), [84, 100, 134][j], k)).toString(16).padStart(2, '0')).join('')}`));
const SX = 3700, STAP = 380 * (372 / 430), SS = 0.78;
const straatklok = (min) => g(line([[0, 0], [0, -440]], 34) + line([[0, 0], [0, -440]], 20, '#2f3b5a') + p([[-60, 0], [60, 0], [40, -40], [-40, -40]], '#2f3b5a', 7) + p([[-34, -430], [34, -430], [22, -400], [-22, -400]], '#d9a23c', 6) + D.gloed(0, -560, 260, 'warm', 0.5) + g(V.wandklok({ uur: 10, minuut: min }), { y: -560, s: 1.55 }), { x: 470, y: 925 });
function mistshot(t) {
  const v = 1.3, heen = t < 28, x = heen ? 760 + STAP * SS * v * (t - M.straat) : Math.max(850, 1230 - STAP * SS * v * (t - M.terug)), op = heen ? 1 - smooth(prog(t, 26.1, M.weg)) : smooth(prog(t, M.terug, 30.3));
  const na = t - M.sprong, min = na < 0 ? 20 : 35 + 5 * Math.exp(-na * 8) * Math.cos(na * 34), d = D2.decorStraat({ moment: 'nacht', x: SX, gewoon: true, t, mist: 1 }), staat = !heen && x <= 850, aan = t > 30.95;
  const P0 = heen ? { houding: 'loop', draai: 0.8, fase: v * (t - M.straat), r: [120, -470], handR: 'greep', vastR: g(BLAD(), { s: 0.8 }), kop: { look: 0.6, blink: T.knippert(t, 1) } }
    : staat ? { inkt: true, draai: -0.3, r: [140, -560], handR: 'greep', vastR: g(V2.bevelvel({ teken: 1 }), { y: -82, s: 0.6 }), l: aan ? [-60, -520] : [-110, -380], handL: 'open', adem: Math.sin(t * 5), kop: { look: aan ? -0.4 : 0, lookY: aan ? 1 : 0, open: 0.2, brow: -0.6, blink: T.knipper(t, 30.9) } }
      : { inkt: true, houding: 'loop', draai: -0.8, fase: v * (t - M.terug), r: [120, -470], handR: 'greep', vastR: g(V2.bevelvel({ teken: 1 }), { y: -76, s: 0.55 }), kop: { look: -0.6, blink: T.knippert(t, 1) } };
  const fig = op > 0.01 ? g(nevel(Q.jongeAdvocaat(P0), 0.92 * (1 - op)), { x, y: 985, s: SS, op: Math.min(1, op * 3) }) : ''; // kleurt weg in de mist, wordt pas op het laatst doorzichtig
  // het enige dat beweegt terwijl de camera wacht: mist, nachtvlinders en de klok
  const mot = [1, 1.6].map((q, i) => g(V2.mot({ t: t * 0.6 + i }), { x: 1360 + Math.cos(t * 2.1 * q + i * 2) * (70 + 34 * i), y: 440 + Math.sin(t * 3.3 * q + i) * 46, s: 0.85 })).join('');
  const banken = [0, 1, 2].map((i) => { const X = ((i * 900 + t * (46 + i * 22)) % 2900) - 500, y = 640 + i * 120; return f([[X - 560, y + 60], [X - 300, y - 40], [X + 120, y - 66], [X + 520, y - 24], [X + 680, y + 56], [X + 200, y + 110], [X - 330, y + 104]], '#aebcd6', 0.2); }).join('');
  return cam(d.achter + straatklok(min) + mot + fig + banken + d.voor, 1.06, 960, 540);
}
function getekend(t) {
  const inn = 500 * (1 - easeOut(prog(t, M.getekend, M.getekend + 0.18))), inkt = [[-14, -20], [14, -4], [-4, 14], [22, -26]].map(([x, y], i) => ell(x, y, 11 - i, 9 - i, '#1d2f6a')).join('');
  return cam(VILT + g(V2.bevelvel({ teken: 1 }), { x: 900, y: 420 + inn, s: 2.5, r: 2 }) + g(mouwKleur(P.losseArm({ wie: 'erie', van: 40, hand: 'greep' }), '#c08a3e', '#7a5220') + inkt, { x: 1190, y: 640 + inn, s: 1.75 }), sl(t, [[M.getekend, 1.1], [M.plafond, 1.24]]), 960, 535);
}
function plafond(t) {
  const u = t - M.plafond, om = t > 33.2;
  const w = kamer(t, [10, 35], { omhoog: true, P: { inkt: true, draai: 0.05, kr: -12, ky: -6, l: [-105 - 14 * Math.sin(u * 7), -330], handL: 'open', r: [180, -520], handR: 'greep', vastR: BLAD(1), leun: -4, kop: { look: om ? -0.5 : 0.3, lookY: 0, wide: 0.5, liftL: 1, liftR: 1, brow: -0.6, mond: 0.1, open: 0.15, blink: T.knipper(t, 33.12, 33.45) } }, heer: { leun: -6 * prog(u, 0, 0.3), kop: { liftR: 1, brow: 0.2, mond: -0.7 } } }, { l: [30, -520], r: [90, -470], handL: 'plat', handR: 'plat', leun: -7 * prog(u, 0, 0.35), kop: { liftR: 1, look: -0.9, lookY: u > 0.45 && u < 0.85 ? 1 : 0, mond: -0.8 } }, { jx: 680, kijk: -0.95 });
  return cam(w, sl(t, [[M.plafond, 1.2], [M.doos, 1.42]]), sl(t, [[M.plafond, 1010], [M.doos, 900]]), sl(t, [[M.plafond, 520], [M.doos, 480]]));
}

// ==================== Scène 27: het toneelstukje ====================
const NACHT = D2.decorStraat({ moment: 'nacht', x: 11 * 460 - 960, gewoon: true }).achter; // lantaarn op x 960
const stokman = (fig, x, r) => g(Q.karton(fig, { stokL: 1400 }), { x, y: 880, s: 0.56, r });
const huis = (x, y) => g(p([[-170, 0], [-170, -470], [0, -590], [170, -470], [170, 0]], '#efe2bd', 8) + p([[-146, -8], [-146, -458], [0, -560], [146, -458], [146, -8]], '#8a4a4a', 5) + f([[40, -530], [146, -458], [146, -8], [40, -8]], '#5a2a34') + [-70, 70].map((q) => p([[q - 38, -430], [q + 38, -430], [q + 38, -310], [q - 38, -310]], '#ffc65e', 6) + line([[q, -430], [q, -310]], 5)).join('') + p([[-48, 0], [48, 0], [48, -170], [-48, -170]], '#3a2030', 6) + ell(30, -84, 7, 7, '#d9a23c') + p([[-104, -276], [104, -276], [104, -196], [-104, -196]], '#1c1220', 6) + text('JUDGE', 0, -212, 60, { fill: '#ffd24a', sw: 0, ls: 4 }), { x, y, s: 0.92 });
const kJonge = (o = {}) => Q.jongeAdvocaat({ draai: 0.5, l: [-90, -340], r: [130, -470], handR: 'greep', vastR: g(V2.bevelvel(), { y: -46, s: 0.56 }), kop: { look: 0.7, mond: 0.4 }, ...o });
const kBarnard = (o = {}) => Q.barnard({ draai: -0.5, r: [120, -380], l: [-170, -500], handL: 'greep', vastL: g(V2.pen(), { s: 0.8 }), kop: { look: -0.7, mond: 1 }, ...o });
function mijl(t) {
  const k = prog(t, M.halvemijl, 35.3), y = 790, n = 11, dans = Math.sin(t * 7) * 2.2;
  let s = ''; for (let i = 0; i < n; i++) if (k > i / n) { const X = lerp(620, 1290, i / n); s += line([[X, y], [X + 36, y]], 20) + line([[X, y], [X + 36, y]], 10, '#ffd24a'); }
  const w = NACHT + huis(1480, 890 + 700 * (1 - easeOut(prog(t, M.doos, 34.25)))) + s + stokman(kJonge(), 450, dans) + DOOS + (t > 35.0 ? g(text('HALF A MILE', 0, 0, 96, { fill: '#ffd24a' }), { x: 955, y: 345, s: lerp(1.5, 1, easeOut(prog(t, 35.0, 35.14))) }) : '');
  return cam(w, sl(t, [[M.doos, 1], [M.toneel, 1.09]]), 960, sl(t, [[M.doos, 540], [M.toneel, 550]]));
}
function toneel(t) {
  const n = M.stap.reduce((a, m) => a + smooth(prog(t, m, m + 0.3)), 0) / 5, wip = M.stap.reduce((a, m) => a + bult(t, m, m + 0.3), 0), slot = easeIn(prog(t, M.bots - 0.12, M.bots)), na = t - M.bots, o = na > 0, w1 = o ? Math.exp(-na * 3.2) * Math.sin(na * 24) * 13 : 0, af = o ? easeOut(prog(na, 0, 0.2)) : 0;
  const ax = lerp(lerp(390, 780, n), 806, slot) - 34 * af, bx = lerp(lerp(1560, 1170, n), 1122, slot) + 30 * af, schrik = { wide: 1, open: 0.7, brow: -1 }, vliegt = o && na < 0.45;
  const hoed = vliegt ? g(V.strohoed(), { x: ax + 4, y: 880 - 800 * 0.56 - 110 * bult(na, 0, 0.45), r: 360 * prog(na, 0, 0.45), s: 0.54 }) : '';
  const A = stokman(kJonge(o ? { hoed: !vliegt, kop: { ...schrik, look: 0.8 } } : {}), ax, wip * 5 - w1), B = stokman(kBarnard(o ? { kop: { ...schrik, look: -0.8, mond: 0.2 } } : {}), bx, -wip * 5 + w1);
  // de camera zakt: allebei de stokjes zitten in dezelfde rode mouwen
  const k = smooth(prog(t, M.uit, 39.95)), zwart = (x, y, b, h) => rect(x, y, b, h, '#1c1220');
  const buiten = zwart(-1500, 1138, 5000, 1500) + line([[-1500, 1138], [3500, 1138]], 9) + zwart(-1500, -1500, 1441, 2640) + zwart(1979, -1500, 1500, 2640) + zwart(-1500, -1500, 5000, 1442);
  const stok = (x) => p([[x - 9, 1130], [x + 9, 1130], [x + 9, 1290], [x - 9, 1290]], '#c98a4c', 6), hand = (x, z) => g(P.losseArm({ wie: 'erie', van: z < 0 ? 128 : 52, hand: 'greep', knik: z }), { x, y: 1235, s: 1.5 });
  const gl = 0.25 + 0.2 * Math.sin(t * 31) * (Math.sin(t * 7) > 0.3 ? 1 : 0.2);
  const w = NACHT + D.gloed(960, 434, 250, 'warm', gl) + B + A + hoed + (o && na < 0.3 ? T.stoot(t, '!', M.bots, M.bots + 0.3, { x: 960, y: 345, maat: 150, r: 0 }) : '') + DOOS + (t > M.uit ? buiten + stok(ax) + stok(bx) + hand(ax, -1) + hand(bx, 1) : '');
  return cam(w, t < M.uit ? sl(t, [[M.toneel, 1.04], [M.uit, 1.22]]) : lerp(1.22, 0.74, k), 960, lerp(550, 720, k), stoot(t, M.bots, 12));
}

// ==================== Scène 28: de andere rechter ====================
const GR = D.decorE({ gordijn: 'groen', licht: 0 });
function peckham(t) {
  const h = sl(t, [[42.4, 0.15], [43.25, 1], [M.stempel - 0.13, 1], [M.stempel, 0, 'snel'], [44.0, 0], [44.4, 0.5]]), na = t - M.stempel, leest = t < 42.2;
  const l = sl(t, [[42.2, [-150, -640 + 8 * Math.sin(t * 2)]], [42.42, [100, -565]], [42.7, [-150, -545]]]), vel = (o) => g(V2.bevelvel({ kruis: false }), o);
  const fig = { l, handL: t < 42.42 ? 'greep' : 'plat', vastL: t < 42.42 ? vel({ x: 18, y: -46, s: 0.62, r: -6 }) : '', r: [170 + 20 * h, -602 - 150 * h], handR: 'greep', vastR: g(V.stempel({ tekst: 'JUDGE', kleur: V.K.groen, kleurS: V.K.groenS }), { s: 0.55 }), leun: lerp(2, -3, h), adem: Math.sin(t * 2), kop: { look: leest ? -0.5 + 0.25 * Math.sin(t * 3) : 0.3, lookY: na > 0.35 ? 0 : leest || h < 0.6 ? 1 : 0.4, mond: -0.5, brow: 0.5, liftR: na > 0.35 ? 1 : 0, blink: T.knipper(t, 41.3, 42.9, 44.15) } };
  const w = GR.achter + g(V.wandklok({ uur: 9, minuut: 30 }), { x: 560, y: 300, s: 1.05 }) + P.aanTafel(Q.peckham, fig, { x: 960, y: 1020, s: 0.85 }, GR.balie + g(V2.kaars({ t }), { x: 735, y: 574, s: 0.95 }) + (t > 42.42 ? vel({ x: 1115, y: 578, s: 0.62, sy: 0.16 }) : ''), 560) + D2.duister({ x: 850, y: 430, r: 610 + 10 * Math.sin(t * 9), op: 0.66 });
  return cam(w, sl(t, [[M.groen, 1.02], [42.2, 1.14], [M.stempel, 1.3], [M.half, 1.33]]), sl(t, [[42.2, 880], [M.stempel, 950]]), sl(t, [[M.groen, 530], [M.stempel, 460]]), stoot(t, M.stempel, 8)) + T.plaatsbord(t, 'ALBANY', 40.3, 42.3, { x: 1560, y: 150, maat: 96 });
}
const RD = D2.decorCloge({ licht: 'warm' }).achter;
function klokterug(t) { // van twintig over tien in New York terug naar half tien in Albany
  const tot = 570 + 50 * (1 - smooth(prog(t, M.terugdraai, M.halftien))), na = t - M.halftien, veer = na > 0 ? 2.5 * Math.exp(-na * 7) * Math.cos(na * 36) : 0;
  const bg = tot < 596 ? cam(GR.achter + D2.duister({ x: 560, y: 300, r: 330, op: 0.6 }), 2.2, 560, 300) + g(V2.kaars({ t }), { x: 1500, y: 860, s: 2.1 }) : cam(RD, 2.2, 880, 290);
  return cam(bg + g(V.wandklok({ uur: tot >= 600 ? 10 : 9, minuut: (tot % 60) + veer }), { x: 960, y: 480, s: 2.9 }), sl(t, [[M.half, 1], [M.bord, 1.13]]), 960, 480, { naarY: 480, ...stoot(t, M.halftien, 9) });
}
function ophangen(t) {
  const na1 = t - M.fisk, na2 = t - M.twee, slin = (n, a, w) => (n < 0 ? 0 : a * Math.exp(-n * 1.7) * Math.cos(n * w));
  const zak = na2 < 0 ? 0 : 7 * easeOut(prog(na2, 0, 0.5)), a = slin(na1, 11, 8) + slin(na2, 9, 9), b = slin(na2, -10, 7), Z = 2.05, hx = 960, hy = 540 + (265 - 330) * Z, ps = 0.8 * Z;
  // de witte handschoen komt van rechts, de groene mouw van links
  const kom = (na, z) => { const k = 1 - easeOut(prog(na, -0.4, 0)), q = easeIn(prog(na, 0.12, 0.42)); return { q, dx: z * 950 * (k + q), dy: -60 * k, aan: na > -0.42 && na < 0.45 }; }, A = kom(na1, 1), B = kom(na2, -1);
  const arm = (o, z, wie) => (o.aan ? g(P.losseArm({ ...wie, hand: o.q ? 'open' : 'greep' }), { x: hx + o.dx + z * 16, y: hy + o.dy - 4, s: 1.5 }) : '');
  const wand = kantoor({ licht: 'nacht', klok: [10, 40] }, { a, b: na2 < 0 ? 8 * Math.sin(t * 12) : b, haak: na1 < 0 ? 0 : a * 0.4, fisk: na1 >= 0, twee: B.aan || na2 >= 0, zak, ...(na2 < 0 ? { tx: B.dx / ps, ty: B.dy / ps } : {}) }).achter;
  return cam(wand, Z, 1010, 330, stoot(t, na2 >= 0 ? M.twee : M.fisk, 9)) + (na1 < 0 && A.aan ? g(PLANK_FISK, { x: hx + A.dx, y: hy + A.dy, s: ps, r: 8 * Math.sin(t * 12) }) : '') + arm(A, 1, { wie: 'fisk', van: 20 }) + arm(B, -1, { wie: 'groen', van: 160, knik: -1 });
}
function ochtend(t) {
  const slok = sl(t, [[48.3, 0], [48.75, 1], [49.1, 1], [49.45, 0]]), kijkt = t > 49.05, d = kantoor({}, { a: Math.sin(t * 3) * 1.5, b: -Math.sin(t * 2.4) * 1.5, zak: 7 });
  const q = { l: [-150, -540], handL: 'plat', r: [lerp(210, 78, slok), lerp(-602, -765, slok)], handR: 'greep', buigR: -1, vastR: g(V2.kop({ t, schotel: false }), { x: -60, y: 42, s: 1.2 }), draai: kijkt ? 0.4 : 0, adem: Math.sin(t * 2), kop: { look: kijkt ? 0.9 : 0, lookY: 0, knijp: slok > 0.8 ? 0.6 : 0, liftR: t > 49.35 ? 1 : 0, mond: -0.5, blink: T.knipper(t, 49.0) } };
  return cam(d.achter + P.aanTafel(Q.valkenburgX, q, { x: 640, y: 1340, s: 0.98 }, d.meubel, 774) + d.voor, sl(t, [[M.ochtend, 1.16], [M.mars, 1.21]]), 960, 490);
}
function mars(t) {
  const u = t - M.mars, v = 390, cx = -270 + v * (t - M.deur), fs = 380 * (226 / 430) * 0.86;
  const d = D2.decorStraat({ moment: 'ochtend', x: cx, t }), heer = (i, x, y) => g(Q.erieMan(i, { houding: 'loop', draai: 0.8, fase: (v / (380 * 0.72)) * u + i * 0.3, kop: { look: 0.7, brow: 0.6, blink: T.knippert(t, i) } }), { x, y, s: 0.72 });
  const fisk = g(Q.fiskX({ steek: true, houding: 'loop', draai: 0.7, fase: (v / fs) * u, l: [-215, -330], handL: 'greep', r: [250, -700 + Math.sin(u * 9) * 26], handR: 'wijs', kr: Math.sin(u * 9) * 2, leun: -4, kop: { blij: 1, mond: 1, look: 0.6, blink: T.knipper(t, 50.7) } }), { x: 1230, y: 1000 - Math.abs(Math.sin(u * (v / fs) * Math.PI * 2)) * 8, s: 0.86 });
  const jong = g(Q.jongeAdvocaat({ houding: 'loop', draai: 0.8, fase: (v / (STAP * 0.76)) * u, r: [120, -480], handR: 'greep', vastR: g(V2.bevelvel({ teken: 1 }), { y: -78, s: 0.56 }), kop: { look: 0.6, blink: T.knippert(t, 3) } }), { x: 755, y: 975, s: 0.76 });
  return cam(d.achter + heer(1, 270, 955) + heer(3, 520, 965) + jong + fisk + d.voor, sl(t, [[M.mars, 1.02], [M.deur, 1.12]]), 960, 560);
}
function deur(t) {
  const st = M.stappen.reduce((a, m) => a + (t > m ? Math.exp(-(t - m) * 5) * Math.cos((t - m) * 30) : 0), 0), sx = sl(t, [[52.35, 300], [M.sta, 0]]), hup = M.stappen.reduce((a, m) => a + bult(t, m - 0.3, m), 0);
  // hij blijft staan en zet buiten zijn steek recht
  const fig = g(P.fisk({ steek: true, l: [-190, -330], r: sl(t, [[53.6, [190, -330]], [53.95, [130, -770]], [54.35, [130, -770]], [54.6, [190, -330]]]), handL: 'greep', handR: 'greep', kr: 5 * bult(t, 53.85, 54.4) }), { x: sx * 0.75, y: -268 - 9 * hup, s: 0.345 });
  const d = kantoor({ klok: [8, 1], glas: fig }, { a: st * 5 + Math.sin(t * 3), b: -st * 6 - Math.sin(t * 2.4), haak: st * 5, zak: 7 });
  return cam(d.achter, sl(t, [[52.2, 1.42], [53.4, 1.66], [DUUR, 1.86]]), sl(t, [[52.0, 1090], [53.2, 1430], [DUUR, 1470]]), sl(t, [[52.0, 400], [53.2, 440]]), { dy: st * 7, dx: st * 2 });
}

const SHOTS = [[M.kast, barnardZet], [M.brief, poppenkast], [M.fiskkast, schrijven], [M.echt, fiskInKast], [M.klok, fiskEcht], [M.regel, klokshot], [M.kaart, regelshot], [M.stil, kaartshot], [M.hoed, stilte], [M.straat, hoedOp], [M.getekend, mistshot], [M.plafond, getekend], [M.doos, plafond], [M.toneel, mijl], [M.groen, toneel], [M.half, peckham], [M.bord, klokterug], [M.ochtend, ophangen], [M.mars, ochtend], [M.deur, mars], [Infinity, deur]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 7, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
