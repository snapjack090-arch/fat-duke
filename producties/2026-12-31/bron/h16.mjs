// Hoofdstuk 16: FORTY YEARS. Scène 59-62, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import { tweeBazen } from './h7.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[15];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);

// Momenten die ook het geluid gebruikt
export const M = {
  fisk: 2.45, twee: 3.02, la: 3.5, in: [3.68, 3.92], dicht: 4.34, staat: 4.55, hang: 4.82, breed: 5.08, leeg: 5.45,
  bureau: 6.35, boei: [8.05, 8.32], inkt: 9.05, schuif: 9.45, weg: 10.15, blad: 10.5, op: 10.92,
  cel: 11.35, sleutel: 11.62, deur: 11.95, loop: 12.6, kaart: 13.9, ren: 14.2, rem: 15.85, grens: 16.3, stempel: 16.62, wenk: [16.95, 17.25, 17.55], tenen: 17.75, thuis: 19.0,
  zaal: 19.42, klik: 21.55, muur: 22.75, plak0: 22.95, plak1: 25.5, blad40: 25.9, tik: [26.75, 27.2, 27.65], barnard: 28.42, stoel: 29.15, knik: 30.1, eigen: 30.65, licht: 31.6, hamer: 34.15, kijk: 34.5,
  lees: 35.3, spiek: 37.35, stapel: 38.35, plof: 39.35, wiebel: 39.95, boot: 41.05, dek: 42.5, zwaai: 43.45, kade: 44.45, bijt: 45.25, stop: 46.3, valt: 47.0, land: 47.38, terug: 48.05,
};

// Mouwen die nog niet bestonden: de bijrolmouw in een andere kleur
const KLEUR = { hoffman: ['#e9dcb8', '#a9966a', '#e39f7c', '#9c5742'], agent: ['#2b3a63', '#131b33', '#e8bb98', '#a87356', '#d9a23c', '#8a5a1c'], barnard: ['#33293f', '#150f1c', '#dda07a', '#935540', '#c22c3c', '#6e1422'], shearman: ['#6e2a3c', '#38121f', '#e8bb98', '#a87356'] };
const mouwarm = (wie, o) => { const k = KLEUR[wie]; return P.losseArm({ wie: 'secretaris', ...o }).replaceAll('#7a7f8c', k[0]).replaceAll('#454956', k[1]).replaceAll('#e8bb98', k[2]).replaceAll('#a87356', k[3]).replaceAll('#efe5cb', k[4] ?? '#efe5cb').replaceAll('#a3987e', k[5] ?? '#a3987e'); };

