// Hoofdstuk 18: THE LIFEBOAT. Scène 66-68, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, silhouet, clamp, lerp, mix, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[17];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
// De punten in J. P. Morgan zijn geen zinseinde: houd de naam bij elkaar in de ondertiteling
const REGELS = H.regels.map((q) => ({ ...q, tekst: q.tekst.replace('J. P. Morgan', 'J.~P.~Morgan') }));
const sl = T.sleutels, GRIJS = 0.8;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
const naveer = (u, a, d = 3, w = 13) => (u > 0 ? a * Math.exp(-u * d) * Math.sin(u * w) : 0);
const plek = (x, y, s) => (X, Y) => [(X - x) / s, (Y - y) / s]; // van beeld naar figuur

// Momenten die ook het geluid gebruikt
export const M = {
  til: 2.5, neer: 3.35, inkt: 3.75, inktNeer: 4.45,
  boek: 4.85, open: 5.75, dicht: 6.75, hemel: 7.0, schip: 7.45, steiger: 7.8, heren: [8.1, 8.3], door: 10.45, loop: 11.1,
  dek: 14.05, hand: 15.05, los: 15.85, close: 16.35, zak: 17.0,
  vaart: 17.85, horloge: 19.6, geld: 21.15, biljet: [21.45, 21.8, 22.15, 22.5], zakt: 22.85, plons: 24.05, roei: 24.2,
  ren: 26.5, spring: 27.55, land: 28.0,
  raam: 28.75, op: 29.5, binnen: 30.75, citaat: 32.62, rij: 34.1, knak: 34.45, klink: 35.1, deur: 35.95, hoed: 36.4, sluit: 37.0, buiten: 37.65, bord: 39.05,
  perron: 40.5, stroom: 41.0, vol: 42.7, tik: 43.35, tik2: 44.8,
};
const HOED_MA = ['#343046', '#171522', '#a08a5a'];
const TAS = Q.aktetas(), TASNAT = Q.aktetas({ nat: true });

// ==================== Scène 66: zoek de advocaat ====================
const KANTOOR = D.decorA({ licht: 'nacht', hoed: true, boeken: 0, klok: [10, 5] });
function zoek(t) { // kwijt is kwijt: onder de stapel ligt hij niet, en onder de inktpot ook niet
  const X = 860, Y = 1290, s = 0.9, w = plek(X, Y, s);
  const st = sl(t, [[M.til - 0.3, 0], [M.til + 0.15, 1, 'snel'], [M.neer - 0.15, 1], [M.neer, 0, 'snel']]), ik = sl(t, [[M.inkt - 0.15, 0], [M.inkt + 0.1, 1, 'snel'], [M.inktNeer - 0.12, 1], [M.inktNeer, 0, 'snel']]), naar = sl(t, [[M.neer, 0], [M.neer + 0.3, 1]]), op = sl(t, [[4.5, 0], [4.62, 1, 'snel']]);
  const stapel = g(V.stapel(90, { b: 200, zaad: 5 }), { x: 1150, y: 790 - st * 120, r: -9 * st }), pot = g(V2.inktpot(), { x: 590, y: 790 - ik * 105, s: 0.9, r: -14 * ik });
  const blader = Math.sin(t * 5) * 10 * (1 - prog(t, 2.0, 2.3));
  const a = { draai: lerp(0.5, -0.5, naar), leun: lerp(7 * st, -7 * ik, naar), kr: lerp(8 * st, -8 * ik, naar) + 4 * op, r: w(1050 + blader, 742 - st * 118), handR: 'greep', l: w(lerp(700, 628, naar), lerp(778, 752 - ik * 105, naar)), handL: naar > 0.5 ? 'greep' : 'plat', adem: Math.sin(t * 2), kop: { grijs: GRIJS, look: op ? 0 : lerp(0.85, -0.85, naar), lookY: op ? 0 : 1, trek: op, brow: -0.3, mond: -0.5, blink: T.knipper(t, 2.1, 3.5, 4.55) } };
  const beeld = KANTOOR.achter + P.aanTafel(Q.ramseyX, a, { x: X, y: Y, s }, KANTOOR.meubel + stapel + pot, 774);
  return cam(beeld, sl(t, [[0, 1.08], [2.4, 1.2], [M.boek, 1.32]]), sl(t, [[0, 940], [2.4, 920], [M.neer, 930], [M.boek, 850]]), sl(t, [[0, 540], [2.4, 540], [M.boek, 530]]));
}

