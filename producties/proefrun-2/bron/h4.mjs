// Hoofdstuk 4: France vs. Newton. Een schimmenspel over de appel, drie portretten, de Academie, en een natuurkundige van elf.
import fs from 'node:fs';
import { g, kader, rect, p, f, line, ell, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';
import * as A from '../../../assets/vrain-academie.mjs';

const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[3];
export const FORMAAT = [1920, 1080];
export const DUUR = H.DUUR;
export const STEM = H.STEM;
const REGELS = H.regels, sl = T.sleutels;

// Momenten waar beeld en geluid allebei op lopen
export const M = {
  licht: 0.35, duik: [1.75, 2.4], blad: 2.75, omhoog: 3.2, wiebel: 3.6, valt: 4.05, greep: 5.25, weg: 5.75, leeg: 6.45,
  wand: 7.1, naam: [8.4, 9.55, 11.15], post: [[0, 1, 9.95], [1, 0, 10.6], [0, 1, 11.25], [1, 2, 11.55], [2, 1, 12.2]], kijkop: 12.7, dropt: 13.05, vangt: 13.75, mis: 13.95, trekt: 14.15, fransman: 14.6, rozet: 15.45,
  buiten: 16.3, zaal: 18.7, legt: 19.95, buigt: 20.6, doek: 21.75, lint: 23.0, strik: 23.45, kaart: 25.3, juich: 25.9, op: 26.55, ruk: [27.35, 27.8], leg: 28.25, stempel: 29.6, stempelweg: 29.95,
  boek: 30.35, blader: 31.05, schrik: 31.55, wijst: 31.95, aan: 32.5, zakt: 35.0, duwt: 35.6, heelal: 36.1, dicht: 39.7, hap: 39.95, val: 40.65,
  zolder: 41.2, neer: 43.1, oor: 44.3, pakt: 44.62, inkt: 45.2, dip: 45.45, uit: 45.75, los: 46.3, drup: 46.55,
};
const boeg = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
// Schimmenarm van schouder S naar punt Q
const armNaar = (S, Q, s, o = {}) => { const dx = S[0] - Q[0], dy = S[1] - Q[1], d = Math.hypot(dx, dy) / s; return g(A.schimArm({ zij: dx > 0 ? -1 : 1, hoek: (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI, lang: Math.max(60, d - 201), ...o }), { x: Q[0], y: Q[1], s }); };

// ---------- Scène 11a: het schimmenspel. Wereld van 1920 breed; de grond ligt op y = 880, de boom loopt door tot y = -1300 ----------
const GRIJP = [770, 205], TAK = -800;
const loof = (x, y, s, r = 0) => g(f([[-260, 20], [-300, -60], [-230, -90], [-240, -170], [-130, -170], [-90, -240], [10, -200], [90, -250], [150, -180], [250, -190], [240, -100], [310, -60], [250, 0], [270, 70], [150, 60], [90, 120], [0, 70], [-80, 120], [-140, 60]], A.SCHIM) + [[-150, -90], [20, -120], [150, -70], [-40, 0]].map(([a, b]) => line([[a - 40, b], [a, b - 26], [a + 40, b]], 6, A.RAND)).join(''), { x, y, s, r });
function wereld(t) {
  const k = prog(t, M.valt, M.greep) ** 1.9, los = t >= M.valt, gepakt = t >= M.greep;
  const cam = t < M.valt ? sl(t, [[M.omhoog, 0], [M.omhoog + 0.35, 1210, 'snel']]) : 1210 * (1 - k);
  const armX = sl(t, [[M.greep - 0.3, 2300], [M.greep - 0.02, GRIJP[0], 'snel'], [M.weg, GRIJP[0]], [M.weg + 0.15, GRIJP[0] - 26], [M.leeg, 2500]]), armY = GRIJP[1] + sl(t, [[M.weg + 0.1, 0], [M.leeg, -60]]);
  const ap = g(V.appel(), { s: 1.3, r: los && !gepakt ? k * 40 : t > M.wiebel && !los ? Math.sin((t - M.wiebel) * 40) * 9 : 0 });
  const zit = { x: 770, y: 885, s: 0.98 }, kr = sl(t, [[2.4, 5], [M.greep, 5], [M.greep + 0.12, -3, 'snel'], [M.weg + 0.1, -3], [M.leeg, 9], [6.8, 9]]);
  const lees = t < M.leeg - 0.2, bl = smooth(prog(t, M.blad, M.blad + 0.3));
  const boek = p([[-96, -34], [0, -14], [96, -34], [96, 46], [0, 66], [-96, 46]], '#7a2f35', 6) + f([[-86, -42], [0, -22], [0, 50], [-86, 32]], '#f4ead2') + f([[86, -42], [0, -22], [0, 50], [86, 32]], '#d3ba84') + (bl > 0 && bl < 1 ? p([[0, -22], [86 * Math.cos(bl * Math.PI), -42 - 40 * Math.sin(bl * Math.PI)], [86 * Math.cos(bl * Math.PI), 32 - 30 * Math.sin(bl * Math.PI)], [0, 50]], '#f4ead2', 4) : '');
  const open = sl(t, [[M.leeg - 0.2, 0], [M.leeg, 1, 'veer']]);
  const newton = g(A.schim(P.newton({ houding: 'zit', zitH: 150, kr, l: [-66, -256], r: [lerp(66, 190, open), lerp(-256, -330, open)], handL: 'greep', handR: lees ? 'greep' : 'open', adem: Math.sin(t * 2) })), zit) +
    g(g(A.spleet(-29, -80, { b: 16, h: 20, look: sl(t, [[2.4, -0.5], [2.9, 0.4], [M.greep, 0.4], [M.greep + 0.1, 0], [M.weg, 0], [M.leeg, 1.2]]), lookY: sl(t, [[M.greep, 1], [M.greep + 0.1, -0.7, 'snel'], [M.leeg, -0.2]]), breed: t > M.greep ? 1.35 : 1, blink: T.knipper(t, 2.6, M.greep + 0.3, 6.7) }) + A.spleet(29, -80, { b: 16, h: 20, look: sl(t, [[2.4, -0.5], [2.9, 0.4], [M.greep, 0.4], [M.greep + 0.1, 0], [M.weg, 0], [M.leeg, 1.2]]), lookY: sl(t, [[M.greep, 1], [M.greep + 0.1, -0.7, 'snel'], [M.leeg, -0.2]]), breed: t > M.greep ? 1.35 : 1, blink: T.knipper(t, 2.6, M.greep + 0.3, 6.7) }), { y: -372, r: kr }), zit) +
    g(boek, { x: 770, y: 885 - 250 * 0.98 + 14 + 260 * easeIn(prog(t, M.leeg - 0.2, M.leeg + 0.1)), s: t > M.leeg + 0.1 ? 0 : 1 });
  const ver = g(ell(1420, 300, 190, 190, '#fff6da') + f([[-300, 760], [200, 640], [700, 730], [1300, 620], [2300, 740], [2300, 1300], [-300, 1300]], '#d8bd86') + [[1240, 0.8], [1560, 1.1], [1700, 0.7]].map(([x, s]) => g(f([[0, 0], [-34, -60], [-26, -190], [0, -240], [26, -190], [34, -60]], '#c2a169'), { x, y: 700, s })).join(''), { y: cam * 0.35 });
  const wolk = [[1500, -420, 1.4], [420, -900, 1.1], [1300, -1250, 1.6], [1650, -60, 1]].map(([x, y, s]) => g(f([[-150, 0], [-120, -30], [-60, -36], [-30, -62], [50, -60], [80, -30], [140, -26], [170, 0]], '#e6d09a'), { x: x + t * 10, y: y + cam * 0.6, s })).join('');
  const boom = f([[300, 900], [350, 600], [330, 100], [350, -500], [330, -1400], [520, -1400], [500, -560], [510, 100], [500, 620], [580, 900]], A.SCHIM) + f([[480, -720], [700, -900], [960, -930], [1160, -900], [1160, -880], [960, -896], [720, -860], [500, -600]], A.SCHIM) + [[400, 500, 200], [440, 0, -260], [410, -400, -640]].map(([x, a, b]) => line([[x, a], [x + 14, (a + b) / 2], [x, b]], 6, A.RAND)).join('') + loof(420, -1180, 1.5) + loof(900, -1060, 1.15, 4) + loof(1220, -930, 0.8, -6) + loof(150, -900, 1);
  const grond = f([[-400, 880], [2320, 870], [2320, 1700], [-400, 1700]], A.SCHIM) + Array.from({ length: 26 }, (_, i) => f([[i * 84 - 60, 884], [i * 84 - 48, 846 - ((i * 37) % 22)], [i * 84 - 36, 884]], A.SCHIM)).join('') + f([[600, 890], [640, 750], [720, 716], [840, 722], [910, 780], [950, 890]], A.SCHIM) + line([[650, 756], [722, 724], [838, 730], [900, 784]], 5, A.RAND);
  const ay = lerp(TAK, GRIJP[1], k), steel = los ? '' : line([[GRIJP[0], TAK - 50], [GRIJP[0] - 4, -905]], 8, A.SCHIM);
  const strepen = los && !gepakt && k > 0.08 ? [-70, -24, 30, 76].map((x, i) => line([[GRIJP[0] + x, ay - 90 - i * 14], [GRIJP[0] + x, ay - 90 - 330 * k - i * 34]], 7, '#b99a62')).join('') : '';
  const blaadjes = los ? [0, 1, 2, 3].map((i) => g(f([[-16, 0], [0, -9], [16, 0], [0, 9]], A.SCHIM), { x: 690 + i * 55 + Math.sin(t * 5 + i) * 26, y: TAK - 40 + (t - M.valt) * (240 + i * 70), r: t * 160 + i * 60 })).join('') : '';
  const arm = armX < 2250 ? g(A.schimArm({ hoek: -4, lang: 900, hand: gepakt ? 'greep' : 'open', vast: gepakt ? ap : '' }), { x: armX, y: armY, s: 1.55 }).replace(ap, g(ap, { s: 1 / 1.55 })) : '';
  const klap = t > M.greep && t < M.greep + 0.22 ? [200, 235, 270, 305, 340, 160, 20].map((q) => { const a = (q * Math.PI) / 180, r = 95 + 120 * prog(t, M.greep, M.greep + 0.22); return line([[GRIJP[0] + Math.cos(a) * r, GRIJP[1] + Math.sin(a) * r], [GRIJP[0] + Math.cos(a) * (r + 44), GRIJP[1] + Math.sin(a) * (r + 44)]], 10, V.ROOD); }).join('') : '';
  return rect(-400, -700, 2720, 2400, '#f2e3bb') + ver + wolk + g(boom + grond + newton + steel + strepen + blaadjes + (gepakt ? '' : g(ap, { x: GRIJP[0], y: ay })) + arm + klap, { y: cam });
}
// De zaal van de Academie. voorrij: [x, zaad] van de leden vooraan, met hun hoofden boven de ondertitels
const lid = (q) => (i) => P.academielid(i, { ogen: true, ...q });
const voorrij = (xs, buig = 0, y = 925, s = 0.95) => xs.map((x, i) => g(P.academielid((i * 3 + 1) % 4, { buig }), { x, y, s: s * (0.95 + ((i * 37) % 10) / 100) })).join('') + rect(-900, y - 14, 3720, 700, '#2c1718') + rect(-900, y - 14, 3720, 14, V.GOUD) + line([[-900, y - 16], [2820, y - 16]], 6);
function opening(t) {
  const d = D.decorD({ doek: t < M.licht ? '' : g(wereld(t), { x: -320, y: -180, s: 1 / 3 }), licht: t < M.licht ? 0 : 1 });
  const k = smooth(prog(t, ...M.duik)), z = lerp(1.0 + 0.05 * prog(t, 0, 1.75), 3, k * k);
  return T.camera(D.zaalD(d, (i, links) => P.academielid(i, { ogen: true, look: links ? 1 : -1, blink: T.knippert(t, i) })) + (t < M.licht ? rect(-400, -300, 2720, 1700, '#0b0714', 0.45) : ''), { z, cx: 960, cy: lerp(470, 300, k), naarX: 960, naarY: 540 - 90 * (1 - k) }) +
    (k < 1 ? g(voorrij([40, 300, 560, 830, 1100, 1370, 1640, 1900]), { x: -960 * 1.9 * k, y: 5 + 900 * k, s: 1 + 1.9 * k }) : '');
}
function schimmen(t) {
  const k = smooth(prog(t, M.weg + 0.2, 7.0)), [dx, dy] = T.schok(t, M.greep, 20);
  return T.camera(wereld(t), { z: 1 + 0.22 * k, cx: 800, cy: 420, naarX: lerp(800, 900, k), naarY: lerp(420, 440, k), dx, dy });
}

// ---------- Scène 11b: drie portretten ----------
const PX = [430, 960, 1490], PY = 430;
function wand(t) {
  const aan = M.naam.map((a) => easeOut(prog(t, a, a + 0.12))), bord = M.naam.map((a) => backOut(prog(t, a - 0.01, a + 0.2)));
  const val = prog(t, M.dropt, M.vangt), gepakt = t >= M.vangt, ap0 = [960, lerp(-90, 330, val ** 1.8)];
  const hand = gepakt ? sl(t, [[M.trekt, [960, 330]], [M.trekt + 0.12, [946, 334]], [M.fransman - 0.05, [1235, 560]]]) : sl(t, [[M.vangt - 0.3, [1330, 560]], [M.vangt - 0.22, [1350, 580]], [M.vangt, [960, 330], 'snel']]);
  const nh = sl(t, [[M.vangt - 0.15, [560, 540]], [M.mis, [900, 350], 'snel'], [M.mis + 0.35, [890, 360]], [M.mis + 0.7, [600, 540]]]);
  const kijk = (i) => { // volg de brieven, dan de appel
    if (t > M.vangt) return { look: i === 0 ? 1.2 : 1, lookY: 0, breed: i === 2 ? 0.8 : 1.35, blink: T.knipper(t, 14.2) };
    if (t > M.kijkop) return { look: i === 1 ? 0 : i ? -1 : 1, lookY: lerp(-0.9, 0.2, val), breed: 1.25 };
    const L = M.post.find(([, , a]) => t >= a && t < a + 0.55), x = L ? lerp(PX[L[0]], PX[L[1]], prog(t, L[2], L[2] + 0.5)) : PX[1];
    return { look: Math.max(-1, Math.min(1, (x - PX[i]) / 200)), lookY: 0, blink: T.knippert(t, i + 2) };
  };
  const schud = (i) => M.post.reduce((q, [, n, a]) => q + (n === i ? 3.2 * Math.exp(-Math.max(0, t - a - 0.5) * 6) * Math.sin(Math.max(0, t - a - 0.5) * 26) : 0), 0) + (i === 0 && t > M.mis ? 5 * easeOut(prog(t, M.mis, M.mis + 0.2)) : 0);
  const b = [A.newtonBuste(kijk(0)), A.boyleBuste({ ...kijk(1), bel: t * 0.7 }), A.pascalBuste({ ...kijk(2), kin: sl(t, [[M.trekt, 0], [M.fransman, 0.8]]) })];
  const muur = rect(-500, -400, 2920, 1900, '#5a2a30') + Array.from({ length: 30 }, (_, i) => rect(-480 + i * 100, -400, 46, 1160, '#64323a')).join('') + rect(-500, 760, 2920, 900, '#3d1b24') + rect(-500, 760, 2920, 18, V.GOUD) + line([[-500, 760], [2420, 760]], 6) + line([[-500, 780], [2420, 780]], 6) + rect(-500, -40, 2920, 50, V.GOUD_S) + line([[-500, 12], [2420, 12]], 6) + line([[-500, -42], [2420, -42]], 6);
  const post = M.post.map(([a, n, t0], i) => { const u = prog(t, t0, t0 + 0.5); return u <= 0 || u >= 1 ? '' : g(V.briefDicht(), { x: lerp(PX[a], PX[n], u), y: 330 - 230 * Math.sin(u * Math.PI), r: lerp(-14, 14, u) * (n > a ? 1 : -1), s: 1.15 * Math.min(1, u * 6, (1 - u) * 6) }); }).join('');
  const appel = t < M.dropt - 0.02 ? '' : g(V.appel(), { s: 1.45, r: val * 30 });
  const pasArm = t > M.vangt - 0.3 ? armNaar([1375, 600], hand, 1.25, { hand: gepakt ? 'greep' : 'open', vast: gepakt ? g(appel, { s: 1 / 1.25 }) : '' }) : '', newArm = t > M.vangt - 0.15 && t < M.mis + 0.7 ? armNaar([500, 540], nh, 1.0, { driekleur: false, hand: t > M.mis + 0.05 && t < M.mis + 0.35 ? 'greep' : 'open' }) : '';
  const beeld = muur + PX.map((x, i) => g(A.camee('p' + i, b[i], { naam: ['NEWTON', 'BOYLE', 'PASCAL'][i], aan: aan[i], bord: bord[i], r: schud(i) }), { x, y: PY })).join('') + post + (gepakt || t < M.dropt ? '' : g(appel, { x: ap0[0], y: ap0[1] })) + newArm + pasArm;
  const c = sl(t, [[M.wand, [1.27, 640]], [M.naam[1] - 0.45, [1.24, 660]], [M.naam[1], [1.27, 940], 'zacht'], [10.7, [1.24, 950]], [M.naam[2], [1.0, 960]], [M.kijkop, [1.0, 960]], [M.vangt, [1.08, 960]], [M.fransman, [1.12, 1010]]]);
  return T.camera(beeld, { z: c[0], cx: c[1], cy: 440, naarX: 960, naarY: 440, dy: T.schok(t, M.vangt, 14)[1] });
}
function fransman(t) {
  const u = t - M.fransman, stralen = Array.from({ length: 24 }, (_, i) => { const a = (i * 15 + u * 14) * (Math.PI / 180), b = a + 15.2 * (Math.PI / 180); return f([[0, 0], [Math.cos(a) * 1500, Math.sin(a) * 1500], [Math.cos(b) * 1500, Math.sin(b) * 1500]], [V.BLAUW, V.WIT, V.ROOD][i % 3]); }).join('');
  const roz = backOut(prog(t, M.rozet - 0.01, M.rozet + 0.18)), kokarde = g([[62, V.ROOD], [44, V.WIT], [24, V.BLAUW]].map(([r, c]) => ell(0, 0, r, r, c, 6)).join(''), { y: -262, s: roz });
  const linten = roz > 0 ? g(p([[-12, 0], [-62, 120], [-34, 112], [-20, 134], [8, 10]], V.BLAUW, 5) + p([[12, 0], [62, 120], [34, 112], [20, 134], [-8, 10]], V.ROOD, 5), { y: -250, s: roz }) : '';
  const op = sl(t, [[M.fransman, 0], [M.fransman + 0.3, 1, 'veer']]), hx = 690, hy = lerp(700, 470, op);
  const z = 1.62 + 0.09 * prog(t, M.fransman, M.buiten) + 0.25 * (1 - easeOut(prog(u, 0, 0.12)));
  const portret = g(A.camee('fr', A.pascalBuste({ kin: 1, look: -0.6, blink: t > M.rozet + 0.25 ? 1 : 0 }), { naam: 'PASCAL', achter: '' }) + linten + kokarde, { x: 1060, y: 440 });
  return T.camera(rect(-500, -500, 2920, 2000, '#3d1b24') + g(stralen, { x: 1060, y: 440, op: 1 }) + portret + armNaar([950, 590], [hx, hy], 1.2, { vast: g(V.appel(), { s: 1.35, r: Math.sin(t * 6) * 4 }) }), { z: z * 0.8, cx: 960, cy: 440, naarX: 960, naarY: 440, dy: T.schok(t, M.fransman, 14)[1] }) + f([[-100, 905], [2020, 905], [2020, 1200], [-100, 1200]], A.SCHIM) + rect(-100, 905, 2120, 12, V.GOUD);
}

// ---------- Scène 12: naar de Academie ----------
function buiten(t) {
  const F = (t - M.buiten) * 1.55, s = 0.56, x = -40 + 380 * (420 / 430) * s * F;
  const bun = g(V.bundel(), { x: 20, y: 6, s: 0.95 });
  const ch = P.chasles({ houding: 'loop', draai: 0.8, fase: F, l: [66, -560], handL: 'greep', r: [176, -566], handR: 'greep', vastR: g(bun, { x: -76 }), kr: Math.sin(F * 12.6) * 1.2, kop: { look: 0.8, lookY: t > 17.7 ? 0 : 0.4, mond: 1, blink: T.knipper(t, 17.2) } });
  const k = prog(t, M.buiten, M.zaal);
  return T.camera(A.decorAcademieBuiten({ t }) + g(ch, { x, y: 916, s }), { z: lerp(1.22, 1.1, k), cx: lerp(800, 960, k), cy: 900, naarX: 960, naarY: 912 });
}
function zaalleg(t) {
  const d = D.decorD({ licht: 0 }), k = smooth(prog(t, M.zaal, 20.9)), buig = sl(t, [[M.buigt, 0], [M.buigt + 0.22, 1, 'veer']]);
  const h = sl(t, [[19.3, -560], [19.5, -585], [M.legt, -470, 'snel']]), klaar = t > M.legt + 0.25, uit = sl(t, [[M.legt + 0.25, 0], [M.legt + 0.6, 1]]);
  const X = 960, Y = 1040, S = 0.75, by = Y + (h + 14) * S;
  const Q = { l: [lerp(-104, -168, uit), lerp(h, -452, uit)], r: [lerp(104, 168, uit), lerp(h, -452, uit)], handL: klaar ? 'plat' : 'greep', handR: klaar ? 'plat' : 'greep', leun: 0, kr: sl(t, [[19.3, 0], [M.legt, 4], [20.3, 0], [20.5, -4]]), adem: Math.sin(t * 2.3), kop: { mond: sl(t, [[20.2, 0.4], [20.5, 1]]), look: sl(t, [[M.zaal, -0.7], [19.1, 0.7], [19.4, 0], [20.9, 0], [21.1, 0.8], [21.5, 0.8]]), lookY: sl(t, [[19.2, 0], [19.4, 1], [20.2, 1], [20.4, 0.1]]), blink: T.knipper(t, 19.2, 20.35), wide: sl(t, [[M.buigt, 0], [M.buigt + 0.15, 0.7, 'snel'], [21.4, 0]]) } };
  const pak = g(V.bundel(), { x: X, y: Math.min(702, by + 24), s: 0.86 });
  const mid = d.vloer ? P.aanTafel(P.chasles, Q, { x: X, y: Y, s: S }, d.meubel + pak, 690) : '';
  return T.camera(D.zaalD(d, (i, links) => P.academielid(i, { ogen: true, look: links ? 1 : -1, buig: buig * 0.9, blink: t > M.buigt ? 0 : T.knippert(t, i) })) + mid, { z: lerp(1.12, 1.5, k), cx: 960, cy: lerp(600, 560, k), naarX: 960, naarY: lerp(560, 520, k) }) +
    g(voorrij([-40, 230, 500, 1420, 1690, 1960], buig, 905), { x: -960 * 0.3 * k, y: lerp(12, -248, k), s: 1 + 0.3 * k });
}
const hoed = () => p([[-40, 0], [-34, -66], [34, -66], [40, 0], [60, 0], [58, 10], [-58, 10], [-60, 0]], '#150f1e', 5) + rect(-36, -18, 72, 9, '#c4703a');
function doekappel(t) {
  // het doek: appel krijgt lint en een nieuw label
  const vlieg = prog(t, M.lint, M.strik), vast = t >= M.strik, pop = vast ? 1 + 0.16 * Math.exp(-(t - M.strik) * 7) * Math.cos((t - M.strik) * 24) : 1;
  const om = prog(t, M.kaart - 0.12, M.kaart + 0.12), sx = Math.abs(Math.cos(om * Math.PI)), zwaai = 7 * Math.sin(t * 2.2) + (t > M.kaart ? 22 * Math.exp(-(t - M.kaart) * 3) * Math.cos((t - M.kaart) * 12) : 0);
  const doek = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = ((i * 30 + t * 6) * Math.PI) / 180; return f([[-90, 20], [-90 + Math.cos(a) * 700, 20 + Math.sin(a) * 700], [-90 + Math.cos(a + 0.26) * 700, 20 + Math.sin(a + 0.26) * 700]], '#e8d3a0'); }).join('') +
    g(V.appel({ lint: vast }), { x: -90, y: 30, s: 3.3 * pop }) + (vlieg > 0 && !vast ? g(V.lint(t * 14), { x: lerp(460, -90, easeIn(vlieg)), y: lerp(-60, 40, vlieg), s: 1.9 }) : '') +
    line([[-78, -140], [60, -196], [170, -170]], 5, '#8a6a3c') + g(g(V.prijskaartje({ tekst: om < 0.5 ? 'BRITISH' : 'FRENCH', touw: 40 }), { sx: Math.max(0.03, sx) }), { x: 170, y: -170, s: 1.42, r: zwaai });
  const d = D.decorD({ doek, licht: 1 }), juich = prog(t, M.juich, M.op);
  const hoeden = juich > 0 && t < M.juich + 1.1 ? [[1490, 520, 0], [1650, 600, 0.08], [1580, 440, 0.15], [250, 470, 0.05], [330, 560, 0.12]].map(([x, y, a], i) => { const u = t - M.juich - a; return u < 0 ? '' : g(hoed(), { x: x + u * 40 * (i % 2 ? 1 : -1), y: y - u * 900 + u * u * 1100, r: u * 300 * (i % 2 ? 1 : -1), s: 0.62 }); }).join('') : '';
  const sip = smooth(prog(t, 26.9, 27.3)), wijs = t < M.juich;
  const stok = line([[0, 0], [150, -96]], 13) + line([[0, 0], [150, -96]], 6, '#c98f4a');
  const ch = P.chasles({
    draai: 0.5, r: sl(t, [[22.0, [150, -520]], [22.35, [262, -700], 'veer'], [M.strik, [262, -700]], [M.strik + 0.2, [280, -740], 'veer'], [M.kaart - 0.2, [262, -690]], [M.kaart, [280, -760], 'veer'], [M.juich, [270, -720]], [M.juich + 0.25, [170, -1010], 'veer'], [26.8, [170, -1010]], [27.4, [150, -520]]]), handR: 'greep', vastR: stok,
    l: sl(t, [[M.juich, [-158, -470]], [M.juich + 0.2, [-150, -470]]]), handL: 'rust', kr: sl(t, [[22, 0], [M.strik, -4], [M.kaart, -4], [M.juich, -7], [26.8, -7], [27.1, 3]]), adem: Math.sin(t * 2.2),
    kop: { look: sl(t, [[21.9, 0], [22.2, 0.9, 'snel'], [24.2, 0.9], [24.35, 0, 'snel'], [24.9, 0], [25.05, 0.9, 'snel']]), mond: lerp(1, -0.6, sip), brow: lerp(-0.4, 0.3, sip), wide: sl(t, [[M.kaart - 0.1, 0], [M.kaart + 0.1, 0.8, 'snel'], [26.8, 0.4], [27.2, 0]]), blink: T.knipper(t, 22.6, 24.3, 26.9) },
  });
  // Faugère rijst op tussen het publiek en het doek
  const FY = sl(t, [[M.op, 2250], [M.op + 0.7, 1300]]), q = prog(t, 27.2, 28.2);
  const fa = t > M.op ? g(P.faugere({
    l: [-172, -704], r: [172, -704], handL: 'greep', handR: 'greep', vastL: g(V.brief({ zaad: 3, vol: 0 }) + lussen(), { x: -30, y: -52 }), vastR: g(V.brief({ zaad: 9 }), { x: 30, y: -52 }), adem: Math.sin(t * 2), kr: sl(t, [[27.3, 0], [27.45, -5, 'snel'], [27.8, -5], [27.95, 5, 'snel']]),
    kop: { kin: sl(t, [[27.2, 1], [27.45, 0.3]]), look: sl(t, [[27.3, 0], [27.42, -1.1, 'snel'], [27.8, -1.1], [27.92, 1.1, 'snel']]), lookY: 0.7 * q, liftR: sl(t, [[27.8, 0.6], [27.95, 1.6, 'snel']]), mond: -0.8, lid: 0.25, blink: T.knipper(t, 27.36, 27.84) },
  }), { x: 1325, y: FY, s: 1.02 }) : '';
  const c = t < M.ruk[0] ? [lerp(1.3, 1.4, smooth(prog(t, M.doek, 26.5))), 920, 372] : t < M.ruk[1] ? sl(t, [[M.ruk[0], [1.4, 920, 372]], [M.ruk[0] + 0.1, [1.55, 1170, 420], 'snel']]) : sl(t, [[M.ruk[1], [1.55, 1170, 420]], [M.ruk[1] + 0.1, [1.76, 1325, 452], 'snel']]);
  return T.camera(D.zaalD(d, (i, links) => P.academielid(i, { ogen: true, look: links ? 1 : -1, buig: t < M.juich ? 0.5 : 0.1, blink: T.knippert(t, i) })) + hoeden + g(ch, { x: 440, y: 1010, s: 0.76 }) + fa, { z: c[0], cx: c[1], cy: c[2], naarX: 960, naarY: 500 });
}