// ==================== Scène 59: het bord ====================
const KAAL = V.bordInCharge({ plankjes: [], haak: 0 });
const LOS_FISK = tweeBazen({ twee: false, zak: 34 }).slice(KAAL.length), LOS_TWEE = tweeBazen({ fisk: false, zak: 34 }).slice(KAAL.length); // zelfde plankjes als in hoofdstuk 7 tot 15, oorsprong op de haak
const STAAT = (r = 0) => g(V.plankje({ tekst: 'STATE OF\nNEW YORK' }), { s: 1.12, r });
const HK = [1010, 265], BS = D.BORD_A.s;
const kantoor = (o = {}) => D.decorA({ boeken: 0, bord: false, hoed: true, klok: [10, 30], ...o }).achter;
const haakTip = line([[-7, -36], [-9, -29], [2, -27]], 7, '#ffd97a');
const bord = (inhoud = '', haak = 0) => g(V.bordInCharge({ plankjes: [], haak }) + inhoud + (inhoud ? haakTip : ''), D.BORD_A);
const ophang = (svg, r = 0) => g(svg, { x: 0, y: -34, r });
function bordAf(t) { // één hand in zomerjas haalt eerst FISK en dan RECEIVER NO. 2 van de haak
  const los1 = t > M.fisk, los2 = t > M.twee, w1 = Math.sin(t * 1.5) * 0.8;
  const pak = (t0, x0) => { const inn = easeOut(prog(t, t0 - 0.42, t0)), uit = easeIn(prog(t, t0 + 0.04, t0 + 0.42)); return [x0 + (1 - inn) * 560 + uit * 760, 330 + (1 - inn) * 210 - 26 * bult(t, t0, t0 + 0.25) + uit * 250]; };
  const nr2 = t > M.fisk + 0.45, t0 = nr2 ? M.twee : M.fisk, [hx, hy] = nr2 ? pak(M.twee, 1120) : pak(M.fisk, 1075);
  const vast = nr2 ? los2 : los1, plank = vast ? g(nr2 ? LOS_TWEE : LOS_FISK, { x: hx - (nr2 ? 140 : 84), y: hy - (nr2 ? 118 : 56), s: BS, r: 7 * prog(t, t0, t0 + 0.3) }) : '';
  const w = kantoor() + bord((los2 ? '' : ophang(LOS_TWEE, w1 * 0.8 + naveer(t - M.fisk, 5))) + (los1 ? '' : ophang(LOS_FISK, w1)), los2 ? naveer(t - M.twee, 26, 1.2, 12) : 0) + plank + (t > M.fisk - 0.45 ? g(mouwarm('hoffman', { van: 40 }), { x: hx, y: hy, s: 1.35 }) : '');
  return cam(w, sl(t, [[0, 1.55], [2.2, 1.72], [M.la, 1.84]]), 1010, sl(t, [[0, 330], [M.la, 315]]));
}
const KASTJE = rect(-300, -300, 2520, 1700, '#6b2f38') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => rect(-200 + i * 260, -300, 110, 900, '#5a2530')).join('') + p([[140, 420], [1780, 420], [1780, 1400], [140, 1400]], '#7a4329', 9) + f([[1480, 424], [1776, 424], [1776, 1400], [1420, 1400]], '#4d2819') + p([[90, 356], [1830, 356], [1830, 424], [90, 424]], '#a8633a', 9) + f([[96, 398], [1826, 398], [1826, 419], [96, 419]], '#6d3d22');
function inLa(t) { // twee plankjes in een la, en dicht
  const dicht = easeIn(prog(t, M.dicht - 0.2, M.dicht)), val = (t0) => easeIn(prog(t, t0 - 0.24, t0)), S = 2.2;
  const pl = (svg, i, x, y, r) => { const k = val(M.in[i]); return k <= 0 || dicht > 0.7 ? '' : g(svg, { x, y: lerp(-380, y, k) + dicht * 150 - naveer(t - M.in[i], 9, 10, 28), r: lerp(r * 5, r, k), s: 0.72, sy: 1 - dicht * 0.8 }); };
  const la = V2.la({ dicht, inhoud: pl(LOS_TWEE, 1, 4, -172, -3) + pl(LOS_FISK, 0, -40, -76, 5) });
  const hand = t > M.dicht - 0.42 ? g(mouwarm('hoffman', { van: 74, hand: 'plat' }), { x: 1110, y: lerp(1050, 800, easeOut(prog(t, M.dicht - 0.42, M.dicht - 0.2))) - dicht * 130, s: 1.7 }) : '';
  return cam(KASTJE + g(la, { x: 960, y: 720, s: S }) + hand, sl(t, [[M.la, 1.0], [M.staat, 1.07]]), 960, sl(t, [[M.la, 580], [M.staat, 600]]), stoot(t, M.dicht, 9));
}
function staatOp(t) { // het nieuwe plankje, en dan twee mannen met lege handen
  const op = t > M.hang, k = easeOut(prog(t, M.staat - 0.1, M.hang)), uit = easeIn(prog(t, M.hang + 0.05, M.hang + 0.32)), leeg = sl(t, [[M.breed + 0.1, 0], [M.leeg, 1, 'snel']]), kijk = sl(t, [[5.75, 0], [5.9, 1, 'snel']]);
  const [px, py] = [HK[0] + (1 - k) * 520, HK[1] + (1 - k) * 240 - 14 * bult(t, M.staat, M.hang)];
  const plank = op ? '' : g(STAAT(8 * (1 - k)), { x: px, y: py, s: BS }), hand = uit < 1 ? g(mouwarm('hoffman', { van: 42 }), { x: px + 118 + uit * 700, y: py + 66 + uit * 420, s: 1.35 }) : '';
  const ram = g(Q.ramseyX({ draai: 0.3, l: mix([-150, -480], [-205, -590], leeg), r: mix([140, -480], [185, -600], leeg), handL: 'open', handR: 'open', adem: Math.sin(t * 2), kr: 5 * leeg * (1 - kijk), kop: { grijs: GRIJS, look: lerp(0.7, 0.9, kijk), lookY: leeg * (1 - kijk), trek: kijk, brow: -0.4, blink: T.knipper(t, 5.65) } }), { x: 500, y: 1000, s: 0.8 });
  const fi = g(Q.fiskX({ draai: -0.3, l: mix([-190, -330], [-268, -480], leeg), r: mix([190, -330], [268, -480], leeg), handL: 'open', handR: 'open', adem: Math.sin(t * 2.3), kr: -5 * leeg * (1 - kijk), kop: { look: lerp(-0.7, -0.9, kijk), lookY: leeg * (1 - kijk), blij: lerp(0.6, 0.1, leeg), brow: -0.6, mond: -0.3, liftL: kijk, blink: T.knipper(t, 5.7) } }), { x: 1540, y: 1000, s: 0.9 });
  const w = kantoor() + bord(op ? ophang(STAAT(), naveer(t - M.hang, 7, 2.6, 11)) : '', op ? 0 : naveer(t - M.staat + 0.2, 10)) + ram + fi + plank + hand;
  return cam(w, sl(t, [[M.staat, 2.14], [M.breed, 2.1], [5.45, 1.02, 'snel'], [M.bureau, 1.07]]), sl(t, [[M.breed, 1010], [5.45, 1010, 'snel']]), sl(t, [[M.staat, 330], [M.breed, 330], [5.45, 545, 'snel']]), stoot(t, M.hang, 6));
}

