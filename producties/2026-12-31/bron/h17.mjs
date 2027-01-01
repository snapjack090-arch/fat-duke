// Hoofdstuk 17: FIFTEEN SECONDS PAST NOON. Scène 63-65, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[16];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);

// De metronoom is de baas in scène 63: tel(n) is het moment van tik n
export const BPM = 92, tel = (n) => (n * 60) / BPM;
// Momenten die ook het geluid gebruikt
export const M = {
  klok: 2.3, noon: 3.26, blad: 3.72, trein: 4.66, ruk: [5.05, 5.6, 6.15], los: 6.85, schrijf: 7.5, punt: 9.55, op: 10.1, boven: 10.72,
  op1: tel(17), zit2: tel(18), hand3: tel(19), duw: tel(20), goed: tel(21) + 0.1, horloges: 14.6, ren0: 16.35,
  koepel: 17.1, binnen: 19.15, knie: 19.7, omhoog: 20.15, ster: 20.95, terug: 21.38, stolp: 22.62, sec0: 23.0, sec15: 24.3, ring: 24.78, klik: 25.3,
  karton: 26.05, stem: [27.55, 27.7, 27.85, 28.0], kuch: 29.0, zaal: 29.72, dicht: 30.35, leeg: 31.15, pak: 32.3, toon: 32.9, dame: 33.9, vinger: 35.35, mee: 36.3,
  haak: 37.42, hangt: 37.85, steekt: 38.3, coul: 38.95, licht: 41.35, knok: [41.95, 42.4], hand: [42.95, 43.2, 43.35, 43.5],
};

// Shearmans mouw: de bijrolmouw in wijnrood
const mouwarm = (o) => P.losseArm({ wie: 'secretaris', ...o }).replaceAll('#7a7f8c', '#6e2a3c').replaceAll('#454956', '#38121f');
const JASSEN = [['#74304a', '#3a1426'], ['#5a2a3a', '#2f131d'], ['#8a3a46', '#481a22'], ['#4d2a44', '#281424'], ['#6a3038', '#35141a'], ['#7a3f5a', '#40202f']]; // van Q.erieAdvocaat
const HAAR = ['#4a3024', '#9a9690', '#24202c', '#c8a04c', '#a8502c', '#9a9690'];
const advocaat = (t, i, o = {}) => Q.erieAdvocaat(i, { nummer: true, adem: Math.sin(t * 2 + i), ...o, kop: { blink: T.knippert(t, i + 2), ...(o.kop ?? {}) } });
const shearman = (t, o = {}) => Q.shearman({ adem: Math.sin(t * 2), ...o, kop: { blink: T.knippert(t, 7), ...(o.kop ?? {}) } });
const potlood = (r, s = 0.6) => g(g(V.potlood(), { y: 110 }), { r, s }); // halverwege vastgehouden; r 0 = punt omlaag, 180 = punt omhoog

