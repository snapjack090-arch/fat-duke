// Hoofdstuk 19: BREAKFAST FOR FIFTY. Scène 69-72, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, kader, clamp, lerp, mix, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[18];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);
const plek = (x, y, s) => (X, Y) => [(X - x) / s, (Y - y) / s]; // van beeld naar figuur
const knip = (id, x, y, b, h, s) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${b}" height="${h}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;

// Momenten die ook het geluid gebruikt
export const M = {
  ruk: [0.5, 1.15, 1.8, 2.45, 3.05, 3.6], dorpel: 4.05, vang: 4.45,
  kast: 5.05, zet: [5.75, 6.5, 7.25], blad: 7.62, veeg: 8.25, dicht: 8.72,
  ontbijt: 9.2, bank: 11.75, tik: [12.25, 12.5, 12.75], slik: 13.15, hemd: 13.9, onder: 15.0, pijp: 17.0, lepel: 17.5, laars: 18.2,
  tel: 18.95, kijk: 20.25, opnieuw: 20.75, mars: 21.6, zak: 23.75, stop: 25.55, trek: [25.85, 26.1, 26.35], stem: 27.2, praat: 27.55,
  kamer: 29.0, horloge: 30.75, bureau: 32.0, klok: 35.3, spring: 35.62, hoed: 35.95, zweet: 36.4, klok2: 36.82, hand: 37.25, zweef: 38.9,
};

const ram = (t, q = {}) => Q.ramseyX({ adem: Math.sin(t * 2), ...q, kop: { grijs: GRIJS, blink: T.knippert(t, 3), ...q.kop } });
const mouwarm = (o) => P.losseArm({ wie: 'secretaris', ...o }).replaceAll('#7a7f8c', '#6e2a3c').replaceAll('#454956', '#38121f'); // Shearmans mouw
const BOUW = ['kast', 'breed', 'kast', 'dik', 'kast', 'breed'];