// ==================== Scène 60: gearresteerd, vrij, gevlucht ====================
const DI = D2.decorI({ koffers: false, klok: [4, 40], bureauLeeg: true });
const HX = 960, HY = 1150, HS = 0.85, hp = (X, Y) => [(X - HX) / HS, (Y - HY) / HS];
function hoffLeest(t) { // hij leest een stuk en laat zich niet storen
  const schuif = sl(t, [[M.schuif - 0.3, 0], [M.schuif, 1], [M.schuif + 0.42, 1], [M.schuif + 0.75, 0]]), inktX = sl(t, [[M.schuif, 1100], [M.schuif + 0.4, 1230]]), sla = bult(t, M.blad - 0.2, M.blad + 0.3), op = sl(t, [[M.op, 0], [M.op + 0.12, 1, 'snel']]);
  const hand = mix(mix(hp(1050, 640), hp(inktX + 28, 668), schuif), hp(930, 590), sla);
  const a = { hoed: false, l: hp(850, 640), handL: 'greep', vastL: g(V2.velTekst({ zaad: 4 }), { x: 92, y: -52, r: 2, s: 0.86 }), r: hand, handR: schuif > 0.3 ? 'plat' : 'greep', ...(sla > 0.02 || schuif > 0.02 ? { buigR: -0.8 } : {}), adem: Math.sin(t * 1.8), kr: 3 - 3 * op, kop: { look: op ? sl(t, [[M.op, 0], [11.05, -0.8, 'snel'], [11.18, 0.8, 'snel']]) : Math.sin(t * 2.6) * 0.35, lookY: 1 - op, brow: 0.3 - op * 0.6, liftL: op, liftR: op, mond: -0.5, blink: T.knippert(t, 5) } };
  const kb = prog(t, M.blad - 0.15, M.blad + 0.25), flap = sla > 0.02 ? g(V2.velTekst({ zaad: 6 }), { x: lerp(960, 880, kb), y: 590 - 26 * sla, s: 0.8, sx: Math.max(0.12, Math.abs(Math.cos(kb * Math.PI))), r: -6 * sla }) : '';
  return P.aanTafel(Q.hoffman, a, { x: HX, y: HY, s: HS }, DI.meubel + g(V2.inktpot(), { x: inktX, y: 704, s: 0.8 }) + g(V.stapel(45, { b: 130, zaad: 3 }), { x: 620, y: 702 }), 700) + flap;
}
const RX = 420, VX = 1500;
// Twee gearresteerden, elk aan een kant van het bureau; uit: hoe ver ze al weggetrokken zijn
function arrestanten(t, uit = 0) {
  return [[-1, RX, M.boei[0]], [1, VX, M.boei[1]]].map(([z, X, mo], i) => {
    const Y = 1000, s = 0.8, vast = t > mo, komt = easeOut(prog(t, mo - 0.95, mo - 0.12)), x = X + z * uit * 760, wy = i ? -470 : -520, knik = naveer(t - mo, 12, 7, 24), schrik = vast ? 1 : 0;
    const l = [-52, wy + knik], r = [52, wy + knik], ax = lerp(z < 0 ? -240 : 2160, x + z * 96, komt), ay = Y + (wy + 20) * s + knik, leun = uit > 0 ? z * 7 : 0;
    const kop = { look: vast && t < 9.4 ? 0 : -z * 0.8, lookY: vast && t < mo + 0.75 ? 1 : 0, wide: vast && t < mo + 0.4 ? 0.8 : 0, brow: i ? 0.6 : -0.3, blink: T.knippert(t, i + 1) };
    const fig = i ? Q.valkenburgX({ draai: -0.4, l, r, leun, handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { mond: -0.7, ...kop } }) : Q.ramseyX({ draai: 0.4, l, r, leun, handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { grijs: GRIJS, trek: schrik, ...kop } });
    const by = vast ? Y + (wy - 4) * s + knik : ay - 4, bx = vast ? x : ax - z * 92;
    return g(fig, { x, y: Y, s }) + (t > mo - 1 ? g(V2.boeien({ open: vast ? 0 : 1 }), { x: bx, y: by, s: 0.62, r: vast ? 0 : z * -8 }) + g(mouwarm('agent', { van: z < 0 ? 196 : -16, knik: z < 0 ? -1 : 1 }), { x: vast ? x + z * 80 : ax, y: by + 4, s: 1.25 }) : '');
  }).join('');
}
function bureau(t) {
  return cam(DI.achter + hoffLeest(t) + arrestanten(t), sl(t, [[M.bureau, 1.0], [M.inkt, 1.06]]), 960, sl(t, [[M.bureau, 556], [M.inkt, 550]]), stoot(t, M.boei[0], 5));
}
function doorlezen(t) { // alleen de inktpot moet even opzij
  const uit = easeIn(prog(t, M.weg, M.weg + 0.75)), aanloop = uit > 0 ? 0 : -0.012 * bult(t, M.weg - 0.25, M.weg);
  return cam(DI.achter + hoffLeest(t) + arrestanten(t, uit + aanloop), sl(t, [[M.inkt, 1.36], [M.weg, 1.42], [M.cel, 1.6]]), 960, sl(t, [[M.inkt, 520], [M.cel, 480]]));
}
function cel(t) { // ochtend: de sleutel draait, de deur zwaait open, ze lopen eruit
  const open = sl(t, [[M.deur, 0], [M.deur + 0.36, 1, 'snel']]), d = D2.decorCel({ deur: open }), s = 0.72, sta = t > M.deur + 0.3, loopt = t > M.loop, v = 520, u = Math.max(0, t - M.loop), draai = sl(t, [[M.sleutel, 0], [M.sleutel + 0.22, 80, 'snel']]);
  const stap = (H0) => (v * u) / (380 * s * (H0 / 430)), hup = sta ? 24 * bult(t, M.deur + 0.3, M.deur + 0.55) : 0, zit = { houding: 'zit', zitH: 270 };
  const kop = (n) => ({ look: sta ? 0.8 : 0.5, blink: Math.max(T.knippert(t, n), sta && t < M.deur + 0.42 ? 1 : 0) });
  const ram = g(Q.ramseyX(loopt ? { houding: 'loop', draai: 0.8, fase: stap(520), kop: { grijs: GRIJS, ...kop(1), trek: 1 } } : sta ? { draai: 0.5, l: [-40, -600], r: [60, -600], handL: 'greep', handR: 'greep', kop: { grijs: GRIJS, ...kop(1) } } : { ...zit, kr: 4, adem: Math.sin(t * 2), kop: { grijs: GRIJS, ...kop(1), lookY: t < M.sleutel ? 1 : 0 } }), { x: 765 + v * u, y: 985 - hup, s });
  const vv = g(Q.valkenburgX(loopt ? { houding: 'loop', draai: 0.8, fase: stap(410) + 0.3, kop: kop(3) } : sta ? { draai: 0.5, l: [-60, -500], r: [40, -510], handL: 'greep', handR: 'greep', kop: kop(3) } : { ...zit, draai: 0.2, adem: Math.sin(t * 2 + 1), kop: { ...kop(3), lid: t < M.sleutel ? 0.7 : 0 } }), { x: 985 + v * u, y: 985 - hup * 0.8, s });
  const wegA = easeIn(prog(t, M.deur - 0.06, M.deur + 0.22)), sleutel = wegA < 1 ? g(mouwarm('agent', { van: 168, knik: -1, vast: g(V2.sleutelbos({ draai: -draai }), { x: 20, y: -4, s: 0.8 }) }), { x: 612 - wegA * 800, y: 556, s: 1.35 }) : '';
  const w = d.achter + (loopt ? d.tralies + vv + ram : vv + ram + d.tralies) + sleutel;
  return cam(w, sl(t, [[M.cel, 1.32], [M.deur + 0.3, 1.2], [M.kaart, 1.12]]), sl(t, [[M.cel, 860], [M.loop, 900], [M.kaart, 1060]]), sl(t, [[M.cel, 620], [M.kaart, 580]]), stoot(t, M.deur + 0.34, 7));
}
const KAART = D.decorK({ lijn: 1, namen: [], streken: false }).achter, AL = D.PLAATS.albany;
const STIP = p(V.veelhoek(...AL, 19, 8, 0.5), V.K.goud, 5) + ell(...AL, 6, 6, '#0b0910') + text('ALBANY', AL[0] - 34, AL[1] - 22, 40, { sw: 9, anchor: 'end', ls: 2 });
const PADX = [AL[0] + 22, 1660], PADY = AL[1] + 6;
function vlucht(t) { // er staat een houten president op de kaart, en die heeft haast
  const inn = easeOut(prog(t, M.kaart, M.kaart + 0.16)), x = lerp(...PADX, prog(t, M.ren, M.rem) ** 1.15), rent = t > 14.05 && t < M.rem, om = t > 16.02;
  const stof = [0, 1, 2, 3, 4, 5].map((i) => { const u = t - (M.ren + 0.05 + i * 0.27), X = lerp(...PADX, clamp((i * 0.27) / (M.rem - M.ren)) ** 1.15); return u > 0 && u < 0.6 ? g(V.stofwolk(u / 0.6, { richting: 180 }) ?? '', { x: X - 18, y: PADY - 4, s: 0.22 }) : ''; }).join('');
  const w = KAART + STIP + stof + g(Q.pion({ fase: rent ? t * 5.5 : 0, blik: om ? -1 : rent ? 0.8 : Math.sin(t * 30) }), { x, y: PADY - (1 - inn) * 60, s: 0.42, r: rent ? 12 : t >= M.rem ? naveer(t - M.rem, -20, 6, 18) : 0 });
  return cam(w, sl(t, [[M.kaart, 2.5], [M.ren, 2.3], [M.grens, 2.15]]), sl(t, [[M.kaart, 1330], [M.ren, 1360], [M.rem + 0.1, 1570]]), sl(t, [[M.kaart, 440], [M.grens, 450]]));
}
function terug(t) { // een mouw met rode voering; de stempel gaat opzij, de vinger wenkt
  const inn = easeOut(prog(t, M.grens, M.grens + 0.22)), neer = easeIn(prog(t, M.stempel - 0.14, M.stempel)), wenkt = t > M.stempel + 0.2, wk = M.wenk.reduce((a, m) => a + bult(t, m, m + 0.26), 0), klop = bult(t, M.thuis - 0.05, M.thuis + 0.2);
  const u = prog(t, M.tenen, M.thuis), n = 7, st = (Math.floor(u * n) + smooth(clamp(((u * n) % 1) * 1.6))) / n, x = lerp(PADX[1], AL[0] + 52, Math.min(1, st)), loopt = t > M.tenen && t < M.thuis;
  const schrik = bult(t, M.stempel, M.stempel + 0.25) * 16, stX = 1120, stY = 604, sx = lerp(stX + 130, stX, inn), sy = lerp(stY - 60, stY, neer) + (1 - inn) * 300;
  const pos = wenkt ? mix([stX, stY], [1236, 586], easeOut(prog(t, M.stempel + 0.2, M.stempel + 0.4))) : [sx, sy];
  const arm = g(mouwarm('barnard', { van: 74, hand: wenkt ? 'open' : 'greep', hr: wenkt ? -24 + wk * 46 : 0 }), { x: pos[0], y: pos[1] - wk * 10 + klop * 10, s: 1.05 });
  const w = KAART + STIP + g(Q.pion({ fase: loopt ? st * n * 0.5 + 0.0001 : 0, tenen: t > M.tenen - 0.2, blik: t > M.thuis ? -0.6 : -1 }), { x, y: PADY - schrik, s: 0.42, r: t < M.tenen ? Math.sin(t * 40) * 2.2 : loopt ? -5 : 0 }) + g(V.stempel({ tekst: 'STOP' }), { x: sx, y: sy, s: 0.6 }) + arm;
  return cam(w, sl(t, [[M.grens, 1.95], [M.tenen, 2.0], [M.zaal, 2.3]]), sl(t, [[M.grens, 1410], [M.tenen, 1400], [M.zaal, 1300]]), sl(t, [[M.grens, 500], [M.zaal, 490]]), stoot(t, M.stempel, 7));
}

