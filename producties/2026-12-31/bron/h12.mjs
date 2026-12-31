// Hoofdstuk 12: BOTH SIDES OF A HILL. Scène 44-46, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, g, rect, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, mix, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[11];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const bult = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);

// Momenten die ook het geluid gebruikt
export const M = {
  mes: 2.62, val: 2.95, plof: 3.4, meet: 3.75, rood: 5.3, groen: 6.4, taart: 7.5, tel800: [8.1, 9.9], tel450: [10.6, 11.8], of: 13.35, avond: 12.4,
  tel: 14.9, wijs: [15.0, 15.25, 15.5, 15.75], langs: 15.8, kwijt: 16.45, veeg: 16.95, opnieuw: [17.4, 17.62, 17.84], bout: 18.0,
  draai: [18.25, 18.75, 19.25], hand: 19.72, ruk: 20.05, bouteraf: 20.75, trein: 21.35, ruil: 23.45, wissel: 24.0, haal: 24.75,
  mouw: 28.0, ramsey: 29.95, pet: 31.05, pan: 31.9, mond: 37.6, lamp: 39.4, klik: 39.62, wiel: 41.9, gat: 43.6, licht: 44.05,
};
const SCHOK = (i) => 24.95 + i * 0.42; // wanneer man i zijn schouders ophaalt