// ==================== Scène 69: de mand, nu van binnenuit ====================
const haal = (t, l, d = 0.4) => l.reduce((s, a) => s + smooth(prog(t, a, a + d)), 0);
function raam(t) { // zelfde mand, zelfde raam, andere kant van de muur
  const vuur = 0.55 + 0.2 * Math.sin(t * 9) + 0.12 * Math.sin(t * 23);
  const d = D.decorA({ licht: 'nacht', boeken: 0, raam: 1, glas: D.gloed(0, -430, 210, 'vuur', vuur) });
  const k = haal(t, M.ruk), n = Math.floor(k), q = k - n, tri = n % 2 ? 1 - q : q, over = smooth(prog(t, M.dorpel, M.vang));
  const X = 590, Y = 985, s = 0.76, w = plek(X, Y, s), sjor = Math.sin(q * Math.PI);
  const my = lerp(980, 640, k / M.ruk.length) - 62 * over, mx = 352, r = naveer(t - M.ruk[Math.max(0, n - 1)], 3, 3, 9) * (1 - over);
  const mand = g(V.mand(), { x: mx, y: my, s: 0.72, r });
  const h1 = lerp(430, 352, tri), h2 = lerp(352, 430, tri);
  const touw = over < 0.2 ? V.touw([352, Math.min(h1, h2)], [352, Math.max(my - 206, 440)]) : '';
  const L = mix([352, h1], [300, 470], over), R = mix([356, h2], [mx + 4, my - 200], over);
  const sec = P.secretaris({ draai: -0.7, leun: -3 - 5 * sjor * (1 - over), l: w(...L), r: w(...R), handL: 'greep', handR: 'greep', voorL: true, voorR: true, adem: Math.sin(t * 2), kr: -4 * sjor, ky: 6 * sjor, kop: { look: over > 0.9 ? 0.9 : -0.8, lookY: over > 0.9 ? 0 : 1, brow: over > 0.5 ? 0 : 0.8 * sjor, knijp: sjor * 0.7 * (1 - over), mond: over, blink: T.knipper(t, 1.5, 3.4, 4.75) } });
  // Ramsey houdt eerst de wacht bij de deur en schiet dan te hulp
  const kom = prog(t, 2.5, 3.9), rs = 0.76, rx = lerp(1330, 890, kom), loopt = kom > 0 && kom < 1, rw = plek(rx, 985, rs), pak = smooth(prog(t, 4.3, 4.7));
  const ra = g(ram(t, loopt ? { houding: 'loop', draai: -0.8, fase: (1330 - rx) / (380 * (520 / 430) * rs), kop: { look: -0.9, trek: 0.5 } } : kom <= 0 ? { draai: 0.6, l: [-60, -560], r: [120, -560], kop: { look: sl(t, [[0, 0.9], [1.9, 0.9], [2.05, -0.9, 'snel']]), brow: 0.2 } } : { draai: -0.5, l: mix([-110, -500], rw(690, 545), pak), r: mix([60, -560], rw(740, 590), pak), handL: 'open', handR: 'open', kop: { look: -0.9, lookY: 0.4, trek: pak, mond: 0.5 * pak } }), { x: rx, y: 985, s: rs });
  const wereld = d.achter + (over <= 0.35 ? knip('kraamA', 170, 170, 290, 402, mand) : '') + ra + g(sec, { x: X, y: Y, s }) + (over > 0.35 ? mand : '') + touw;
  return cam(wereld, sl(t, [[0, 1.02], [2.4, 1.06], [3.05, 1.62], [3.95, 1.68], [4.4, 1.36], [5.05, 1.4]]), sl(t, [[0, 960], [2.4, 930], [3.05, 480], [3.95, 470], [4.4, 620]]), sl(t, [[0, 540], [2.4, 540], [3.05, 440], [3.95, 455], [4.4, 462]]), stoot(t, M.vang, 5));
}
// Uit de kast gefilmd: drie schone plekken in het stof, en daar horen ze
const SX = (i) => 640 + i * 330;
function kast(t) {
  const close = t >= M.blad, dicht = easeIn(prog(t, M.dicht, M.ontbijt - 0.06));
  const d = D2.decorKast({ licht: 'nacht', open: 1 - dicht });
  const st = M.zet.map((a, i) => { const k = easeOut(prog(t, a - 0.55, a - 0.08)), neer = easeIn(prog(t, a - 0.1, a)); return { x: lerp(1420, SX(i), k), y: lerp(880, 950, k) + 60 * neer - 40 * bult(t, a - 0.55, a - 0.1), r: lerp(14, 0, k), k }; });
  const n = M.zet.filter((a) => t >= a).length, act = M.zet.findIndex((a) => t < a + 0.16);
  const rs = 1.05, ry = 1400, rx = close ? 960 : sl(t, [[5.05, 1090], [5.55, 770], [5.95, 780], [6.4, 1000], [6.7, 1010], [7.1, 1130]]), w = plek(rx, ry, rs);
  let arm = {};
  if (!close && act >= 0) { const b = st[act], top = w(b.x - 20, b.y - 318); arm = act === 0 && b.k > 0.3 ? { l: top, handL: 'greep', r: [130, -520] } : { r: top, handR: 'greep', l: [-130, -500] }; }
  // het blaadje op zijn mouw: zien, wenkbrauw, één veeg
  const ziet = sl(t, [[7.72, 0], [7.84, 1, 'snel']]), veeg = prog(t, M.veeg, M.veeg + 0.16), til = smooth(prog(t, M.veeg - 0.3, M.veeg)) * (1 - smooth(prog(t, 8.55, 8.8))), mouw = [-114, -785], na = t > 8.5;
  const a = close ? { draai: -0.2, l: [-168, -520], r: mix([150, -520], [mouw[0] + 20 - 70 * veeg, mouw[1] + 30 + 36 * veeg], til), handR: til > 0.1 ? 'plat' : 'rust', voorR: true, kr: -5 * ziet, kop: { look: na ? 0 : -0.9 * ziet, lookY: na ? 0 : ziet, trek: ziet, mond: na ? 0.7 : -0.2, blink: T.knipper(t, 8.6) } } : { draai: lerp(-0.3, 0.3, clamp((rx - 760) / 370)), ...arm, kop: { look: act >= 0 ? clamp((st[act].x - rx) / 300, -0.9, 0.9) : 0, lookY: 1, brow: 0.2, mond: 0.2 * n } };
  const bx = rx + mouw[0] * rs, by = ry + mouw[1] * rs, v = prog(t, M.veeg + 0.06, M.veeg + 0.75), los = close ? g(V.kransblad(), { x: bx - 20 - 230 * easeOut(v) + Math.sin(v * 9) * 20, y: by + 30 - 60 * Math.sin(clamp(v * 2) * Math.PI) + v * v * 330, s: 1.15, r: -24 + v * 260 }) : '';
  // de secretaris geeft aan
  const sec = g(P.secretaris({ draai: -0.6, l: [-150, -560], r: [150, -560], handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { look: -0.8, lookY: 0.5, mond: 0.5, blink: T.knipper(t, 6.1, 7.9) } }) + g(V.mand({ boeken: 3 - M.zet.filter((z) => t > z - 0.55).length }), { y: -440, s: 1.15 }), { x: 1500, y: 1330, s: 1.12 });
  const boeken = st.map((b, i) => (t > M.zet[i] - 0.55 ? g(V.boek({ stand: 'voor', nr: i + 1 }), { x: b.x, y: b.y, s: 1.5, r: b.r }) : '')).join('');
  const stof = M.zet.map((z, i) => { const k = prog(t, z, z + 0.6), W = (r) => g(V.stofwolk(k, { richting: r, zaad: i + 2 }), { x: SX(i) + (r ? -120 : 120), y: 1005, s: 0.34 }); return k > 0 && k < 1 ? W(0) + W(180) : ''; }).join('');
  const wereld = d.achter + sec + g(ram(t, a), { x: rx, y: ry, s: rs }) + los + d.deuren + d.kader + boeken + stof;
  if (!close) return cam(wereld, sl(t, [[M.kast, 0.84], [7.3, 0.9]]), sl(t, [[M.kast, 960], [7.3, 1000]]), sl(t, [[M.kast, 585], [7.3, 600]]), stoot(t, M.zet[2], 4));
  return cam(wereld, sl(t, [[M.blad, 1.34], [8.55, 1.42], [M.ontbijt, 1.0]]), sl(t, [[M.blad, 850], [8.55, 850], [M.ontbijt, 960]]), sl(t, [[M.blad, 480], [8.55, 480], [M.ontbijt, 520]]));
}