// ==================== Scène 63: de repetitie ====================
const PODIUM = D2.decorC({ achterdoek: 'stad' }), DICHT = D2.decorC({ doek: 0 });
const ACHT = 796, VOOR = 884, LX = [930, 1052, 1174, 1296, 1418];
function podium(t) { // de dag en het uur zakken als decorstukken uit de toneeltoren
  const doek = sl(t, [[0, 0.1], [1.9, 1]]), d = D2.decorC({ achterdoek: 'stad', doek, t });
  const zak = backOut(prog(t, M.klok, M.klok + 0.45)), uurK = sl(t, [[M.klok + 0.35, 0], [M.noon, 1, 'snel']]), blad = backOut(prog(t, M.blad - 0.28, M.blad + 0.1));
  const KX = 1010, KY = lerp(-240, 226, zak), BY = lerp(-260, 218, blad), w1 = naveer(t - M.klok - 0.4, 5, 2.4, 9), w2 = naveer(t - M.blad, 6, 2.4, 10);
  const klok = g(line([[-40, -600], [-40, -80]], 7, '#3a2420') + line([[40, -600], [40, -80]], 7, '#3a2420') + V.wandklok({ uur: lerp(9, 11, uurK), minuut: lerp(20, 60, uurK) }), { x: KX, y: KY, r: w1, s: 1.05 });
  const kal = g(line([[-70, -600], [-70, -120]], 7, '#3a2420') + line([[70, -600], [70, -120]], 7, '#3a2420') + V2.kalender({ boven: 'SEPTEMBER', groot: '7', onder: 'TUESDAY' }), { x: 1330, y: BY, r: w2, s: 0.58 });
  const wijs = t > M.blad - 0.15 ? 1 : 0, kijk = sl(t, [[M.klok, 0], [M.klok + 0.15, 1, 'snel']]), slag = bult(t, M.noon - 0.12, M.noon + 0.16);
  const rij = LX.map((x, i) => g(advocaat(t, i, { draai: kijk * (wijs ? 0.3 : -0.2), ky: -8 * kijk, kr: kijk * (x > KX ? -6 : 5) * (wijs && x < 1330 ? -1 : 1), kop: { look: clamp(((wijs ? 1330 : KX) - x) / 200, -0.9, 0.9) * kijk, liftL: kijk, liftR: kijk, wide: slag * 0.6 } }), { x, y: ACHT, s: 0.44 })).join('');
  const arm = mix(mix([150, -620], [205, -960], kijk), [285, -930], wijs * easeOut(prog(t, M.blad - 0.15, M.blad + 0.05)));
  const sh = g(shearman(t, { draai: 0.5, l: [-30, -600], handL: 'greep', vastL: g(Q.regelboek(), { y: -38 }), r: arm, handR: 'greep', vastR: potlood(212), kop: { look: 0.8, mond: 0.3, liftR: kijk } }), { x: 640, y: VOOR, s: 0.56 });
  const w = d.achter + kal + klok + rij + sh + d.doek + d.boog + d.voor;
  return cam(w, sl(t, [[0, 1], [2.2, 1.06], [M.trein, 1.3]]), sl(t, [[0, 960], [2.2, 960], [M.trein, 1020]]), sl(t, [[0, 540], [2.2, 530], [M.trein, 455]]), stoot(t, M.noon, 5));
}
function trein(t) { // wie wint, mag de trein hebben: een groene en een wijnrode mouw trekken aan hetzelfde speelgoed
  const trek = M.ruk.reduce((a, m, i) => a + bult(t, m - 0.12, m + 0.4) * (i % 2 ? 70 : -80), 0), weg = easeIn(prog(t, M.los, M.los + 0.4)), pak = easeOut(prog(t, M.trein, M.trein + 0.26)), tril = t < M.los && t > M.ruk[0] ? Math.sin(t * 46) * 3 : 0;
  const x = 960 + trek + tril + weg * 1250, y = 626, r = clamp(trek / 14, -5, 5) + 6 * weg;
  const zuil = D2.spot(960, -200, 960, 690, 300, 0.9) + p([[690, 1300], [720, 690], [1200, 690], [1230, 1300]], '#8a5030', 8) + f([[1060, 694], [1196, 694], [1226, 1300], [1080, 1300]], '#532a1a') + p([[650, 690], [670, 636], [1250, 636], [1270, 690]], V.K.goud, 8) + f([[1080, 664], [1262, 664], [1266, 687], [1080, 687]], V.K.goudS);
  const tr = g(V.houtentrein({ wagens: 1, rol: x * 2 }), { x: x - 10, y, s: 2.0, r }), leeg = t > M.los;
  const groenX = leeg ? 960 - 226 - 84 * easeOut(prog(t, M.los, M.los + 0.14)) + 130 * easeOut(prog(t, M.los + 0.28, M.schrijf)) : lerp(-60, x - 226, pak);
  const links = g(P.losseArm({ wie: 'ramsey', van: 168, knik: -1, hand: leeg ? 'open' : 'greep' }), { x: groenX, y: 566, s: 1.5 }), rechts = g(mouwarm({ van: 12 }), { x: lerp(1980, x + 168, pak), y: 578, s: 1.5 });
  return cam(PODIUM.achter + zuil + tr + links + rechts, sl(t, [[M.trein, 1.18], [M.los, 1.3], [M.schrijf, 1.24]]), sl(t, [[M.trein, 960], [M.los, 960], [M.schrijf, 1010]]), 600, stoot(t, M.los, 10));
}
function schrijft(t) { // hij schrijft, zet een punt, en geeft het eerste teken
  const X = 930, Y = 1010, s = 0.72, zet = bult(t, M.punt - 0.1, M.punt + 0.12), heft = sl(t, [[M.op - 0.15, 0], [M.op + 0.12, 1, 'snel']]), lik = bult(t, 8.5, 9.0), schr = t < 8.5 || (t > 9.0 && t < M.punt - 0.12), d = DICHT;
  const px = X - 6 + (schr ? ((t * 1.5) % 1) * 56 + Math.sin(t * 30) * 7 : 30), py = 652 + zet * 8 + (schr ? Math.sin(t * 37) * 5 : 0), tip = [(px - X) / s, (py - Y) / s];
  const hand = mix(mix([tip[0] + 49, tip[1] - 62], [46, -842], lik), [265, -900], heft);
  const a = { draai: lerp(0.2, 0.5, heft), leun: lerp(4, 0, heft), l: [-110, -486], handL: 'plat', r: hand, handR: 'greep', voorR: true, ...(lik > 0.3 ? { buigR: -0.8 } : {}), vastR: potlood(lerp(lerp(38, 150, lik), 196, heft), 0.72), kop: { look: lerp(Math.sin(t * 5) * 0.4, 0.9, heft), lookY: 1 - heft, mond: lerp(-0.2, 0.9, heft), open: lik * 0.3, liftL: heft, brow: 0.3, blink: T.knipper(t, 8.1, 9.62) } };
  const vel = (x, zaad, r = 0) => g(V2.velTekst({ zaad }), { x, y: 668, s: 1.05, sy: 0.55, r });
  const vliegt = prog(t, 8.5, 9.05), los = vliegt > 0 && vliegt < 1 ? g(V2.velTekst({ zaad: 3 }), { x: lerp(960, 560, vliegt), y: 650 - 120 * Math.sin(vliegt * 2.4) + vliegt * 160, r: -70 * vliegt }) : '';
  const w = d.achter + d.doek + g(shearman(t, a), { x: X, y: Y, s }) + g(V2.lessenaar({ papier: false }), { x: 930, y: 1120, s: 2.1 }) + g(V2.metronoom({ hoek: Math.sin((t * BPM * Math.PI) / 60) }), { x: 1132, y: 678, s: 0.66 }) + vel(860, 2, -3) + vel(968, vliegt > 0 ? 5 : 3) + los + (heft < 0.05 && lik < 0.05 ? g(potlood(38, 0.72), { x: X + hand[0] * s, y: Y + hand[1] * s, s }) : '') + g(shearman(t, { ...a, deel: 'voor', rand: (690 - Y) / s }), { x: X, y: Y, s });
  return cam(w, sl(t, [[M.schrijf, 1.5], [M.punt, 1.68], [M.boven, 1.6]]), sl(t, [[M.schrijf, 930], [M.boven, 990]]), sl(t, [[M.schrijf, 515], [M.punt, 502], [M.boven, 496]]));
}
// Recht van boven: zes kruisjes, zes advocaten
const VLOER = D2.decorCboven().achter, VAK = (i) => [420 + (i % 3) * 520, 300 + Math.floor(i / 3) * 420];
const poppetje = (i, o) => V2.vanBoven({ hoed: 'kaal', haar: HAAR[i], ...o }).replaceAll('#33344a', JASSEN[i][0]).replaceAll('#1c1c2c', JASSEN[i][1]);
// Twee vingers van boven, toppen op (0, 0), arm naar rechts
const TWEEVINGERS = p([[250, -74], [1500, -130], [1500, 150], [250, 86]], '#6e2a3c', 8) + f([[250, 30], [1500, 50], [1500, 146], [250, 82]], '#38121f') + p([[216, -70], [262, -76], [262, 88], [216, 80]], '#efe5cb', 7) + p([[216, -58], [126, -66], [84, -46], [84, 52], [130, 72], [216, 66]], '#e8bb98', 7) + f([[130, 34], [216, 32], [216, 63], [132, 69], [90, 52]], '#a87356') + p([[96, -46], [8, -42], [0, -26], [8, -10], [96, -6]], '#e8bb98', 6) + p([[96, -4], [14, 0], [6, 16], [14, 32], [96, 36]], '#e8bb98', 6) + p([[150, 58], [96, 84], [66, 78], [72, 60], [118, 36]], '#e8bb98', 6) + line([[30, -36], [30, -16]], 3, '#a87356') + line([[36, 6], [36, 26]], 3, '#a87356');
function schaakbord(t) {
  const schuif = easeOut(prog(t, M.duw, M.goed)), fout = 108, inn = easeOut(prog(t, M.duw - 0.42, M.duw - 0.04)), uit = easeIn(prog(t, M.goed + 0.12, M.goed + 0.55)), pas = [M.op1, M.zit2, M.hand3];
  let s = VLOER;
  for (let i = 0; i < 6; i++) s += g(V2.krijtkruis({ nr: i + 1, k: prog(t, M.boven - 0.45 + i * 0.07, M.boven + 0.1 + i * 0.07) }), { x: VAK(i)[0], y: VAK(i)[1], s: 1.3 });
  for (let i = 0; i < 6; i++) {
    const [X, Y] = VAK(i), zit = i === 0 ? t < pas[0] : i === 1 ? t > pas[1] : i > 3, arm = i === 2 ? easeOut(prog(t, pas[2] - 0.04, pas[2] + 0.1)) : 0, x = i === 3 ? X + fout * (1 - schuif) : X;
    const kijkt = i === 3 ? (t < M.duw ? Math.sin(t * 5) * 16 : naveer(t - M.goed, 8, 5, 18)) : Math.sin(t * 2.2 + i) * 3;
    s += g(poppetje(i, { zit, arm }), { x, y: Y, s: 1.42 * (i < 3 ? 1 + 0.12 * bult(t, pas[i] - 0.05, pas[i] + 0.2) : 1), r: kijkt });
  }
  const [vx, vy] = VAK(3), hx = vx + fout * (1 - schuif) + 112 + (1 - inn) * 1700 + uit * 1700;
  s += g(TWEEVINGERS, { x: hx, y: vy + 6 + (1 - inn) * 60, s: 1.05, r: 5 });
  return cam(s, sl(t, [[M.boven, 1.0], [M.hand3, 1.03], [M.duw, 1.3], [M.goed, 1.34], [M.horloges, 1.16]]), sl(t, [[M.boven, 960], [M.hand3, 960], [M.duw, 720], [M.goed, 715], [M.horloges, 800]]), sl(t, [[M.boven, 545], [M.hand3, 545], [M.duw, 620], [M.horloges, 590]]));
}