// Alle kleuren een stuk naar één tint, voor de herinnering aan Ramsey
const tint = (svg, C, k) => svg.replace(/#([0-9a-f]{6})\b/gi, (_, h) => '#' + [0, 2, 4].map((i, j) => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), C[j], k)).toString(16).padStart(2, '0')).join(''));

// ==================== Scène 44: de heuvel als taart ====================
const DICHT = D2.decorHdoorsnede({ open: 0 }).achter, OPEN = Object.fromEntries(['dag', 'goud', 'schemer'].map((m) => [m, D2.decorHdoorsnede({ moment: m }).achter]));
// De voorste helft van de heuvel is precies het verschil tussen de dichte en de open heuvel
const PLAK = (() => { const a = DICHT, b = OPEN.dag; let i = 0, j = 0; while (a[i] === b[i]) i++; while (a[a.length - 1 - j] === b[b.length - 1 - j]) j++; i = a.lastIndexOf('<', i); const e = a.indexOf('<', a.length - j); return a.slice(i, e); })();
const TAARTMES = p([[-46, 0], [46, -120], [46, -900], [-46, -900]], '#dfe8f0', 8) + f([[8, -76], [42, -122], [42, -896], [8, -896]], '#97a5b8') + p([[-60, -900], [60, -900], [60, -950], [-60, -950]], V.K.goud, 7) + p([[-34, -950], [34, -950], [42, -1300], [-42, -1300]], '#5e3222', 8);
// De teller: een boer uit de buurt met een lei. Hij staat boven op de heuvel en komt in scène 46 nog een keer langs
const lei = (n) => p([[-104, -78], [104, -78], [104, 78], [-104, 78]], '#a8683a', 7) + p([[-88, -62], [88, -62], [88, 62], [-88, 62]], '#26343a', 5) + (n > 0 ? g(V2.turf({ n, nieuw: 1 }), { x: -66, y: -50, s: 0.38 }) : '');
const teller = (n, o = {}) => Q.man({ bouw: 'smal', dracht: 'hemd', over: 'vest', vest: 'oker', broek: 'bruin', hoed: 'slap', haar: 'grijs', snor: 'streep', huid: 'licht', l: [-105, -575], handL: 'greep', vastL: g(lei(n), { x: -20, y: -58, r: -5 }), ...o });
const klein = (t, x = 980, y = 206, s = 0.14) => { const w = Math.floor(t * 2.6) % 6; return g(teller(8, { draai: w < 3 ? -0.5 : 0.5, r: w < 3 ? [40, -520] : [330, -700], handR: 'wijs', kop: { look: w < 3 ? -0.9 : 0.9, lookY: 1 } }), { x, y, s }); };
function taart(t) { // dicht, een mes erin, en de voorkant valt eraf
  const u = prog(t, M.val, M.plof), sy = lerp(1, -0.34, easeIn(u)), mes = sl(t, [[2.3, -120], [M.mes, 800, 'snel'], [M.val, 790], [3.2, -160, 'snel']]);
  let s = t < M.val ? DICHT : OPEN.dag;
  if (t >= M.val && u < 1) s += g(g(PLAK, { y: -800 }), { y: 800, sy });
  if (t > 2.3 && t < 3.2) s += g(TAARTMES, { x: 960, y: mes, r: 4 });
  if (t > M.plof - 0.05 && t < 4.5) s += [0, 1, 2, 3, 4, 5].map((i) => g(V.stofwolk(prog(t, M.plof - 0.05 + i * 0.02, 4.4 + i * 0.02), { richting: i < 3 ? -1 : 1 }), { x: 380 + i * 235, y: 880, s: 1.7 })).join('');
  const m = easeOut(prog(t, M.meet, 4.3)), a = 232, b = lerp(232, 1688, m);
  if (m > 0) s += line([[a, 836], [a, 884]], 14) + line([[b, 836], [b, 884]], 14) + line([[a, 860], [b, 860]], 14) + line([[a, 836], [a, 884]], 6, '#ffd24a') + line([[b, 836], [b, 884]], 6, '#ffd24a') + line([[a, 860], [b, 860]], 6, '#ffd24a');
  const n = prog(t, 4.0, 4.25);
  if (n > 0) s += text('ABOUT 2,200 FEET', 960, 700, 92 * lerp(0.6, 1, backOut(n)), { fill: '#ffd24a', sw: 18, ls: 3 });
  return cam(s, sl(t, [[0, 0.98], [2.3, 1.0], [M.meet, 1.0], [5.3, 1.07]]), 960, 560, t < M.plof ? stoot(t, M.mes, 9) : stoot(t, M.plof, 16));
}
function aankomst(t) { // twee keer hetzelfde beeld, gespiegeld: links rood, rechts groen
  const rood = t < M.groen, z = rood ? 1 : -1, u = t - (rood ? M.rood : M.groen), v = 250, s = 0.74, d = D2.decorG({ moment: 'dag', x: rood ? 2500 : 5200, zijspoor: false, t });
  const rem = 420 * (1 - easeOut(prog(u, 0, 1.0))), wx = (n) => 960 - z * (n * 800 * s + rem) + z * 420;
  const w = [0, 1, 2].map((n) => g(D.rijtuig({ kleur: rood ? 'rood' : 'groen', rij: (z * -rem) / s, hoofden: (i) => g((rood ? Q.erieMan : Q.ramseyMan)((i * 3 + n) % 7, { kop: { look: z * 0.7 } }), { y: 330, s: 0.42 }) }), { x: wx(n), y: 905, s })).join('');
  const m = g(Q.groep({ kant: rood ? 'erie' : 'ramsey', n: 11, rijen: 2, houding: 'loop', dir: z, afstand: v * u, t, x0: rood ? -520 : 420, stap: 190, y: 985, s: 0.56, diep: 44, stok: rood ? 0.25 : 0, zaad: 3 }), { x: z * v * u });
  return cam(d.achter + d.spoor + w + d.voor + m, lerp(1.06, 1.12, prog(u, 0, 1.1)), 960 - z * 20 + z * u * 40, 640);
}
const treintje = (t, z) => { const s = 0.14, x = z < 0 ? sl(t, [[M.taart, -420], [8.7, 150, 'zacht']]) : sl(t, [[M.taart + 0.6, 2340], [9.5, 1770, 'zacht']]), k = z < 0 ? 'rood' : 'groen'; return [0, 1].map((i) => g(D.rijtuig({ kleur: k }), { x: x + z * (1290 + 800 * i) * s, y: 798, s })).join('') + g(D.locomotief({ kleur: k, rij: (-z * x) / s }), { x, y: 798, s, sx: -z }); };
function tellen(t) { // stil totaalbeeld: stippen stromen toe, het licht zakt
  const f1 = prog(t, 9.6, 10.1), f2 = prog(t, M.avond, M.avond + 0.5);
  let s = f2 >= 1 ? OPEN.schemer : f2 > 0 ? D2.overvloei(OPEN.goud, OPEN.schemer, f2) : f1 >= 1 ? OPEN.goud : f1 > 0 ? D2.overvloei(OPEN.dag, OPEN.goud, f1) : OPEN.dag;
  const a = prog(t, ...M.tel800), b = prog(t, ...M.tel450);
  s += treintje(t, -1) + treintje(t, 1) + D2.stippen(800, 'links', prog(t, M.taart, 10.1)) + D2.stippen(450, 'rechts', prog(t, 8.7, 11.8)) + klein(t);
  const getal = (n, k, vol, x, c) => (k > 0 ? text(String(Math.round(vol * k / 10) * 10), x, 290, 190 * (k >= 1 ? 1 + 0.12 * bult(t, n, n + 0.25) : 0.9), { fill: c, sw: 26, ls: 3 }) : '');
  const o2 = prog(t, M.of, M.of + 0.22), vs = prog(t, M.tel450[0], M.tel450[0] + 0.2);
  return cam(s, sl(t, [[M.taart, 0.9], [M.tel, 0.93]]), 960, 598) + getal(M.tel800[1], a, 800, 285, '#ff6a6a') + getal(M.tel450[1], b, 450, 1640, '#6fd69a') + (vs > 0 ? text('VS.', 960, 380, 110 * backOut(vs), { sw: 20 }) : '') + (o2 > 0 ? g(text('OR 500 EACH', 0, 0, 130, { fill: '#ffd24a', sw: 24, ls: 3 }), { x: 960, y: 560, s: lerp(1.6, 1, easeOut(o2)), r: -3 }) : '');
}
function kwijt(t) { // hij telt, er loopt iemand voorlangs, en hij begint opnieuw
  const d = D2.decorG({ moment: 'schemer', x: 1200, zijspoor: false, t }), W = [...M.wijs, ...M.opnieuw], u = t - M.tel;
  const n = t < M.veeg + 0.2 ? 9 + M.wijs.filter((q) => t > q).length : M.opnieuw.filter((q) => t > q).length, tik = Math.max(...W.map((q) => bult(t, q - 0.1, q + 0.12)));
  const weet = sl(t, [[M.langs + 0.25, 0], [M.kwijt, 1, 'snel'], [M.veeg, 1], [M.veeg + 0.3, 0]]), veeg = bult(t, M.veeg - 0.12, M.veeg + 0.34), wr = Math.sin(t * 34) * 34;
  const kant = t < 15.4 ? -1 : t < M.veeg ? 1 : -1, wijs = kant < 0 ? [150, -800] : [330, -790], krab = [70, -985];
  let r = mix([wijs[0], wijs[1] + 40 - tik * 60], krab, weet); r = mix(r, [-90 + wr, -580], veeg);
  const px = lerp(-420, 2300, prog(t, M.langs - 0.35, 16.75)), kijk = t > M.langs - 0.2 && t < M.kwijt ? clamp((px - 960) / 400, -1, 1) : weet > 0.5 ? (Math.sin(t * 9) > 0 ? 0.6 : -0.6) : kant * 0.9;
  const man = g(teller(n, { draai: kijk * 0.35, kr: weet * 9, r, handR: weet > 0.5 ? 'open' : veeg > 0.4 ? 'plat' : 'wijs', voorR: true, adem: Math.sin(t * 2), kop: { look: kijk, lookY: veeg > 0.4 ? 1 : 0.3, brow: weet > 0.5 ? -1 : 0.4, liftL: weet, open: weet > 0.4 ? 0.35 : tik * 0.3, mond: -0.5 * weet, blink: T.knipper(t, 16.5, 16.75, 17.3) } }), { x: 960, y: 1335, s: 1.02 });
  const volk = g(Q.groep({ kant: 'erie', n: 13, rijen: 4, houding: 'loop', dir: 1, afstand: 90 * u, t, x0: -300, stap: 86, y: 940, s: 0.3, diep: 34, detail: 'ver', stok: 0.3 }), { x: 90 * u }) + g(Q.groep({ kant: 'ramsey', n: 13, rijen: 4, houding: 'loop', dir: -1, afstand: 90 * u, t, x0: 1190, stap: 86, y: 940, s: 0.3, diep: 34, detail: 'ver' }), { x: -90 * u });
  const voor = px > -400 && px < 2280 ? g(Q.erieMan(3, { houding: 'loop', draai: 0.8, fase: px / (380 * 1.12), kop: { look: 0.8, mond: 0.6 } }), { x: px, y: 1500, s: 1.12 }) : '';
  return cam(d.achter + d.spoor + volk + man + voor, sl(t, [[M.tel, 1.0], [M.kwijt, 1.1], [M.bout, 1.14]]), 960, sl(t, [[M.tel, 550], [M.bout, 530]]));
}

// ==================== Scène 45: uit de werkplaats, in de trein ====================
const BX = 1207, BY = 535;
function werkplaats(t) { // een bout, een hand aan de bretels, en weg
  const d = D2.decorWerkplaats({ t }), s = 0.75, slag = M.draai.reduce((a, q) => a + smooth(prog(t, q, q + 0.28)), 0), terug = M.draai.slice(1).reduce((a, q) => a + smooth(prog(t, q - 0.2, q - 0.02)), 0);
  const los = t > M.ruk, k = easeIn(prog(t, M.ruk, M.ruk + 0.55)), hoek = 30 + 40 * (slag - terug), a = (hoek * Math.PI) / 180, B = [(BX - 990) / s, (BY - 985) / s], hand = [B[0] - 160 * Math.sin(a), B[1] + 160 * Math.cos(a)];
  const schrik = prog(t, M.hand, M.hand + 0.1), x = 990 - 1300 * k - 14 * schrik, y = 985 - 40 * bult(t, M.ruk, M.ruk + 0.4);
  const man = k < 1 ? g(Q.monteur({ draai: los ? 0.6 : 0.5, leun: los ? 0 : 3, r: los ? mix(hand, [260, -760], prog(t, M.ruk, M.ruk + 0.15)) : hand, handR: 'greep', vastR: g(Q.moersleutel(), { r: los ? 40 : hoek }), l: los ? [170, -640] : [60, -520], handL: los ? 'open' : 'greep', kop: { look: schrik > 0.5 && !los ? -0.9 : 0.8, wide: schrik, brow: schrik ? -1 : 0.6, open: los ? 0.7 : 0.1, blink: T.knipper(t, 18.55, 19.5) } }), { x, y, s, r: -24 * smooth(prog(t, M.ruk, M.ruk + 0.3)) }) : '';
  const hx = sl(t, [[M.hand - 0.3, 330], [M.hand, 958, 'snel'], [M.ruk, 942]]) - 1300 * k, armen = t > M.hand - 0.3 && k < 1 ? g(P.losseArm({ wie: 'erie', van: 150 }), { x: hx, y: 560 - 60 * bult(t, M.ruk, M.ruk + 0.4) + 40 * k, s: 1.15 }) : '';
  const v = t - M.bouteraf, by = v < 0 ? BY : v < 0.28 ? BY + (840 - BY) * (v / 0.28) ** 2 : 840 - 46 * Math.abs(Math.sin((v - 0.28) * 11)) * Math.exp(-(v - 0.28) * 5), bx = BX - (v > 0.28 ? Math.min(v - 0.28, 0.35) * 220 : 0);
  const bout = g(V2.bout({ r: slag * 40 + (v > 0 ? v * 500 : 0) }), { x: bx, y: by, s: 0.8 });
  const w = d.achter + g(D.locomotief({ kleur: 'rood', tender: false }), { x: 1300, y: 860, s: 0.7 }) + bout + man + armen + d.voor;
  return cam(w, sl(t, [[M.bout, 1.7], [M.ruk - 0.05, 1.6], [M.ruk + 0.3, 1.34, 'snel'], [M.trein, 1.42]]), sl(t, [[M.bout, 1120], [M.ruk - 0.05, 1080], [M.ruk + 0.3, 1050, 'snel'], [M.trein, 1130]]), sl(t, [[M.bout, 480], [M.ruk - 0.05, 510], [M.ruk + 0.3, 600, 'snel']]), stoot(t, M.ruk, 10));
}
// Binnen in de Erie-trein: houten wand, ramen met voorbijschuivend land, en onderin de rugleuning van de voorste bank
function wagon(t, inhoud, x0 = -500, x1 = 4200) {
  let s = rect(x0, 200, x1 - x0, 470, '#e08a4c');
  const land = (stap, h, v, y, c, z) => f([[x0, 760], ...Array.from({ length: Math.ceil((x1 - x0) / stap) + 2 }, (_, i) => { const n = Math.floor((v * t) / stap) + i; return [x0 + n * stap - v * t - stap, y - h * Math.abs(Math.sin(n * z))]; }), [x1 + stap, 760]], c);
  s += land(260, 130, 90, 560, '#b9824c', 12.9) + land(170, 90, 260, 640, '#8a6238', 7.7);
  // wand tussen de ramen
  for (let x = x0; x < x1; x += 420) s += rect(x, 190, 116, 520, '#94573a') + rect(x + 84, 190, 32, 520, '#6b3a26') + p([[x + 116, 214], [x + 420, 214], [x + 420, 650], [x + 116, 650]], 'none', 9) + line([[x + 268, 214], [x + 268, 650]], 9);
  s += rect(x0, 640, x1 - x0, 700, '#7e4a2f') + line([[x0, 654], [x1, 654]], 7) + rect(x0, 658, x1 - x0, 24, '#b9774a') + line([[x0, 686], [x1, 686]], 6) + rect(x0, -300, x1 - x0, 500, '#94573a') + rect(x0, 176, x1 - x0, 32, '#b9774a') + line([[x0, 176], [x1, 176]], 6) + line([[x0, 210], [x1, 210]], 7);
  for (let x = x0; x < x1; x += 210) s += line([[x, 690], [x, 1200]], 5, '#54301f') + line([[x, -300], [x, 172]], 5, '#6b3a26');
  s += inhoud + p([[x0, 930], [x1, 930], [x1, 1400], [x0, 1400]], '#6d2434', 8) + rect(x0, 1010, x1 - x0, 400, '#4a1626') + p([[x0, 912], [x1, 912], [x1, 946], [x0, 946]], '#a8683a', 7);
  for (let x = x0 + 60; x < x1; x += 420) s += p([[x, 900], [x + 26, 900], [x + 26, 1400], [x, 1400]], '#5e3222', 6);
  return s;
}
const RY = 1240, RS = 0.95, KX = 700, MX = 1120, STAP = 425, RIJ = [2, 3, 4, 5, 6], BOUW = ['breed', 'gewoon', 'smal', 'gewoon', 'dik', 'breed', 'smal'];
const SOK = Q.stok(), hob = (t, i = 0) => Math.sin(t * 9 + i * 1.7) * 3;
const schouder = (t, t0, bouw, weg = 0.75) => Q.pose('schouders', bouw, { k: sl(t, [[t0 - 0.05, 0], [t0 + 0.2, 1, 'veer'], [t0 + weg, 1], [t0 + weg + 0.25, 0]]) });
function rij(t) { // de rij van de trein; dezelfde mannen in alle drie de shots
  // De snijder
  const c = ((t - M.trein) / 0.34) % 1, snijdt = t < 23.1, d = lerp(70, 205, smooth(clamp(c * 1.5))), hk = 35, pt = [-60 + 0.57 * d, -520 - 0.82 * d], geef = sl(t, [[M.ruil - 0.15, 0], [M.wissel - 0.08, 1], [M.wissel + 0.12, 1], [M.haal - 0.1, 0]]), na = t >= M.wissel;
  const kr = mix([80, -520], [222, -610], geef), kl = snijdt ? [-60, -520] : [-70, -500];
  let s = g(Q.erieMan(1, { ...(snijdt ? { l: kl, handL: 'greep', vastL: g(SOK, { r: hk }), r: [pt[0] + 72, pt[1] + 50], handR: 'greep', vastR: g(V2.zakmes(), { r: -55 }) } : { l: kl, handL: 'greep', vastL: g(V2.zakmes(), { r: -20 }), r: kr, handR: 'greep', vastR: na ? g(Q.moersleutel(), { r: 8 }) : g(SOK, { r: 14 }) }), draai: snijdt ? 0 : 0.35, kop: { look: snijdt ? 0.1 : na ? 0.4 : 0.9, lookY: snijdt || t > M.wissel + 0.35 ? 1 : 0, mond: 0.5, brow: snijdt ? 0.6 : 0, liftR: na ? 1 : 0, blink: T.knipper(t, 22.2, 23.5, 24.5) } }), { x: KX, y: RY + hob(t), s: RS });
  if (snijdt) s += [0, 1, 2, 3].map((i) => { const q = Math.floor((t - M.trein) / 0.34) - i, u = t - M.trein - q * 0.34 - 0.2; return q < 0 || u < 0 || u > 0.9 ? '' : g(p([[-16, 0], [-4, -9], [16, -4], [4, 6]], '#e8c890', 3.5), { x: KX + 40 + 150 * u + (q % 3) * 26, y: RY - 700 * RS - 260 * u + 900 * u * u, r: u * 700 + q * 40 }); }).join('');
  // De monteur ruilt zijn moersleutel en vraagt dan waarom
  const t0 = SCHOK(0), vraagt = t > t0 - 0.05, ml = mix([-60, -500], [-222, -500], geef), mp = schouder(t, t0, 'gewoon', 0.6);
  s += g(Q.monteur({ ...(vraagt ? { ...mp } : { l: t < M.ruil - 0.15 ? [-40, -520] : ml, r: [70, -450] }), handL: 'greep', vastL: na ? g(SOK, { r: -12 }) : g(Q.moersleutel(), { r: -10 }), draai: t < M.wissel + 0.4 ? -0.35 : 0.4, kop: { ...(vraagt ? mp.kop : {}), look: t < M.wissel + 0.25 ? -0.9 : t < M.haal - 0.1 ? -0.5 : 0.9, lookY: t > M.wissel + 0.25 && t < M.haal - 0.1 ? 1 : 0, wide: t < 22.3 ? 0.4 : 0, blink: T.knipper(t, 21.8, 22.9, 24.3, 25.7) } }), { x: MX, y: RY + hob(t, 1), s: RS });
  // De buren geven het gebaar door; de laatste geeft het aan ons
  RIJ.forEach((i, j) => { const q = SCHOK(j + 1), laatste = j === RIJ.length - 1, k = schouder(t, q, BOUW[i], laatste ? 9 : 0.6), look = t < q - 0.3 ? 0.1 : t < q + 0.02 ? -0.9 : laatste ? 0 : t < q + 0.9 ? 0.9 : 0.2;
    s += g(Q.erieMan(i, { ...(t > q - 0.05 ? k : {}), draai: look * 0.4, adem: Math.sin(t * 2 + i), kop: { ...(t > q - 0.05 ? k.kop : {}), look, blink: T.knipper(t, q - 0.32, q + 0.75, 23.0 + j * 0.3) } }), { x: MX + (j + 1) * STAP, y: RY + hob(t, j + 2), s: RS }); });
  // links nog een buurman, die toekijkt
  return g(Q.erieMan(0, { draai: 0.3, kop: { look: 0.8, blink: T.knipper(t, 22.0, 24.1) } }), { x: KX - STAP, y: RY + hob(t, 5), s: RS }) + s;
}
function inDeTrein(t) {
  const z = t < M.ruil ? sl(t, [[M.trein, 1.3], [M.ruil, 1.42]]) : t < M.haal ? 1.5 : sl(t, [[M.haal, 1.12], [27.95, 1.24]]), cx = t < M.ruil ? sl(t, [[M.trein, 860], [M.ruil, 800]]) : t < M.haal ? 910 : sl(t, [[M.haal, 1300], [25.0, 1330], [27.0, 3090], [27.95, 3190]]), cy = t < M.haal ? 560 : 575;
  return cam(wagon(t, rij(t)), z, cx, cy, { dy: Math.sin(t * 18) * 2 });
}

// ==================== Scène 46: beide kanten van de heuvel ====================
const STROOP = [[4, 470, 'dik', 0.0], [0, 850, 'gewoon', 0.18], [1, 1240, 'breed', 0.36], [5, 1610, 'smal', 0.1]];
function mouwen(t) { // rustig de mouwen op
  const d = D2.decorHmond({ moment: 'goud', t });
  const m = STROOP.map(([i, x, b, w], n) => { const k = sl(t, [[M.mouw - 0.3 + w, 0], [M.mouw + 0.25 + w, 1]]), q = Q.pose('opstropen', b, { k, t: t * 1.3 + n }); return g(Q.ramseyMan(i, { ...q, draai: (n - 1.5) * -0.15, adem: Math.sin(t * 2 + n), kop: { brow: 0.7, look: n === 1 && t > 29.1 ? 0.9 : n === 2 && t > 29.3 ? -0.9 : 0, lookY: t < 29 ? 0.8 : 0, mond: t > 29.2 ? 0.4 : 0, blink: T.knipper(t, 28.9 + n * 0.12) } }), { x, y: 1240, s: 0.92 }); }).join('');
  return cam(d.achter, 1.1, 960, 560) + g(m, { x: lerp(24, -24, prog(t, M.mouw, M.ramsey)) });
}
function kennis(t) { // een herinnering: Ramsey geeft zijn mensen zelf een hand
  const d = D2.decorG({ moment: 'dag', x: 900, zijspoor: false, t }), schud = t < M.pet - 0.1 ? Math.sin((t - M.ramsey) * 15) * 16 : 0, los = sl(t, [[M.pet - 0.1, 0], [M.pet + 0.12, 1]]), Y = 1240, S = 0.92, RX = 700, WX = 1180, hand = [945, 690 + schud];
  const r = g(Q.ramseyX({ draai: 0.45, leun: 2, r: mix([(hand[0] - RX) / S, (hand[1] - Y) / S], [130, -560], los), handR: 'greep', kop: { grijs: 0.8, look: 0.9, mond: 0.6, trek: sl(t, [[30.5, 0], [30.7, 1, 'snel']]), blink: T.knipper(t, 30.35, 31.4) } }), { x: RX, y: Y, s: S });
  const m = g(Q.ramseyMan(0, { draai: -0.4, l: mix([(hand[0] + 10 - WX) / S, (hand[1] - Y) / S], [-120, -430], los), handL: 'greep', ...(t > M.pet ? { opHoed: 'r' } : {}), kr: t > M.pet ? -5 * bult(t, M.pet, M.pan) : 0, kop: { look: -0.9, mond: 1, liftL: 0.6, blink: T.knipper(t, 30.6, 31.3) } }), { x: WX, y: Y, s: S });
  const rest = [[5, 1500, 0.86], [1, 1760, 0.84]].map(([i, x, s], n) => g(Q.ramseyMan(i, { draai: -0.5, ky: n ? -10 * bult(t, 30.3, 30.9) : 0, kop: { look: -0.9, mond: 0.8, blink: T.knipper(t, 30.8 + n * 0.2) } }), { x, y: 1210, s })).join('');
  return tint(cam(d.achter + d.spoor + rest + r + m, sl(t, [[M.ramsey, 1.02], [M.pan, 1.12]]), 1000, 550), [224, 190, 130], 0.24);
}
const DICHTGOUD = D2.decorHdoorsnede({ open: 0, moment: 'goud' }).achter;
function heuvelrug(t) { // één lange beweging van groen, over de rug, naar rood
  const S = 0.3;
  const groen = [[0, 1800, 'gewoon', 'opstropen'], [1, 1905, 'breed', 'kruis'], [3, 2010, 'gewoon', 'vuist'], [6, 2125, 'breed', 'opstropen'], [2, 1700, 'smal', 'zij'], [5, 1600, 'smal', 'kruis']].map(([i, x, b, h], n) => { const q = Q.pose(h, b, { t: h === 'vuist' ? t : t + n, zij: -1 }); return g(Q.ramseyMan(i, { ...q, draai: -0.5, adem: Math.sin(t * 2 + n), kop: { ...(q.kop ?? {}), look: -0.9, brow: 0.9, blink: T.knipper(t, 32.4 + n * 0.23) } }), { x, y: 872 + (n % 2) * 12, s: S }); }).join('');
  const rood = [[0, 330, 'breed'], [3, 215, 'gewoon'], [6, 100, 'smal'], [2, -20, 'smal'], [1, -140, 'gewoon'], [5, -260, 'breed']].map(([i, x, b], n) => { const t0 = 35.9 + n * 0.3, q = schouder(t, t0, b, 0.5), aan = t > t0 - 0.05; return g(Q.erieMan(i, { ...(aan ? q : {}), draai: aan ? -0.4 : 0.4, adem: Math.sin(t * 2 + n), kop: { ...(aan ? q.kop : {}), look: t < t0 ? 0.9 : -0.9, blink: T.knipper(t, 36.4 + n * 0.17) } }), { x, y: 872 + (n % 2) * 12, s: S }); }).join('');
  const ver = Q.groep({ kant: 'ramsey', n: 12, rijen: 2, dir: -1, t, x0: 1770, stap: 52, y: 832, s: 0.24, diep: 20, detail: 'ver' }) + Q.groep({ kant: 'erie', n: 12, rijen: 2, dir: 1, t, x0: -400, stap: 52, y: 832, s: 0.24, diep: 20, detail: 'ver', stok: 0.4 });
  const k = sl(t, [[M.pan, 0], [33.0, 0.04], [36.7, 0.98], [M.mond, 1]]), x = lerp(1800, 90, k), y = 690 - 400 * Math.sin(Math.PI * clamp((k - 0.04) / 0.94)) ** 1.1;
  return cam(DICHTGOUD + ver + groen + rood + klein(t), 1.9, x, y);
}
// De man met de mondharmonica
function speelt(t, x, y, stil = 0, om = 0) {
  const w = Math.sin(t * 5) * 16 * (1 - stil);
  return g(Q.erieMan(4, { draai: om ? 0.4 : 0, l: mix([-52 + w, -728], [-70, -560], stil), r: mix([52 + w, -728], [40, -560], stil), handL: 'greep', handR: 'greep', voorL: true, voorR: true, kop: { look: om ? 0.9 : 0, lid: stil ? 0 : 0.5, wide: om * 0.7, brow: om ? -0.8 : -0.2, blink: om ? T.knipper(t, 41.0) : T.knipper(t, 38.2) } }) + g(V2.mondharmonica(), { x: stil ? -15 : w, y: lerp(-742, -575, stil), s: 0.85, r: stil * 8 }), { x, y, s: 0.95 });
}
function harmonica(t) { // aan de rode kant
  const d = D2.decorHmond({ moment: 'goud', t }), q = schouder(t, 38.35, 'gewoon', 0.55), v = t > 38.3;
  const mo = g(Q.monteur({ ...(v ? q : { l: [-120, -470] }), handL: 'greep', vastL: g(SOK, { r: -12 }), draai: 0.4, kop: { ...(v ? q.kop : {}), look: 0.9, blink: T.knipper(t, 38.1, 39.1) } }), { x: 430, y: 1240, s: 0.95 });
  const kauw = Math.sin(t * 6), gras = Q.erieMan(6, { draai: -0.4, ...(t > 38.75 ? schouder(t, 38.8, 'smal', 2) : {}), ky: 0, kop: { look: v ? -0.9 : 0, lid: 0.3, liftL: t > 38.8 ? 1 : 0, blink: T.knipper(t, 38.5) } });
  const man = g(gras + g(V2.grasspriet({ wieg: kauw }), { x: -14, y: -813, r: 62 + kauw * 6, s: 0.9 }), { x: 1500, y: 1240, s: 0.95 });
  return cam(d.achter, 1.15, 1000, 520) + g(mo + man + speelt(t, 965, 1240), { x: lerp(20, -20, prog(t, M.mond, M.lamp)) });
}
function lamp(t) { // klik: achter hen gaat een koplamp aan
  const fl = t < M.klik ? 0 : t < M.klik + 0.09 ? 0.5 : t < M.klik + 0.15 ? 0.2 : 1, d = D2.decorHeinde({ moment: 'schemer', t }), om = t > M.klik + 0.14 ? 1 : 0, stap = sl(t, [[40.7, 0], [41.7, 1]]);
  const loc = g(V2.locVoor({ kleur: 'rood', lamp: fl }), { x: 960, y: 960, s: 1.12 + 0.05 * prog(t, 41.2, M.wiel) });
  const rug = (i, x, n, z) => { const ti = M.klik + 0.14 + n * 0.09, na = t > ti; return g(Q.erieMan(i, { draai: na ? z * 0.6 : -z * 0.3, stok: n % 2 === 0, kop: { look: na ? z : 0, wide: na ? 0.8 : 0, brow: na ? -0.9 : 0, open: na ? 0.3 : 0, blink: T.knipper(t, ti - 0.04, 41.1 + n * 0.1) } }), { x: x - z * 90 * stap, y: 1190, s: 0.86 }); };
  const mh = speelt(t, 520 - 90 * stap, 1250, sl(t, [[M.klik, 0], [M.klik + 0.25, 1, 'snel']]), om);
  return cam(d.achter + D.stoom(960, 260, t, { s: 0.8, drift: 60 }) + loc + rug(0, 190, 1, 1) + rug(3, 1775, 2, -1) + rug(5, 1390, 0, -1) + mh, sl(t, [[M.lamp, 1.1], [M.klik + 0.1, 1.04, 'snel'], [M.wiel, 1.14]]), 960, 560, stoot(t, M.klik, 4));
}
function vertrek(t) { // langzaam, heel langzaam
  const u = t - M.wiel, s = 1.0, x = 1010 + 82 * u * u, d = D2.decorG({ moment: 'schemer', x: 2400, zijspoor: false, t });
  const vol = [-740, -610, -490].map((dx, i) => g(i === 1 ? Q.monteur({ draai: 0.4, l: [-60, -430], r: [120, -560], handR: 'greep', vastR: g(SOK, { r: 14 }), kop: { look: 0.6, lookY: 0.4, brow: -0.5, blink: T.knipper(t, 42.6) } }) : Q.erieMan([5, 2, 0][i], { draai: 0.4, l: [-60, -430], r: [80, -430], kr: -6 * bult(t, M.wiel + 0.1, M.wiel + 0.6), kop: { look: 0.6, brow: -0.6, blink: T.knipper(t, 42.8 + i * 0.1) } }), { x: x + dx * s, y: 905 - 90 * s, s: 0.68 * s })).join('');
  const w = d.achter + d.spoor + D.stoom(x + 398 * s, 905 - 640 * s, t, { s: 1.1, drift: -80 }) + g(D.rijtuig({ kleur: 'rood', rij: x / s }), { x: x - 1290 * s, y: 905, s }) + vol + g(D.locomotief({ kleur: 'rood', rij: x / s }), { x, y: 905, s }) + D2.lichtkegel({ x: x + 516 * s, y: 905 - 466 * s, lengte: 900 }) + d.voor;
  return cam(w, sl(t, [[M.wiel, 1.12], [M.gat, 1.0]]), sl(t, [[M.wiel, 900], [M.gat, 1010]]), sl(t, [[M.wiel, 585], [M.gat, 585]]));
}
function gat(t) { // aan de groene kant: een lichtje in het zwart
  const k = sl(t, [[M.licht, 0], [M.licht + 0.2, 0.08], [DUUR, 0.5]]), d = D2.decorHmond({ moment: 'schemer', rook: 0.5, koplamp: k, t }), zie = t > M.licht + 0.25;
  const m = [[250, 2, 0.5], [640, 0, 0.2], [1290, 1, -0.2], [1680, 2, -0.5]].map(([x, i, kijk], n) => g(P.rug({ i, hoed: 'pet', rand: k > 0.1 ? '#ffd08a' : '#e08a5c', kijk: zie && t < 44.95 && (n === 1 || n === 2) ? (n === 1 ? 0.9 : -0.9) : kijk, wijs: n === 2 ? sl(t, [[M.licht + 0.2, 0], [M.licht + 0.45, 0.75, 'snel']]) : 0, hoek: -22, zij: -1, kr: n === 0 ? 4 * bult(t, 44.4, 45.2) : 0 }), { x, y: 1175 + Math.sin(t * 2 + n) * 3 - (zie ? 14 : 0), s: 1.0 })).join('').replace(/#6d2434/g, '#2f6148');
  return cam(d.achter, sl(t, [[M.gat, 1.06], [DUUR, 1.24]]), 960, sl(t, [[M.gat, 540], [DUUR, 570]])) + m;
}

const SHOTS = [[M.rood, taart], [M.taart, aankomst], [M.tel, tellen], [M.bout, kwijt], [M.trein, werkplaats], [M.mouw, inDeTrein], [M.ramsey, mouwen], [M.pan, kennis], [M.mond, heuvelrug], [M.lamp, harmonica], [M.wiel, lamp], [M.gat, vertrek], [Infinity, gat]];
const beeld = (t) => SHOTS.find(([eind]) => t < eind)[1](t);
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.hoofdstuktitel(t, 12, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