// ==================== Scène 70: ontbijt voor vijftig ====================
const CAFE = (t) => D2.decorL({ t, dekking: false });
function ruggen(t) { // de camera rijdt langs brede ruggen en piepkleine eitjes
  const d = CAFE(t), cx = lerp(560, 1420, smooth(prog(t, M.ontbijt - 0.3, M.bank + 0.3)));
  const baas = g(Q.cafebaas({ adem: Math.sin(t * 2), l: [-150, -420], r: [150, -420], handL: 'plat', handR: 'plat', draai: clamp((cx - 900) / 600, -0.6, 0.6), ky: 6 * bult(t, 10.2, 10.6), kop: { look: clamp((cx - 860) / 260, -0.9, 0.9), wide: 0.7, brow: -0.9, mond: -0.6, blink: T.knipper(t, 10.25, 11.3) } }), { x: 860, y: 860, s: 0.62 });
  const eten = Array.from({ length: 14 }, (_, i) => g(D2.couvert(), { x: -130 + i * 190, y: 786 })).join('');
  const rij = Array.from({ length: 9 }, (_, i) => { const u = (t * 1.15 + i * 0.37) % 1, hap = Math.sin(u * Math.PI) ** 2; return g(Q.zwareRug(i, { hap, kr: Math.sin(t * 1.3 + i * 2) * 4 }), { x: -250 + i * 380, y: 1150, s: 0.74 }); }).join('');
  return cam(d.achter + baas + d.toonbank + d.tafel + eten + rij, sl(t, [[M.ontbijt, 1.22], [M.bank, 1.3]]), cx, 585);
}
const DOPJE = p([[-16, 0], [-6, -10], [-7, -18], [-18, -28], [18, -28], [7, -18], [6, -10], [16, 0]], '#e8f0f0', 5);
const ETERS = [[0, 420], [3, 790], [4, 1160], [1, 1530]];
function bank(t) { // van voren: reuzenhanden, theelepeltjes. En eentje die het anders aanpakt
  const d = CAFE(t), s = 0.86, Y = 1250, zak = easeIn(prog(t, M.onder - 0.22, M.onder + 0.05)), kijkt = t > 13.35 && t < 13.95;
  let achter = '', voor = '';
  ETERS.forEach(([i, X], n) => {
    const A = Q.MAAT[BOUW[i]], w = plek(X, Y, s), eet = n === 2, a = M.tik[n % 3], tk = eet ? 0 : bult(t, a - 0.1, a + 0.1) + bult(t, a + 0.55, a + 0.75) + bult(t, 14.2 + n * 0.16, 14.4 + n * 0.16);
    const op = eet ? sl(t, [[12.45, 0], [12.85, 1, 'snel'], [M.slik, 1], [M.slik + 0.25, 0]]) : 0, kauw = eet && t > M.slik && t < 14.6 ? Math.abs(Math.sin((t - M.slik) * 9)) : 0;
    const ei = [lerp(X - 20, X, op), lerp(748, Y + (A.sy - 40) * s - 6, op)];
    const q = eet ? { l: w(ei[0] - 34, ei[1] + 4), handL: 'greep', voorL: true, r: w(X + 150, 762), handR: 'plat' } : { r: w(X + 34, 722 - 26 * (1 - tk)), handR: 'greep', vastR: g(Q.lepel(), { r: -58 + 20 * tk, s: 0.9 }), voorR: true, l: w(X - 130, 764), handL: 'plat' };
    achter += g(Q.zwaargewicht(i, { ...q, adem: Math.sin(t * 2 + n), kr: eet ? 0 : 5 * (n % 2 ? 1 : -1), ky: (eet ? 6 * (1 - op) : 14) + 5 * kauw, kop: { lookY: eet ? (op > 0.3 || t > M.slik ? 0 : 1) : kijkt ? 0 : 1, look: !eet && kijkt ? (X < 1160 ? 0.9 : -0.9) : 0, open: eet && t > 12.78 && t < M.slik + 0.06 ? 0.95 : kauw * 0.35, mond: eet && t > 13.5 ? 0.6 : -0.3, wide: eet ? 0 : bult(t, 13.35, 13.95) * 0.6, blink: T.knipper(t, 12.1 + n * 0.3, 14.3 + n * 0.2) } }), { x: X, y: Y, s });
    voor += g(D2.couvert({ ei: false }), { x: eet ? X - 20 : X, y: 786, s: 1.1 }) + (eet ? g(t < M.slik ? D2.eierdop() : DOPJE, { x: ei[0], y: ei[1] + 38 - 8 * op, s: 1.1 }) : g(D2.eierdop({ open: t > a + 0.65 }), { x: X, y: 786, s: 1.1 }));
  });
  return cam(d.achter + d.toonbank + achter + d.tafel + voor, sl(t, [[M.bank, 1.28], [M.slik, 1.42], [M.hemd - 0.1, 1.42], [14.5, 1.3]]), sl(t, [[M.bank, 850], [M.slik, 1090], [M.hemd - 0.1, 1110], [M.onder, 800]]), sl(t, [[M.bank, 560], [M.slik, 520]]) + zak * 420);
}
const SOORT = ['laars', 'bloot', 'laars', 'bloot', 'laars', 'schoen', 'eenpijp', 'laars', 'bloot'], BKL = ['bruin', 'grijs', 'zwart', 'grijs', 'bruin', 'grijs', 'blauw', 'zwart', 'bruin'];
function onder(t) { // laarzen, blote voeten, laarzen, en één broek met één pijp
  const x = sl(t, [[M.onder - 0.1, 60], [M.pijp, 1230], [M.tel, 1290]]), d = D2.decorLonder({ x });
  const ben = SOORT.map((soort, i) => g(V2.benen({ soort, kleur: BKL[i], wiebel: Math.sin(t * 5 + i) * 0.8 }), { x: 330 + i * 300 - x, y: 900 - (i % 3 === 0 ? 10 * Math.max(0, Math.sin(t * 9 + i)) : 0), s: 1.95, r: soort === 'eenpijp' ? 1.5 * Math.sin(t * 16) * bult(t, 16.9, 17.5) : soort === 'bloot' ? Math.sin(t * 11 + i) : 0 })).join('');
  // er valt een lepel, en een laars heeft hem al
  const val = prog(t, M.lepel, M.lepel + 0.3), stap = prog(t, M.laars - 0.25, M.laars), sleep = smooth(prog(t, M.laars + 0.2, M.laars + 0.6)) * 70, lx = 1980 + sleep - x;
  const lepel = t > M.lepel ? g(Q.lepel(), { x: lx, y: lerp(160, 905, val * val) - 50 * bult(t, M.lepel + 0.3, M.lepel + 0.46), r: 90 + 300 * (1 - val), s: 1.25 }) : '';
  const laars = t > M.laars - 0.25 ? g(p([[-60, -900], [-60, -240], [60, -240], [60, -900]], '#3a3a4e', 9) + p([[-54, 0], [-54, -260], [56, -260], [52, -80], [132, -40], [144, 0]], '#3a2a30', 9) + f([[8, -254], [50, -254], [46, -76], [124, -36], [136, -6], [8, -6]], '#1c1420') + line([[-54, -210], [56, -210]], 11, '#8a6a4a'), { x: lx - 20 + 90 * (1 - stap), y: 912 - 340 * (1 - easeIn(stap)) }) : '';
  return cam(d.achter + ben + lepel + laars + d.laken, sl(t, [[M.onder, 1.02], [M.pijp, 1.05], [M.lepel, 1.12], [M.tel, 1.18]]), sl(t, [[M.onder, 960], [M.pijp, 960], [M.lepel + 0.2, 930]]), lerp(200, 600, easeOut(prog(t, M.onder - 0.05, M.onder + 0.35))), stoot(t, M.laars, 5));
}
function telt(t) { // hij telt, kijkt op, en telt opnieuw
  const d = CAFE(t), X = 900, Y = 1035, s = 0.98, w = plek(X, Y, s), op = t > M.kijk && t < M.opnieuw, N = 7;
  const [t0, per] = t < M.kijk ? [M.tel + 0.1, 0.16] : [M.opnieuw, 0.1], i = clamp(Math.floor((t - t0) / per), 0, N - 1), LX = (q) => 690 + q * 76;
  const tip = op ? [X + 190, 440] : [LX(i) + 22, 486 - 24 * Math.abs(Math.cos(((t - t0) / per) * Math.PI))];
  const houding = { adem: Math.sin(t * 2), l: w(X - 210, 520), handL: 'plat', voorL: true, r: w(...tip), handR: op ? 'open' : 'wijs', voorR: true, kr: op ? 0 : 5, ky: op ? -8 : 8, kop: { look: op ? sl(t, [[M.kijk, -0.9], [20.5, 0.9, 'snel']]) : clamp((LX(i) - X) / 240, -0.9, 0.9), lookY: op ? 0 : 1, brow: op ? 0.9 : 0.1, liftL: op ? 1 : 0, mond: op ? -0.9 : -0.2, open: op ? 0 : 0.2 * (i % 2), blink: T.knipper(t, M.kijk - 0.05) } };
  const lepels = Array.from({ length: N }, (_, q) => g(Q.lepel(), { x: LX(q), y: 536, s: 0.78, r: naveer(t - t0 - q * per, 9, 9, 30) })).join('');
  const doos = p([[640, 548], [1200, 548], [1188, 580], [652, 580]], '#6d3a5a', 7) + f([[960, 552], [1194, 552], [1184, 576], [960, 576]], '#3f1f38');
  // de ruggen vooraan weten van niets.
  const schuld = sl(t, [[20.45, 0], [20.6, 1, 'snel']]), fluit = Math.sin(t * 3) * 3, rug = (i, x, o) => g(Q.zwareRug(i, o), { x, y: 1290, s: 1.02 });
  const voor = rug(0, 330, { kr: -8 * schuld + fluit }) + rug(4, 1510, { kr: 9 * schuld - fluit, hap: 0.2 * schuld });
  return cam(d.achter + knip('kbaas', 300, -300, 1300, 1000, g(Q.cafebaas(houding), { x: X, y: Y, s })) + d.toonbank + doos + lepels + voor, sl(t, [[M.tel, 1.34], [M.kijk, 1.44], [M.kijk + 0.2, 1.12, 'snel'], [M.opnieuw, 1.12], [M.opnieuw + 0.25, 1.24], [M.mars, 1.3]]), sl(t, [[M.tel, 920], [M.kijk, 930], [M.kijk + 0.2, 980, 'snel'], [M.opnieuw, 980], [M.mars, 940]]), sl(t, [[M.tel, 430], [M.kijk, 425], [M.kijk + 0.2, 560, 'snel'], [M.opnieuw, 560], [M.mars, 500]]));
}

