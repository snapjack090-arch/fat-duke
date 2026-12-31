// Hoofdstuk 7: Old books. Een lege kamer, een appel zonder lint, een naam die wél echt is,
// een jas vol bibliotheekboeken, dezelfde vraag als in hoofdstuk 5, en een boek dat het laatste woord heeft.
import fs from 'node:fs';
import { g, p, f, o, line, ell, rect, kader, lerp, prog, clamp, smooth, easeIn, easeOut, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';
import { VRAAG, vraagCamera, vraagKop } from './h5.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[6];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
// Regel 87 staat al groot in beeld, net als regel 62 in hoofdstuk 5
const REGELS = H.regels.filter((r) => r.nr !== 87), sl = T.sleutels;

// ---------- Momenten waar beeld en geluid allebei op lopen ----------
export const M = {
  binnen: [1.7, 4.25], weg: [3.1, 3.85, 4.6], kaart: 4.72, pak: 4.75, trek: [5.4, 5.72], los: 5.95, gooi: 6.3, vang: 6.98, land: 7.3, af: 7.75,
  zoom: 7.85, stad: 11.2, naam: 12.5, glas: 13.5, knik: [15.1, 15.55], cel: 16.35, open: [16.75, 17.62], stap: [17.75, 18.55],
  bieb: 19.2, drie: 20.55, vier: 21.3, hand: 24.68, winkel: 25.25, deur: [25.5, 26.05], recht: 28.3, om: 28.95, weer: 29.65, dicht: 30.5, leg: 31.35,
  t0: STEM[10], snede: STEM[10] + VRAAG.snede, slot: STEM[10] + VRAAG.tekst[1], hang: 38.0, blik: 39.3, klap: 40.84, zwart: 41.0,
};

// ---------- Scène 23: de lege kamer ----------
const NS = 0.8, NY = 912, NX = 690, STAPN = P.STAP * (214 / 430) * NS;
const loopIn = [-130, NX], faseIn = (loopIn[1] - loopIn[0]) / STAPN;
export const STAPPEN23 = [...Array.from({ length: Math.floor(faseIn * 2) }, (_, i) => M.binnen[0] + (i * 0.5 * (M.binnen[1] - M.binnen[0])) / faseIn), ...Array.from({ length: 7 }, (_, i) => M.af + 0.05 + i * 0.2)];
const RAAM = { x: 1212.5, y: 128, s: 0.31 }; // zo staat het stadsgezicht achter het glas
const RUIT = [[1137, 597], [1137, 248], [1174, 151], [1242, 93], [1338, 93], [1406, 151], [1443, 248], [1443, 597]];
function kamer(t, uitzicht = '') {
  const d = D.decorC({ leeg: true });
  let s = d.achter + uitzicht;
  // drie namen, drie lege plekken. Ze zijn gewoon weg; hoe ze zijn vernietigd weet niemand
  s += [['ALEXANDER', 495, 500, 5], ['MAGDALENE', 1000, 520, 6], ['CLEOPATRA', 700, 292, 7]].map(([naam, x, y, z], i) => {
    const u = prog(t, M.weg[i], M.weg[i] + 0.16);
    return u >= 1 ? '' : g(V.brief({ naam, zaad: z }) + ell(0, -100, 8, 8, V.ROOD, 4), { x, y, s: 0.86 * (1 + 0.12 * Math.sin(u * Math.PI)), sx: 1 - easeIn(u), r: i % 2 ? 3 : -3 });
  }).join('');
  const in1 = prog(t, ...M.binnen), af = Math.max(0, t - M.af), loopt = (in1 > 0 && in1 < 1) || af > 0;
  const x = lerp(...loopIn, in1) - af * 400, fase = in1 < 1 ? in1 * faseIn : (af * 400) / STAPN;
  const hurk = sl(t, [[4.28, 184], [M.pak - 0.08, 28, 'snel'], [M.pak + 0.05, 28], [M.pak + 0.32, 184]]), laag = hurk < 183;
  const heeft = t >= M.pak, vliegt = t >= M.gooi && t < M.vang, lint = t < M.trek[1];
  const rust = [128, -330];
  const r = !heeft && !laag ? undefined : sl(t, [[4.28, [110, -210]], [M.pak - 0.08, [112, -48], 'snel'], [M.pak + 0.05, [112, -48]], [M.pak + 0.34, rust], [M.gooi - 0.16, rust], [M.gooi - 0.05, [128, -292]], [M.gooi + 0.04, [128, -392], 'snel'], [M.vang - 0.1, [128, -350]], [M.vang + 0.06, [128, -300], 'snel'], [M.vang + 0.3, rust]]);
  const l = t > 5.1 && t < 6.5 ? sl(t, [[5.1, [-96, -210]], [M.trek[0], [84, -330], 'snel'], [M.trek[0] + 0.12, [84, -330]], [M.trek[1], [-130, -400], 'veer'], [M.los, [-130, -392]], [6.45, [-96, -212]]]) : undefined;
  const N = {
    ...(laag ? { houding: 'zit', zitH: hurk } : loopt ? { houding: 'loop', fase } : {}), draai: af > 0 ? -0.8 : in1 < 1 ? 0.8 : sl(t, [[4.25, 0.6], [5.0, 0.2]]), r, handR: vliegt ? 'open' : heeft ? 'greep' : laag ? 'open' : 'rust', vastR: heeft && !vliegt ? V.appel({ lint }) : '',
    l, handL: l ? (t < M.los ? 'greep' : 'open') : 'rust', vastL: t >= M.trek[1] - 0.22 && t < M.los ? g(V.lint(t * 20), { r: 80, y: 34, s: 0.62 }) : '',
    leun: sl(t, [[4.28, 0], [M.pak - 0.08, 14, 'snel'], [M.pak + 0.05, 14], [M.pak + 0.34, 0]]),
    kr: sl(t, [[5.0, 0], [5.3, 5], [5.8, 5], [6.2, 0], [M.gooi + 0.2, -9], [M.vang - 0.1, -6], [M.vang + 0.1, 3, 'snel'], [M.land, 0], [M.land + 0.06, 8, 'snel'], [M.land + 0.32, 0]]),
    kop: { look: af > 0 ? -0.9 : sl(t, [[4.2, 0.6], [5.2, 0.5], [6.0, 0.4], [M.land, 0.3], [M.land + 0.14, 0, 'snel']]), lookY: t > 4.1 && t < 6 ? 1 : vliegt ? 0 : 0.15, wide: vliegt ? 0.35 : 0, mond: t > M.los && t < M.land ? 1 : 0, brow: t > M.land ? 0.4 : 0, blink: T.knipper(t, 3.3, 5.0, M.land + 0.02, M.land + 0.24) },
  };
  if (!heeft) s += g(V.appel({ lint: true }), { x: 780, y: NY - 36, s: NS });
  if (t > M.los) { const u = prog(t, M.los, M.los + 0.6); s += g(V.lint(u < 1 ? t * 12 : 1), { x: NX - 104 - 30 * Math.sin(u * 5), y: lerp(NY - 392 * NS, NY - 6, u ** 1.5), s: 0.5, r: lerp(80, 0, u) }); }
  s += g(P.newton(N), { x, y: NY, s: NS });
  if (vliegt) { const u = prog(t, M.gooi, M.vang); s += g(V.appel(), { x: NX + 132 * NS, y: NY - 360 * NS - 4 * 270 * u * (1 - u), r: 300 * u, s: NS }); }
  // het laatste prijskaartje: ook dat houdt zich aan de zwaartekracht
  const k = prog(t, M.kaart, M.land), op = t >= M.land;
  s += g(V.prijskaartje({ touw: 26, zwaai: op ? 24 * Math.exp(-(t - M.land) * 2) * Math.cos((t - M.land) * 10) + (af > 0 ? 8 * Math.sin(t * 15) : 0) : 34 * Math.sin(k * 15) * Math.min(1, k * 5) }), op ? { x: x + 104, y: NY - 548 * NS - 2 + (af > 0 ? 4 * Math.sin(t * 26) : 0), s: 0.72 } : { x: lerp(720, x + 104, k) + 105 * Math.sin(k * 15) * Math.sin(k * Math.PI) + 70 * Math.sin(k * Math.PI), y: lerp(250, NY - 548 * NS - 2, k), s: 0.72 });
  return s;
}

// ---------- Scène 24: door het raam naar de toren ----------
const naamY = 620 + 195 * 0.76, GROOT = 3.1 / 0.76;
function toren(t) {
  // S: schaal van het stadsgezicht in beeld; de kamer schaalt mee tot de lijst van het raam uit beeld is
  const S = Math.exp(sl(t, [[M.zoom, Math.log(RAAM.s)], [9.7, Math.log(0.98)], [10.35, Math.log(1.06)], [M.naam, Math.log(GROOT)]])) * lerp(1, 1.03, prog(t, M.naam, M.cel));
  const naar = sl(t, [[M.zoom, [RAAM.x, RAAM.y + naamY * RAAM.s]], [9.7, [960, 745]], [10.35, [960, 745]], [M.naam, [960, 480]]]);
  const z = S / RAAM.s;
  if (z > 13.1) { // de ruit is nu groter dan het beeld
    const stad = T.camera(D.eiffel({ t }), { z: S, cx: 960, cy: naamY, naarX: naar[0], naarY: naar[1] });
    return stad + glas(t);
  }
  const op = smooth(prog(t, M.zoom - 0.5, M.zoom + 0.35));
  const uitzicht = op > 0 ? `<clipPath id="ruit"><polygon points="${RUIT.map((q) => q.join(',')).join(' ')}"/></clipPath><g clip-path="url(#ruit)">${g(D.eiffel({ t }), { x: RAAM.x - 960 * RAAM.s, y: RAAM.y, s: RAAM.s, op })}${rect(1130, RAAM.y + 1290 * RAAM.s, 320, 90, '#2d1a34', op)}${line([[1290, 90], [1290, 598]], 12, '#7a5030') + line([[1135, 424], [1445, 424]], 12, '#7a5030') + line([[1135, 247], [1445, 247]], 12, '#7a5030')}</g>` : '';
  return T.camera(kamer(t, uitzicht), { z, cx: RAAM.x, cy: RAAM.y + naamY * RAAM.s, naarX: naar[0], naarY: naar[1] });
}
const GL = 3.1;
function glas(t) {
  if (t < M.glas - 0.1) return '';
  const kn = M.knik.reduce((q, a) => q + (t > a && t < a + 0.36 ? Math.sin(((t - a) / 0.36) * Math.PI) : 0), 0);
  // schuift letter voor letter langs de naam, houdt even stil en knikt
  const C = sl(t, [[M.glas - 0.1, [2150, 700]], [M.glas + 0.35, [1200, 500], 'snel'], [13.95, [1190, 500]], [14.75, [735, 500]], [14.95, [735, 500]]]);
  const cx = C[0], cy = C[1] + kn * 46, r = 62 - kn * 15, m = 1.32;
  const lens = `<clipPath id="lens"><circle cx="0" cy="-140" r="64"/></clipPath><g clip-path="url(#lens)">${rect(-80, -220, 160, 160, '#7a5160')}${g(text('CHASLES', 960, 573, 205 * 1.03, { fill: '#ffd98a', sw: 25, ls: 19 }), { x: (-cx * m) / GL, y: -140 - (cy * m) / GL, s: m / GL })}</g>`;
  // draait om het hart van de lens; de naam in de lens blijft recht
  const rad = (r * Math.PI) / 180, recht = g(g(lens, { y: 140 }), { r: -r });
  return g(V.vergrootglas({ achterlens: g(recht, { y: -140 }) }), { x: cx - Math.sin(rad) * 140 * GL, y: cy + Math.cos(rad) * 140 * GL, s: GL, r });
}

// ---------- Scène 25: vrij, en weer betrapt ----------
function cel(t) {
  const o1 = sl(t, [[M.open[0], 0], [M.open[1] - 0.1, 0.86], [M.open[1], 0.95, 'snel']]), d = D.celdeur({ open: o1 }), u = prog(t, ...M.stap), buiten = t >= M.stap[0], loopt = u > 0 && u < 1;
  const sch = lerp(0.6, 0.74, u), hoed = t > 18.5;
  const fig = g(P.vrain({
    oud: true, hoed: true, houding: loopt ? 'loop' : 'sta', fase: u * 1.5, draai: loopt ? 0.25 : 0, adem: Math.sin(t * 2),
    r: hoed ? sl(t, [[18.5, [140, -520]], [18.75, [104, -985], 'veer'], [19.05, [104, -985]], [19.3, [140, -620]]]) : undefined, handR: hoed ? 'greep' : 'rust',
    kr: sl(t, [[18.6, 0], [18.8, 6, 'snel'], [19.05, 4]]),
    kop: { look: sl(t, [[17.1, 0], [17.3, -0.9, 'snel'], [17.55, -0.9], [17.68, 0.9, 'snel'], [18.1, 0.9], [18.25, 0]]), mond: t > 18.2 ? 1 : 0, blink: T.knipper(t, 17.0, 18.12), wide: t < 17.6 ? 0.2 : 0 },
  }), { x: 960 + 70 * u, y: lerp(900, 965, u), s: sch });
  const s = d.achter + (buiten ? d.deur + fig : (o1 > 0.05 ? fig : '') + d.deur), [dx, dy] = T.schok(t, M.open[1], 8);
  return T.camera(s, { z: lerp(1.12, 1.24, smooth(prog(t, M.cel, M.bieb))), cx: 985, cy: 500, naarX: 960, naarY: 490, dx, dy });
}
const BS = 0.78, BX = [60, 1480], BST = P.STAP * (440 / 430) * BS, boekX = (i) => 250 + i * 185;
const xBieb = (t) => lerp(...BX, prog(t, M.bieb, M.hand));
const tijdBij = (x) => M.bieb + ((x - BX[0]) / (BX[1] - BX[0])) * (M.hand - M.bieb);
export const PLOF = Array.from({ length: 7 }, (_, i) => tijdBij(boekX(i) - 78)), BERG = Array.from({ length: 7 }, (_, i) => tijdBij(boekX(i) + 14));
export const STAPPEN25 = Array.from({ length: 10 }, (_, i) => tijdBij(BX[0] + i * 0.5 * BST)).filter((t) => t < M.hand - 0.1);
const UNIFORM = { jas: ['#26366a', '#121b3a'], huid: ['#d8d2c2', '#8f8a80'] };
function bieb(t) {
  const x = xBieb(t), weg = PLOF.filter((q) => t >= q).length, vol = BERG.filter((q) => t >= q).length, laatste = BERG[vol - 1] ?? -9, vast = weg > vol, gepakt = t >= M.hand;
  const dik = clamp((vol - 1 + easeOut(prog(t, laatste, laatste + 0.18))) / 7 + 0.05 * Math.exp(-(t - laatste) * 7) * (vol ? 1 : 0), 0, 1.05);
  // pakken: arm vooruit naar het boek, dan de jas in
  const i = PLOF.findIndex((_, j) => t < BERG[j] + 0.16), rust = [150 + dik * 50, -470 + 14 * Math.sin(t * 6)];
  let r = rust;
  if (i >= 0 && !gepakt) { const doel = [(boekX(i) - x) / BS, -565]; r = t < PLOF[i] ? sl(t, [[PLOF[i] - 0.24, rust], [PLOF[i], doel, 'snel']]) : t < BERG[i] ? sl(t, [[PLOF[i], doel], [BERG[i], [44, -590]]]) : sl(t, [[BERG[i], [44, -590]], [BERG[i] + 0.16, rust]]); }
  const v = g(P.vrain({
    oud: true, hoed: true, dik, houding: gepakt ? 'sta' : 'loop', fase: (x - BX[0]) / BST, draai: gepakt ? 0.3 : 0.8, r, handR: vast ? 'greep' : gepakt ? 'open' : 'rust', vastR: vast ? g(V.boekrug(weg - 1, 54, 152), { y: 70, r: 8 }) : '',
    leun: gepakt ? sl(t, [[M.hand, 0], [M.hand + 0.08, 6, 'snel'], [M.hand + 0.3, 2]]) : 1.5,
    kop: { draai: gepakt ? 0.1 : 0.6, look: gepakt ? sl(t, [[M.hand + 0.1, 0.6], [M.hand + 0.25, -0.95, 'snel']]) : t > 21.7 && t < 22.5 ? -0.8 : 0.8, mond: gepakt ? -0.4 : 0.9, wide: gepakt ? 0.9 : 0, blink: T.knipper(t, 20.3, 21.65, 22.5, 23.9), liftR: 0.6 },
  }), { x, y: 1000, s: BS });
  // de wet kent deze schouder al uit hoofdstuk 6
  const arm = t > M.hand - 0.2 ? g(P.andereArm({ ...UNIFORM, hoek: -14, lang: 1100, zij: 1, hand: 'open' }), { x: lerp(x - 700, x - 86, easeOut(prog(t, M.hand - 0.2, M.hand))), y: 430, s: 0.9 }) : '';
  const h = T.schok(t, M.hand, 9), na = smooth(prog(t, M.hand - 0.9, M.hand)), z = lerp(1.08, 1.2, smooth(prog(t, M.bieb, 24.4))), naarX = lerp(830, 1000, na), cx = clamp(x + lerp(170, -20, na), naarX / z - 370, 2255 - (1920 - naarX) / z);
  return T.camera(D.bibliotheek({ weg, n: 7, boek0: boekX(0), stap: 185 }) + v + arm, { z, cx, cy: 560, naarX, naarY: 505, dx: h[0], dy: h[1] });
}

// ---------- De winkel ----------
const WX = { x: 880, y: 1330, s: 1.02 }, inW = (x, y) => [(x - WX.x) / WX.s, (y - WX.y) / WX.s];
// Kaft met Cleopatra en haar woordenboek. c: 1 = open (wij zien de buitenkant), 0 = dicht
const buitenkant = (c) => {
  const helft = (s) => { const X = (q) => s * (12 + (q - 12) * lerp(0.1, 1, c)), sk = (1 - c) * 26, v = [[X(12), -118], [X(112), -118 - sk], [X(112), 118 + sk], [X(12), 118]]; return p(v, s < 0 ? '#2f4f8a' : '#23407a', 7) + line([[X(24), -98], [X(100), -98 - sk]], 6, V.GOUD) + line([[X(24), 98], [X(100), 98 + sk]], 6, V.GOUD) + (s > 0 ? g(text('FRENCH', -4, 0, 28, { fill: '#ffd24a', sw: 6, ls: 0 }), { x: (X(12) + X(112)) / 2, y: 14, sx: lerp(0.1, 1, c) }) : g(p([[0, -22], [18, 0], [0, 22], [-18, 0]], V.GOUD, 4), { x: (X(12) + X(112)) / 2, sx: lerp(0.1, 1, c) })); };
  return helft(-1) + helft(1) + p([[-13, -120], [13, -120], [13, 120], [-13, 120]], '#182a50', 6);
};
const cleoKaft = ({ kop = {}, c = 1, kr = 0, dy = 0 } = {}) => {
  const w = lerp(26, 118, c), hy = -575 + dy;
  const cl = P.cleopatra({ benen: false, l: [-w, hy + 20], r: [w, hy + 20], handL: 'greep', handR: 'greep', kr, kop });
  const boek = g(buitenkant(c), { y: hy }) + [-1, 1].map((s) => g(p([[-22, -9], [14, -13], [20, 0], [14, 12], [-22, 9]], s < 0 ? '#c98a58' : '#7f4a30', 5) + line([[-20, 0], [12, 0]], 3), { x: s * (w + 4), y: hy + 20, sx: -s })).join('');
  return `<clipPath id="kaft"><rect x="-60" y="-226" width="146" height="192"/></clipPath><g clip-path="url(#kaft)">${rect(-60, -226, 146, 192, '#e0a05a')}${f([[-60, -90], [-10, -170], [40, -90]], '#c07f42')}${f([[20, -90], [62, -150], [110, -90]], '#c07f42')}${rect(-60, -92, 146, 60, '#a96a38')}${g(cl + boek, { x: 13, y: 122, s: 0.33 })}</g>`;
};
const cleoBoek = (q) => V.woordenboek({ kaft: '#8d2f34', kaftS: '#4d141d', plaat: cleoKaft(q) + `<rect x="-60" y="-226" width="146" height="192" fill="none" stroke="#0b0910" stroke-width="4"/>` });

const rij = [[1130, 2, 52, 168], [1184, 5, 48, 146], [1236, 0, 50, 176], [1288, 3, 46, 152], [1336, 4, 48, 164]];
function winkel(t) {
  const d = D.decorF({ t, bel: Math.max(0, 1 - Math.abs(t - M.deur[0] - 0.4) * 1.4) });
  const kA = sl(t, [[27.75, 13], [M.recht, 0, 'snel']]), kB = sl(t, [[M.om, 0], [M.om + 0.22, 15, 'snel'], [M.weer - 0.3, 15], [M.weer, 0, 'snel']]), dichtbij = t >= M.dicht;
  const A = inW(1184, 690), B = inW(1336, 690), T1 = [170, -520];
  const legt = sl(t, [[M.dicht, 1], [M.leg, 0, 'snel']]), bk = [1150, 806 - 190 * legt];
  const vr = {
    oud: true, l: [-110, -512], handL: 'plat', adem: Math.sin(t * 1.8),
    r: dichtbij ? sl(t, [[M.dicht, inW(1062, 500)], [M.leg, inW(1052, 690), 'snel'], [31.6, inW(1052, 690)], [31.95, [130, -512]]]) : sl(t, [[26.4, T1], [27.4, T1], [27.8, [A[0] + 32, A[1]]], [M.recht, A, 'snel'], [28.7, A], [M.om + 0.1, [150, -560]], [M.weer - 0.32, [B[0] + 26, B[1]]], [M.weer, B, 'snel'], [29.95, B], [30.3, T1]]), handR: t > 27.6 && t < 30.05 ? 'open' : dichtbij && t < 31.7 ? 'greep' : 'plat',
    leun: sl(t, [[27.4, 0], [27.8, 4], [28.7, 3], [M.om, 0], [M.weer - 0.3, 8], [29.95, 7], [30.3, 0]]), kr: sl(t, [[28.3, 0], [28.6, 5], [M.om, 5], [M.om + 0.2, -4, 'snel'], [30.0, 0], [31.4, 0], [31.7, 6], [32.1, 3]]),
    kop: { draai: dichtbij ? 0.35 : sl(t, [[26.6, 0], [27.4, 0.5]]), look: t < 27.3 ? sl(t, [[26.3, 0.9], [26.9, 0.9], [27.2, 0.6]]) : 0.8, lookY: t < 27.1 ? 0.1 : 0.8, mond: t > M.om && t < M.weer ? -0.6 : 0.8, brow: t > M.om && t < M.weer ? 0.5 : -0.2, wide: t > M.om + 0.05 && t < M.om + 0.4 ? 0.7 : 0, blink: T.knipper(t, 26.75, 28.45, 29.85, 31.5) },
  };
  // boekrug staat om zijn hoek te kantelen: teken hem een halve breedte opzij binnen de draaiing
  const rijtje = rij.map(([x, i, b, h], j) => { const s = j === 1 ? -1 : 1; return g(g(V.boekrug(i, b, h), { x: -s * b / 2 }), { x: x + (s * b) / 2, y: 806, r: j === 1 ? -kA : j === 4 ? kB : 0 }); }).join('');
  const op = dichtbij ? g(cleoBoek({ kop: { look: 0.8 } }), { x: bk[0], y: bk[1], s: 0.95, r: -3 * legt }) + rij.slice(3).map(([x, i, b, h]) => g(V.boekrug(i, b, h), { x: x + 40, y: 806 })).join('') : rijtje;
  const s = d.achter + D.gloed(960, 420, 620, false, 0.18) + P.aanTafel(P.vrain, vr, WX, d.meubel + stapelboek(700, 806, 4, 3) + stapelboek(1490, 806, 6, 9) + op, 784);
  if (dichtbij) return T.camera(s, { z: lerp(1.42, 1.56, smooth(prog(t, M.dicht, M.snede))), cx: 985, cy: 575, naarX: 960, naarY: 500 });
  const k = smooth(prog(t, 25.85, 27.7)), pui = k < 1 ? g(g(voorpui(prog(t, ...M.deur)), { x: -960, y: -520 }), { x: 960, y: lerp(520, 540, k), s: lerp(1, 2.9, easeIn(k) * 0.6 + k * 0.4) }) : '';
  return T.camera(s, { z: lerp(0.94, 1.2, smooth(prog(t, M.winkel, 30.4))), cx: lerp(960, 1010, smooth(prog(t, 26, 30))), cy: 520, naarX: 960, naarY: 500 }) + pui;
}
// Voorgevel met open deur; wij gaan door de deur naar binnen. k: hoe ver de deur open is
function voorpui(k) {
  const L = 560, R = 1360, B0 = 215, w = '#5a3524', ws = '#341d16', q = Math.cos(easeOut(k) * 1.42), b = (R - L) * q, h = (1 - q) * 70, X = (u) => L + b * u, Y = (u, y) => y + (y > 600 ? 1 : -1) * h * u;
  const stuk = (u0, u1, y0, y1, c, sw = 6) => p([[X(u0), Y(u0, y0)], [X(u1), Y(u1, y0)], [X(u1), Y(u1, y1)], [X(u0), Y(u0, y1)]], c, sw);
  const gevel = rect(-700, -900, L + 700, 3000, w) + rect(R, -900, 1300, 3000, ws) + rect(L, -900, R - L, 900 + B0, w) + [-560, -380, -200, -20, 160, 340].map((x) => line([[x, -900], [x, 2000]], 5, ws)).join('') + [1500, 1680, 1860, 2040, 2220].map((x) => line([[x, -900], [x, 2000]], 5, '#1f110d')).join('') +
    o([[L, 1700], [L, B0], [R, B0], [R, 1700]], 12) + p([[L - 34, 1700], [L - 34, B0 - 34], [R + 34, B0 - 34], [R + 34, 1700], [R, 1700], [R, B0], [L, B0], [L, 1700]], '#8a5a34', 7) + p([[430, 40], [1490, 40], [1510, 160], [410, 160]], '#1f3d34', 8) + p([[448, 54], [1472, 54], [1488, 146], [432, 146]], 'none', 5) + text('OLD BOOKS', 960, 137, 92, { fill: '#ffd24a', sw: 14, ls: 10 });
  const deur = stuk(0, 0.14, B0, 1300, '#3f6a5a') + stuk(0.86, 1, B0, 1300, '#2a4a40') + stuk(0.14, 0.86, B0, 300, '#3f6a5a') + stuk(0.14, 0.86, 760, 1300, '#35594c') + stuk(0.22, 0.78, 820, 1250, '#2a4a40', 5) + f([[X(0.14), Y(0.14, 300)], [X(0.86), Y(0.86, 300)], [X(0.86), Y(0.86, 760)], [X(0.14), Y(0.14, 760)]], '#ffe9b0', 0.16) + line([[X(0.5), Y(0.5, 300)], [X(0.5), Y(0.5, 760)]], 10, '#3f6a5a') + ell(X(0.93), 800, 15 * Math.max(0.3, q), 15, V.GOUD, 5);
  return gevel + deur;
}
// Liggende boeken op een stapel; oorsprong midden onder
const KL = [['#8d2f34', '#4d141d'], ['#3a5a4a', '#1b3029'], ['#b5803a', '#6b421f'], ['#3c4a78', '#1c2546'], ['#6a3d66', '#351b36'], ['#a89568', '#65573a']];
const rnd = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
function stapelboek(x, y, n, zaad = 1, b = 170, dik = 32) {
  let s = '', yy = 0;
  for (let i = 0; i < n; i++) {
    const h = dik * (0.85 + 0.5 * rnd(zaad * 9 + i)), w = b * (0.86 + 0.16 * rnd(zaad * 5 + i)), dx = (rnd(zaad * 3 + i) - 0.5) * 20, [a, d] = KL[Math.floor(rnd(zaad * 7 + i * 3) * 6)], rug = rnd(zaad + i * 11) > 0.3;
    s += g(rug ? p([[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]], a, 5) + f([[w * 0.16, -2.5], [w * 0.2, -h + 2.5], [w / 2 - 2.5, -h + 2.5], [w / 2 - 2.5, -2.5]], d) + [-0.36, -0.3, 0.32].map((k) => rect(w * k, -h + 3, w * 0.025, h - 6, V.GOUD)).join('')
      : p([[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]], a, 5) + f([[-w / 2 + 3, -h * 0.17], [-w / 2 + 3, -h * 0.83], [w / 2 - 8, -h * 0.83], [w / 2 - 8, -h * 0.17]], '#d8c59a') + f([[w * 0.18, -h * 0.17], [w * 0.22, -h * 0.83], [w / 2 - 8, -h * 0.83], [w / 2 - 8, -h * 0.17]], '#a08a5a') + line([[-w / 2 + 6, -h * 0.5], [w / 2 - 12, -h * 0.5]], 2, '#8c7748'), { x: dx, y: yy });
    yy -= h;
  }
  return g(s, { x, y });
}
const hoogteBoek = (n, zaad, dik) => Array.from({ length: n }, (_, i) => dik * (0.85 + 0.5 * rnd(zaad * 9 + i))).reduce((a, b) => a + b, 0);
// stapel die op een gewenste hoogte eindigt: onderkant valt buiten beeld
const totHoogte = (x, top, zaad, b = 178) => { const n = 14, dik = 30; return stapelboek(x, top + hoogteBoek(n, zaad, dik), n, zaad, b, dik); };

// ---------- Regel 87: dezelfde vraag, dezelfde kadrering als hoofdstuk 5 ----------
function vraag(t) {
  const Q = { oud: true, l: [-150, -484], r: [150, -484], kop: { ...vraagKop(t, M.t0), mond: 0.2, brow: -0.35 } }, X = { x: 960, y: 1330, s: 1.02 };
  const s = rect(-400, -300, 2720, 1700, '#21150f') + g(P.vrain({ ...Q, benen: false }), X) + totHoogte(560, 398, 44) + totHoogte(1370, 500, 45) + totHoogte(735, 494, 41) + totHoogte(1205, 460, 42) + totHoogte(880, 546, 43, 160) + totHoogte(1050, 560, 46, 164);
  return vraagCamera(s, t, { t0: M.t0, oog: [X.x, X.y - (810 + 110) * X.s], s: X.s });
}

// ---------- Scène 26: check the language ----------
function slot(t) {
  if (t >= M.zwart) return rect(0, 0, 1920, 1080, '#000000');
  const d = D.decorF({ t }), hangt = t >= M.hang, c = 1 - prog(t, M.klap, M.zwart) ** 1.4, BKX = 1120;
  const boek = cleoBoek({
    c: t < M.klap ? sl(t, [[40.5, 1], [40.8, 1.08]]) : c, kr: sl(t, [[M.blik - 0.1, -3], [M.blik + 0.25, 0], [40.45, 0], [40.8, -3]]), dy: sl(t, [[40.55, 0], [40.8, -8]]),
    kop: { look: sl(t, [[37.9, -0.8], [38.1, 0.9, 'snel'], [38.5, 0.9], [38.75, -0.3], [M.blik, -0.3], [M.blik + 0.2, 0, 'snel']]), lookY: sl(t, [[37.9, 0.8], [38.1, 0.3], [M.blik, 0.7], [M.blik + 0.15, 0.05]]), lid: sl(t, [[M.blik, 0.45], [M.blik + 0.2, 0.3]]), liftR: sl(t, [[40.0, 0], [40.25, 1.5]]), blink: T.knipper(t, 38.95) },
  });
  const K = { x: BKX + 108, y: 612 }, ha = sl(t, [[37.15, [1560, 470]], [M.hang - 0.12, [K.x, K.y - 14], 'snel'], [M.hang + 0.1, [K.x, K.y]], [M.hang + 0.5, [1620, 500]]]);
  const kaart = g(V.prijskaartje({ touw: 30, zwaai: hangt ? 20 * Math.exp(-(t - M.hang) * 2.2) * Math.cos((t - M.hang) * 9) : 9 * Math.sin(t * 11) }), { x: hangt ? K.x : ha[0], y: hangt ? K.y : ha[1], s: 0.62 });
  const arm = t < M.hang + 0.5 ? g(P.vrainArm({ hoek: -18, lang: 900, hand: hangt ? 'open' : 'greep' }), { x: ha[0], y: ha[1], s: 0.62 }) : '';
  const s = d.achter + d.meubel + stapelboek(870, 806, 5, 3) + g(V.boekrug(3, 46, 170), { x: 1330, y: 806 }) + g(V.boekrug(5, 50, 150), { x: 1380, y: 806 }) + g(boek, { x: BKX, y: 806 }) + kaart + arm;
  const z = lerp(2.55, 4.0, smooth(prog(t, M.slot, 40.7)));
  return T.camera(s, { z, cx: lerp(1150, BKX + 14, smooth(prog(t, 38.2, 40.2))), cy: lerp(672, 664, prog(t, 38.2, 40.2)), naarX: 960, naarY: 480 });
}

// ---------- Montage ----------
const SCENES = [[0, (t) => kamer(t)], [M.zoom - 0.5, toren], [M.cel, cel], [M.bieb, bieb], [M.winkel, winkel], [M.snede, vraag], [M.slot, slot]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(t >= M.zwart ? rect(0, 0, 1920, 1080, '#000000') : beeld(t) + D.VIGNET + T.veeg(t, M.cel) + T.veeg(t, M.winkel) + T.stoot(t, '+3 YEARS', M.drie, M.vier, { x: 1400, y: 250 }) + T.stoot(t, '+4 YEARS', M.vier, 22.45, { x: 1400, y: 250, r: 3 }) + T.plaats(t, 'CHÂTEAUDUN', 28.05, 30.4, { x: 420, y: 190, maat: 96 }) + T.hoofdstuktitel(t, 7, H.titel, { y: 335 }) + T.vraag(t, M.t0 + VRAAG.tekst[0], M.slot) + (t >= M.snede && t < M.slot ? '' : T.ondertitel(t, REGELS)), D.DEFS_VRAIN, FORMAAT);