// ==================== Scène 64: hoe laat is het eigenlijk? ====================
const TIJDEN = [[9, 50], [12, 35], [3, 10], [7, 25]];
function horloges(t) { // ieder zijn eigen horloge, ieder zijn eigen tijd
  const d = PODIUM, px = [560, 760, 1180, 1380], links = sl(t, [[15.0, 0], [15.12, 1, 'snel'], [15.6, 1], [15.72, 0, 'snel']]), rechts = sl(t, [[15.62, 0], [15.75, 1, 'snel'], [16.2, 1], [16.32, 0, 'snel']]);
  const rij = [0, 1, 2, 3].map((i) => { const buur = sl(t, [[15.25 + i * 0.12, 0], [15.37 + i * 0.12, 1, 'snel'], [16.0 + i * 0.05, 1], [16.15 + i * 0.05, 0]]), dir = i % 2 ? -1 : 1; return g(advocaat(t, i, { draai: 0.35 * dir * buur, l: [-60, -470], handL: 'greep', r: [72, -560 - buur * 12], handR: 'greep', voorR: true, vastR: g(Q.zakhorloge({ uur: TIJDEN[i][0], min: TIJDEN[i][1], sec: Math.floor(t * 2 + i * 7) * 30 }), { y: -58, s: 1.25 }), kr: 4 * dir * buur, kop: { look: dir * 0.9 * buur, lookY: 1 - buur, brow: -0.5 * buur, liftL: buur, blink: T.knipper(t, 14.9 + i * 0.1) } }), { x: px[i], y: 850, s: 0.56 }); }).join('');
  const roept = sl(t, [[16.18, 0], [16.34, 1, 'snel']]);
  const sh = g(shearman(t, { draai: lerp(-0.5 * links + 0.5 * rechts, 0.5, roept), l: [-90, -560], handL: 'greep', vastL: potlood(196), r: mix([104, -600], [285, -830], roept), handR: roept > 0.5 ? 'wijs' : 'greep', vastR: roept > 0.5 ? '' : g(Q.zakhorloge({ uur: 11, min: 5, sec: Math.floor(t * 2) * 30 }), { y: -60, s: 1.25 }), kop: { look: -0.9 * links + 0.9 * rechts + 0.9 * roept, lookY: links + rechts + roept > 0.5 ? 0 : 1, brow: 0.9 * (links + rechts), mond: -0.6, liftR: rechts, blink: T.knipper(t, 15.62, 16.3) } }), { x: 970, y: 878, s: 0.6 });
  const u = t - M.ren0, v = 2100, s = 0.66, bode = u > -0.2 ? g(Q.bode({ houding: 'ren', draai: 0.8, fase: (v * u) / (Q.STAPPEN.ren * s * (450 / 430)), opHoed: 'l', r: [170, -640], handR: 'greep', vastR: g(Q.zakhorloge({ uur: 11, min: 5 }), { y: -58, s: 1.1 }), kop: { look: 0.9 } }), { x: 300 + v * u, y: 985, s }) : '';
  return cam(d.achter + rij + sh + bode, sl(t, [[M.horloges, 1.62], [16.1, 1.5], [M.koepel, 1.4]]), sl(t, [[M.horloges, 960], [16.1, 965], [M.koepel, 1010]]), sl(t, [[M.horloges, 530], [M.koepel, 560]]));
}
const PAD = (k) => { const A = [150, 985], B = [860, 842], C = [1170, 712]; return k < 0.66 ? mix(A, B, k / 0.66) : mix(B, C, (k - 0.66) / 0.34); };
function koepel(t) { // hij rent het hele pad op, hand aan zijn pet
  const k = prog(t, M.koepel - 0.15, M.binnen + 0.05), [x, y] = PAD(k), s = lerp(0.46, 0.2, k), d = D2.decorKoepel({ t });
  const b = g(Q.bode({ houding: 'ren', draai: 0.8, fase: k * 5.2, opHoed: 'l', r: [170, -640], handR: 'greep', vastR: g(Q.zakhorloge({ uur: 11, min: 5 }), { y: -58, s: 1.2 }), kop: { look: 0.9 } }), { x, y, s });
  const stof = [0, 1, 2, 3, 4, 5].map((i) => { const k0 = 0.08 + i * 0.16, u = (k - k0) / 0.2, [X, Y] = PAD(k0); return u > 0 && u < 1 ? g(V.stofwolk(u, { richting: 180 }) ?? '', { x: X - 14, y: Y - 4, s: lerp(0.4, 0.2, k0) }) : ''; }).join('');
  return cam(d.achter + stof + b + d.voor, sl(t, [[M.koepel, 1.06], [M.binnen, 1.42]]), sl(t, [[M.koepel, 900], [M.binnen, 1120]]), sl(t, [[M.koepel, 545], [M.binnen, 510]]));
}
function telescoop(t) { // eerst het horloge eronder, dan langs de buis omhoog naar de sterren
  const d = D2.decorSterrenwacht({ t }), u = prog(t, M.binnen, M.knie), x = lerp(330, 690, easeOut(u)), knielt = t > M.knie, s = 0.74, Y = 1000;
  const doel = [(846 - x) / s, (925 - Y) / s], op = sl(t, [[M.knie, 0], [M.knie + 0.16, 1, 'snel']]), wijs = sl(t, [[M.knie + 0.1, 0], [M.knie + 0.28, 1, 'snel']]);
  const hor = g(Q.zakhorloge({ uur: 11, min: 5 }), { y: -58, s: 1.05 });
  const bo = knielt ? g(Q.bode({ houding: 'kniel', draai: 0.7, r: mix([150, -380], doel, op), handR: 'greep', vastR: hor, l: [-40, -300], kop: { look: 0.9, liftL: 1, liftR: 1, mond: 0.6, blink: T.knipper(t, 20.0) } }), { x, y: Y, s }) : g(Q.bode({ houding: 'ren', draai: 0.8, fase: u * 1.1, r: [170, -560], handR: 'greep', vastR: hor, kop: { look: 0.9 } }), { x, y: Y, s });
  const astro = g(Q.sterrenkundige({ draai: -0.5, adem: Math.sin(t * 2), r: mix([96, -470], [150, -985], wijs), handR: wijs > 0.5 ? 'wijs' : 'rust', l: [-80, -470], kr: -5 * wijs, kop: { look: -0.7, lookY: wijs > 0.5 ? 0 : 1, liftL: wijs, liftR: wijs, mond: 0.5, blink: T.knipper(t, 19.5) } }), { x: 1400, y: Y, s });
  // een ster geeft het sein
  const fl = bult(t, M.ster - 0.2, M.ster + 0.4), ster = fl > 0 ? D.gloed(1430, -560, 260 * fl, 'koud', 0.9) + f([[1430 - 20 * fl, -560], [1430, -560 - 130 * fl], [1430 + 20 * fl, -560], [1430, -560 + 130 * fl]], '#ffffff') + f([[1430, -560 - 20 * fl], [1430 - 130 * fl, -560], [1430, -560 + 20 * fl], [1430 + 130 * fl, -560]], '#ffffff') : '';
  const k = smooth(prog(t, M.omhoog, M.ster - 0.02));
  return cam(d.achter + ster + astro + bo, lerp(sl(t, [[M.binnen, 1.1], [M.omhoog, 1.24]]), 1.12, k), lerp(sl(t, [[M.binnen, 920], [M.omhoog, 960]]), 1330, k), lerp(sl(t, [[M.binnen, 590], [M.omhoog, 630]]), -395, k));
}
function terug(t) { // en nu heel voorzichtig, maar wel heel snel
  const d = D2.decorKoepel({ t }), k = prog(t, M.terug - 0.05, M.stolp + 0.1), x = lerp(1010, 330, k), y = lerp(845, 965, k), s = lerp(0.5, 0.6, k), fase = k * 3.1, hob = Math.abs(Math.sin(fase * Math.PI * 2)) * 5;
  const b = g(Q.bode({ houding: 'ren', draai: -0.8, fase, l: [-250, -430], r: [-120, -415], handL: 'plat', handR: 'plat', voorL: true, voorR: true, kop: { look: -0.9, lookY: 0.4, brow: -0.9, wide: 0.5 } }), { x, y, s }) + g(V2.stolp({ inhoud: V2.zakhorloge({ uur: 12, minuut: 0, sec: 0, ketting: false }) }), { x: x - 190 * s, y: y - 432 * s - hob, s: s * 0.72, r: Math.sin(t * 15) * 4 });
  return cam(d.achter + b + d.voor, 1.72, sl(t, [[M.terug, 880], [M.stolp, 560]]), sl(t, [[M.terug, 640], [M.stolp, 700]]));
}
function stolp(t) { // de rode wijzer heeft vijftien seconden, en geen tel meer
  const sec = clamp(Math.floor(((t - M.sec0) / (M.sec15 - M.sec0)) * 15 + 0.001), 0, 15), bij = t > M.sec15, tik = sl(t, [[M.sec15 - 0.12, 0], [M.sec15, 1, 'snel']]), X = 1290, Y = 1190, s = 1, d = DICHT;
  const hoek = (sec / 60) * Math.PI * 2, wig = sec ? f([[0, 0], ...Array.from({ length: 7 }, (_, i) => [Math.sin((hoek * i) / 6) * 78, -Math.cos((hoek * i) / 6) * 78])], '#c22436', 0.5) : '';
  const glas = g(V2.stolp({ inhoud: V2.zakhorloge({ uur: 12, minuut: 0, ketting: false }) + wig + g(line([[0, 14], [0, -70]], 5, '#c22436'), { r: sec * 6 }) }), { x: 690, y: 868, s: 2.5 });
  const pen = [lerp(1060, 950, tik), lerp(600, 560, tik)], sh = shearman(t, { draai: -0.5, leun: -5, l: [(pen[0] + 90 - X) / s, (pen[1] + 20 - Y) / s], handL: 'greep', vastL: potlood(88, 0.85), r: [(1420 - X) / s, (860 - Y) / s], handR: 'plat', kr: -4, kop: { look: -0.9, lookY: 0.4, mond: bij ? 1 : 0, brow: 0.5, liftR: bij ? 1 : 0, knijp: bij ? 0 : 0.4, blink: T.knipper(t, 22.85, 24.5) } });
  const tafel = p([[-300, 866], [2300, 866], [2300, 920], [-300, 920]], '#a8633a', 9) + f([[-300, 896], [2300, 896], [2300, 916], [-300, 916]], '#6d3d22') + rect(-300, 924, 2600, 500, '#5a2f1c');
  return cam(d.achter + d.doek + g(sh, { x: X, y: Y, s }) + tafel + glas, sl(t, [[M.stolp, 1.0], [M.sec15, 1.07], [M.ring, 1.08]]), sl(t, [[M.stolp, 960], [M.sec15, 880]]), sl(t, [[M.stolp, 540], [M.sec15, 560]]), stoot(t, M.sec15, 5));
}
const SCHEEFT = [612, 827, 393, 485, 966, 711]; // minuten: geen twee gelijk
function ring(t) { // alle horloges, één klik
  const k = easeIn(prog(t, M.klik - 0.1, M.klik)), na = naveer(t - M.klik, 1, 6, 24), n = 6, R = 318, bui = easeOut(prog(t, M.ring - 0.1, M.ring + 0.22));
  const tafel = rect(-500, -500, 2920, 2100, '#5a2f1c') + Array.from({ length: 26 }, (_, i) => line([[-500, -460 + i * 82], [2420, -460 + i * 82]], 4, '#3d1f12')).join('') + p(V.veelhoek(960, 540, 560, 28, 0.5), '#1f4a3c', 9) + `<circle cx="960" cy="540" r="520" fill="none" stroke="${V.K.goud}" stroke-width="5"/>`;
  const armen = Array.from({ length: n }, (_, i) => { const a = i * 60 - 90, q = (a * Math.PI) / 180, r = R + 74 + (1 - bui) * 400; return g(P.losseArm({ wie: 'secretaris', van: a }).replaceAll('#7a7f8c', JASSEN[i][0]).replaceAll('#454956', JASSEN[i][1]), { x: 960 + Math.cos(q) * r, y: 540 + Math.sin(q) * r, s: 1.25 }); }).join('');
  const midden = g(V2.zakhorloge({ uur: 12, minuut: 0, sec: Math.floor(t * 4) * 6, ketting: false }), { x: 960, y: 540, s: 1.05 + 0.1 * bult(t, M.klik - 0.05, M.klik + 0.25) });
  const fk = prog(t, M.klik, M.klik + 0.3), flits = fk > 0 && fk < 1 ? `<circle cx="960" cy="540" r="${lerp(120, 470, easeOut(fk))}" fill="none" stroke="#fff0b8" stroke-width="${lerp(16, 2, fk)}"/>` : '';
  return cam(tafel + armen + SCHEEFT.map((m, i) => { const q = ((i * 60 - 90) * Math.PI) / 180, r = R + (1 - bui) * 400, min = lerp(m, i % 2 ? 1440 : 720, k); return g(V2.zakhorloge({ uur: Math.floor(min / 60), minuut: min % 60, ketting: false }), { x: 960 + Math.cos(q) * r, y: 540 + Math.sin(q) * r, s: 0.78 + na * 0.05 }); }).join('') + midden + flits, sl(t, [[M.ring, 1.18], [M.klik, 1.06], [M.karton, 1.0]]), 960, 540, stoot(t, M.klik, 7));
}
const KART = [Q.ramseyMan(1, { l: [-150, -420], r: [150, -420] }), Q.ramseyX({ kop: { grijs: GRIJS, trek: 1 } }), Q.ramseyMan(3, {})].map((x) => Q.karton(x, { stokL: 60 }));
function voorspel(t) { // de tegenpartij is van karton, en zelfs die is te laat
  const d = PODIUM, cx = [425, 578, 800], ax = [1150, 1262, 1374, 1486], tikt = sl(t, [[27.35, 0], [27.5, 1, 'snel']]), stoor = sl(t, [[M.kuch + 0.12, 0], [M.kuch + 0.26, 1, 'snel']]), leun = sl(t, [[28.55, 0], [28.85, 1]]), kuch = bult(t, M.kuch, M.kuch + 0.16) + bult(t, M.kuch + 0.19, M.kuch + 0.36);
  const achter = g(advocaat(t, 4, { draai: -0.3, leun: -6 * leun, l: [-34, -560 - kuch * 20], handL: 'greep', voorL: true, r: [90, -430], kr: -6 * kuch, ky: kuch * 14, kop: { look: stoor > 0.5 ? 0.9 : -0.3, knijp: kuch, open: kuch * 0.5, brow: stoor > 0.5 ? -1 : 0, liftL: stoor } }), { x: 700 - 12 * leun, y: 800, s: 0.46 });
  const kart = KART.map((k, i) => g(k, { x: cx[i], y: 862 - (i === 1 ? 0 : 14), s: 0.46, r: Math.sin(t * 1.7 + i) * 0.8 + (i === 2 ? 7 * leun + naveer(t - M.kuch, 4, 3, 20) : 0) - 6 * (1 - easeOut(prog(t, M.karton, M.karton + 0.2))) }));
  const rij = ax.map((x, i) => { const k = easeOut(prog(t, M.stem[i] - 0.06, M.stem[i] + 0.1)); return g(advocaat(t, i, { ...Q.pose('stem', ['gewoon', 'dik', 'smal', 'gewoon'][i], { k }), ky: -6 * bult(t, M.stem[i], M.stem[i] + 0.25), draai: -0.3, kop: { look: -0.8, mond: 0.4 * k, liftL: stoor } }), { x, y: 812, s: 0.45 }); }).join('');
  const sh = g(shearman(t, { draai: lerp(0.4, -0.5, stoor), l: [-96, -610], handL: 'greep', vastL: g(Q.zakhorloge({ uur: 12, min: 0, sec: clamp(Math.floor((t - M.karton) * 5), 0, 15) }), { y: -58, s: 1.2 }), r: mix([190, -900], [215, -640], tikt), handR: 'greep', vastR: potlood(lerp(196, 250, tikt)), kop: { look: lerp(t < 27.2 ? -0.4 : 0.9, -0.9, stoor), lookY: t < 27.2 ? 0.8 : 0, brow: lerp(0.2, 1, stoor), mond: lerp(0.5, -0.9, stoor), liftR: 1 - stoor, blink: T.knipper(t, 26.9, 28.4) } }), { x: 990, y: 888, s: 0.55 });
  return cam(d.achter + kart[0] + achter + kart[2] + kart[1] + rij + sh, sl(t, [[M.karton, 1.5], [27.0, 1.44], [27.5, 1.26], [28.5, 1.26], [M.kuch + 0.1, 1.62, 'snel'], [M.zaal, 1.66]]), sl(t, [[M.karton, 690], [27.0, 740], [27.5, 970], [28.5, 970], [M.kuch + 0.1, 800, 'snel']]), sl(t, [[M.karton, 590], [27.5, 560], [M.kuch + 0.1, 560]]));
}