// ---------- Het boek en de kade ----------
const DICHT = V2.boekDicht(), KAFT = g(DICHT.slice(DICHT.indexOf('/>') + 2), { x: 230 }); // zonder het blok papier eronder, rug op x 0
const PAPIER = '#efe2bd', PAPIERS = '#cdb987';
const bladzij = (z) => p([[960, 120], [960 + z * 660, 120], [960 + z * 660, 930], [960, 930]], PAPIER, 6) + f([[960, 124], [960 + z * 70, 124], [960 + z * 40, 926], [960, 926]], PAPIERS);
const KY = 780, HOUT = '#3a4260', HOUTS = '#20263e';
const STEIGER = rect(-400, KY + 50, 2900, 500, HOUTS) + Array.from({ length: 26 }, (_, i) => p([[-380 + i * 110, KY + 44], [-332 + i * 110, KY + 44], [-336 + i * 110, 1300], [-376 + i * 110, 1300]], HOUT, 5)).join('') + p([[-400, KY], [2400, KY], [2400, KY + 50], [-400, KY + 50]], HOUT, 7) + Array.from({ length: 30 }, (_, i) => line([[-380 + i * 90, KY + 4], [-390 + i * 90, KY + 46]], 4, HOUTS)).join('') + [700, 1240].map((x) => p([[x - 24, KY], [x - 18, KY - 46], [x - 30, KY - 58], [x + 30, KY - 58], [x + 18, KY - 46], [x + 24, KY]], '#26202e', 5)).join('');
const PLANK = p([[895, KY + 20], [1000, KY + 20], [1020, 648], [964, 648]], '#7a5a48', 6) + [0.2, 0.4, 0.6, 0.8].map((k) => line([[lerp(897, 963, k), lerp(KY + 16, 650, k)], [lerp(998, 1019, k), lerp(KY + 16, 650, k)]], 4, '#46322c')).join('');
const SX = 1400, SS = 0.62;
// pop 0..1: hoe ver elke laag uit het boek omhoog is geklapt
function kade(t, pop) {
  const op = (svg, k) => (k <= 0.01 ? '' : k === 1 ? svg : g(g(svg, { y: -930 }), { y: 930, sy: k }));
  const d = D2.decorJ({ moment: 'nacht', t, stad: 1 }), by = 742 + Math.sin(t * 1.3) * 3;
  const rook = pop.schip < 1 ? '' : D2.STOOMBOOT.pijpen.map(([a, b], i) => D.stoom(SX + a * SS, by + b * SS, t + i * 0.7, { s: 0.45, drift: -60, kleur: '#8a90a8', kleurS: '#4a5270' })).join('');
  const schip = rook + g(D2.stoomboot({ rad: 0 }), { x: SX, y: by, s: SS });
  const loopt = t > M.loop, v = 183, u = Math.max(0, t - M.loop), s = 0.34, x0 = 440;
  const pad = (b) => { const x = b + v * u, over = Math.max(0, x - 950); return over > 0 ? [950 + over * 0.3, KY + 14 - over * 0.95] : [x, KY + 14]; };
  const [vx, vy] = pad(x0 + 150), [ax, ay] = pad(x0), fase = (v * u) / (380 * s * 1.046), praat = Math.sin(t * 6);
  const vr = Q.vriendAanBoord(loopt ? { houding: 'loop', draai: 0.8, fase: fase * 1.36, l: [-150 + praat * 30, -520 - praat * 30], handL: 'open', kop: { look: t < 12.3 ? -0.8 : 0.7, open: 0.3 + 0.3 * praat, mond: 1, blink: T.knippert(t, 2) } } : { draai: -0.5, l: [-190 + praat * 20, -500 - praat * 50], handL: 'open', adem: Math.sin(t * 2), kop: { look: -0.8, open: 0.3 + 0.3 * praat, mond: 1, blink: T.knippert(t, 2) } });
  const jur = Q.morganAdvocaat({ tas: true, ...(loopt ? { houding: 'loop', draai: 0.8, fase, ...(t > 12.3 ? { l: [40, -640 + praat * 20], handL: 'wijs' } : {}), kop: { look: 0.8, mond: 0.6, open: t > 12.3 ? 0.25 + 0.25 * praat : 0, blink: T.knippert(t, 5) } } : { draai: 0.5, l: [-40, -560 + Math.sin(t * 4) * 18], handL: 'open', kr: Math.sin(t * 5) * 3, adem: Math.sin(t * 2 + 1), kop: { look: 0.8, mond: 0.5, blink: T.knippert(t, 5) } }) });
  const man = (svg, x, y, k) => (k <= 0.01 ? '' : g(svg, { x, y, s, sy: k }));
  return op(d.achter, pop.hemel) + op(schip, pop.schip) + (pop.steiger >= 1 ? d.water : '') + op(STEIGER + PLANK, pop.steiger) + man(vr, vx, vy, pop.heren[1]) + man(jur, ax, ay, pop.heren[0]);
}
function boek(t) { // een boek met gouden lijst; het verhaal klapt tussen de bladzijden omhoog
  const k = smooth(prog(t, M.open, M.dicht)), th = k * Math.PI, c = Math.cos(th), dx = lerp(-375, 0, smooth(prog(t, M.open - 0.1, M.dicht))), A = 750 / 440, B = 930 / 570, pp = (t0, d = 0.38) => (t < t0 ? 0 : t > t0 + d ? 1 : backOut(prog(t, t0, t0 + d)));
  const z = sl(t, [[M.boek, 0.9], [M.open, 0.98], [M.hemel, 1], [M.door, 1.07], [M.loop + 0.15, 1.5]]), cx = sl(t, [[M.door, 960], [M.loop + 0.15, 940], [M.dek, 1010]]), cy = sl(t, [[M.door, 525], [M.loop + 0.15, 545], [M.dek, 530]]);
  const tafel = rect(-600, -600, 3120, 2300, '#241622');
  if (t >= M.hemel) {
    const pop = { hemel: pp(M.hemel), schip: pp(M.schip), steiger: pp(M.steiger), heren: M.heren.map((m) => pp(m, 0.3)) };
    return tafel + cam(bladzij(-1) + bladzij(1) + kade(t, pop) + (t < M.loop + 0.2 ? V2.boeklijst({}) : ''), z, cx, cy);
  }
  const rug = p([[960, 60], [1710, 60], [1710, 990], [960, 990]], '#7a2230', 9) + [18, 11, 4].map((q) => p([[960, 120 - q], [1620 + q, 120 - q], [1620 + q, 930 + q], [960, 930 + q]], q === 18 ? '#a8823a' : '#e0b850', 4)).join('') + bladzij(1);
  // de kaft draait om de rug; de scheefte geeft diepte
  const scheef = -Math.sin(th) * 0.16, zet = (svg, sx) => `<g transform="translate(960 549.5) matrix(${sx.toFixed(4)} ${(scheef * Math.abs(sx)).toFixed(4)} 0 ${B.toFixed(4)} 0 0)">${svg}</g>`;
  const kaft = Math.abs(c) < 0.02 ? '' : c > 0 ? zet(KAFT, A * c) : zet(p([[0, -300], [440, -300], [440, 270], [0, 270]], '#7a2230', 6) + p([[0, -263], [387, -263], [387, 233], [0, 233]], PAPIER, 4) + f([[0, -260], [42, -260], [24, 230], [0, 230]], PAPIERS), A * c);
  const gk = prog(t, M.boek + 0.15, M.open - 0.15), glans = gk > 0 && gk < 1 ? D2.venster(970, 70, 730, 910, f([[700 + gk * 1100, 60], [800 + gk * 1100, 60], [600 + gk * 1100, 1000], [500 + gk * 1100, 1000]], '#ffe9a8', 0.28)) : '';
  return cam(tafel + D.stralen(960, 540, '#ffd24a', 0.09 * (1 - k), 18, t * 8) + g(rug + kaft + glans, { x: dx }), z, 960, 525, { r: naveer(t - M.dicht, 1.2, 8, 30) });
}