// ==================== Scène 61: veertig jaar ====================
const KOPJE = Q.portret('ramsey', { lijst: false });
const jaar = (n, kop) => p([[-92, -118], [92, -118], [92, 118], [-92, 118]], '#e8dab4', 6) + f([[70, -115], [89, -115], [89, 115], [50, 115]], '#c8b27c') + p([[-92, -118], [92, -118], [92, -62], [-92, -62]], '#8d2430', 5) + text(`YEAR ${n}`, 0, -73, 44, { fill: '#f4ead2', sw: 0, ls: 2 }) + g(kop ? Q.portret('ramsey', { lijst: false, kop }) : KOPJE, { y: 27, s: 0.88 });
const SCHEEF = (i) => Math.sin(i * 7.3) * 3;
const WX = (i) => (i < 20 ? 345 + (i % 10) * 104 + (i % 10 > 4 ? 294 : 0) : 384 + (i % 10) * 128); // de weegschaal boven de tafel blijft vrij
const WANDJ = Array.from({ length: 40 }, (_, i) => g(jaar(i + 1), { x: WX(i), y: 148 + Math.floor(i / 10) * 112, s: 0.44, r: SCHEEF(i) })).join('');
const Ed = (licht) => D.decorE({ gordijn: 'rood', licht });
const ZS = 0.85, SX = 770, SY = 1125, BY = 1085, BLADY = 560, LAMP = [1000, 566];
const sp = (X, Y) => [(X - SX) / ZS, (Y - SY) / ZS], bp = (BX, X, Y) => [(X - BX) / ZS, (Y - BY) / ZS];
// Shearman en Barnard achter dezelfde tafel; licht 0..1 laat de lamp hoger komen
function tafel(t, sh, ba, { BX = 1165, licht = 0, spul = '' } = {}) {
  const d = Ed(licht), A = { benen: false, adem: Math.sin(t * 2), ...sh, kop: { blink: T.knippert(t, 6), ...(sh.kop ?? {}) } }, B = { benen: false, adem: Math.sin(t * 1.7 + 1), ...ba, kop: { blink: T.knippert(t, 3), ...(ba.kop ?? {}) } };
  const r = lerp(360, 1700, licht ** 1.4) * (1 + 0.02 * Math.sin(t * 11) + 0.015 * Math.sin(t * 17));
  const w = d.achter + WANDJ + g(Q.shearman(A), { x: SX, y: SY, s: ZS }) + g(Q.barnard(B), { x: BX, y: BY, s: ZS }) + d.balie + g(V2.olielamp({ t }), { x: LAMP[0], y: LAMP[1], s: 0.9 }) + spul
    + g(Q.shearman({ ...A, deel: 'voor', rand: (BLADY - SY) / ZS }), { x: SX, y: SY, s: ZS }) + g(Q.barnard({ ...B, deel: 'voor', rand: (BLADY - BY) / ZS }), { x: BX, y: BY, s: ZS }) + d.voor;
  return w + D2.duister({ x: LAMP[0], y: 400, r, op: 0.93 * (1 - licht ** 2) });
}
const horloge = (t) => g(Q.zakhorloge({ uur: 11, min: 40, sec: Math.floor(t * 2) * 30 }), { y: -58, s: 0.95 });
const HORLOGE_DICHT = g(p(V.veelhoek(0, 0, 50, 14, 0.5), V.K.goud, 6) + p(V.veelhoek(0, 0, 26, 8, 0.5), V.K.goudS, 4), { y: -58, s: 0.95 });
const BARN0 = { draai: -0.4, l: [-150, -560], r: [110, -560], handL: 'plat', handR: 'plat', kop: { look: -0.8, mond: 0.2 } };
function wachten(t) { // bijna donker: hij klikt zijn horloge dicht en vouwt zijn handen. Hij heeft de tijd
  const weg = sl(t, [[M.klik, 0], [M.klik + 0.35, 1]]), kijk = sl(t, [[20.95, 0], [21.15, 1, 'snel']]);
  const sh = { horloge: false, draai: lerp(0.35, 0.15, weg), l: mix(sp(660, 556), sp(735, 545), weg), handL: 'plat', r: mix([140, -700], sp(800, 540), weg), handR: 'greep', vastR: weg < 0.75 ? (t > M.klik ? HORLOGE_DICHT : horloge(t)) : '', kr: kijk * -3, kop: { look: lerp(0.6, 0.1, kijk), lookY: 1 - kijk, mond: lerp(-0.2, 0.8, weg), liftL: weg, brow: 0.3, blink: T.knipper(t, 20.3, 22.0) } };
  return cam(tafel(t, sh, BARN0, { BX: 1290 }), sl(t, [[M.zaal, 2.25], [M.muur, 1.95]]), sl(t, [[M.zaal, 800], [M.muur, 850]]), sl(t, [[M.zaal, 380], [M.muur, 395]]));
}
export const JM = (i) => M.plak0 + (M.plak1 - M.plak0) * (i / 39) ** 0.62; // steeds sneller
const JGX = (i) => 250 + (i % 10) * 236, JGY = (i) => 190 + Math.floor(i / 10) * 280;
const GORDIJN = rect(-600, -500, 4000, 2600, '#a3222f') + Array.from({ length: 22 }, (_, i) => f([[-500 + i * 180, -500], [-410 + i * 180, -500], [-410 + i * 180, 2100], [-470 + i * 180, 2100]], '#6b1322') + f([[-574 + i * 180, -500], [-550 + i * 180, -500], [-558 + i * 180, 2100], [-582 + i * 180, 2100]], '#c23a44')).join('');
function muur(t) { // het ene na het andere jaar, telkens met hetzelfde portret
  let s = GORDIJN, n = 0;
  for (let i = 0; i < 40; i++) { const u = t - JM(i); if (u > -0.08) n = i; if (u > 0) s += g(jaar(i + 1), { x: JGX(i), y: JGY(i), s: 1.02 * (u < 0.14 ? lerp(1.3, 1, u / 0.14) : 1), r: SCHEEF(i) + naveer(u, 5, 7, 20) }); }
  const hand = n < 9 ? g(mouwarm('shearman', { van: 62, hand: 'plat' }), { x: JGX(n) + 60, y: JGY(n) + 90 + 30 * bult(t, JM(n) - 0.05, JM(n) + 0.25) + easeIn(prog(t, JM(8), JM(9))) * 800, s: 1.5 }) : '';
  return cam(s + hand, sl(t, [[M.muur, 1.9], [JM(3), 1.75], [M.plak1, 0.8], [M.blad40, 0.78]]), sl(t, [[M.muur, 440], [JM(3), 720], [M.plak1, 1312]]), sl(t, [[M.muur, 270], [JM(3), 290], [M.plak1, 665]]));
}
function achterna(t) { // het laatste blad, van dichtbij. Hij tikt het portret op de neus
  const tik = M.tik.reduce((a, m) => a + bult(t, m - 0.14, m + 0.1), 0), na = M.tik.filter((m) => t > m).length, zie = sl(t, [[M.blad40, 0], [26.25, 1]]);
  const blad = g(jaar(40, { look: tik > 0.2 ? -0.9 : na ? -0.7 : 0, lookY: 0, wide: na ? 0.9 : 0, brow: na ? -1 : 0, trek: na ? 0 : 1, blink: M.tik.some((m) => t > m && t < m + 0.09) ? 1 : 0 }), { x: 0, y: -96, s: 0.92, r: 3 - naveer(t - (M.tik[na - 1] ?? 99), 5, 6, 26) });
  const grip = mix(sp(890, 545), sp(890, 505), zie), sh = { draai: 0.35, tussen: g(blad, { x: grip[0], y: grip[1] }), r: grip, handR: 'greep', l: mix(sp(700, 520), sp(858, 458), tik), handL: 'wijs', voorL: true, buigL: -0.8, kr: 5 * zie, kop: { look: 0.8, lookY: 0.7, mond: 1, brow: na > 2 ? 0.8 : 0, liftR: 1, blink: T.knipper(t, 26.4, 28.0) } };
  return cam(tafel(t, sh, BARN0, { BX: 1290 }), sl(t, [[M.blad40, 2.0], [M.barnard, 2.2]]), sl(t, [[M.blad40, 830], [M.barnard, 830]]), sl(t, [[M.blad40, 390], [M.barnard, 385]]));
}
const WACHT = { draai: 0.4, l: sp(690, 550), r: sp(800, 546), handL: 'plat', handR: 'plat', kop: { look: 0.8, mond: 0.7 } };
const eigenBlaadjes = () => [-14, 2, 18].map((r, i) => g(V2.kalenderblad({ kr: 0.1 }), { x: (i - 1) * 26, y: -76, s: 0.72, r })).join('');
function barnardErbij(t) { // de ander schuift aan, knikt, en heeft zelf ook nog een paar blaadjes
  const bx = sl(t, [[M.stoel, 1290], [M.stoel + 0.18, 1245, 'snel'], [M.stoel + 0.3, 1245], [M.stoel + 0.52, 1165, 'snel']]), knik = bult(t, M.knik, M.knik + 0.24) + 0.7 * bult(t, M.knik + 0.24, M.knik + 0.48), eg = sl(t, [[M.eigen - 0.25, 0], [M.eigen, 1, 'snel']]), schuift = t > M.stoel - 0.1 && t < M.stoel + 0.55;
  const ba = { draai: -0.4, l: bp(bx, bx - 95, 552), handL: 'plat', buigL: -0.8, r: mix(schuift ? bp(bx, bx + 130, 556) : [96, -560], [150, -700], eg), handR: eg > 0.05 ? 'greep' : 'plat', buigR: -0.8, vastR: eg > 0.4 ? eigenBlaadjes() : '', ky: knik * 16 - (schuift ? 10 : 0), kr: knik * 3, leun: -4 * prog(t, M.stoel + 0.5, M.knik), kop: { look: eg > 0.5 && t < 31.1 ? 0.7 : -0.8, lookY: knik > 0.4 ? 0.7 : 0, mond: sl(t, [[M.barnard, 0], [M.knik, 0.6], [M.eigen, 1]]), brow: 0.4, liftR: eg, blink: T.knipper(t, 28.9, 31.0) } };
  return cam(tafel(t, { ...WACHT, kr: 3 * eg, kop: { ...WACHT.kop, liftL: eg } }, ba, { BX: bx }), sl(t, [[M.barnard, 2.1], [M.licht, 1.85]]), sl(t, [[M.barnard, 1160], [M.stoel + 0.6, 1090], [M.licht, 1040]]), sl(t, [[M.barnard, 385], [M.licht, 365]]));
}
function lampOp(t) { // en dan zie je pas waar die twee zitten
  const k = sl(t, [[M.licht + 0.15, 0], [32.7, 1]]), hef = sl(t, [[33.75, 0], [34.02, 1], [M.hamer, 0, 'snel']]), pak = sl(t, [[32.9, 0], [33.35, 1]]), betrapt = t > M.kijk, terzij = sl(t, [[M.kijk, 0], [M.kijk + 0.12, 1, 'snel']]);
  const BX = 1165, heeft = t > 32.55, hand = mix(mix([150, -700], bp(BX, 1290, 545), prog(t, 32.2, 32.6)), mix(bp(BX, 1318, 500), [230, -800], hef), pak);
  const ba = { draai: lerp(-0.4, 0, terzij), l: bp(BX, BX - 95, 552), handL: 'plat', buigL: -0.8, r: hand, handR: 'greep', buigR: -0.8, vastR: heeft ? g(V2.hamer(), { r: lerp(lerp(64, 78, pak), 12, hef), s: 0.62 }) : t < 32.25 ? eigenBlaadjes() : '', kop: { look: lerp(-0.8, 0, terzij), mond: lerp(1, 0.1, terzij), brow: betrapt ? -0.5 : 0.5, liftR: terzij, wide: 0.4 * terzij, blink: T.knipper(t, 32.4, 34.95) } };
  const sh = { ...WACHT, draai: lerp(0.4, 0, terzij), kop: { look: lerp(0.8, sl(t, [[34.8, 0], [34.92, 0.8, 'snel']]), terzij), mond: lerp(0.7, -0.2, terzij), brow: -0.4 * terzij, liftL: terzij, blink: T.knipper(t, 33.2, 34.75) } };
  const spul = g(V2.hamerblok(), { x: 1405, y: 562, s: 0.62 }) + (heeft ? '' : g(V2.hamer(), { x: 1290, y: 548, r: 74, s: 0.62 }));
  return cam(tafel(t, sh, ba, { BX, licht: k, spul }), sl(t, [[M.licht, 1.85], [32.0, 1.83], [32.85, 1.04], [33.9, 1.0], [M.lees, 1.03]]), sl(t, [[M.licht, 1040], [32.0, 1035], [32.85, 960]]), sl(t, [[M.licht, 365], [32.0, 367], [32.85, 540]]), stoot(t, M.hamer, 6));
}