// ---------- Scène 13: het handschrift ----------
// Echt handschrift: ronde lussen. Het valse handschrift heeft de gewone krabbels van brief()
function lussen(n = 7) {
  let s = '';
  for (let i = 0; i < n; i++) { const b = i === 0 ? 70 : i === n - 1 ? 76 : 128, l = []; for (let q = 0; q <= b; q += 1.6) l.push([-64 + q + Math.sin(q * 0.62) * 5, -80 + i * 24 + Math.cos(q * 0.62) * 6 * (1 + 0.35 * Math.sin(q * 0.13 + i))]); s += line(l, 3, '#3a3a5c'); }
  return s;
}
const plank = () => rect(-400, -300, 2720, 1700, '#7d4a2c') + [-60, 130, 320, 510, 700, 890, 1080].map((y, i) => line([[-400, y], [2320, y]], 6, '#4f2b1a') + line([[200 + i * 230, y + 70], [520 + i * 230, y + 74]], 4, '#694025')).join('');
function vergelijk(t) {
  const s = 2.75, L = [590, 440], R = [1330, 440], dicht = easeOut(prog(t, M.leg - 0.05, M.leg + 0.2));
  const een = V.brief({ naam: 'PASCAL', vol: 0 }) + lussen(5), twee = V.brief({ naam: '“PASCAL”', zaad: 9 });
  const inn = g(een, { x: L[0], y: lerp(1500, L[1], dicht), s, r: -3 }) + g(twee, { x: R[0], y: lerp(-500, R[1], dicht), s, r: 4 });
  const lens = sl(t, [[M.leg + 0.1, [330, 1000]], [28.5, [560, 330], 'snel'], [28.75, [640, 390]], [28.95, [1290, 320], 'snel'], [29.3, [1380, 380]], [29.45, [1380, 380]], [29.62, [920, 450], 'snel']]), ls = 2.1;
  const inhoud = `<clipPath id="lens"><circle cx="0" cy="-140" r="62"/></clipPath><g clip-path="url(#lens)">${g(g(plank() + inn, { x: -lens[0], y: -lens[1] }), { y: -140, s: 1.75 / ls })}</g>`;
  const glas = g(P.andereArm({ jas: ['#2f6a72', '#143339'], huid: ['#e6b794', '#a56c50'], zij: 1, hoek: 7, lang: 900, vast: g(V.vergrootglas({ achterlens: inhoud }), {}) }), { x: lens[0], y: lens[1] + 140 * ls, s: ls });
  const sy = sl(t, [[M.stempel - 0.4, -500], [M.stempel - 0.18, 60], [M.stempel, 420, 'snel'], [M.stempelweg, 420], [M.stempelweg + 0.25, -600]]), op = t >= M.stempel;
  const st = t > M.stempel - 0.4 && t < M.stempelweg + 0.25 ? g(P.andereArm({ jas: ['#2f6a72', '#143339'], huid: ['#e6b794', '#a56c50'], hoek: -38, lang: 1300, vast: V.stempel() }), { x: 1340, y: sy - 112 * 2.1, s: 2.1 }) : '';
  const [dx, dy] = T.schok(t, M.stempel, 26);
  return T.camera(plank() + inn + (op ? g(V.afdruk({ r: -9 }), { x: 1345, y: 425, s: 1.02 * (t < M.stempel + 0.05 ? 1.06 : 1) }) : '') + glas + st, { z: 1 + 0.05 * prog(t, M.leg, M.boek), cx: 960, cy: 440, dx, dy });
}
// Newton op het doek, 640 x 440 rond (0,0). kleur: licht aan
const NW = { y: 212, s: 0.6 };
const boompje = (kl) => { const [a, b, c] = kl ? ['#6b4a2c', '#4f8a4a', '#2c5a33'] : [A.SCHIM, A.SCHIM, A.SCHIM]; return f([[-290, 210], [-276, 0], [-284, -240], [-236, -240], [-240, 0], [-222, 210]], a) + f([[-420, -60], [-420, -300], [-120, -300], [-90, -236], [-116, -196], [-88, -150], [-130, -112], [-140, -66], [-196, -78], [-230, -38], [-280, -64], [-330, -30]], b) + f([[-190, -300], [-120, -300], [-90, -236], [-116, -196], [-88, -150], [-130, -112], [-140, -66], [-196, -78], [-230, -38], [-280, -64], [-210, -110], [-176, -170]], c); };
const doekNewton = (kl, Q) => (kl ? rect(-360, -260, 720, 520, '#bfe0dc') + ell(190, -120, 50, 50, '#fff3cf') + f([[-360, 110], [-120, 70], [120, 104], [360, 64], [360, 240], [-360, 240]], '#8fb35c') : '') + boompje(kl) + f([[-360, 196], [360, 190], [360, 260], [-360, 260]], kl ? '#5f8a42' : A.SCHIM) + g(kl ? P.newton(Q) : A.schim(P.newton(Q)), NW);
const HELD = { l: [-92, -226], r: [92, -226], handL: 'rust', handR: 'rust', leun: -2 };
function iemand(t) {
  const d = D.decorD({ licht: 0, doek: doekNewton(false, { ...HELD, adem: Math.sin(t * 2) }) });
  const om = t > M.schrik + 0.3, bl = smooth(prog(t, M.blader, M.blader + 0.35)), knik = sl(t, [[M.boek, 0.75], [M.schrik - 0.05, 0.75], [M.schrik + 0.08, -0.1, 'snel']]);
  const c = Math.cos(bl * Math.PI), h = Math.sin(bl * Math.PI);
  const boek = p([[-250, -16], [0, 24], [250, -16], [262, 120], [0, 160], [-262, 120]], '#5a2030', 7) + f([[-236, -30], [0, 10], [0, 144], [-246, 106]], V.PAPIER) + f([[236, -30], [0, 10], [0, 144], [246, 106]], '#d3ba84') + [0, 1, 2, 3].map((i) => g(V.krabbel(-200, 0, 150, i + 3, V.KRAS, 5), { x: 0, y: 14 + i * 26, r: 9 }) + g(V.krabbel(0, 0, 150, i + 8, V.KRAS, 5), { x: 48, y: 22 + i * 26, r: -9 })).join('') + (bl > 0 && bl < 1 ? p([[0, 10], [236 * c, -30 - 120 * h], [246 * c, 106 - 110 * h], [0, 144]], V.PAPIER, 5) : '');
  const wijs = sl(t, [[M.wijst - 0.15, 0], [M.wijst + 0.1, 1, 'veer']]);
  const man = g(P.academielid(3, { ogen: !om, buig: Math.max(0, knik), look: sl(t, [[30.4, -0.8], [30.9, 0.8], [31.1, -0.8], [31.45, 0.4]]), blink: T.knipper(t, M.schrik + 0.02, M.schrik + 0.17) }), { x: 520, y: 860, s: 2.0 });
  const k = smooth(prog(t, M.boek, M.aan));
  return T.camera(D.zaalD(d, (i, links) => P.academielid(i, { ogen: true, look: links ? 1 : -1, blink: T.knippert(t, i) })), { z: lerp(1.45, 1.62, k), cx: lerp(830, 850, k), cy: 330, naarX: 960, naarY: 430 }) +
    rect(-20, 0, 1960, 1080, '#0b0714', 0.16) + man + (wijs > 0 ? armNaar([700, 830], [lerp(720, 900, wijs), lerp(860, 500, wijs)], 1.35, { driekleur: false, hand: 'wijs' }) : '') + g(boek, { x: 520, y: 770 + 220 * smooth(prog(t, M.schrik + 0.2, M.wijst + 0.1)), s: 1.02 }) + f([[-20, 905], [1940, 905], [1940, 1100], [-20, 1100]], '#2c1718') + rect(-20, 905, 1960, 12, V.GOUD);
}
function jongen(t) {
  const pr = sl(t, [[33.9, 0], [34.4, 0.18], [M.zakt - 0.05, 0.22], [M.zakt + 0.16, 1, 'veer'], [M.duwt, 1], [M.duwt + 0.22, 0.15, 'snel']]), flits = 1 - prog(t, M.aan, M.aan + 0.18);
  const Q = {
    l: sl(t, [[32.9, HELD.l], [33.2, [-100, -170], 'snel']]), leun: sl(t, [[32.85, -2], [33.1, 0]]),
    r: sl(t, [[32.9, HELD.r], [33.2, [100, -170], 'snel'], [34.0, [100, -170]], [34.25, [150, -420], 'veer'], [34.4, [168, -420]], [34.55, [136, -424]], [34.7, [168, -420]], [34.85, [150, -400]], [M.zakt + 0.3, [104, -180]], [M.duwt - 0.1, [104, -180]], [M.duwt, [70, -500]], [M.duwt + 0.22, [70, -570], 'snel']]), handR: t > 34 && t < M.zakt + 0.1 ? 'open' : t > M.duwt - 0.15 ? 'plat' : 'rust', voorR: t > M.duwt - 0.2, handL: 'rust',
    kr: sl(t, [[33.3, 0], [33.5, -5], [34, 4], [M.zakt, 0]]), adem: Math.sin(t * 3),
    kop: { pruik: pr, wide: sl(t, [[M.aan, 0.4], [M.aan + 0.15, 1], [33.6, 0.7], [34.4, 0.2]]), look: sl(t, [[33.1, 0], [33.25, -1, 'snel'], [33.6, -1], [33.72, 1, 'snel'], [34.0, 1], [34.15, 0, 'snel']]), brow: -0.8, mond: sl(t, [[33.9, -0.6], [34.2, 1], [M.zakt, 1], [M.zakt + 0.1, -0.4]]), blink: T.knipper(t, 33.05, 34.05) },
  };
  const d = D.decorD({ licht: 1, doek: doekNewton(true, Q) }), k = smooth(prog(t, M.aan, M.heelal));
  return T.camera(D.zaalD(d, lid({})), { z: lerp(1.84, 1.95, k), cx: 960, cy: 300, naarX: 960, naarY: 447 }) + rect(0, 0, 1920, 1080, '#fff6da', 0.8 * flits);
}
const TB = { x: 1480, y: 1229, s: 1.45 };
function heelal(t) {
  const sterren = Array.from({ length: 46 }, (_, i) => { const x = (i * 397) % 1960, y = (i * 211) % 740; return g(f([[-6, 0], [0, -9], [6, 0], [0, 9]], '#cfd8f4'), { x, y, s: 0.45 + 0.35 * Math.sin(t * 2 + i) + (i % 3) * 0.15 }); }).join('');
  const gr = backOut(prog(t, M.heelal + 0.15, M.heelal + 0.7)), C = [900, 300], u = t - M.heelal, dood = t - M.val;
  const BA = [[150, 58, 25, '#c98350', 2.6, 0], [235, 96, 34, '#7fb2e0', 1.7, 2], [325, 138, 45, '#d9b45a', 1.05, 4]];
  const ban = BA.map(([a, b]) => `<ellipse cx="${C[0]}" cy="${C[1]}" rx="${(a * gr).toFixed(1)}" ry="${(b * gr).toFixed(1)}" fill="none" stroke="#e0ae3c" stroke-width="4" stroke-dasharray="14 12" transform="rotate(-10 ${C[0]} ${C[1]})"/>`).join('');
  const bol = (r, c, ring) => (ring ? g(ell(0, 0, r * 1.75, r * 0.5, '#8a6320', 5), { r: -18 }) : '') + ell(0, 0, r, r, c, 6) + f([[r * 0.2, -r * 0.92], [r * 0.75, -r * 0.6], [r * 0.95, 0], [r * 0.7, r * 0.65], [0, r * 0.95], [r * 0.4, 0]], '#0b0910', 0.35);
  const vl = (i) => (dood > i * 0.06 ? 2600 * (dood - i * 0.06) ** 2 : 0);
  const plan = BA.map(([a, b, r, c, w, f0], i) => { const h = Math.min(u, M.val - M.heelal) * w + f0, x = Math.cos(h) * a * gr, y = Math.sin(h) * b * gr, q = (-10 * Math.PI) / 180, v = vl(i); return { voor: Math.sin(h) > 0, svg: g(bol(r, c, i === 2), { x: C[0] + x * Math.cos(q) - y * Math.sin(q), y: Math.min(790 - r, C[1] + x * Math.sin(q) + y * Math.cos(q) + v), s: gr }) }; });
  const zonn = g(V.appel ? g(p(Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12 + t * 0.4, r = i % 2 ? 58 : 76; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#f0932e', 5) + ell(0, 0, 48, 48, '#ffd24a', 5), {}) : '', { x: C[0], y: Math.min(730, C[1] + vl(3)), s: gr });
  const pz = t < M.val ? 1 : 0, ph = pz ? [600 + Math.cos(u * 3.2) * 34, 520 + Math.sin(u * 3.2) * 40] : [600, 560];
  const pascal = g(A.pascalBuste({ look: -0.2, kin: sl(t, [[36.1, 0.3], [38, 0.9], [M.val, 0.9], [M.val + 0.1, -0.2, 'snel']]), blink: t > M.val ? T.knipper(t, 40.95) : T.knippert(t, 5) }), { x: 330, y: 470, s: 1.3, sx: -1 });
  const hoog = sl(t, [[38.5, 0], [38.8, 0.25], [39.35, 0.25], [M.hap - 0.08, 1], [M.hap + 0.12, 1], [40.35, 0]]), kauw = t > M.hap + 0.1 ? 0.5 + 0.5 * Math.sin((t - M.hap) * 19) : 0;
  const Q = {
    l: [-86, -302], handL: 'plat', r: [lerp(112, 40, hoog), lerp(-318, -412, hoog)], handR: 'greep', voorR: hoog > 0.4, vastR: g(V.appel({ hap: t > M.hap ? 1 : 0 }), { x: -10, y: -18, s: 0.85, sx: -1 }), draai: sl(t, [[36.3, -0.5], [38.4, -0.4], [38.8, 0]]), adem: Math.sin(t * 2),
    kr: sl(t, [[36.4, 0], [37.4, 7], [38.4, 7], [38.8, 0], [M.val, 0], [M.val + 0.12, -4]]),
    kop: { look: sl(t, [[36.3, -1], [37.0, -0.6], [37.5, -1], [38.4, -0.9], [38.6, 0.9, 'snel'], [39.3, 0.9], [39.45, 0], [M.val, 0], [M.val + 0.1, -1, 'snel']]), lookY: sl(t, [[38.4, 0], [38.6, 1], [39.3, 1], [39.5, 0.2]]), pruik: sl(t, [[37.6, 0.12], [40.2, 0.2], [40.5, 0.36]]), open: t > M.hap - 0.28 && t < M.hap ? 0.9 : 0, bol: t > M.hap ? 0.6 + 0.6 * kauw : 0, mond: t > M.hap ? kauw - 0.3 : sl(t, [[38.5, -0.2], [38.8, 1]]), wide: t > M.hap ? 0.35 : 0, blink: T.knipper(t, 36.9, 38.0, 38.5, 40.2, 40.42) },
  };
  const beeld = rect(-400, -300, 2720, 1700, '#1f2a62') + sterren + ell(330, 400, 330, 330, '#33428a') + ell(330, 400, 272, 272, '#efe0b0') + ell(250, 330, 40, 34, '#dcc994') + ell(420, 560, 46, 34, '#dcc994') + ban.replace(/\/>/g, dood > 0 ? ` opacity="${(1 - prog(dood, 0, 0.25)).toFixed(2)}"/>` : '/>') + plan.filter((q) => !q.voor).map((q) => q.svg).join('') + zonn + plan.filter((q) => q.voor).map((q) => q.svg).join('') + pascal +
    P.aanTafel(P.newton, Q, TB, D.tafelB(60, 1800) + f([[140, 915], [1780, 915], [1780, 1400], [140, 1400]], '#2e1a18') + f([[-300, 915], [100, 915], [104, 1400], [-300, 1400]], '#1f2a62') + g(V.bundel({ strik: false }), { x: 760, y: 806, s: 0.8 }) + g(V.inktpot(), { x: 620, y: 806, s: 0.9 }), 784) + armNaar([420, 640], ph, 1.1, { hand: 'wijs' });
  const cu = t >= M.dicht && t < M.val;
  return T.camera(beeld, cu ? { z: lerp(1.8, 1.94, prog(t, M.dicht, M.val)), cx: 1480, cy: 540, naarX: 960, naarY: 480 } : { z: t < M.val ? lerp(1.0, 1.06, prog(t, M.heelal, M.dicht)) : 1.02, cx: 960, cy: 420, naarX: 960, naarY: 440, dy: T.schok(t, M.val + 0.42, 14)[1] });
}

// ---------- Scène 14: de zolder ----------
function zolder(t) {
  const d = D.decorB({ t, kaarsAan: true }), VL = { x: 740, y: 1330, s: 1.02 }, pakt = t >= M.pakt, neer = smooth(prog(t, M.neer, M.neer + 0.55));
  const oor = [84, -930], hr = sl(t, [[M.oor - 0.25, [120, -520]], [M.pakt, oor], [M.pakt + 0.1, [92, -938]], [M.inkt - 0.05, [176, -690]]]);
  const bl = g(V.brief({ zaad: 9 }) + g(V.afdruk({ r: -10 }), { s: 0.3 }), { x: -20, y: lerp(-66, 6, neer), s: 1.12, sy: lerp(1, 0.2, neer) });
  const Q = {
    veer: !pakt, l: [-140, lerp(-590, -512, neer)], handL: neer < 0.7 ? 'greep' : 'plat', vastL: neer < 1 ? bl : '', r: hr, handR: t < M.oor ? 'plat' : 'greep', voorR: t > M.oor, vastR: pakt ? g(V.ganzenveer({ inkt: false }), { r: sl(t, [[M.pakt, 52], [M.inkt - 0.05, 24]]), s: sl(t, [[M.pakt, 0.86], [M.inkt, 1]]) }) : '', adem: Math.sin(t * 1.6),
    kr: sl(t, [[41.2, -4], [43.0, -4], [43.7, 0], [M.pakt, 5], [M.inkt, 0]]), kop: { look: sl(t, [[41.2, -0.9], [43.4, -0.9], [43.55, 0, 'snel'], [M.pakt + 0.1, 0], [M.pakt + 0.3, 0.8]]), lookY: sl(t, [[43.4, 1], [43.55, 0.1, 'snel'], [M.pakt + 0.3, 0.8]]), brow: -0.1, mond: sl(t, [[44.0, 0], [44.5, 0.9]]), lid: 0.12, blink: T.knipper(t, 42.1, 43.42, 43.95) },
  };
  const liggend = neer >= 1 ? g(bl, { x: VL.x - 140 * VL.s, y: VL.y - 512 * VL.s, s: VL.s }) : '';
  return T.camera(d.achter + D.waslijn({ y0: 150, y1: 140, s: 0.8, t: t * 0.4, brieven: ['GALILEO', 'PASCAL', 'NEWTON', 'LAZARUS'].map((naam) => ({ naam })) }) + P.aanTafel(P.vrain, Q, VL, d.meubel + g(V.kaars(t), { x: 1100, y: 806 }) + g(V.inktpot(), { x: 980, y: 806 }) + liggend), { z: 1.6, cx: 790, cy: 540, naarX: 960, naarY: 485 });
}
function inktpot(t) {
  const X = 900, top = 880 - 67 * 5, S = 2.7, gy = sl(t, [[M.inkt, 150], [M.dip, top - 60], [M.uit - 0.05, top - 60], [M.uit + 0.35, 210]]), tip = gy + 52 * S + 4;
  const q = prog(t, M.uit + 0.2, M.los), vy = t < M.los ? tip + 10 * q : lerp(tip + 10, top, prog(t, M.los, M.drup) ** 2), dr = t < M.uit + 0.2 || t > M.drup ? '' : g(p([[0, -26], [13, 2], [8, 16], [-8, 16], [-13, 2]], '#1d2350', 4), { x: X, y: vy + 14, s: 0.35 + 0.75 * q });
  const r = prog(t, M.drup, M.drup + 0.6), golf = r > 0 && r < 1 ? `<ellipse cx="${X}" cy="${top}" rx="${(12 + 62 * r).toFixed(1)}" ry="${(3 + 13 * r).toFixed(1)}" fill="none" stroke="#7f95c4" stroke-width="5" stroke-opacity="${(1 - r).toFixed(2)}"/>` : '';
  const spat = r > 0 && r < 0.6 ? [-1, 1].map((s) => ell(X + s * (20 + r * 60), top - 70 * Math.sin((r / 0.6) * Math.PI), 6, 7, '#1d2350')).join('') : '';
  const arm = g(P.vrainArm({ hand: 'schrijf', hoek: -16, lang: 900, vast: V.ganzenveer({ inkt: t > M.dip }) }), { x: X, y: gy, s: S });
  return T.camera(rect(-200, -200, 2320, 1500, '#1c1420') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => line([[i * 260 - 60, -200], [i * 260 - 60, 800]], 6, '#120d18')).join('') + D.gloed(1560, 430, 900 + Math.sin(t * 9) * 14, false, 0.9) + p([[-300, 760], [2300, 760], [2300, 1400], [-300, 1400]], '#7d4f30', 7) + [840, 960].map((y) => line([[-300, y], [2300, y]], 5, '#4a2a1c')).join('') +
    f([[620, 900], [1130, 872], [1000, 850], [700, 860]], '#3a2420', 0.7) + g(V.kaars(t, { h: 90 }), { x: 1560, y: 880, s: 3.4 }) + g(V.brief({ zaad: 9 }) + g(V.afdruk({ r: -10 }), { s: 0.3 }), { x: 330, y: 850, s: 2.4, sy: 0.22 }) + g(V.inktpot(), { x: X, y: 880, s: 5 }) + golf + `<clipPath id="inktrand"><rect x="-300" y="-900" width="2600" height="${(900 + top + 2).toFixed(1)}"/></clipPath><g clip-path="url(#inktrand)">${arm}</g>` + dr + spat, { z: 1.02 + 0.05 * prog(t, M.inkt, DUUR), cx: 960, cy: 560 });
}

// ---------- Montage ----------
const SCENES = [[0, opening], [M.duik[1], schimmen], [M.wand, wand], [M.fransman, fransman], [M.buiten, buiten], [M.zaal, zaalleg], [M.doek, doekappel], [M.leg, vergelijk], [M.boek, iemand], [M.aan, jongen], [M.heelal, heelal], [M.zolder, zolder], [M.inkt, inktpot]];
const beeld = (t) => SCENES.filter(([a]) => t >= a - 1e-6).at(-1)[1](t);
export const frame = (t) => kader(beeld(t) + D.VIGNET + T.plaats(t, '1867', 16.55, M.zaal, { x: 1560, y: 260, maat: 170 }) + T.veeg(t, M.wand) + T.veeg(t, M.buiten) + T.hoofdstuktitel(t, 4, H.titel, { y: 480 }) + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