// ---------- Aan dek ----------
const DS = 0.82, DY = 1010;
function dek(t) { // afscheid nemen duurt lang, als je gezellig staat te praten
  const s = DS, VX = 640, AX = 1060, hv = plek(VX, DY, s), ha = plek(AX, DY, s), praat = Math.sin(t * 7), weg = sl(t, [[M.los - 0.1, 0], [M.close, 0.16], [M.vaart, 0.9]]);
  const geef = sl(t, [[M.hand - 0.25, 0], [M.hand, 1, 'snel']]), af = sl(t, [[M.los + 0.25, 0], [M.los + 0.45, 1]]), schud = geef * (1 - af) * Math.sin((t - M.hand) * 15) * 16 * (1 - prog(t, 15.75, 16.0)), zie = sl(t, [[M.los + 0.3, 0], [M.los + 0.45, 1, 'snel']]), zak = sl(t, [[M.zak, 0], [17.65, 1]]);
  const greep = [850, 575 + schud], zwaai = sl(t, [[M.close, 0], [M.close + 0.2, 1, 'snel']]);
  const vr = Q.vriendAanBoord({ draai: lerp(0.5, 0.2, zwaai), r: zwaai > 0 ? mix(hv(810, 560), hv(800 + Math.sin(t * 13) * 34, 330), zwaai) : mix(hv(790, 620), hv(...greep), geef), handR: zwaai > 0 ? 'open' : geef > 0.5 ? 'greep' : 'rust', l: [-170 - praat * 18, -450 - 40 * praat * (1 - geef)], handL: 'open', adem: Math.sin(t * 2), kop: { look: zwaai ? 0.2 : 0.8, mond: 1, open: t < M.close ? 0.3 + 0.3 * praat : 0.5, blink: T.knippert(t, 2) } });
  const l = mix(mix(ha(930, 600 + praat * 14), ha(greep[0] + 8, greep[1] + 2), geef), ha(945, 770), zak);
  const jur = Q.morganAdvocaat({ tas: true, draai: lerp(-0.5, -0.7, zie), l: af > 0 && zak === 0 ? ha(858 + af * 14, 578 + Math.sin(t * 20) * 1.5) : l, handL: geef > 0.5 && af < 0.5 ? 'greep' : zak > 0.9 ? 'rust' : 'open', voorL: true, adem: Math.sin(t * 2 + 1), kr: -3 * zie, kop: { look: -0.85, mond: lerp(0.6, -0.8, zie), open: zie ? 0.35 * (1 - zak) : geef < 1 ? 0 : 0.15, wide: zie * 0.9, brow: -zie, liftL: zie, liftR: zie, blink: T.knipper(t, 14.6, M.zak + 0.15) } });
  const d = D2.decorJdek({ moment: 'nacht', t, weg }), beeld = d.achter + g(vr, { x: VX, y: DY, s }) + g(jur, { x: AX, y: DY, s });
  return t < M.close ? cam(beeld, sl(t, [[M.dek, 1.28], [M.close, 1.36]]), sl(t, [[M.dek, 850], [M.close, 870]]), 455) : cam(beeld, sl(t, [[M.close, 1.52], [M.vaart, 1.62]]), sl(t, [[M.close, 895], [M.vaart, 915]]), 382);
}