// ==================== Scène 71: de stemmen van de aandeelhouders ====================
const SRT = ['dame', 'dominee', 'burgemeester', 'weduwe', 'heer', 'dame'];
// Borstzak met een deftig briefje dat eruit steekt
const borstzak = (i, wip = 0, s = 0.42) => (q, Th) => g(Q.volmacht({ soort: SRT[i % 6] }), { x: 62, y: -Th + 92 - wip, s, r: 7 }) + p([[22, -Th + 112], [102, -Th + 112], [98, -Th + 190], [26, -Th + 190]], '#8a7a60', 5) + line([[24, -Th + 128], [100, -Th + 128]], 4, '#5a4c3a');
const loper = (t, i, v, s, ph, o = {}) => Q.zwaargewicht(i, { houding: 'loop', draai: 0.8, fase: (v * t) / (380 * s * (Q.MAAT[BOUW[i % 6]].H / 430)) + ph, ...o, kop: { look: 0.7, brow: 0.6, blink: T.knippert(t, i * 3 + 1), ...o.kop } });
const LOOPV = 400;
function mars(t) { // vijftig man, geen twee in de pas
  const u = t - M.mars, d = D2.decorStraat({ moment: 'ochtend', x: -1000 + LOOPV * u, t });
  const volk = [[905, 0.44, 9, 0.6], [945, 0.54, 8, 0.2], [1005, 0.68, 7, 0]].map(([y, s, n, ph], r) => Array.from({ length: n }, (_, j) => { const i = (j * 2 + r * 3 + (j > 2 ? 1 : 0)) % 6, st = 2200 / n; return g(loper(t, i, LOOPV + 90, s, ph + j * 0.31, { extra: borstzak(i + j, 7 * Math.abs(Math.sin(t * 6 + j))) }), { x: -330 + j * st + r * 50 + 90 * u, y: y - 5 * Math.abs(Math.sin(t * 6 + j)), s }); }).join('')).join('');
  return cam(d.achter + volk + d.voor, sl(t, [[M.mars, 1.06], [M.zak, 1.2]]), sl(t, [[M.mars, 940], [M.zak, 1010]]), sl(t, [[M.mars, 560], [M.zak, 620]]));
}
function zakken(t) { // vlak langs de borstzakken, met de hoofdjes die meewippen
  const u = t - M.zak, d = D2.decorStraat({ moment: 'ochtend', x: -200 + LOOPV * u, t }), I = [4, 0, 2, 5, 1], s = 0.92;
  const volk = I.map((i, j) => { const wip = Math.abs(Math.sin(t * 6 + j * 1.1)); return g(loper(t, i, LOOPV, s, j * 0.27, { extra: borstzak([0, 1, 2, 0, 4][j], 16 * wip, 0.62) }), { x: 1690 - j * 430 + 190 * u, y: 1230 - 9 * wip, s }); }).reverse().join('');
  return cam(d.achter + volk, 1.24, sl(t, [[M.zak, 1250], [M.stop, 860]]), 560);
}
const TRIO = [[2, 470, 'dominee', 1], [0, 960, 'dame', 0], [4, 1450, 'burgemeester', 2]];
function trio(t) { // voor de deur komen de aandeelhouders tevoorschijn
  const d = D2.decorStraat({ moment: 'ochtend', x: 0, t }), s = 0.9, Y = 1190, close = t >= M.stem;
  const volk = TRIO.map(([i, X, soort, b], n) => {
    const mid = n === 1, zij = mid && close, a = M.trek[b], k = backOut(prog(t, a - 0.2, a + 0.12)), A = Q.MAAT[BOUW[i]], h = mix([62, A.sy + 130], [A.sx + 74, A.sy - 110], k);
    const praat = t > M.praat && t < 28.6 && (mid || t > 28.05) ? Math.abs(Math.sin((t - M.praat) * 7.5)) : 0, groet = mid ? clamp(backOut(prog(t, M.stem + 0.05, M.stem + 0.3))) : 0;
    const kaart = g(Q.volmacht({ soort, hand: groet, kop: { open: praat * 0.9, mond: 0.4, blink: T.knipper(t, 26.8 + n * 0.1, 27.35, 28.75), look: mid && t > 28.55 ? -0.9 : 0 } }), { y: -112 - 50 * clamp(k), s: lerp(0.5, 0.98, clamp(k)), r: 4 * Math.sin(t * 2 + n) });
    return g(Q.zwaargewicht(i, { adem: Math.sin(t * 2 + n), r: h, handR: 'greep', vastR: kaart, voorR: true, ky: naveer(t - M.stop, 8, 5, 18), kr: zij ? 4 : 0, kop: { look: zij && t > 28.55 ? 0.9 : 0, open: praat * 0.75, mond: 0.1, liftL: zij ? 1 : 0, liftR: zij ? 1 : 0, brow: zij ? -0.6 : 0.6, blink: T.knipper(t, 25.7, 26.6 + n * 0.12, 27.4, 28.6) } }), { x: X, y: Y, s });
  }).join('');
  const achter = [[5, 220], [1, 715], [3, 1205], [5, 1700]].map(([i, x], j) => g(Q.zwaargewicht(i, { adem: Math.sin(t * 2 + j), extra: borstzak(j + 1), kop: { blink: T.knippert(t, j + 4) } }), { x, y: 1010, s: 0.66 })).join('');
  return close ? cam(d.achter + achter + volk, sl(t, [[M.stem, 1.72], [M.kamer, 1.86]]), 1060, 440) : cam(d.achter + achter + volk, sl(t, [[M.stop, 1.04], [M.stem, 1.12]]), 985, sl(t, [[M.stop, 600], [M.stem, 585]]));
}

