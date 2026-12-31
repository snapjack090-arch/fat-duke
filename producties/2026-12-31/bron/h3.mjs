// Hoofdstuk 3: THE OPERA HOUSE. Scène 9-12, tijd in seconden vanaf 0. DUUR en STEM komen uit tijdplan.json.
import fs from 'node:fs';
import { p, f, line, ell, g, rect, text, kader, clamp, lerp, prog, smooth, easeIn, easeOut, INK, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[2];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const K = V.K, sl = T.sleutels, tel = (t, a, d) => smooth(prog(t, a, a + d));
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const stoot = (t, t0, a) => { const [dx, dy] = T.schok(t, t0, a); return { dx, dy }; };
const puls = (t, a, d) => Math.sin(prog(t, a, a + d) * Math.PI);

// Momenten die ook het geluid gebruikt
export const M = {
  rood: 2.5, raak: 3.55, breed: 5.05, klik: 5.75, past: 6.6, laag: 7.05, duw: 7.35, naad: 8.95, vang: 10.2, pak: 11.55, kool: 12.45,
  gould: 13.5, dicht: 15.65, rol: 15.75, lijn: 16.55, terug: 17.72, klak: 18.0, zwiep: 18.1, fisk: 18.38, wijd: 18.75, snor: 19.45,
  circus: 20.2, sprong: 21.75, open: 22.62, teken: 23.4, voila: 24.75, uit: 25.55, weg: 26.55, noot: 27.0, zij: 29.3, hoog: 29.75, papier: 30.0,
  hoed: 31.15, op: 31.95, boot: 32.55, salueer: 33.5, bots: 35.0,
  koud: 36.15, schaduw: 37.1, trek: 38.35, los: 41.2, loge: 41.95, hand: 43.2, een: 44.0, twee: 45.15, gewicht: 46.75,
};

// ==================== Scène 9: twee sporen ====================
const KAART = D.decorK({ lijn: 1, namen: [], streken: false }).achter, BI = D.PLAATS.binghamton;
const TS = 0.72;
// Open wagentje met kool, past achter V.houtentrein({ wagens: 0 }); vol 0..3 klompen
const koolwagen = (rol = 0, vol = 3) => {
  const wiel = (x) => ell(x, -14, 14, 14, '#d9a45c', 5) + g(line([[-8, 0], [8, 0]], 4, K.houtS) + line([[0, -8], [0, 8]], 4, K.houtS), { x, y: -14, r: rol });
  return f([[-60, 4], [60, 4], [44, 14], [-44, 14]], INK, 0.3) + line([[46, -26], [80, -26]], 8) + [[-24, -72], [24, -70], [0, -84]].slice(0, vol).map(([x, y], i) => g(V.kool(i), { x, y, s: 0.44 })).join('') + p([[-56, -64], [56, -64], [48, -22], [-48, -22]], K.groen, 5) + f([[14, -61], [53, -61], [46, -25], [10, -25]], K.groenS) + line([[-54, -52], [54, -52]], 4, K.goud) + wiel(-28) + wiel(28);
};
const treintje = (rol, vol = 3) => g(koolwagen(rol, vol), { x: -120 }) + V.houtentrein({ kleur: 'groen', rol, wagens: 0 });

function kaart(t) {
  // groen treintje komt van rechts, de dikke rode lijn tekent zich van onder naar boven door Binghamton
  const rood = sl(t, [[M.rood, 0], [M.raak, 0.55, 'snel'], [M.raak + 0.9, 1]]);
  let w = KAART;
  if (rood > 0) w += D.kaartlijn(rood, { erie: true, kleur: K.rood, kleurS: K.roodS, dik: 27 });
  const k = sl(t, [[0, 0.42], [M.raak, 0.86], [M.raak + 0.16, 0.835, 'snel'], [M.breed, 0.915]]), hup = -20 * puls(t, M.raak, 0.24);
  w += p(V.veelhoek(...BI, 24, 8, 0.5), K.goud, 6) + ell(...BI, 8, 8, INK);
  const z = prog(t, M.raak, M.raak + 0.5); if (z > 0 && z < 1) w += `<circle cx="${BI[0]}" cy="${BI[1]}" r="${(30 + 120 * easeOut(z)).toFixed(1)}" fill="none" stroke="#ffd24a" stroke-width="${(14 * (1 - z)).toFixed(1)}"/>`;
  w += text('BINGHAMTON', BI[0] - 34, BI[1] - 62, 54, { sw: 10, anchor: 'end', ls: 2 });
  // voor- en achterwielen allebei op de lijn: hoek en plek volgen uit twee punten
  const vo = D.opLijn(k + 0.055), ac = D.opLijn(k - 0.15), hk = Math.atan2(ac[1] - vo[1], ac[0] - vo[0]), q = 40 * TS;
  w += g(treintje(-k * 5200), { x: vo[0] + Math.cos(hk) * q, y: vo[1] + Math.sin(hk) * q - 4 + hup, s: TS, sx: -1, r: (hk * 180) / Math.PI });
  const er = sl(t, [[M.raak + 0.55, 0], [M.raak + 0.8, 1, 'veer']]);
  if (er > 0.02) w += text('ERIE', 440, 840, 96 * er, { fill: '#ffd24a', sw: 16, ls: 8 });
  return cam(w, sl(t, [[0, 1.5], [M.rood, 1.42], [M.raak, 1.24], [M.breed, 1.32]]), sl(t, [[0, 980], [M.rood, 850], [M.raak, 690], [M.breed, 665]]), sl(t, [[0, 600], [M.rood, 660], [M.raak, 700]]), stoot(t, M.raak, 12));
}

// Recht van boven: twee stukken houten spoor, even breed, tegen elkaar
const papier = rect(-900, -600, 3800, 2300, '#c9cf94') + f([[-900, 860], [2900, 760], [2900, 1800], [-900, 1800]], '#b5bf80') + line([[-900, 250], [300, 170], [900, 60], [1700, 110], [2900, -60]], 34, '#8fb9b0') + [[330, 860], [1540, 230], [1720, 900], [120, 330]].map(([x, y]) => line([[x - 50, y + 24], [x - 14, y - 32], [x + 10, y + 8], [x + 34, y - 20], [x + 60, y + 24]], 6, '#8f8a4e')).join('');
const spoorstuk = (x0, x1, c, cs, dik) => { const n = Math.round((x1 - x0) / 112); return Array.from({ length: n }, (_, i) => { const x = x0 + 26 + i * 112; return f([[x + 8, 388], [x + 60 + dik, 388], [x + 60 + dik, 724], [x + 8, 724]], INK, 0.3) + p([[x, 376], [x + 48 + dik, 376], [x + 48 + dik, 704], [x, 704]], cs, 6); }).join('') + [430, 650].map((y) => p([[x0, y - 15], [x1, y - 15], [x1, y + 15], [x0, y + 15]], c, 6) + line([[x0 + 6, y - 7], [x1 - 6, y - 7]], 5, '#f4ead2')).join(''); };
const ROODSTUK = spoorstuk(960, 2700, K.rood, K.roodS, 26), GROENSTUK = spoorstuk(-820, 960, K.groen, K.groenS, 0);
const MAL = p([[-46, -132], [46, -132], [46, -86], [22, -86], [22, 86], [46, 86], [46, 132], [-46, 132], [-46, 86], [-22, 86], [-22, -86], [-46, -86]], '#e6c896', 7) + f([[4, -83], [19, -83], [19, 83], [4, 83]], '#b58a50') + [-60, -30, 0, 30, 60].map((y) => line([[-18, y], [-4, y]], 4)).join('');
function sporen(t) {
  const dx = sl(t, [[M.breed, -250], [M.klik - 0.05, 0, 'snel'], [M.klik, 0]]), naast = -10 * puls(t, M.klik, 0.12);
  let w = papier + ROODSTUK + g(GROENSTUK, { x: dx + naast });
  const h = sl(t, [[M.breed, 0], [M.klik + 0.02, 0], [M.klik + 0.24, 1]]);
  if (h < 1) w += g(P.losseArm({ wie: 'ramsey', van: 112, hand: 'plat' }), { x: 560 + dx - 120 * h, y: 560 + 900 * h, s: 1.7 });
  const m = sl(t, [[M.klik + 0.05, [690, 1500]], [M.klik + 0.33, [690, 540], 'snel'], [M.klik + 0.42, [690, 540]], [M.past, [1290, 540]], [M.past + 0.45, [1310, 540]]]);
  if (t > M.klik + 0.05) w += g(MAL, { x: m[0], y: m[1] }) + g(P.losseArm({ wie: 'ramsey', van: 74, hand: 'greep' }), { x: m[0] + 4, y: m[1] + 74, s: 1.55 });
  const z = prog(t, M.past, M.past + 0.4); if (z > 0 && z < 1) w += [430, 650].map((y) => `<circle cx="1290" cy="${y}" r="${(24 + 70 * easeOut(z)).toFixed(1)}" fill="none" stroke="#ffd24a" stroke-width="${(12 * (1 - z)).toFixed(1)}"/>`).join('');
  return cam(w, sl(t, [[M.breed, 1.02], [M.laag, 1.14]]), sl(t, [[M.klik, 900], [M.laag, 1080]]), 550, stoot(t, M.klik, 7));
}

// Laag over de kaart, mee met het treintje. Wereld-x: naad op 0; BAAN is de bovenkant van de rail
const BAAN = 800, SCH = 2.5;
function vlakte(cx) {
  const X = (wx, d = 1) => 960 + (wx - cx) * d;
  let s = rect(-20, -20, 1960, 1120, '#3a1420') + Array.from({ length: 34 }, (_, i) => rect(X(-3600 + i * 260, 0.22), -20, 62, 420, '#4d1c2a')).join('') + rect(-20, 330, 1960, 14, K.goudS) + D.gloed(X(700, 0.22), 120, 420, 'warm', 0.7);
  s += f([[-20, 420], [1940, 420], [1940, 1100], [-20, 1100]], '#c9cf94') + line([[-20, 420], [1940, 420]], 9) + f([[-20, 424], [1940, 424], [1940, 446], [-20, 446]], '#e9d8ac');
  // vouwen en rivier lopen naar de horizon toe
  s += Array.from({ length: 13 }, (_, i) => { const wx = -3000 + i * 620; return line([[X(wx, 0.42), 446], [X(wx), BAAN + 20], [X(wx, 1.5), 1100]], 4, '#b1b87a'); }).join('');
  s += f([[X(-1300, 0.42), 446], [X(-1190, 0.42), 446], [X(-900, 0.8), 640], [X(-1000), BAAN], [X(-820, 1.5), 1100], [X(-1100, 1.5), 1100], [X(-1210), BAAN], [X(-1100, 0.8), 640]], '#8fb9b0');
  // uitgeknipte heuveltjes
  for (const [wx, d, h] of [[-1500, 0.55, 120], [-700, 0.6, 150], [500, 0.55, 130], [1250, 0.6, 165], [2100, 0.55, 120], [-2300, 0.6, 150]]) { const x = X(wx, d), y = 446 + (d - 0.42) * 640; s += p([[x - 190, y], [x - 80, y - h], [x - 20, y - h * 0.62], [x + 50, y - h * 1.15], [x + 200, y]], '#9aa866', 6) + f([[x + 50, y - h * 1.1], [x + 192, y - 3], [x + 70, y - 3]], '#74834c'); }
  return s;
}
function baan(cx) {
  const X = (wx) => 960 + wx - cx; let s = '';
  s += f([[X(-4000), BAAN + 62], [X(4000), BAAN + 62], [X(4000), BAAN + 92], [X(-4000), BAAN + 92]], INK, 0.28);
  for (let i = -34; i < 34; i++) { const r = i >= 0, x = X(i * 104 + 26); if (x < -140 || x > 2060) continue; s += p([[x, BAAN + 26], [x + (r ? 66 : 46), BAAN + 26], [x + (r ? 74 : 52), BAAN + (r ? 82 : 62)], [x - 6, BAAN + (r ? 82 : 62)]], r ? K.roodS : K.groenS, 5); }
  const rail = (a, b, c, cs, d) => p([[a, BAAN], [b, BAAN], [b, BAAN + d], [a, BAAN + d]], c, 6) + f([[a, BAAN + d * 0.55], [b, BAAN + d * 0.55], [b, BAAN + d - 3], [a, BAAN + d - 3]], cs) + line([[a + 6, BAAN + 7], [b - 6, BAAN + 7]], 5, '#f4ead2');
  s += rail(Math.max(-60, Math.min(1990, X(-4000))), clamp(X(0), -60, 1990), K.groen, K.groenS, 32) + rail(clamp(X(0), -60, 1990), 1990, K.rood, K.roodS, 44);
  return s;
}
const treinX = (t) => sl(t, [[M.laag, -1080], [M.duw, -1080]]) + (t < M.duw ? 0 : (() => { const u = t - M.duw; return 1500 * (1 - Math.exp(-u * 0.6)) * 1.15 + 60 * u; })());
const DX = M.duw + 0.0, KOP = 106 * SCH;
const XNAAD = treinX(M.naad);
const rijd = (t) => treinX(t) - XNAAD - 40; // voorste wiel op de naad bij M.naad
const VX = rijd(M.pak);
function laag(t) {
  const ver = t >= M.vang, x = Math.min(rijd(t), VX) - (t > M.pak ? 22 * Math.sin(prog(t, M.pak, M.pak + 0.35) * Math.PI) : 0);
  const cx = ver ? VX + 130 : sl(t, [[M.laag, x + 30], [M.duw, x + 40], [M.duw + 0.8, x + 60], [M.vang, x + 170]]);
  const S = (wx) => 960 + wx - cx, rol = ((x / SCH) / 17) * 57.3;
  let w = vlakte(cx);
  // naambordje op een speld bij de naad
  const b = S(0); if (!ver) w += line([[b, BAAN - 20], [b, 420]], 12) + line([[b, BAAN - 20], [b, 420]], 5, '#c7cdd6') + p([[b - 210, 330], [b + 210, 330], [b + 210, 430], [b - 210, 430]], '#f1e6c4', 7) + text('BINGHAMTON', b, 404, 66, { fill: '#2a1a20', sw: 0, ls: 3 });
  w += baan(cx);
  // hobbel van loc en wagen over de naad
  const hob = [M.naad, M.naad + 0.13, M.naad + 0.3, M.naad + 0.42].reduce((a, m, i) => a + puls(t, m, 0.12) * (i < 2 ? 12 : 6), 0);
  const vol = t > M.kool + 0.02 ? 2 : 3;
  w += g(treintje(rol, vol), { x: S(x), y: BAAN + 2 - hob, s: SCH, r: hob * -0.08 });
  // groene hand duwt aan de achterkant af
  const hx = S(Math.min(x, rijd(M.duw + 0.28)) - 182 * SCH), hw = tel(t, M.duw + 0.3, 0.45);
  if (!ver && hw < 1) w += g(P.losseArm({ wie: 'ramsey', van: 208, hand: 'plat' }), { x: hx - 26 - 40 * hw - 60 * (1 - tel(t, M.laag, 0.25)), y: BAAN - 130 - 360 * hw, s: 1.9 });
  if (ver) {
    // dikke hand met manchet wacht, trommelt en vangt
    const dicht = tel(t, M.pak - 0.14, 0.16), tr = t < M.pak - 0.5 ? Math.abs(Math.sin((t - M.vang) * 13)) * 14 : 0, vx = S(VX) + KOP + lerp(170, 34, dicht) - (t > M.pak ? 22 * Math.sin(prog(t, M.pak, M.pak + 0.35) * Math.PI) : 0);
    w += g(P.losseArm({ wie: 'fisk', van: 336, hand: dicht > 0.5 ? 'greep' : 'open' }), { x: vx, y: BAAN - 112 - tr, s: 2.1 });
    // smalle zwarte mouw plukt één klomp kool
    const q = sl(t, [[M.kool - 0.55, [S(VX) - 330, -260]], [M.kool - 0.08, [S(VX) - 300, BAAN - 236], 'snel'], [M.kool + 0.06, [S(VX) - 300, BAAN - 226]], [M.kool + 0.2, [S(VX) - 300, BAAN - 246]], [M.gould - 0.1, [S(VX) - 380, -330], 'zacht']]);
    if (t > M.kool - 0.55) w += g(P.losseArm({ wie: 'gould', van: 254, hand: 'greep', vast: t > M.kool ? g(V.kool(2), { y: 20, s: 0.62 }) : '' }), { x: q[0], y: q[1], s: 1.9 });
  }
  const zoom = ver ? sl(t, [[M.vang, 1.04], [M.pak, 1.1], [M.gould, 1.2]]) : sl(t, [[M.laag, 1], [M.vang, 1.06]]);
  return cam(w, zoom, ver ? sl(t, [[M.vang, 960], [M.pak, 960], [M.gould, 800]]) : 960, 560, stoot(t, M.pak, 9));
}

// ==================== Scène 10: de stille en de andere ====================
const LOGE = D2.decorCloge({}), TB = 746, GX = 1180, GY = 1120, GS = 0.9;
function gould(t, z0) {
  const roll = sl(t, [[M.gould, -86], [M.rol, -86], [M.rol + 0.75, 96], [M.lijn, 92], [M.terug, 20], [M.klak, 20]]); // plek van de kool op het blad, in figuureenheden
  const u = (TB + 4 - GY) / GS, duw = puls(t, M.rol - 0.2, 0.4), naar = t > M.klak ? tel(t, M.klak, 0.1) : 0;
  const kool = g(V.kool(), { x: GX + roll * GS, y: TB - 14, s: 0.62, r: (roll + 86) * 1.9 });
  const w = LOGE.achter + P.aanTafel(P.gould, { l: [-160 + duw * 36, u], r: [172 - 18 * puls(t, M.rol + 0.62, 0.3), u], handL: 'greep', handR: 'open', kr: roll * 0.02, leun: duw * 2, adem: Math.sin(t * 1.6) * 0.6,
    kop: { look: naar ? -1 : t < M.rol ? sl(t, [[M.gould, 0], [14.5, 0], [14.58, -0.5, 'snel'], [15.5, -0.5]]) : roll / 100, lookY: naar ? 0 : t < 14.4 ? 0.2 : 1, blink: T.knipper(t, 14.42, 15.5, 17.8), knijp: t > M.dicht && t < M.klak ? 0.3 : 0, liftL: naar } }, { x: GX, y: GY, s: GS }, LOGE.meubel + kool, TB) + LOGE.voor;
  return z0(w);
}
const gouldTotaal = (t) => gould(t, (w) => cam(w, sl(t, [[M.gould, 1.08], [M.dicht, 1.3]]), sl(t, [[M.gould, 1010], [M.dicht, 1130]]), sl(t, [[M.gould, 560], [M.dicht, 580]])));
const gouldDicht = (t) => gould(t, (w) => cam(w, sl(t, [[M.dicht, 2.0], [M.klak, 2.14]]), 1180, 602));
const KLEINK = D.decorK({ lijn: 1, namen: ['albany', 'binghamton'], streken: false }).achter;
// Wat hij ziet: het groene lijntje wordt een rij kool
export const POP = Array.from({ length: 9 }, (_, i) => M.lijn + 0.28 + i * 0.085);
function koollijn(t) {
  let w = KLEINK;
  POP.forEach((m, i) => { const k = sl(t, [[m, 0], [m + 0.16, 1, 'veer']]); if (k <= 0.01) return; const o = D.opLijn((i + 0.5) / 9); w += g(V.kool(i), { x: o[0], y: o[1] - 6, s: 0.92 * k, r: i * 40 }); });
  return cam(w, sl(t, [[M.lijn, 1.26], [M.terug, 1.36]]), 975, 600);
}
const DONKER = D2.decorC({ licht: 'donker', achterdoek: 'zee' });
const fiskKop = (o) => ({ blij: 1, mond: 1, ...o });
function andere(t) {
  const aan = t >= M.klak, wijd = sl(t, [[M.wijd - 0.22, 0], [M.wijd - 0.1, -0.12], [M.wijd + 0.08, 1, 'veer']]), sn = sl(t, [[M.snor - 0.15, 0], [M.snor + 0.1, 1, 'snel']]);
  const draai2 = sn > 0.9 ? Math.sin((t - M.snor) * 16) * 9 : 0;
  const l = sn > 0 ? [lerp(-300, -205, sn), lerp(-640, -300, sn)] : [lerp(-150, -300, wijd), lerp(-330, -640, wijd)], r = sn > 0 ? [lerp(300, 96, sn) + draai2, lerp(-640, -668, sn) - Math.abs(draai2)] : [lerp(150, 300, wijd), lerp(-330, -640, wijd)];
  const fig = g(P.fisk({ l, r, handL: sn > 0.3 ? 'greep' : 'open', handR: sn > 0.3 ? 'greep' : 'open', leun: -3 * wijd + sn * 5, ky: -8 * wijd, draai: -0.12 + sn * 0.3, adem: Math.sin(t * 3), kop: fiskKop({ look: sn > 0.5 ? 0.6 : 0, open: 0.7 * wijd * (1 - sn), blink: T.knipper(t, 18.55, 19.9) }) }), { x: 960, y: 868, s: 0.62 });
  const w = DONKER.achter + (aan ? D2.spot(960, -240, 960, 868, 250) : '') + fig + DONKER.doek + DONKER.boog + DONKER.voor;
  return cam(w, sl(t, [[M.fisk, 1.36], [M.wijd, 1.42], [M.wijd + 0.12, 1.62, 'snel'], [M.circus, 1.7]]), 960, sl(t, [[M.fisk, 600], [M.wijd + 0.12, 590]]), stoot(t, M.wijd, 12));
}
function zwiep(t) {
  const k = smooth(prog(t, M.zwiep, M.fisk)), v = Math.sin(k * Math.PI);
  return rect(-20, -20, 1960, 1120, '#12070f') + g(gouldDicht(M.zwiep), { x: k * 2300 }) + g(andere(M.fisk), { x: (k - 1) * 2300 }) +
    Array.from({ length: 14 }, (_, i) => rect(-200, 30 + i * 78 + (i % 3) * 14, 2320, 10 + (i % 4) * 9, i % 3 ? '#331420' : '#7a5424', 0.5 * v)).join('');
}

// ==================== Scène 11: het operahuis ====================
const DICHT = D2.decorC({ doek: 0 });
const WSX = (t) => 560 + (t - M.circus) * 420;
const knapzak = line([[0, 60], [0, -150]], 12) + p(V.veelhoek(0, -170, 52, 8), '#000000', 5);
function circus(t) {
  const u = t - M.circus, wx = WSX(t), kl = '#3a0715', s = 0.6, st = Q.STAPPEN.ren * s * (250 / 430);
  const sp = prog(t, M.sprong, M.sprong + 0.38), op = sp > 0, jx = wx - 330 - 70 * (1 - tel(t, M.circus, 1.4));
  const jongen = sp >= 1 ? g(Q.jongen({ houding: 'sta', draai: 0.8, r: [165, -430], handR: 'greep', l: [-150, -600 + Math.sin(t * 14) * 40], handL: 'open' }), { x: wx - 268, y: 700, s }) :
    g(Q.jongen({ houding: op ? 'spring' : 'ren', draai: 0.8, fase: (u * 420) / st, ...(op ? { r: [170, -400], handR: 'greep' } : { l: [-70, -470], handL: 'greep', vastL: g(knapzak, { r: -32 }) }) }), { x: lerp(jx, wx - 268, sp), y: 822 - Math.sin(sp * Math.PI) * 130 - 122 * sp, s });
  // licht valt door de tralies van de wagen
  const wy = 830 + Math.abs(Math.sin(u * 11)) * -8, tralies = Array.from({ length: 8 }, (_, i) => rect(wx + (-164 + i * 43) * 0.95, wy - 212 * 0.95, 29 * 0.95, 88 * 0.95, '#f0b088')).join('');
  const plaat = line([[wx - 340, 706], [wx - 210, 706]], 20, kl);
  const w = DICHT.achter + DICHT.doek + f([[420, 160], [1500, 160], [1590, 877], [330, 877]], '#ffe2a6', 0.55) + silhouet(g(V2.circuswagen({ rij: u * 420 }), { x: wx, y: 830 + Math.abs(Math.sin(u * 11)) * -8, s: 0.95 }), kl) + tralies + plaat + silhouet(jongen, kl) + DICHT.boog + DICHT.voor;
  return cam(w, sl(t, [[M.circus, 1.18], [M.open, 1.3]]), sl(t, [[M.circus, 900], [M.open, 1010]]), 590);
}

// Kantoorwand: een los toneelstuk aan twee touwen, zodat het van dichtbij een gewoon kantoor lijkt
const WAND = [470, 1450].map((x) => line([[x, 90], [x, -900]], 9, '#c9a36a')).join('') + p([[404, 90], [1516, 90], [1516, 704], [404, 704]], '#5f7a78', 8) + Array.from({ length: 12 }, (_, i) => rect(430 + i * 92, 94, 34, 420, '#53706e')).join('') + p([[404, 520], [1516, 520], [1516, 704], [404, 704]], '#7a4a30', 6) + Array.from({ length: 9 }, (_, i) => p([[424 + i * 121, 546], [524 + i * 121, 546], [524 + i * 121, 690], [424 + i * 121, 690]], '#643a26', 4)).join('') +
  [560, 1360].map((x) => p([[x - 84, 200], [x + 84, 200], [x + 84, 452], [x - 84, 452]], '#4d2c20', 7) + p([[x - 66, 218], [x + 66, 218], [x + 66, 434], [x - 66, 434]], '#bfe0e6', 5) + f([[x - 60, 434], [x - 60, 340], [x - 20, 340], [x - 20, 300], [x + 20, 300], [x + 20, 364], [x + 62, 364], [x + 62, 434]], '#7fa3b4') + line([[x, 218], [x, 434]], 8) + line([[x - 66, 326], [x + 66, 326]], 8)).join('') +
  p([[800, 214], [1120, 214], [1120, 336], [800, 336]], K.roodS, 8) + `<rect x="814" y="228" width="292" height="94" fill="none" stroke="${K.goud}" stroke-width="5"/>` + text('ERIE', 960, 310, 86, { fill: '#ffd24a', sw: 10, ls: 12 });
const BUR = D.bureau({ b: 560, licht: 'dag', la: false }), PS = 0.54;
const KL = [{ i: 1, x: 560 }, { i: 2, x: 1360 }];
const vel1 = p([[-30, -20], [30, -20], [36, 0], [-36, 0]], K.papier, 4);
// Bureau met iemand erachter; Y is de vloer, blad op Y - 330 * s
const achterBureau = (fig, q, x, Y, laagte, extra = '', b = BUR) => { const y = Y + laagte * PS; return P.aanTafel(fig, q, { x, y, s: PS }, g(b, { x, y: Y, s: PS }) + extra, Y - 322 * PS); };
const Yb = 884, LG = 170, hY = -330 - LG;
function klerk(t, n, { schrik = 0, oren = 0 } = {}) {
  const { i, x } = KL[n], sch = T.schrijfhand(t + n * 0.7, 1 - Math.max(schrik, oren)), over = clamp(schrik + oren);
  const l = [lerp(-150, -96, over), lerp(hY + 4, -830, oren) - 60 * schrik * (1 - oren)], r = [lerp(70 + sch[0], 100, over), lerp(hY + 2 + sch[1], -830, oren) - 60 * schrik * (1 - oren)];
  return achterBureau((q) => Q.klerk(i, q), { l, r, handL: oren > 0.5 ? 'plat' : schrik > 0.3 ? 'open' : 'plat', handR: oren > 0.5 ? 'plat' : schrik > 0.3 ? 'open' : 'schrijf', vastR: over < 0.2 ? g(V.potlood(), { r: 38, s: 0.6, x: -6, y: 22 }) : '', hrL: oren * 20, hrR: -oren * 20,
    ky: over * 10 + (over ? 0 : Math.sin(t * 3 + n) * 3), adem: Math.sin(t * 2 + n), kop: { lookY: over > 0.3 ? 0 : 1, look: over > 0.3 ? (n ? -0.9 : 0.9) : 0.2, wide: schrik, blink: oren > 0.6 ? 1 : T.knippert(t, n + 5), mond: -over, brow: -over } }, x, Yb, LG, g(vel1, { x: x + 20, y: Yb - 318 * PS, s: 0.8 }));
}
function fiskBureau(t) {
  const v = sl(t, [[M.voila - 0.3, 0], [M.voila - 0.12, -0.15], [M.voila + 0.1, 1, 'veer'], [M.weg + 0.3, 1], [M.weg + 0.7, 0]]), sch = T.schrijfhand(t * 1.7, t > M.teken && t < M.voila - 0.3 ? 1 : 0), u = -330 - 60;
  const kijk = t > M.weg + 0.2 ? 1 : 0;
  return achterBureau(P.fisk, { l: [lerp(-190, -300, v), lerp(u, -640, v)], r: [lerp(90 + sch[0] * 1.5, 300, v), lerp(u + sch[1], -640, v)], handL: v > 0.3 ? 'open' : 'plat', handR: v > 0.3 ? 'open' : 'schrijf', vastR: v < 0.2 ? g(V.potlood({ kleur: K.goud }), { r: 38, s: 0.8, x: -8, y: 24 }) : '', leun: -2 * v, adem: Math.sin(t * 2.4),
    kop: fiskKop({ lookY: v > 0.2 || kijk ? 0 : 1, look: kijk ? sl(t, [[M.weg, 0], [27.2, -0.9], [31, 0.9]]) : 0, open: 0.5 * Math.max(0, v), blink: T.knipper(t, 23.25, 25.2, 26.4, 28.4, 30.5) }) }, 960, Yb + 6, 60, g(vel1, { x: 975, y: Yb - 312 * PS, s: 1.1 }));
}
const zangX = (t) => sl(t, [[M.weg, 750], [27.5, 750], [28.7, 1130], [M.zij, 1160], [M.hoog, 1172], [31.2, 1180]]);
function kantoor(t) {
  const d = D2.decorC({ t, doek: sl(t, [[M.open - 0.05, 0], [M.open + 0.7, 1]]) }), op = easeIn(prog(t, M.weg, M.weg + 0.6)) * 900;
  const kop = sl(t, [[M.noot - 0.06, 0], [M.noot + 0.1, 1, 'snel'], [M.noot + 0.35, 0.2]]), hoog = sl(t, [[M.hoog - 0.1, 0], [M.hoog + 0.1, 1, 'snel']]);
  let w = d.achter;
  if (t > M.weg - 0.1) { const lp = t > 27.5 && t < 28.7; w += g(Q.zangeres({ t, zing: t < M.noot ? 0.1 : 0.55 + 0.45 * Math.max(hoog, Math.abs(Math.sin(t * 3))), leun: hoog * 5 + (lp ? Math.sin(t * 9) * 2 : 0), ky: -hoog * 8, kr: hoog * 8, ...(hoog > 0.5 ? { l: [-210, -640 + Math.sin(t * 22) * 5], r: [210, -690 + Math.sin(t * 22) * 5] } : {}) }), { x: zangX(t), y: sl(t, [[27.05, 706], [27.55, 812]]) - (lp ? Math.abs(Math.sin(t * 9)) * 7 : 0), s: 0.62 }); }
  if (op < 900) w += g(WAND, { y: -op });
  w += klerk(t, 0, { schrik: kop }) + klerk(t, 1, { schrik: Math.max(kop, puls(t, 28.6, 0.7) * 0.6), oren: hoog });
  w += fiskBureau(t);
  w += d.doek + d.boog + d.voor;
  // papieren waaien van het bureau bij de hoge noot
  if (t > M.papier - 0.05) for (let i = 0; i < 6; i++) { const u = t - M.papier - i * 0.06; if (u > 0) w += g(p([[-24, -16], [24, -16], [24, 16], [-24, 16]], K.papier, 4) + line([[-14, -5], [14, -5]], 3, '#8a7a5a') + line([[-14, 5], [6, 5]], 3, '#8a7a5a'), { x: 1390 + u * (60 + i * 42), y: 690 - Math.sin(Math.min(1.5, u) * 2.1) * (150 + (i % 3) * 60) + i * 8, r: u * 260 + i * 50, s: 0.9 }); }
  if (t < M.zij) return cam(w, sl(t, [[M.open, 1.72], [M.uit, 1.86], [M.uit + 1.05, 1]]), 960, sl(t, [[M.open, 640], [M.uit, 640], [M.uit + 1.05, 540]]));
  return cam(w, sl(t, [[M.zij, 1.38], [M.hoog, 1.42], [M.hoed, 1.47]]), sl(t, [[M.zij, 1200], [M.hoed, 1215]]), sl(t, [[M.zij, 500], [M.hoed, 486]]), { dx: Math.sin(t * 60) * 4 * hoog, dy: Math.cos(t * 51) * 3 * hoog });
}
// Dezelfde steek als op zijn hoofd (spoor-personages.mjs), los, oorsprong tussen de voeten
const STEEK = g(p([[-176, -146], [-132, -214], [-52, -262], [0, -292], [52, -262], [132, -214], [176, -146], [96, -186], [0, -202], [-96, -186]], '#22305e', 7) + f([[40, -256], [52, -258], [130, -211], [166, -156], [96, -190], [20, -201]], '#101836') + line([[-168, -152], [-94, -192], [0, -208], [94, -192], [168, -152]], 9, K.goud) + p([[-26, -284], [0, -296], [26, -284], [18, -214], [0, -204], [-18, -214]], K.goud, 5) + f([[0, -292], [22, -282], [15, -216], [0, -208]], K.goudS) + p(V.veelhoek(0, -258, 13, 8), K.rood, 4), { y: -618 });
// Fisk zonder lach: dezelfde tekening met een strakke mond in plaats van de tanden
const strak = (svg) => svg.replace(/<polygon points="-34,-20 34,-20[^>]*\/>/, line([[-27, -4], [-10, -11], [12, -11], [29, -3]], 5));
const fiskStrak = (q) => strak(P.fisk(q));
function admiraal(t) {
  const d = D2.decorC({ t }), x = 1130, y = 880, s = 0.64;
  const land = t >= M.op, veeg = puls(t, M.op, 0.25), sal = sl(t, [[M.salueer - 0.25, 0], [M.salueer - 0.12, -0.12], [M.salueer, 1, 'snel']]), bx = sl(t, [[M.boot - 0.1, 250], [M.salueer + 0.3, 700], [M.bots, 812, 'zacht'], [M.bots + 0.25, 776, 'snel'], [M.koud, 770]]), bots = puls(t, M.bots, 0.5);
  const hh = sl(t, [[M.hoed, 230], [M.hoed + 0.35, 250], [M.op, 0, 'snel']]);
  const om = land ? tel(t, M.op + 0.08, 0.3) : 0;
  const l = [lerp(-185, -215, om), lerp(-770 - hh, -330, om)], r0 = [lerp(185, 215, om), lerp(-770 - hh, -330, om)], r = [lerp(r0[0], 120, sal), lerp(r0[1], -760, sal)];
  const bereik = (q, sx) => { const a = q[0] - sx, b = q[1] + 552, L = Math.hypot(a, b), k = Math.min(1, 318 / L); return [sx + a * k, -552 + b * k]; };
  const fig = g(P.fisk({ steek: land, l: bereik(l, -166), r: bereik(r, 166), handL: land && om > 0.6 ? 'greep' : 'greep', handR: sal > 0.4 ? 'plat' : 'greep', hrR: -20 * sal, draai: t > M.boot ? -0.35 : 0, leun: bots * 5, ky: veeg * 12, adem: Math.sin(t * 2.6), kop: fiskKop({ lookY: land ? 0 : 0, look: t > M.boot ? -0.9 : 0, blink: T.knipper(t, 31.96, 33.0, 34.6), wide: bots }) }), { x, y, s, r: bots * 2 });
  let w = d.achter + klerk(t, 0) + klerk(t, 1) ;
  w += fig;
  if (!land) w += g(STEEK, { x, y: y + (bereik(l, -166)[1] + 764) * s, s });
  w += g(V2.badkuipboot({ t }), { x: bx, y: 892 + Math.sin(t * 5) * 4, s: 0.72, r: Math.sin(t * 5 + 1) * 2.5 - bots * 5 });
  // golfslag van karton vooraan
  w += d.doek + d.boog + d.voor;
  if (t < M.boot) return cam(w, sl(t, [[M.hoed, 1.72], [M.boot, 1.84]]), x, 530, stoot(t, M.op, 6));
  return cam(w, sl(t, [[M.boot, 1.18], [M.salueer, 1.26], [M.koud, 1.36]]), sl(t, [[M.boot, 900], [M.koud, 960]]), 590, stoot(t, M.bots, 5));
}

// ==================== Scène 12: het licht wordt koud ====================
const KOUD = D2.decorC({ licht: 'koud', achterdoek: 'stad' });
const RP = [1010, 640]; // midden van het touw op het podium
function koud(t) {
  const u = t - M.koud, trekt = t >= M.trek, los = t >= M.los, v = t - M.los;
  const zw = trekt && !los ? sl(t, [[M.trek, 0], [38.9, -46], [39.5, 28], [40.1, -60], [40.7, 40], [M.los - 0.1, 66]]) : los ? 66 : 0;
  const achteruit = los ? 80 * easeOut(prog(v, 0, 0.45)) : 0;
  const S = 0.64, zv = zw * 0.7, fx = 1060 + zv + achteruit, gx = trekt ? 1318 + zv * 0.9 + achteruit * 0.75 : sl(t, [[M.koud, 1560], [37.6, 1400]]);
  // schaduw op het achterdoek: komt op, trekt, laat los en krimpt weg
  const groot = sl(t, [[M.schaduw, 0], [M.trek - 0.3, 1]]), weg = los ? easeIn(prog(v, 0.1, 0.7)) : 0, sx = 560 + zv * 0.7 - weg * 330, sy = 1055 + (1 - groot) * 900;
  const shand = [sx + 250 * 0.8, sy - 640 * 0.8];
  const schim = groot > 0 ? D2.venster(404, 94, 1112, 552, silhouet(g(Q.rijkeSchim({ schaduw: undefined, draai: 0.6, leun: los ? 9 : -6 + zw * -0.06, l: [96, -600], r: [250, -640], handL: los ? 'open' : 'greep', handR: los ? 'open' : 'greep', kr: los ? 8 : 0 }), { x: sx, y: sy, s: 0.8 }), '#060817')) : '';
  let w = KOUD.achter + schim;
  const wieb = trekt && !los ? Math.sin(t * 34) * 3 : 0;
  if (trekt) {
    const loopt = los && v < 0.45;
    const greep = [-226, -430], A = [fx + greep[0] * S, 884 + greep[1] * S], ggreep = [-150, -400], B = [gx + ggreep[0] * S, 878 + ggreep[1] * S];
    const eind = los ? [lerp(shand[0], A[0] - 60, easeOut(prog(v, 0, 0.28))), lerp(shand[1], 880, easeIn(prog(v, 0, 0.3)))] : shand;
    const span = los ? 60 * (1 - prog(v, 0, 0.3)) + 10 : 6;
    const arm = { handL: 'greep', handR: 'greep' };
    w += g(P.gould({ draai: -0.7, houding: loopt ? 'loop' : 'sta', richting: 1, fase: v * 2, l: [-190, -404], r: [-96, -392], ...arm, leun: los ? 10 * (1 - prog(v, 0.4, 0.9)) : 11 + zw * 0.05, kop: { look: -0.9, brow: los ? 0 : 0.8, knijp: los ? 0 : 0.6, blink: T.knippert(t, 4), mond: 0 } }), { x: gx, y: 878 + wieb, s: S });
    w += V.touw(eind, A, { slap: span }) + V.touw(A, B, { slap: 8 }) + (los ? '' : V.touw(B, [gx + 60, 878], { slap: 20 }));
    w += g(fiskStrak({ steek: true, draai: -0.6, houding: loopt ? 'loop' : 'sta', richting: 1, fase: v * 2.2, l: [-262, -432], r: [-150, -424], ...arm, leun: los ? 12 * (1 - prog(v, 0.4, 0.9)) : 10 + zw * 0.05, kop: { blij: 0, mond: los ? 0.2 : -0.6, look: -0.9, knijp: los ? 0 : 0.6, brow: 0.9 } }), { x: fx, y: 884 - wieb, s: S });
  } else {
    // de lach zakt weg, de hand ook; dan kijken ze allebei om naar de schaduw
    const zak = sl(t, [[M.koud, 1], [36.55, 1], [37.0, 0]]), om = t > M.schaduw + 0.35;
    w += g(P.gould({ draai: om ? -0.6 : -0.2, houding: t < 37.6 ? 'loop' : 'sta', richting: -1, fase: u * 1.1, adem: Math.sin(t * 2), kop: { look: om ? -1 : -0.6, blink: T.knipper(t, 37.7), brow: 0.4 } }), { x: gx, y: 878, s: S });
    w += g((zak < 0.3 ? fiskStrak : P.fisk)({ steek: true, r: [lerp(215, 120, zak), lerp(-330, -760, zak)], handR: zak > 0.4 ? 'plat' : 'rust', hrR: -20 * zak, draai: om ? -0.6 : -0.2, kop: { blij: zak, mond: lerp(-0.6, 1, zak), look: om ? -1 : sl(t, [[36.2, -0.6], [36.5, 0.8]]), wide: om ? 0.6 : 0, blink: T.knipper(t, 36.45, 37.4) } }), { x: 1130, y: 884, s: S });
  }
  w += KOUD.doek + KOUD.boog + KOUD.voor;
  return cam(w, sl(t, [[M.koud, 1.36], [M.schaduw, 1.36], [M.trek - 0.01, 1.42], [M.trek, 1.22, 'vast'], [M.los, 1.36], [M.loge, 1.3]]), sl(t, [[M.koud, 960], [M.trek - 0.01, 990], [M.trek, 940, 'vast'], [M.los, 950], [M.loge, 960]]), sl(t, [[M.koud, 590], [M.los, 570]]), stoot(t, M.los, 12));
}
const LOGEK = D2.decorCloge({ licht: 'koud' });
function samen(t) {
  const u = (TB + 4 - GY) / GS, k = sl(t, [[M.loge + 0.15, 0], [M.loge + 0.65, 1]]);
  let w = LOGEK.achter, m = LOGEK.meubel;
  // Fisk leunt op het blad, Gould haalt een aandeel tevoorschijn
  w += P.aanTafel(fiskStrak, { l: [-190, u], r: [150, u], handL: 'plat', handR: 'plat', draai: 0.45, leun: 4, adem: Math.sin(t * 2), kop: { blij: 0, mond: -0.5, look: 0.9, lookY: k, brow: 0.7, blink: T.knipper(t, 42.35) } }, { x: 965, y: GY, s: GS }, '', TB);
  w += P.aanTafel(P.gould, { l: [lerp(-150, -150, k), lerp(u, -470, k)], r: [150, u], handL: 'greep', handR: 'plat', vastL: k > 0.12 ? g(V.aandeel(), { x: -56, y: -44, s: 0.62, r: -8 }) : '', draai: -0.35, adem: Math.sin(t * 1.7), kop: { look: k > 0.8 && t > 42.8 ? -0.9 : -0.5, lookY: k > 0.8 && t > 42.8 ? 0 : 1, blink: T.knipper(t, 42.8) } }, { x: 1400, y: GY, s: GS }, m, TB) + LOGEK.voor;
  // handen van Fisk opnieuw boven het blad
  w += g(P.fisk({ benen: false, l: [-190, u], r: [150, u], handL: 'plat', handR: 'plat', draai: 0.45, leun: 4, adem: Math.sin(t * 2), deel: 'voor', rand: u - 4 }), { x: 965, y: GY, s: GS });
  return cam(w, sl(t, [[M.loge, 1.32], [M.hand, 1.46]]), sl(t, [[M.loge, 1140], [M.hand, 1160]]), 575);
}
const BLAD = rect(-900, -600, 3800, 2300, '#2a2440') + p([[-300, -120], [2220, -120], [2220, 1240], [-300, 1240]], '#4a3a52', 9) + p([[-190, -30], [2110, -30], [2110, 1150], [-190, 1150]], '#24505a', 7) + f([[1100, -26], [2106, -26], [2106, 1146], [720, 1146]], '#1b3f4a') + `<rect x="-160" y="0" width="2240" height="1120" fill="none" stroke="#7a86a8" stroke-width="5"/>`;
function handen(t) {
  const a = sl(t, [[M.hand - 0.25, [20, 610]], [M.hand + 0.05, [120, 600]], [M.een, [760, 500]], [M.een + 0.2, [760, 500]]]), b = sl(t, [[M.twee - 0.7, [2250, 420]], [M.twee, [1130, 540], 'snel'], [M.twee + 0.2, [1130, 540]]]);
  const terugA = tel(t, M.een + 0.35, 0.6), terugB = tel(t, M.twee + 0.35, 0.55);
  const AS = 1.75, til = 1 + 0.16 * (1 - tel(t, M.twee - 0.18, 0.18));
  let w = BLAD;
  const sch = f([[-115, -75], [115, -75], [115, 75], [-115, 75]], INK, 0.4);
  w += g(sch, { x: a[0] + 12, y: a[1] + 14, s: AS, r: -6 }) + g(V.aandeel(), { x: a[0], y: a[1], s: AS, r: -6 });
  // Gould: hand vlak op het papier, trekt zich half terug en brengt later de kool
  const kv = t > M.gewicht - 0.6, q = sl(t, [[M.gewicht - 0.6, [330, 830]], [M.gewicht, [940, 452], 'zacht'], [M.gewicht + 0.15, [940, 452]], [M.gewicht + 0.75, [560, 640]]]);
  if (t > M.twee - 0.7) w += g(sch, { x: b[0] + 14 * til, y: b[1] + 20 * til, s: AS, r: 7 }) + g(V.aandeel(), { x: b[0], y: b[1], s: AS * til, r: 7 });
  if (t > M.twee - 0.7) w += g(P.losseArm({ wie: 'fisk', van: 22, hand: terugB > 0.1 ? 'rust' : 'greep' }), { x: b[0] + 176 + terugB * 330, y: b[1] + 40 + terugB * 190, s: 1.75 });
  if (t >= M.gewicht) w += g(V.kool(), { x: 946, y: 520, s: 1.5, sy: 1 - 0.12 * puls(t, M.gewicht, 0.16) });
  if (!kv) w += g(P.losseArm({ wie: 'gould', van: 158, hand: terugA > 0.3 ? 'rust' : 'plat' }), { x: a[0] - 130 - terugA * 300, y: a[1] + 40 + terugA * 290, s: 1.9 });
  else w += g(P.losseArm({ wie: 'gould', van: 148, hand: 'greep', vast: t < M.gewicht ? g(V.kool(), { y: 34, s: 0.79 }) : '' }), { x: q[0], y: q[1], s: 1.9 });
  w += rect(-900, -600, 3800, 2300, '#101a3a', 0.16);
  return cam(w, sl(t, [[M.hand, 0.98], [DUUR, 1.3]]), sl(t, [[M.hand, 960], [DUUR, 945]]), sl(t, [[M.hand, 560], [DUUR, 545]]), stoot(t, M.gewicht, 8));
}

function beeld(t) {
  if (t < M.breed) return kaart(t);
  if (t < M.laag) return sporen(t);
  if (t < M.gould) return laag(t);
  if (t < M.dicht) return gouldTotaal(t);
  if (t < M.lijn) return gouldDicht(t);
  if (t < M.terug) return koollijn(t);
  if (t < M.zwiep) return gouldDicht(t);
  if (t < M.fisk) return zwiep(t);
  if (t < M.circus) return andere(t);
  if (t < M.open) return circus(t);
  if (t < M.hoed) return kantoor(t);
  if (t < M.koud) return admiraal(t);
  if (t < M.loge) return koud(t);
  if (t < M.hand) return samen(t);
  return handen(t);
}
export const frame = (t) => kader(D2.veilig(beeld(t) + D.VIGNET + T.plaatsbord(t, 'GRAND OPERA HOUSE, NEW YORK', 27.74, 29.3, { y: 84, maat: 72 }) + T.plaatsbord(t, 'JUNE 1869', M.hand + 0.1, 45.6, { y: 130, maat: 80 }) + T.hoofdstuktitel(t, 3, H.titel) + T.ondertitel(t, H.regels)), D2.DEFS_SPOOR2, FORMAAT);