// ==================== Scène 65: wie mag er stemmen? ====================
const ZAAL = D2.decorCzaal({}), briefje = (t, hand, o = {}) => Q.volmacht({ soort: 'dame', hand, kop: { blink: T.knipper(t, 33.3, 34.6, 36.0, 38.15, 39.6), look: 0, ...o } });
const BOEKDICHT = g(p([[-62, -78], [4, -78], [4, 10], [-62, 10]], '#a02032', 6) + f([[-12, -75], [1, -75], [1, 7], [-12, 7]], '#5e1420') + line([[4, -74], [4, 6]], 6, '#f4ead2'), { x: 24 });
function zaal(t) { // wel een stuk, geen spelers
  const dicht = sl(t, [[M.dicht - 0.15, 0], [M.dicht, 1, 'snel']]), l = sl(t, [[30.7, 0], [30.85, 1, 'snel'], [31.05, 1], [31.2, 0, 'snel']]), r = sl(t, [[31.1, 0], [31.25, 1, 'snel']]), op = sl(t, [[M.leeg + 0.2, 0], [M.leeg + 0.5, 1, 'snel']]), Ps = Q.pose('schouders', 'shearman', { k: op });
  const a = { ...Ps, draai: -0.6 * l + 0.6 * r * (1 - op), l: mix([-46, -600], Ps.l, op), handL: 'greep', vastL: dicht > 0.5 ? BOEKDICHT : g(Q.regelboek(), { x: 30, y: -40 }), r: mix(mix([70, -610], [40, -620], dicht), Ps.r, op), handR: op > 0.5 ? 'open' : 'greep', kop: { ...Ps.kop, look: -0.9 * l + 0.9 * r * (1 - op), lookY: 1 - dicht, mond: l + r > 0.3 ? -0.8 : 0.6, blink: T.knipper(t, 30.05, 31.0, 31.75) } };
  return cam(ZAAL.achter + g(shearman(t, a), { x: 960, y: 1000, s: 0.74 }), sl(t, [[M.zaal, 1.75], [M.dicht, 1.7], [31.3, 1.06], [M.pak, 1.02]]), 960, sl(t, [[M.zaal, 420], [M.dicht, 420], [31.3, 545]]));
}
function dame(t) { // een dame op papier stemt, en hij stemt met haar mee
  const X = 800, Y = 1010, s = 0.84, haal = sl(t, [[M.pak + 0.1, 0], [M.pak + 0.4, 1, 'snel']]), hf = sl(t, [[M.vinger - 0.2, 0], [M.vinger + 0.1, 1, 'veer']]), mee = sl(t, [[M.mee - 0.2, 0], [M.mee + 0.08, 1, 'snel']]), nv = naveer(t - M.pak - 0.4, 5, 5, 16);
  const a = { draai: lerp(0.1, 0.5, haal), r: mix([40, -560], [236, -660], haal), handR: 'greep', voorR: true, vastR: haal > 0.05 ? g(briefje(t, clamp(hf), { look: t > M.mee ? -0.9 : 0, mond: hf }), { x: 104 * haal, y: -34 - 54 * haal, s: 0.95 * lerp(0.5, 1, haal), r: 3 + nv }) : '', l: mix([-96, -480], [-190, -1010], mee), handL: mee > 0.4 ? 'plat' : 'rust', kop: { look: lerp(0.2, t > M.mee + 0.1 && t < M.mee + 0.65 ? 0 : 0.9, haal), lookY: 1 - haal, mond: lerp(0, 0.9, haal), liftL: Math.max(mee, bult(t, M.vinger, M.vinger + 0.5)), liftR: hf, brow: 0.2, blink: T.knipper(t, 32.6, 34.3, 36.0) } };
  const w = ZAAL.achter + g(shearman(t, a), { x: X, y: Y, s });
  return t >= M.dame ? cam(w, sl(t, [[M.dame, 1.95], [35.2, 2.05], [36.0, 2.0], [M.mee, 1.6], [M.haak, 1.56]]), sl(t, [[M.dame, 985], [36.0, 985], [M.mee, 900]]), sl(t, [[M.dame, 332], [36.0, 325], [M.mee, 385]])) : cam(w, sl(t, [[M.pak, 1.5], [M.toon, 1.72], [M.dame, 1.78]]), sl(t, [[M.pak, 840], [M.toon, 930]]), sl(t, [[M.pak, 420], [M.toon, 372]]));
}
const STAND = (t, hand, metBrief, x, y, s) => g(V2.kapstokHand({ hand: clamp(hand), briefje: metBrief ? g(briefje(t, clamp(hand)), { x: 6, y: 46, s: 0.72, r: 8 + naveer(t - M.hangt, 9, 4, 13) }) : '' }), { x, y, s, r: naveer(t - M.hangt, 2, 4, 15) });
function kapstok(t) { // iedereen mag zo'n briefje dragen. Echt iedereen
  const KX = 1130, KY = 985, KS = 1.02, X = 760, Y = 1000, s = 0.78, hangt = t > M.hangt, steek = sl(t, [[M.steekt - 0.15, 0], [M.steekt + 0.1, 1, 'veer']]), weg = sl(t, [[M.hangt + 0.06, 0], [M.hangt + 0.32, 1]]), wijkt = sl(t, [[M.steekt, 0], [M.steekt + 0.15, 1, 'snel']]), hk = easeOut(prog(t, M.haak, M.hangt));
  const bx = lerp(1010, KX - 57, hk), by = lerp(430, KY - 440 * KS, hk) - 26 * bult(t, M.haak, M.hangt);
  const a = { draai: 0.5, leun: -3 * wijkt, r: mix([(bx - 40 - X) / s, (by - 20 - Y) / s], [70, -600], weg), handR: weg > 0.5 ? 'rust' : 'greep', voorR: true, l: mix([-96, -480], [-60, -600], weg), kop: { look: 0.9, mond: lerp(0.2, 1, wijkt), liftL: wijkt, liftR: wijkt, wide: 0.3 * bult(t, M.steekt, M.steekt + 0.3), blink: T.knipper(t, 37.95, 38.62) } };
  const los = hangt ? '' : g(briefje(t, 0), { x: bx, y: by + 42, s: 0.74, r: 3 });
  return cam(ZAAL.achter + STAND(t, steek, hangt, KX, KY, KS) + los + g(shearman(t, a), { x: X, y: Y, s }), sl(t, [[M.haak, 1.5], [M.hangt, 1.54], [M.coul, 1.6]]), sl(t, [[M.haak, 960], [M.coul, 1010]]), sl(t, [[M.haak, 470], [M.coul, 450]]));
}
// De spelers: brede mannen in het donker. Eén trekje aan het koord en je ziet ze
const COUL = [D2.decorCcoulissen({ aan: 0 }), D2.decorCcoulissen({ aan: 1 })], MAN = [[0, 'kast'], [1, 'breed'], [2, 'kast'], [3, 'dik']], MX = [560, 800, 1050, 1290];
function coulissen(t) {
  const aan = t >= M.licht ? 1 : 0, d = COUL[aan];
  const men = MAN.map(([i, b], n) => {
    const A = Q.MAAT[b], kraak = M.knok.reduce((a, m, j) => a + (j === 0 || n % 2 ? bult(t, m - 0.1 + n * 0.05, m + 0.22 + n * 0.05) : 0), 0), st = easeOut(prog(t, M.hand[n] - 0.08, M.hand[n] + 0.14)), kijk = sl(t, [[42.55 + n * 0.1, 0], [42.67 + n * 0.1, 1, 'snel']]), wieg = Math.sin(t * 1.9 + n * 1.7);
    const l = [-16 - kraak * 10, A.sy + 196 - kraak * 14], r = mix([22 + kraak * 10, A.sy + 190 - kraak * 14], [A.sx + 52, A.sy - A.arm * 0.9], st);
    return g(Q.zwaargewicht(i, { l, handL: 'greep', r, handR: st > 0.5 ? 'open' : 'greep', voorR: true, adem: wieg, kr: (aan ? 0 : wieg * 7) + 3 * (n % 2 ? 1 : -1) * kraak, ky: kraak * 6, ...(aan ? {} : { schaduw: '#2c1f38' }), kop: { look: kijk > 0.5 && t < M.hand[n] + 0.15 ? -0.9 : 0, mond: st ? 0.5 : -0.6, liftL: st, knijp: t < M.licht + 0.35 ? 0.7 : 0, blink: T.knipper(t, M.licht + 0.1, 42.2 + n * 0.21, 43.7) } }), { x: MX[n], y: 965, s: 0.74 });
  }).join('');
  const trek = bult(t, M.licht - 0.2, M.licht + 0.18), KO = [1452, 470 + trek * 46], grijp = sl(t, [[40.55, 0], [40.95, 1]]), SX = 1590, SY = 1000, ss = 0.74, los = sl(t, [[M.licht + 0.3, 0], [M.licht + 0.65, 1]]);
  const koord = line([[1452, -300], [1452, KO[1] + 30]], 9) + line([[1452, -300], [1452, KO[1] + 28]], 4, aan ? '#e8d09a' : '#8a7a5a') + ell(1452, KO[1] + 38, 11, 13, V.K.goud, 5);
  const sh = shearman(t, { draai: -0.5, l: mix(mix([-96, -500], [(KO[0] - SX) / ss, (KO[1] - SY) / ss], grijp), [-70, -600], los), handL: 'greep', r: [70, -560], handR: 'greep', kop: { look: -0.9, mond: aan ? 1 : 0.2, liftL: aan, blink: T.knipper(t, 40.3, 42.2, 43.4) } });
  const ck = smooth(prog(t, 39.35, 40.5)), w = d.achter + men + koord + STAND(t, 1, true, 306, 965, 0.98) + g(sh, { x: SX, y: SY, s: ss }) + d.voor + (aan ? '' : D2.duister({ x: lerp(300, 1180, ck), y: 440, r: lerp(330, 640, ck), op: 0.62 }));
  return cam(w, sl(t, [[M.coul, 1.9], [39.35, 1.86], [40.55, 1.12], [M.licht, 1.14], [M.licht + 0.2, 1.06, 'snel'], [DUUR, 1.13]]), sl(t, [[M.coul, 470], [39.35, 490], [40.55, 1020], [M.licht, 1020], [M.licht + 0.2, 950, 'snel'], [DUUR, 905]]), sl(t, [[M.coul, 560], [40.55, 560], [DUUR, 545]]), stoot(t, M.licht, 5));
}

const SHOTS = [[M.trein, podium], [M.schrijf, trein], [M.boven, schrijft], [M.horloges, schaakbord], [M.koepel, horloges], [M.binnen, koepel], [M.terug, telescoop], [M.stolp, terug], [M.ring, stolp], [M.karton, ring], [M.zaal, voorspel], [M.pak, zaal], [M.haak, dame], [M.coul, kapstok], [Infinity, coulissen]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1).concat(M.dame).sort((a, b) => a - b);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 17, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