// ==================== Scène 67: een boot op een boot ====================
function vaart(t) { // de boot vaart naar rechts, hij rent naar links
  const u = t - M.vaart, x = 860 + 130 * u, y = 800 + Math.sin(t * 1.6) * 4, s = 0.74, d = D2.decorJ({ moment: 'nacht', t, stad: 0.62 - u * 0.1, x: u * 90 });
  const stop = 1.3, rx = lerp(430, -575, prog(u, 0, stop)), kd = 0.27;
  const ren = u < stop ? Q.morganAdvocaat({ houding: 'ren', draai: -0.8, fase: (430 - rx) / (761 * kd * 1.046), opHoed: 'l', tas: true, kop: { look: -0.9, wide: 0.6 } }) : Q.morganAdvocaat({ draai: -0.7, tas: true, l: [-290, -760 + Math.sin(t * 14) * 30], handL: 'open', leun: -4, kop: { look: -0.9, wide: 0.8, open: 0.7 } });
  const rook = D2.STOOMBOOT.pijpen.map(([a, b], i) => D.stoom(x + a * s, y + b * s, t + i * 0.7, { s: 0.7, drift: -240, kleur: '#8a90a8', kleurS: '#4a5270' })).join('');
  const w = d.achter + rook + g(D2.stoomboot({ rad: t * 130 }) + g(ren, { x: rx, y: -382, s: kd }), { x, y, s }) + d.water;
  return cam(w, sl(t, [[M.vaart, 1.12], [M.horloge, 1.22]]), sl(t, [[M.vaart, 940], [M.horloge, 860]]), sl(t, [[M.vaart, 560], [M.horloge, 540]]));
}
function kijkHorloge(t) { // de stemming is om twaalf uur, en Albany wordt kleiner
  const s = 0.9, X = 1000, Y = 1090, w = plek(X, Y, s), d = D2.decorJdek({ moment: 'nacht', t, weg: 1 }), op = sl(t, [[M.horloge, 0.3], [M.horloge + 0.25, 1, 'snel']]), kijk = sl(t, [[20.25, 0], [20.38, 1, 'snel'], [20.72, 1], [20.84, 0, 'snel']]), m = easeOut(prog(t, 20.55, 21.0));
  const jur = Q.morganAdvocaat({ tas: true, draai: -0.5, l: w(850, lerp(700, 560, op)), handL: 'greep', vastL: g(Q.zakhorloge({ uur: 10, min: 20, sec: Math.floor(t * 4) * 30 }), { y: -58, s: 1.05 }), voorL: true, adem: Math.sin(t * 3), kr: lerp(-4, 2, kijk), kop: { look: -0.85, lookY: 1 - kijk, wide: 0.5 + kijk * 0.3, brow: -0.8, mond: -0.7, blink: T.knipper(t, 20.1, 20.9) } });
  const ma = g(Q.matroos({ draai: 0.5, houding: m < 1 ? 'loop' : 'sta', fase: m * 0.9, kop: { look: 0.8, mond: -0.2, blink: T.knippert(t, 7) } }), { x: lerp(180, 560, m), y: Y - 10, s: 0.9 });
  return cam(d.achter + ma + g(jur, { x: X, y: Y, s }), sl(t, [[M.horloge, 1.62], [20.5, 1.58], [M.geld, 1.4]]), sl(t, [[M.horloge, 950], [20.5, 940], [M.geld, 830]]), sl(t, [[M.horloge, 368], [M.geld, 420]]));
}
const BILJET = g(Q.biljetten(1), { s: 1.15 });
function betaalt(t) { // vier biljetten; bij het derde gaat er pas een wenkbrauw omhoog
  const s = 0.86, MX = 690, JX = 1110, Y = 1030, hm = plek(MX, Y, s), hj = plek(JX, Y, s), palm = [888, 612], n = M.biljet.filter((b) => t >= b).length, d = D2.decorJdek({ moment: 'nacht', t, weg: 1 });
  const volg = M.biljet.find((b) => t < b), van = n ? M.biljet[n - 1] : M.geld - 0.2, k = volg ? prog(t, van, volg) : 0, heen = volg ? (k < 0.5 ? Math.sin(k * Math.PI) : 1 - easeIn((k - 0.5) * 2)) : 1, hand = [lerp(932, 1010, heen), lerp(570, 596, heen) - 20 * bult(k, 0, 1)], klaar = t > M.biljet[3], druk = M.biljet.reduce((a, b) => a + naveer(t - b, 7, 9, 24), 0);
  const ma = Q.matroos({ draai: 0.5, r: hm(palm[0], palm[1] + druk), handR: 'open', voorR: true, vastR: n ? g(Q.biljetten(n), { x: 14, y: -30, s: 1.2 }) : '', adem: Math.sin(t * 2), kop: { look: 0.8, lookY: klaar ? 0 : 1, liftL: n >= 3 ? 1 : 0, mond: n >= 3 ? 0.7 : -0.2, blink: T.knipper(t, 21.7, 22.65) } });
  const jur = Q.morganAdvocaat({ tas: true, draai: -0.5, l: hj(...hand), handL: klaar ? 'open' : 'greep', voorL: true, vastL: volg && k > 0.45 ? g(BILJET, { x: -26, y: -4 }) : '', adem: Math.sin(t * 2.4), kop: { look: -0.85, lookY: klaar ? 0 : 1, brow: 0.5, mond: -0.5, blink: T.knipper(t, 22.0) } });
  return cam(d.achter + g(ma, { x: MX, y: Y, s }) + g(jur, { x: JX, y: Y, s }), sl(t, [[M.geld, 2.35], [22.0, 1.8], [22.6, 1.3], [M.zakt, 1.28]]), sl(t, [[M.geld, 920], [M.zakt, 905]]), sl(t, [[M.geld, 590], [22.0, 500], [22.6, 436], [M.zakt, 436]]));
}
// De roeier in zijn sloep: kijkt naar rechts, vaart naar links. k = roeislag
function roeier(k, { riemen = true, kop = {}, leun = 0, t = 0 } = {}) {
  const s = 0.42, fx = -70, fy = -15, [gx, gy] = D2.RIEM_GREEP(k), h = [(gx - fx) / s, (gy - fy) / s];
  const a = { houding: 'zijzit', zitH: 150, draai: 0.8, leun, tussen: g(TAS, { x: 70, y: -330 }), ...(riemen ? { l: [h[0] - 14, h[1] - 8], r: h } : { l: [30, -318], r: [112, -318] }), handL: 'greep', handR: 'greep', adem: Math.sin(t * 2), kop: { look: 0.8, blink: T.knippert(t, 5), ...kop } };
  return D2.sloepAchter() + g(Q.morganAdvocaat(a), { x: fx, y: fy, s }) + D2.sloep({ riem: k, riemen });
}
const ROMP = (() => { const w = '#b9bccb', ws = '#7d839a'; return p([[-400, 250], [1420, 250], [1330, 1000], [-400, 1000]], w, 9) + f([[1270, 254], [1412, 254], [1326, 996], [1160, 996]], ws) + [380, 500, 620].map((y) => line([[-400, y], [1415 - (y - 250) * 0.12, y]], 4, ws)).join('') + p([[-400, 690], [1367, 690], [1361, 740], [-400, 740]], '#d9a23c', 6) + p([[-400, 740], [1361, 740], [1330, 1000], [-400, 1000]], '#8c2c38', 6) + f([[-400, 840], [1346, 840], [1330, 996], [-400, 996]], '#561826') + [170, 520, 870, 1180].map((x) => ell(x, 440, 46, 46, INK) + ell(x, 440, 38, 38, '#d9a23c') + ell(x, 440, 27, 27, '#ffc65e')).join('') + p([[-400, 214], [1440, 214], [1440, 252], [-400, 252]], '#8c2c38', 7); })();
const RELING = [100, 158].map((y) => line([[-400, y], [1410, y]], 14) + line([[-400, y], [1410, y]], 6, '#d8d4c8')).join('') + [-60, 180, 420, 660, 900, 1140, 1380].map((x) => line([[x, 92], [x, 214]], 16) + line([[x, 92], [x, 214]], 7, '#d8d4c8')).join('');
function takel(t) { // de sloep zakt; de matroos kijkt vooral naar zijn geld
  const v = prog(t, M.zakt, M.plons), ruk = Math.sin(v * Math.PI * 7) * 9 * (1 - v), y = lerp(420, 868, v) + ruk + naveer(t - M.plons, 22, 4, 14), X = 960, S = 1.25, r = Math.sin(t * 5.2) * 3 * (1 - v * 0.6), d = D2.decorJ({ moment: 'nacht', t, maanbaan: false });
  const a = (r * Math.PI) / 180, punt = (x, yy) => [X + (x * Math.cos(a) - yy * Math.sin(a)) * S, y + (x * Math.sin(a) + yy * Math.cos(a)) * S], touw = [[-212, -84], [226, -98]].map(([x, yy]) => { const q = punt(x, yy); return line([[q[0], -260], q], 13) + line([[q[0], -260], q], 6, '#c9a468') + ell(q[0], q[1], 12, 12, '#d9a23c', 5); }).join('');
  const MX = 510, MY = 680, ms = 0.62, hm = plek(MX, MY, ms), tel = Math.sin(t * 16);
  const ma = g(Q.matroos({ draai: 0.4, l: hm(400, 420), r: hm(664, 168 + tel * 5), handR: 'greep', voorR: true, vastR: g(Q.biljetten(4), { y: -18, s: 1.7, r: tel * 3 }), kop: { look: 0.9, lookY: 0, mond: 0.9, blink: T.knippert(t, 3) } }), { x: MX, y: MY, s: ms });
  const sloep = g(roeier(0.25, { riemen: false, t, kop: { look: 0, lookY: 0, mond: -0.7, lid: 0.2, blink: T.knipper(t, 23.5) } }), { x: X, y, s: S, r });
  const plons = t > M.plons ? [-1, 1].map((z) => { const q = (t - M.plons) / 0.5; return q > 1 ? '' : [0, 1, 2].map((i) => p([[0, -16], [11, 0], [0, 16], [-11, 0]].map(([a1, b1]) => [X + z * (290 + i * 40 + q * 90) + a1, 850 - Math.sin(q * Math.PI) * (110 - i * 22) + b1]), '#a9c8f0', 4)).join(''); }).join('') : '';
  const zee = rect(-500, 872, 2920, 600, '#132542') + line([[-500, 872], [2420, 872]], 5) + Array.from({ length: 22 }, (_, i) => { const x = ((i * 173 + t * 30) % 2300) - 150, yy = 890 + (i % 5) * 38; return f([[x - 60, yy], [x, yy - 5], [x + 60, yy], [x, yy + 4]], i % 3 ? '#23406a' : '#5f82ae'); }).join('');
  return cam(d.achter + ma + RELING + ROMP + touw + sloep + zee + plons, sl(t, [[M.zakt, 1.1], [M.plons, 1.0]]), sl(t, [[M.zakt, 890], [M.plons, 960]]), sl(t, [[M.zakt, 500], [M.plons, 545]]), stoot(t, M.plons, 6));
}
function roeien(t) { // groot, stil, en dwars door de maan
  const u = t - M.roei, k = u / 1.15, x = 1440 - 200 * u + Math.sin(k * Math.PI * 2) * 12, y = 838 + Math.sin(t * 1.7) * 3, s = 0.86, d = D2.decorJ({ moment: 'nacht', t, stad: 0.3, x: -u * 20 });
  const ver = g(D2.stoomboot({ rad: t * 130 }), { x: 1660 + u * 42, y: 640, s: 0.24 }), spoor = Array.from({ length: 5 }, (_, i) => { const X = x + 240 + i * 74, w = 50 - i * 5; return f([[X - w, y + 6 + (i % 2) * 14], [X, y + 2 + (i % 2) * 14], [X + w, y + 6 + (i % 2) * 14], [X, y + 10 + (i % 2) * 14]], '#a9c8f0', 0.6 - i * 0.1); }).join('');
  return cam(d.achter + ver + spoor + g(roeier(k, { t, leun: Math.sin(k * Math.PI * 2) * 7, kop: { look: t > 25.3 && t < 25.9 ? -0.7 : 0.8, mond: 0.1 } }), { x, y, s }) + d.water, sl(t, [[M.roei, 1.32], [25.4, 1.04], [M.ren, 1.0]]), sl(t, [[M.roei, 1300], [25.4, 980], [M.ren, 960]]), sl(t, [[M.roei, 640], [25.4, 550], [M.ren, 540]]));
}
// De trein staat stil in beeld, de wereld schuift
const DEK_Y = 862, WS = 0.6, AX = 450;
const hobbel = (t) => Math.abs(Math.sin(t * 9)) * 4;
const rijdt = (t) => 1000 + 620 * (Math.min(t, 38.2) - M.ren) + (t > 38.2 ? 620 * 1.9 * (1 - (1 - clamp((t - 38.2) / 3.8)) ** 2) : 0);
const wereld = (t) => { const d = D2.decorG({ moment: 'nacht', x: rijdt(t), zijspoor: false, t }); return d.achter + d.spoor; };
// Rolgordijnen voor de ramen; op 0..1 = opgehaald. Oorsprong als binnen van wagonBalkon
const gordijn = (op) => (op >= 1 ? '' : g([-412, 8].map((x) => p([[x, -420], [x + 412, -420], [x + 412, 20], [x, 20]], '#c98a3c', 6) + f([[x + 290, -417], [x + 409, -417], [x + 409, 17], [x + 230, 17]], '#9a6228') + rect(x, -14, 412, 12, '#6b3a22') + line([[x + 206, 20], [x + 206, 46]], 5)).join(''), { y: -30 - 460 * op }));
function rent(t) { // nog net op tijd voor het laatste balkon
  const hob = hobbel(t), w = D2.wagonBalkon({ hobbel: hob, binnen: gordijn(0) }), sp = prog(t, M.spring, M.land), x = t < M.spring ? lerp(-330, 170, prog(t, M.ren, M.spring)) : lerp(170, AX, smooth(sp)), op = t >= M.land, y = t < M.spring ? 950 : op ? DEK_Y + hob : lerp(950, DEK_Y, sp) - 90 * Math.sin(sp * Math.PI), uit = prog(t, M.land, M.land + 0.3);
  const s = WS, fase = ((rijdt(t) + x) / (761 * s * 1.046)) * 0.8;
  const jur = t < M.spring ? { houding: 'ren', draai: 0.8, fase, opHoed: 'l', kop: { look: 0.8, wide: 0.4, open: 0.4 } } : !op ? { houding: 'spring', draai: 0.8, l: mix([190, -700], [-60, -640], sp), handL: 'greep', r: [165, -500], buigR: -0.6, kop: { look: 0.8, wide: 0.8 } } : { draai: 0.3, leun: 10 * (1 - uit) - naveer(t - M.land, 6, 5, 14), opHoed: 'l', kop: { look: 0.2, open: 0.5, lid: 0.3, brow: -0.6 } };
  const fig = g(Q.morganAdvocaat({ nat: true, tas: true, handR: 'greep', vastR: TASNAT, adem: Math.sin(t * 6), ...jur }), { x, y, s });
  const drup = [0, 1, 2, 3].map((i) => { const u = (t * 2.2 + i * 0.25) % 1; return t < M.spring ? g(p([[0, -10], [6, 2], [0, 9], [-6, 2]], '#9fd0e0', 3), { x: x - 40 - u * 170 - i * 12, y: y - 70 + u * 70 - 60 * u * (1 - u) }) : ''; }).join('');
  return cam(wereld(t) + w.wagon + (op ? fig + w.hek : w.hek + drup + fig), sl(t, [[M.ren, 1.06], [M.spring, 1.12], [M.raam, 1.3]]), sl(t, [[M.ren, 640], [M.spring, 620], [M.raam, 560]]), sl(t, [[M.ren, 550], [M.raam, 545]]), stoot(t, M.land, 8));
}