// ==================== Scène 62: de stapel, de boot en de mannen ====================
const VKY = 1228, VKS = 0.85, vkp = (vx, X, Y) => [(X - vx) / VKS, (Y - VKY) / VKS], STX = 1220, STH = 330;
const KANT = kantoor({ klok: [3, 10] }) + bord(ophang(STAAT())), MEUBEL = D.decorA({ boeken: 0, bord: false }).meubel;
const BLAD62 = V2.tijdschrift(), HOOGTE = Math.round(STH / 15) * 15 + 20;
function leest(t) { // hij kijkt over zijn blad naar de stapel, terug, en nog een keer
  const naar = sl(t, [[M.spiek - 0.95, 0], [M.spiek - 0.82, 1, 'snel'], [M.spiek - 0.4, 1], [M.spiek - 0.28, 0, 'snel'], [M.spiek + 0.12, 0], [M.spiek + 0.25, 1, 'snel']]), zak = sl(t, [[M.spiek + 0.25, 0], [M.stapel - 0.25, 1]]), lees = Math.sin(t * 4.2) * 0.45;
  const a = { draai: lerp(0, 0.5, naar), l: [-88, -590 + zak * 40], handL: 'greep', vastL: g(BLAD62, { x: 90, y: -34, r: Math.sin(t * 1.6) * 1.2 }), r: [92, -590 + zak * 40], handR: 'greep', voorR: true, adem: Math.sin(t * 2), kr: naar * 3, kop: { look: lerp(lees, 0.95, naar), lookY: 1 - naar, liftR: naar, mond: -0.5, blink: T.knipper(t, 35.9, 37.0, 37.95) } };
  const w = KANT + P.aanTafel(Q.valkenburgX, a, { x: 700, y: VKY, s: VKS }, MEUBEL + g(V.stapel(STH, { b: 220, zaad: 3 }), { x: STX, y: 782 }), 774);
  return cam(w, sl(t, [[M.lees, 1.34], [M.spiek - 0.9, 1.4], [M.stapel, 1.22]]), sl(t, [[M.lees, 760], [M.spiek - 0.9, 790], [M.stapel, 930]]), sl(t, [[M.lees, 540], [M.stapel, 545]]));
}
function erbovenop(t) { // het blad gaat op de stapel. Die houdt het net
  const X = 800, k = prog(t, M.stapel + 0.1, M.plof - 0.14), neer = easeIn(prog(t, M.plof - 0.14, M.plof)), op = t > M.plof, u = t - M.plof, druk = op ? 10 * Math.exp(-u * 7) * Math.cos(u * 24) : 0, wi = t > M.wiebel ? 3.4 * Math.sin((t - M.wiebel) * 7) * (1 - prog(t, 40.45, 40.7)) : 0, vang = sl(t, [[40.15, 0], [40.42, 1, 'snel']]);
  const top = 782 - HOOGTE, start = [930, 670], doel = [STX + 8, top - 4], hx = lerp(start[0], doel[0], smooth(k)), hy = lerp(lerp(start[1], doel[1] - 110, easeOut(k)), doel[1], neer);
  const plat = lerp(1, 0.3, easeOut(k)), mag = (x, y) => g(BLAD62, { x, y: y - 26 * plat - 8, s: 0.92, sy: plat, r: lerp(-6, -3, k) });
  const stapel = g(g(V.stapel(STH, { b: 220, zaad: 3 }), { sy: 1 - druk / 400 }) + (op ? mag(8, -HOOGTE + druk) : ''), { x: STX, y: 782, r: wi });
  const hand = op ? mix([doel[0] - 92, doel[1] - 34], [STX - 108, 610], sl(t, [[M.plof + 0.3, 0], [M.plof + 0.7, 1]])) : [hx - 92, hy - 34 * plat];
  const a = { draai: 0.6, leun: 4, r: vkp(X, ...mix(hand, [STX - 108 + wi * 2.4, 560], vang)), handR: op ? 'plat' : 'greep', voorR: true, l: vkp(X, 670, 778), handL: 'plat', adem: Math.sin(t * 2), kop: { look: 0.9, lookY: op && t < 40.6 ? 0 : 0.3, liftL: t > M.wiebel ? 1 : 0, wide: t > M.wiebel && t < 40.5 ? 0.6 : 0, mond: t > 40.55 ? 0.4 : -0.4, blink: T.knipper(t, 38.8, 40.65) } };
  const stof = op && u < 0.8 ? [-1, 1].map((z) => g(V.stofwolk(u / 0.8, { richting: z < 0 ? 180 : 0 }) ?? '', { x: STX + z * 110, y: top + 4, s: 0.5 })).join('') : '';
  const w = KANT + P.aanTafel(Q.valkenburgX, a, { x: X, y: VKY, s: VKS }, MEUBEL + stapel + stof, 774) + (op ? '' : mag(hx, hy));
  return cam(w, sl(t, [[M.stapel, 1.5], [M.plof, 1.66], [M.boot, 1.56]]), sl(t, [[M.stapel, 1060], [M.plof, 1110]]), sl(t, [[M.stapel, 500], [M.plof, 450], [M.boot, 470]]), stoot(t, M.plof, 9));
}
const salueert = (t, o = {}) => Q.fiskX({ steek: true, draai: -0.2, l: [-190, -330], r: [120, -790], handR: 'plat', hrR: -20, adem: Math.sin(t * 2.2), ...o, kop: { blij: 1, mond: 1, look: -0.6, blink: T.knippert(t, 4), ...(o.kop ?? {}) } });
function boot(t) { // tegen de avondlucht vaart de admiraal weg
  const u = t - M.boot, x = 760 + 150 * u, y = 806 + Math.sin(t * 1.6) * 4, s = 0.74, d = D2.decorJ({ moment: 'avond', t, stad: 1, x: 100 + u * 60 });
  const rook = D2.STOOMBOOT.pijpen.map(([a, b], i) => D.stoom(x + a * s, y + b * s, t + i * 0.7, { s: 0.75, drift: -260 })).join('');
  const w = d.achter + rook + g(g(salueert(t), { x: 640, y: -156, s: 0.24 }) + D2.stoomboot({ moment: 'avond', rad: t * 130 }), { x, y, s }) + d.water + d.voor;
  return cam(w, sl(t, [[M.boot, 1.14], [M.dek, 1.24]]), sl(t, [[M.boot, 960], [M.dek, 1090]]), 590);
}
// Mannen zonder jas die hun muntjes tellen; op: hoe ver ze gestopt zijn en opkijken, laag: kijken naar de grond
const MAN = [[1, 'breed'], [0, 'kast'], [4, 'kast'], [3, 'dik'], [2, 'kast']];
const palmVan = (n) => { const A = Q.MAAT[MAN[n][1]]; return [-A.sx * 0.35, A.sy + 215]; };
function teller(t, n, { op = 0, laag = 0, extra = {} } = {}) {
  const palm = palmVan(n), u = ((t + n * 0.17) / (0.42 + n * 0.035)) % 1, tik = op > 0.5 ? 0 : Math.sin(u * Math.PI);
  const r = mix([palm[0] + 40, palm[1] - 26], [palm[0] + 118, palm[1] - 96], tik);
  return Q.zwaargewicht(MAN[n][0], { dracht: 'hemd', l: palm, handL: 'open', vastL: g(Q.munten(4), { x: 4, y: -18, s: 1.7 }), r, handR: 'greep', voorR: true, vastR: g(V2.munt(), { x: -8, y: -38, s: 1 }), adem: Math.sin(t * 2 + n), kr: lerp(4, 0, op) , ky: 20 * laag, ...extra, kop: { look: lerp(-0.2, 0, op), lookY: Math.max(1 - op, laag), mond: lerp(-0.2, 0.7, op) * (1 - laag), brow: 0.4, blink: T.knippert(t, n * 2), ...(extra.kop ?? {}) } });
}
function dek(t) { // hij salueert naar de kade
  const zw = sl(t, [[M.zwaai - 0.2, 0], [M.zwaai, 1, 'snel']]), wx = zw * Math.sin((t - M.zwaai) * 12) * 26;
  const volk = MAN.map((_, n) => g(teller(t, n), { x: -640 + n * 142, y: 4, s: 0.27 })).join('');
  const d = D2.decorJdek({ moment: 'avond', t, weg: sl(t, [[M.dek, 0], [M.kade, 0.12]]), kadeVolk: volk });
  const fi = g(salueert(t, { draai: -0.35, r: mix([120, -790], [262 + wx, -760], zw), handR: zw > 0.5 ? 'open' : 'plat', hrR: lerp(-20, 0, zw), l: [-185, -335], kop: { look: -0.8, liftL: zw, blink: T.knipper(t, 42.9, 43.8) } }), { x: 1330, y: 1015, s: 0.86 });
  return cam(d.achter + fi, sl(t, [[M.dek, 1.04], [M.zwaai, 1.08], [M.kade, 1.34]]), sl(t, [[M.dek, 960], [M.zwaai, 940], [M.kade, 660]]), sl(t, [[M.dek, 540], [M.kade, 560]]));
}
const KADE = p([[-500, 884], [2420, 884], [2420, 940], [-500, 940]], '#7a4a3c', 8) + rect(-500, 944, 2920, 400, '#472a28') + Array.from({ length: 20 }, (_, i) => line([[-300 + i * 130, 888], [-312 + i * 130, 938]], 5, '#472a28') + p([[-330 + i * 140, 944], [-276 + i * 140, 944], [-282 + i * 140, 1300], [-324 + i * 140, 1300]], '#7a4a3c', 6)).join('');
const HEMEL = D2.decorJ({ moment: 'avond', stad: 0, maanbaan: false }).achter + D.skyline(700, '#33182e', { x0: -300, x1: 2220, h: 470, zaad: 27, b: 150, raam: '#ffc65e' }) + D.skyline(890, '#3d1c36', { x0: -300, x1: 2220, h: 330, zaad: 33, b: 140, raam: '#ffc65e' }) + rect(-500, 800, 2920, 100, '#2a1428');
function kade(t) { // hij komt terug, en niet alleen
  const S = 0.7, PX = [330, 640, 960, 1290, 1610], volgorde = [2, 0, 3, 1, 4];
  const stil = (n) => sl(t, [[M.stop + volgorde[n] * 0.05, 0], [M.stop + 0.12 + volgorde[n] * 0.05, 1, 'snel']]), laag = (n) => sl(t, [[M.land - 0.2, 0], [M.land - 0.06, 1, 'snel'], [M.terug, 1], [M.terug + 0.1 + n * 0.03, 0, 'snel']]);
  const bijt = sl(t, [[M.bijt - 0.22, 0], [M.bijt, 1, 'snel'], [M.bijt + 0.5, 1], [M.bijt + 0.75, 0]]);
  const men = PX.map((x, n) => {
    const A = Q.MAAT[MAN[n][1]], l = laag(n), palm = palmVan(n), e = { kop: {} };
    if (n === 2 && bijt > 0) { e.r = mix([palm[0] + 60, palm[1] - 40], [26, A.sy - 62], bijt); e.kop = { open: 0.3 * bijt, knijp: 0.5 * bijt, look: 0.3 }; }
    if (n === 3 && t > M.valt) { e.vastR = ''; e.handR = 'open'; e.r = [palm[0] + 128, palm[1] - 40]; }
    if (t > M.terug) e.kop = { ...e.kop, look: n === 3 ? 0 : clamp((1290 - x) / 300, -0.9, 0.9), liftL: 1, brow: n === 3 ? -0.8 : 0.6 };
    else if (l > 0.5) e.kop = { ...e.kop, look: clamp((1190 - x) / 300, -0.9, 0.9) };
    return g(teller(t, n, { op: stil(n), laag: l, extra: e }), { x, y: 900, s: S });
  }).join('');
  const v = prog(t, M.valt, M.land), rol = t - M.land, mx = lerp(1330, 1290, v) - (rol > 0 ? 150 * (1 - Math.exp(-rol * 3.2)) : 0), my = rol > 0 ? 905 - 60 * Math.abs(Math.sin(rol * 11)) * Math.exp(-rol * 5) : lerp(545, 905, v * v);
  const munt = t > M.valt ? g(V2.munt(), { x: mx, y: my - 14, s: 1.25, sx: rol > 0.5 ? 1 : Math.max(0.25, Math.abs(Math.cos(t * 16))), sy: rol > 0.75 ? 0.5 : 1 }) : '';
  return cam(HEMEL + KADE + men + munt, sl(t, [[M.kade, 1.42], [45.0, 1.44], [M.stop, 1.06], [DUUR, 1.12]]), sl(t, [[M.kade, 520], [M.stop, 960], [DUUR, 975]]), sl(t, [[M.kade, 500], [M.stop, 560], [DUUR, 575]]));
}

const SHOTS = [[M.la, bordAf], [M.staat, inLa], [M.bureau, staatOp], [M.inkt, bureau], [M.cel, doorlezen], [M.kaart, cel], [M.grens, vlucht], [M.zaal, terug], [M.muur, wachten], [M.blad40, muur], [M.barnard, achterna], [M.licht, barnardErbij], [M.lees, lampOp], [M.stapel, leest], [M.boot, erbovenop], [M.dek, boot], [M.kade, dek], [Infinity, kade]];
export const SNEDEN = SHOTS.map(([a]) => a).slice(0, -1);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 16, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