// ==================== Scène 72: nog minuten ====================
const KAMER = (o = {}) => D.decorA({ boeken: 3, hoed: true, klok: [11, 43], ...o });
const publiek = (t, L, o = {}) => L.map(([soort, i, x, y, s, look = 0.7], n) => { const q = { adem: Math.sin(t * 2 + n), draai: 0.3 * Math.sign(look), ky: o.stil ? 0 : 3 * Math.sin(t * 1.3 + n * 2), kop: { look, blink: T.knippert(t, n * 2 + 1) } }; return g(soort === 'adv' ? Q.erieAdvocaat(i, { nummer: true, ...q }) : soort === 'groen' ? Q.bestuurslid('groen', i, q) : Q.zwaargewicht(i, { ...q, extra: borstzak(n) }), { x, y, s }); }).join('');
const VOL = [['groen', 1, 120, 905, 0.6], ['zwaar', 4, 300, 905, 0.6], ['adv', 1, 470, 900, 0.6], ['zwaar', 1, 1010, 905, 0.6, -0.7], ['adv', 2, 1190, 900, 0.6, -0.7], ['zwaar', 2, 1380, 910, 0.62, -0.7], ['groen', 0, 1560, 900, 0.6, -0.7], ['zwaar', 0, 1740, 915, 0.63, -0.7]];
function kamer(t) { // de kamer is vol, en één man kijkt alleen naar zijn horloge
  const d = KAMER(), u = (t - M.kamer) * 2, tik = naveer((u % 1) / 2, 3, 8, 30), op = t > 30.1 && t < 30.5;
  const sh = g(Q.shearman({ adem: Math.sin(t * 2), draai: 0.3, l: [-110, -520], handL: 'greep', vastL: g(Q.regelboek(), { y: -38 }), r: [120, -690 - tik], handR: 'greep', voorR: true, vastR: g(Q.zakhorloge({ uur: 11, min: 43, sec: Math.floor(u) * 6 + 90 }), { y: -62, s: 1.35 }), kop: { look: op ? -0.8 : 0.8, lookY: op ? 0 : 0.7, mond: 0.5, liftR: 1, blink: T.knipper(t, 29.5, 30.05) } }), { x: 750, y: 1000, s: 0.8 });
  return cam(d.achter + publiek(t, VOL) + sh, sl(t, [[M.kamer, 1.0], [30.1, 1.1], [M.horloge, 1.42]]), sl(t, [[M.kamer, 960], [30.1, 920], [M.horloge, 830]]), sl(t, [[M.kamer, 540], [30.1, 520], [M.horloge, 440]]));
}
function horloge(t) { // 11:43
  const d = KAMER(), u = (t - M.kamer) * 2, sec = 84 + (Math.floor(u) + backOut(prog(u % 1, 0, 0.2))) * 6, X = 980, Y = 440;
  const w = g(d.achter + publiek(t, VOL.slice(3), { stil: true }), { x: -960, y: -330, s: 1.6 }) + rect(-400, -300, 2800, 1700, '#14101c', 0.5);
  return cam(w + g(mouwarm({ van: 62, hand: 'open' }), { x: X + 30, y: Y + 158, s: 2.1 }) + g(V2.zakhorloge({ uur: 11, minuut: 43, sec, ketting: false }), { x: X, y: Y, s: 1.9, r: 1.5 * Math.sin(t * 2) }), sl(t, [[M.horloge, 1.0], [M.bureau, 1.12]]), 960, 500);
}
const BX = 860, BY = 1290, BS = 0.9;
const BUREAU = [['adv', 0, 250, 880, 0.58], ['zwaar', 2, 430, 890, 0.6], ['adv', 3, 1210, 880, 0.58, -0.8], ['zwaar', 0, 1410, 890, 0.6, -0.8], ['adv', 4, 1590, 885, 0.58, -0.8], ['zwaar', 4, 1770, 895, 0.61, -0.8]];
function bureau(t, klok = [11, 43], { stil = false, draai = 0, kr = 0, voor = '', ...kop } = {}) { // zijn eigen kantoor, zijn eigen stoel
  const d = KAMER({ klok }), w = plek(BX, BY, BS), duim = stil ? 0 : 3 * Math.sin(t * 7);
  const a = { adem: Math.sin(t * 2), draai, kr, l: w(BX - 24, 742 + duim), r: w(BX + 26, 738 - duim), handL: 'greep', handR: 'greep', kop: { grijs: GRIJS, mond: -0.1, blink: T.knipper(t, 32.5, 34.4), ...kop } };
  const spul = d.meubel + g(V.stapel(150, { b: 200, zaad: 5 }), { x: 1270, y: 792 }) + g(V2.inktpot(), { x: 655, y: 792, s: 0.85 });
  return d.achter + publiek(t, BUREAU, { stil }) + P.aanTafel(Q.ramseyX, a, { x: BX, y: BY, s: BS }, spul, 774) + voor;
}
function wacht(t) {
  const op = sl(t, [[33.4, 0], [33.55, 1, 'snel'], [34.5, 1], [34.65, 0, 'snel']]);
  return cam(bureau(t, [11, 43], { look: op * 0.9, kr: -4 * op, trek: op, draai: 0.25 * op }), sl(t, [[M.bureau, 1.02], [33.3, 1.1], [33.75, 1.24], [M.klok, 1.34]]), sl(t, [[M.bureau, 960], [33.3, 940], [33.75, 1060], [34.5, 1060], [M.klok, 890]]), sl(t, [[M.bureau, 540], [33.75, 455], [M.klok, 450]]));
}
const TIK2 = 37.0, MIN = (t) => 43 + sl(t, [[M.spring - 0.04, 0], [M.spring, 1, 'snel']]) + 0.5 * sl(t, [[TIK2, 0], [TIK2 + 0.06, 1, 'snel']]);
const klokje = (t) => { const k2 = t > M.klok2, t0 = k2 ? TIK2 : M.spring; return cam(KAMER({ klok: [11, MIN(t) + naveer(t - t0, 0.5, 9, 40)] }).achter, k2 ? 4 : sl(t, [[M.klok, 3.2], [M.hoed, 3.4]]), 1362, 190, stoot(t, t0, 5)); };
const hoedje = (t) => cam(KAMER({ klok: [11, 44] }).achter, sl(t, [[M.hoed, 2.6], [M.zweet, 2.85]]), 1380, 385);
function zweet(t) { // één druppel heeft haast
  const k = prog(t, M.zweet + 0.02, M.klok2 + 0.05), y = lerp(BY - 1128 * BS, BY - 930 * BS, 0.15 * k + 0.85 * k * k);
  return cam(bureau(t, [11, 44], { stil: true, blink: 0, voor: g(V2.zweet(), { x: BX + 56 + 2 * Math.sin(k * 9), y, s: 0.62 }) }), 2.75, BX + 24, BY - 1030 * BS);
}
function hand(t) { // zijn arm ligt klaar. Iets komt van achteren
  const kom = smooth(prog(t, M.hand + 0.1, M.zweef)), blik = sl(t, [[39.15, 0], [39.3, 1, 'snel']]), X = lerp(1650, 1120, kom), Y = lerp(500, 572, kom) + 4 * Math.sin(t * 5) * (1 - kom);
  const arm = g(P.losseArm({ wie: 'secretaris', van: 20, knik: -1, hand: 'open' }), { x: X, y: Y, s: 1.3 });
  return cam(bureau(t, [11, 44], { stil: t > M.zweef - 0.15, look: blik * 0.95, trek: blik, mond: -0.1 - 0.4 * blik, wide: 0.5 * bult(t, 39.15, 39.5), blink: T.knipper(t, 37.9, 39.1), voor: arm }), sl(t, [[M.hand, 1.5], [M.zweef, 1.95], [DUUR, 2.05]]), sl(t, [[M.hand, 930], [M.zweef, 965]]), sl(t, [[M.hand, 445], [M.zweef, 445]]));
}

const SHOTS = [[M.kast, raam], [M.ontbijt, kast], [M.bank, ruggen], [M.onder, bank], [M.tel, onder], [M.mars, telt], [M.zak, mars], [M.stop, zakken], [M.kamer, trio], [M.horloge, kamer], [M.bureau, horloge], [M.klok, wacht], [M.hoed, klokje], [M.zweet, hoedje], [M.klok2, zweet], [M.hand, klokje], [Infinity, hand]];
export const SNEDEN = [...SHOTS.map(([a]) => a).slice(0, -1), M.blad, M.stem].sort((a, b) => a - b);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 19, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