// ==================== Scène 68: de trein van Fisk ====================
const MAAT_Z = ['kast', 'breed', 'kast', 'dik', 'kast', 'breed'];
const lach = (t, n) => Math.abs(Math.sin(t * 8.5 + n * 1.3));
const lacht = (t, n, P0 = {}) => { const q = lach(t, n); return { adem: q * 2.5, ky: -q * 9, kr: Math.sin(t * 4 + n) * 4, ...P0, kop: { open: 0.35 + 0.5 * q, mond: 1, knijp: 0.5, look: 0.2 * Math.sin(n * 5), ...(P0.kop ?? {}) } }; };
// Lacht tot t0 en kijkt dan op, de een na de ander
const kijktOp = (t, t0, n, look, P0 = {}) => { const k = sl(t, [[t0 + n * 0.07, 0], [t0 + 0.12 + n * 0.07, 1, 'snel']]), a = lacht(t, n, P0); return k <= 0 ? a : { ...a, adem: Math.sin(t * 2 + n), ky: a.ky * (1 - k), kr: a.kr * (1 - k), kop: { ...a.kop, open: a.kop.open * (1 - k), mond: lerp(1, -0.4, k), knijp: 0.5 * (1 - k), look: lerp(a.kop.look, look, k), brow: k * 0.6, blink: T.knippert(t, n * 3) } }; };
function raam(t) { // van het balkon naar het raam: gezellig vol
  const hob = hobbel(t), s = 0.62, men = [[0, -325, 250], [3, 236, 150], [2, 345, 250], [4, -140, 232]].map(([i, x, y], n) => g(Q.zwaargewicht(i, lacht(t, n)), { x, y, s })).join('');
  const fi = g(Q.fiskX({ ...lacht(t, 9), l: [-280 + Math.sin(t * 5) * 20, -470], r: [280 - Math.sin(t * 5) * 20, -480], handL: 'open', handR: 'open', kop: { blij: 1, mond: 1, open: 0.4 + 0.4 * lach(t, 9), look: Math.sin(t * 3) * 0.6 } }), { x: 112, y: 176, s: 0.58 });
  const w = D2.wagonBalkon({ hobbel: hob, binnen: men + fi + gordijn(easeOut(prog(t, M.op, M.op + 0.3))) });
  const jur = g(Q.morganAdvocaat({ nat: true, tas: true, vastR: TASNAT, draai: 0.4, l: t < 29.3 ? [26 + Math.sin(t * 14) * 16, -800] : [-60, -560], handL: t < 29.3 ? 'plat' : 'rust', voorL: true, adem: Math.sin(t * 4), kop: { look: t > 29.1 ? 0.9 : 0, mond: 0.4, lid: t < 29.1 ? 0.5 : 0, blink: T.knipper(t, 29.0) } }), { x: AX, y: DEK_Y + hob, s: WS });
  return cam(wereld(t) + w.wagon + jur + w.hek, sl(t, [[M.raam, 1.55], [29.1, 1.55], [29.95, 1.95], [M.binnen, 2.08]]), sl(t, [[M.raam, 560], [29.1, 580], [29.95, 1230], [M.binnen, 1230]]), sl(t, [[M.raam, 440], [29.95, 460]]));
}
// Binnen: lange wand met ramen waarachter de nacht voorbijkomt, lampen die meezwaaien
function rijtuig(t) {
  const X = t * 900, ramen = [-180, 290, 760, 1230, 1700].map((x) => D2.venster(x, 150, 340, 330, rect(x, 150, 340, 330, '#10203c') + f([[x, 480], [x, 390], [x + 120, 360], [x + 340, 400], [x + 340, 480]], '#0a1428') + [0, 1, 2].map((i) => rect(((((i * 900 - X) % 2700) + 2700) % 2700) - 300, 150, 26, 330, '#060b18')).join('')) + `<rect x="${x}" y="150" width="340" height="330" fill="none" stroke="${INK}" stroke-width="26"/><rect x="${x}" y="150" width="340" height="330" fill="none" stroke="#a8623a" stroke-width="13"/>` + p([[x - 18, 482], [x + 358, 482], [x + 358, 506], [x - 18, 506]], '#a8623a', 6)).join('');
  const lamp = [525, 1465].map((x, i) => g(line([[0, 0], [0, 66]], 9) + p([[-46, 110], [-26, 66], [26, 66], [46, 110]], '#d9a23c', 6) + p([[-34, 110], [34, 110], [22, 146], [-22, 146]], '#fff0b8', 5), { x, y: 46, r: Math.sin(t * 3.1 + i) * 6 })).join('');
  return rect(-500, -400, 2920, 1900, '#7c4030') + Array.from({ length: 24 }, (_, i) => rect(-400 + i * 120, 60, 8, 1100, '#5c2a24')).join('') + p([[-500, -400], [2420, -400], [2420, 46], [-500, 46]], '#4a2230', 8) + rect(-500, 24, 2920, 10, '#d9a23c') + rect(-500, 560, 2920, 900, '#5a2530') + line([[-500, 560], [2420, 560]], 9) + D.gloed(525, 190, 380, 'warm', 0.35) + D.gloed(1465, 190, 380, 'warm', 0.35) + ramen + lamp;
}
const BANKEN = [-60, 480, 1020, 1560].map((x) => p([[x, 1300], [x, 620], [x + 36, 580], [x + 424, 580], [x + 460, 620], [x + 460, 1300]], '#a3303a', 8) + f([[x + 300, 584], [x + 420, 584], [x + 454, 622], [x + 454, 1296], [x + 360, 1296]], '#651a28') + [110, 230, 350].map((q) => ell(x + q, 690, 9, 9, '#d9a23c', 4)).join('')).join('');
function binnen(t) { // Fisk laat zijn aankoop zien en keurt een spierbal
  const BX = 1390, FX = 960, wieg = Math.sin(t * 2.6) * 5, knijpt = sl(t, [[31.35, 0], [31.6, 1, 'snel']]), bal = knijpt * (0.5 + 0.5 * Math.sin((t - 31.6) * 9)), wijd = sl(t, [[M.citaat - 0.2, 0], [M.citaat, 1, 'snel']]);
  const ach = [[1, 210], [3, 660], [5, 1180], [1, 1700]].map(([i, x], n) => g(Q.zwaargewicht(i, { ...lacht(t, n + 2), ...(n === 3 ? { haar: 'bruin' } : {}) }), { x, y: 985 + Math.sin(t * 5 + n) * 3, s: 0.72 })).join('');
  const hf = plek(FX, 1180, 1), spier = [1222 - bal * 16, 650];
  const sterk = g(Q.zwaargewicht(0, { ...lacht(t, 1, { kop: { mond: 0.6, open: 0.1, knijp: 0.2, look: -0.8, brow: 0.7 } }), ...Q.pose('kruis', 'kast') }), { x: BX, y: 1260 });
  const links = g(Q.zwaargewicht(4, { ...lacht(t, 4), r: [120, -560 + lach(t, 4) * 40], handR: 'greep', kop: { ...lacht(t, 4).kop, look: 0.7 } }), { x: 500, y: 1260 });
  const fi = g(Q.fiskX({ ...lacht(t, 9), ky: 0, draai: lerp(0.4, 0, wijd), r: wijd > 0 ? mix(hf(...spier), [290, -640], wijd) : mix([170, -340], hf(...spier), knijpt), handR: wijd > 0.5 ? 'open' : 'wijs', voorR: true, l: mix([-180, -330], [-290, -640], wijd), handL: wijd > 0.5 ? 'open' : 'greep', kop: { blij: 1, mond: 1, open: 0.2 + 0.5 * lach(t, 9) * wijd, look: lerp(0.8, 0, wijd), liftL: knijpt, blink: T.knipper(t, 31.2, 33.6) } }), { x: FX, y: 1180 });
  const k = sl(t, [[M.citaat - 0.1, 0], [M.citaat + 0.12, 1, 'veer']]);
  const cit = k > 0 ? g(p([[-400, -74], [400, -74], [416, 70], [-416, 70]], '#1c1220', 7) + p([[-382, -58], [382, -58], [396, 54], [-396, 54]], '#7a2230', 4) + g(V2.citaat({ regels: ['"BOWERY TOUGHS"'], maat: 100 }), { y: 36 }), { x: 960, y: lerp(-120, 96, k), r: -1.5 }) : '';
  return cam(g(rijtuig(t) + ach + BANKEN + links + sterk + fi, { y: wieg }), sl(t, [[M.binnen, 1.02], [M.citaat, 1.06], [M.rij, 1.1]]), 960, sl(t, [[M.binnen, 540], [M.citaat - 0.5, 540], [M.citaat, 496], [M.rij, 500]])) + cit;
}
function rij(t) { // knokkels, en dan een klink. Alle hoofden draaien
  const LX = [330, 830, 1330, 1800], kn = bult(t, M.knak - 0.12, M.knak + 0.12), wieg = Math.sin(t * 2.6) * 5;
  const men = [0, 2, 4, 5].map((i, n) => {
    const A = Q.MAAT[MAAT_Z[i]], a = kijktOp(t, M.klink, n, 0, { kop: { look: n < 2 ? 0.7 : -0.7 } });
    const arm = i === 0 ? { l: [-34 - kn * 14, A.sy + 250], r: [34 + kn * 14, A.sy + 246 - kn * 8], handL: 'greep', handR: 'greep', voorR: true } : i === 4 ? Q.pose('kruis', 'kast') : {};
    return g(Q.zwaargewicht(i, { ...a, ...arm, kop: a.kop }), { x: LX[n], y: 1230 });
  }).join('');
  return cam(g(rijtuig(t) + BANKEN + men, { y: wieg }), sl(t, [[M.rij, 1.55], [M.klink, 1.5], [M.klink + 0.5, 1.12], [M.deur, 1.16]]), sl(t, [[M.rij, 560], [M.klink, 1000], [M.klink + 0.5, 1000]]), sl(t, [[M.rij, 530], [M.klink, 520], [M.deur, 530]]));
}
const WAND = `<path d="M -600 -600 H 2520 V 1700 H -600 Z M 660 70 V 1400 H 1260 V 70 Z" fill="#7c4030" fill-rule="evenodd"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => rect(-240 + i * 130, 46, 8, 1300, '#5c2a24') + rect(1330 + i * 130, 46, 8, 1300, '#5c2a24')).join('') + rect(-600, 620, 1230, 900, '#5a2530') + rect(1290, 620, 1230, 900, '#5a2530') + line([[-600, 620], [640, 620]], 9) + line([[1280, 620], [2520, 620]], 9) + p([[612, 1500], [612, 22], [1308, 22], [1308, 1500], [1260, 1500], [1260, 70], [660, 70], [660, 1500]], '#a8623a', 9);
const LEUNING = [700, 790].map((y) => line([[500, y], [1400, y]], 15) + line([[500, y], [1400, y]], 6, '#e0a93c')).join('') + [700, 830, 960, 1090, 1220].map((x) => line([[x, 700], [x, 1300]], 13) + line([[x, 700], [x, 1300]], 5, '#e0a93c')).join('');
function deur(t) { // hij kijkt naar binnen, neemt beleefd zijn hoed af en doet de deur weer dicht
  const X = 960, Y = 1110, s = 0.86, w = plek(X, Y, s), af = sl(t, [[M.hoed - 0.05, 0], [M.hoed + 0.14, 1, 'snel'], [M.hoed + 0.38, 1], [M.hoed + 0.54, 0, 'snel']]), c = smooth(prog(t, M.sluit, M.sluit + 0.42)), hob = Math.sin(t * 9) * 3, wieg = Math.sin(t * 2.6) * 5, rand = Y - 960 * s;
  const jur = Q.morganAdvocaat({ nat: true, tas: true, vastR: TASNAT, ...(af > 0.02 ? { hoed: 'haar', l: w(lerp(882, 760, af), lerp(rand + 24, 300, af)), handL: 'greep', voorL: true, vastL: g(Q.hogeHoed({ kleur: HOED_MA }), { x: lerp(100, 92, af), r: -12 * af }) } : { l: w(840, 620), handL: 'rust' }), adem: Math.sin(t * 2), kr: 4 * af, kop: { look: t < 36.3 ? sl(t, [[35.97, -0.9], [36.1, 0.9, 'snel'], [36.2, 0.9], [36.28, 0, 'snel']]) : 0, wide: t < M.hoed ? 0.9 : 0.3, brow: -0.9, mond: t < M.hoed ? -0.3 : 0.5, blink: T.knipper(t, 36.86, 37.48) } });
  const x1 = 1260 - 600 * c, pers = 46 * Math.sin(c * Math.PI), pu = (u, v) => [lerp(1260, x1, u), lerp(70 - pers * u, 1400 + pers * u, v)], q = (u0, v0, u1, v1) => [pu(u0, v0), pu(u1, v0), pu(u1, v1), pu(u0, v1)];
  const pad = (a) => `M ${a.map((r) => r.map((n) => n.toFixed(1)).join(' ')).join(' L ')} Z`, ring = (a, b) => `<path d="${pad(a)} ${pad(b)}" fill="#8a5030" fill-rule="evenodd" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const blad = c > 0.02 ? f(q(0.13, 0.06, 0.87, 0.52), '#9fc0d0', 0.16) + ring(q(0, 0, 1, 1), q(0.13, 0.06, 0.87, 0.52)) + f(q(0.16, 0.06, 0.34, 0.52), '#ffffff', 0.1) + p(q(0.16, 0.6, 0.84, 0.93), '#70402a', 6) + ell(...pu(0.92, 0.56), 13, 15, '#d9a23c', 5) : '';
  const rug = [[0, 150, 1390], [2, 1790, 1380], [4, 470, 1560], [3, 1490, 1480]].map(([i, x, y], n) => g(silhouet(Q.zwaargewicht(i), '#1c0f18'), { x, y: y + Math.sin(t * 2 + n) * 3, s: 1.25 })).join('');
  return cam(wereld(t) + g(LEUNING, { y: hob }) + g(jur, { x: X, y: Y + hob, s }) + g(WAND + blad, { y: wieg }) + rug, sl(t, [[M.deur, 1.12], [M.hoed, 1.2], [M.buiten, 1.36]]), 960, sl(t, [[M.deur, 510], [M.buiten, 440]]), stoot(t, M.sluit + 0.42, 3));
}
const BORD = p([[-196, -60], [196, -60], [196, 60], [-196, 60]], '#173d33', 8) + `<rect x="-180" y="-45" width="360" height="90" fill="none" stroke="#d9a23c" stroke-width="5"/>` + text('ALBANY', 0, 30, 82, { fill: '#ffd24a', ls: 5 });
const PAAL = [-130, 130].map((x) => p([[x - 12, 60], [x + 12, 60], [x + 12, 600], [x - 12, 600]], '#2a2230', 6)).join('');
function buiten(t) { // de rest van de reis: hoed vast, tas vast, en achter het glas een volle wagon die kijkt
  const hob = hobbel(t), kijkt = sl(t, [[M.bord, 0], [M.bord + 0.2, 1, 'snel']]), vlaag = Math.sin(t * 7) * 2.5 + Math.sin(t * 17) * 1.2, wuif = sl(t, [[38.0, 0], [38.2, 1, 'snel']]);
  const men = [[0, -325, 250], [3, 236, 150], [2, 345, 250], [4, -140, 236]].map(([i, x, y], n) => g(Q.zwaargewicht(i, { draai: -0.5, adem: Math.sin(t * 2 + n), kop: { look: -0.95, brow: 0.5, mond: -0.4, blink: T.knippert(t, n * 3) } }), { x, y, s: 0.62 })).join('');
  const fi = g(Q.fiskX({ draai: -0.4, adem: Math.sin(t * 2), l: mix([-190, -330], [-205 + Math.sin(t * 12) * 26, -660], wuif), handL: 'open', voorL: true, kop: { blij: 1, mond: 1, look: -0.9, blink: T.knippert(t, 8) } }), { x: 112, y: 176, s: 0.58 });
  const w = D2.wagonBalkon({ hobbel: hob, binnen: men + fi }), bord = t > 38.5 ? g(PAAL + BORD, { x: lerp(700, 36, easeOut(prog(t, 38.5, 39.5))), y: 300 }) : '';
  const jur = Q.morganAdvocaat({ nat: true, tas: true, vastR: TASNAT, r: [120, -500 + vlaag * 3], draai: lerp(-0.2, -0.6, kijkt), leun: -5 + vlaag * (1 - prog(t, 39.2, 40)), opHoed: 'l', vlieg: 1.6 + Math.sin(t * 15) * 0.5, adem: Math.sin(t * 2), kop: { look: lerp(0, -0.95, kijkt), lid: lerp(0.45, 0, kijkt), liftL: kijkt, mond: lerp(-0.7, 0.9, kijkt), blink: T.knipper(t, 38.1, M.bord + 0.05) } });
  const drup = [0, 1].map((i) => { const u = (t * 1.3 + i * 0.5) % 1; return g(p([[0, -9], [5, 2], [0, 8], [-5, 2]], '#9fd0e0', 3), { x: AX - 20 - u * 60, y: 800 + u * 60 }); }).join('');
  return cam(wereld(t) + bord + w.wagon + g(jur, { x: AX, y: DEK_Y + hob, s: WS }) + drup + w.hek, sl(t, [[M.buiten, 1.04], [38.5, 1.08], [39.3, 1.34], [M.perron, 1.4]]), sl(t, [[M.buiten, 880], [38.5, 840], [39.3, 560], [M.perron, 540]]), sl(t, [[M.buiten, 540], [39.3, 500], [M.perron, 490]]));
}
const STATION = D.decorF({ moment: 'nacht', naam: 'ALBANY', klok: [5, 40] }).achter;
const PERRON = rect(-500, 600, 2920, 900, '#3a3552') + Array.from({ length: 30 }, (_, i) => line([[960 + (i - 15) * 130, 600], [960 + (i - 15) * 300, 1400]], 5, '#262238')).join('') + p([[-500, 582], [2420, 582], [2420, 606], [-500, 606]], '#57507a', 6);
// [nummer, eindplek, rij, vertraging]; rij 0 staat achter hem, 1 ervoor
const VOLK = [[1, 610, 0, 0.1], [4, 800, 0, 0.3], [5, 1120, 0, 0.25], [2, 1330, 0, 0.05], [3, 420, 0, 0.0], [1, 1530, 0, 0.0], [5, 200, 0, 0.1], [4, 1740, 0, 0.1], [0, 715, 1, 0.45], [2, 470, 1, 0.25], [3, 1480, 1, 0.2], [0, 1710, 1, 0.1], [2, 190, 1, 0.05]];
function perron(t) { // hij is er. Zij ook
  const Y = 965, s = 0.62, X = 960, klop = bult(t, 41.0, 41.3) + bult(t, 40.72, 40.98), vast = sl(t, [[42.1, 0], [42.5, 1]]), fin = sl(t, [[42.35, 0], [M.vol + 0.2, 1]]), tik = bult(t, M.tik - 0.14, M.tik + 0.16) + bult(t, M.tik2 - 0.14, M.tik2 + 0.16), blik = sl(t, [[43.9, 0], [44.05, 1, 'snel']]), zucht = bult(t, 44.15, 44.65);
  const wie = ([i, x, r, v], n) => {
    const t0 = M.stroom + v, z = x < X ? -1 : 1, k = clamp((t - t0) / 1.2), S = r ? 0.68 : 0.62, H0 = Q.MAAT[MAAT_Z[i]].H;
    return t < t0 ? '' : g(Q.zwaargewicht(i, k < 1 ? { houding: 'loop', draai: -z * 0.8, fase: ((1150 * k) / (380 * S * (H0 / 430))) * 0.75, kop: { look: -z * 0.7, brow: 0.5 } } : { draai: -z * 0.25, adem: Math.sin(t * 2 + n), ky: naveer(t - t0 - 1.2, 9, 6, 20), kop: { look: blik ? 0 : -z * 0.7, brow: 0.5, mond: -0.3, blink: T.knippert(t, n * 2 + 1) } }), { x: lerp(x + z * 1150, x, k), y: r ? 1020 : Y - 14, s: S });
  };
  const schrik = t > M.stroom + 0.5, kijk = t < M.stroom + 0.5 ? 0 : t < 42.05 ? -0.9 : t < 43.9 ? 0.9 : 0;
  const jur = Q.morganAdvocaat({ nat: true, tas: true, vastR: TASNAT, l: klop > 0.02 ? [34 + klop * 46, -610 + klop * 60] : mix([-100, -470], [-44, -480], vast), handL: klop > 0.02 ? 'plat' : 'rust', voorL: true, ky: 12 * vast + tik * 14 - 10 * zucht, adem: Math.sin(t * 2) - 2 * zucht, kr: tik * 5, kop: { look: kijk, mond: schrik ? -0.8 : 0.9, lid: t < M.stroom ? 0.3 : blik * 0.35, wide: schrik && t < 43 ? 0.8 : 0, brow: schrik ? -0.9 : 0, blink: T.knipper(t, 40.95, 42.05, 43.95, 44.9) } });
  const fx = lerp(2200, 1290, fin), fs = 0.74, hf = plek(fx, 1015, fs);
  const fi = t > 42.3 ? g(Q.fiskX({ steek: true, ...(fin < 1 ? { houding: 'loop', draai: -0.8, fase: ((fin * 910) / (380 * fs * 0.526)) * 0.5 } : { draai: -0.4, adem: Math.sin(t * 2.2), l: mix([-190, -360], hf(1012, 556 + tik * 12), sl(t, [[M.vol + 0.2, 0], [M.tik - 0.1, 1]])), handL: 'plat', voorL: true }), kop: { blij: 1, mond: 1, look: blik ? 0 : -0.85, open: t > M.tik && t < 43.9 ? 0.4 * lach(t, 3) : 0, blink: T.knippert(t, 6) } }), { x: fx, y: 1015, s: fs }) : '';
  const beeld = g(STATION, { y: -290 }) + PERRON + VOLK.map((v, n) => (v[2] ? '' : wie(v, n))).join('') + g(jur, { x: X, y: Y, s }) + VOLK.map((v, n) => (v[2] ? wie(v, n) : '')).join('') + fi;
  return cam(beeld, sl(t, [[M.perron, 1.72], [41.35, 1.76], [42.1, 1.06], [M.vol, 1.02], [43.8, 1.04], [44.15, 1.55], [DUUR, 1.66]]), sl(t, [[M.perron, 960], [43.8, 960], [44.15, 1070], [DUUR, 1060]]), sl(t, [[M.perron, 500], [41.35, 500], [42.1, 545], [43.8, 545], [44.15, 480]]));
}

const SHOTS = [[M.boek, zoek], [M.dek, boek], [M.vaart, dek], [M.horloge, vaart], [M.geld, kijkHorloge], [M.zakt, betaalt], [M.roei, takel], [M.ren, roeien], [M.raam, rent], [M.binnen, raam], [M.rij, binnen], [M.deur, rij], [M.buiten, deur], [M.perron, buiten], [Infinity, perron]];
export const SNEDEN = [...SHOTS.map(([a]) => a).slice(0, -1), M.close].sort((a, b) => a - b);
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 18, H.titel) + T.ondertitel(t, REGELS).replaceAll('~', ' ')), D2.DEFS_SPOOR2, FORMAAT);
