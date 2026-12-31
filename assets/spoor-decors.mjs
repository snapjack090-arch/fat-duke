// Decors voor de video over de spoorwegoorlog van 1869, ontworpen voor 1920x1080 met marge (x -200..2120, y -120..1200) voor camerabeweging.
// Elke locatie geeft lagen terug. Gewone volgorde: achter, personages, meubel, voorwerpen, voor, VIGNET.
import { p, f, o, line, ell, rect, g, text, lerp, clamp, silhouet, INK } from './teken.mjs';
import { grad } from './decors.mjs';
import { K, rnd, blok, veelhoek, bordInCharge, wandklok, strohoed, boek, krabbel } from './spoor-voorwerpen.mjs';

const rad = (id, c, a) => `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
// Zet dit in kader(inhoud, DEFS_SPOOR, FORMAAT)
export const DEFS_SPOOR =
  grad('sAdag', [[0, '#4a2233'], [1, '#a2553f']]) + grad('sAavond', [[0, '#2c1530'], [1, '#8a3f36']]) + grad('sAnacht', [[0, '#101226'], [1, '#2d2946']]) +
  grad('sLdag', [[0, '#4f93a8'], [1, '#f3dca2']]) + grad('sLavond', [[0, '#4a2a5c'], [1, '#f08a48']]) + grad('sLnacht', [[0, '#0a1230'], [1, '#2c4d7e']]) +
  grad('sBvoor', [[0, '#090c22'], [0.3, '#251738'], [0.5, '#8c2f2a'], [0.62, '#f08a34'], [1, '#ffc65e']]) + grad('sBachter', [[0, '#060a1c'], [0.7, '#1b3158'], [1, '#35598a']]) +
  grad('sErood', [[0, '#1a0a12'], [1, '#3b1a1e']]) + grad('sFdag', [[0, '#1f5a73'], [0.55, '#7fb0aa'], [0.8, '#f2cf7c'], [1, '#f2cf7c']]) + grad('sFavond', [[0, '#241540'], [0.5, '#a23f4a'], [0.8, '#ffb35c'], [1, '#ffb35c']]) + grad('sFnacht', [[0, '#050916'], [0.7, '#152848'], [1, '#2c4d74']]) +
  rad('sWarm', '#ffb04a', 0.6) + rad('sKoud', '#a9d2ff', 0.45) + rad('sVuur', '#ff8a2c', 0.85) +
  '<radialGradient id="vignet" cx="0.5" cy="0.48" r="0.78"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.7"/></radialGradient>';
export const VIGNET = rect(0, 0, 1920, 1080, 'url(#vignet)');
// Zachte lichtkring: soort 'warm', 'koud' of 'vuur'
export const gloed = (x, y, r, soort = 'warm', op = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="url(#${{ warm: 'sWarm', koud: 'sKoud', vuur: 'sVuur' }[soort]})" fill-opacity="${op}"/>`;
const vul = (id, y = -300, h = 1700) => rect(-500, y, 2920, h, `url(#${id})`);
const vlak = (x, y, b, h, c, op = 1) => rect(x, y, b, h, c, op);
// Harde art-decostralen vanuit een punt
export const stralen = (x, y, c, op = 0.12, n = 18, draai = 0, van = 0, tot = 360) => Array.from({ length: n }, (_, i) => { const a = ((van + (i / n) * (tot - van) + draai) * Math.PI) / 180, b = a + (((tot - van) / n) * 0.42 * Math.PI) / 180; return f([[x, y], [x + Math.cos(a) * 2600, y + Math.sin(a) * 2600], [x + Math.cos(b) * 2600, y + Math.sin(b) * 2600]], c, op); }).join('');
const maan = (x, y, r = 74) => ell(x, y, r * 1.9, r * 1.9, '#cfe2ff').replace('/>', ' fill-opacity="0.08"/>') + ell(x, y, r * 1.35, r * 1.35, '#cfe2ff').replace('/>', ' fill-opacity="0.12"/>') + ell(x, y, r, r, '#f0ead2') + ell(x - r * 0.3, y - r * 0.2, r * 0.18, r * 0.16, '#cfc7ad') + ell(x + r * 0.3, y + r * 0.28, r * 0.24, r * 0.2, '#cfc7ad') + ell(x + r * 0.12, y - r * 0.42, r * 0.1, r * 0.09, '#cfc7ad');
const sterren = (n, y0, y1, op = 0.8) => Array.from({ length: n }, (_, i) => { const r = 1.6 + rnd(i * 7) * 2.6, x = -300 + rnd(i * 3 + 1) * 2520, y = lerp(y0, y1, rnd(i * 5 + 2)); return f([[x - r, y], [x, y - r * 1.8], [x + r, y], [x, y + r * 1.8]], '#f4ead2', op * (0.35 + rnd(i) * 0.6)); }).join('');
// Rij stadssilhouetten met trappengevels; licht: kleur van ramen
export function skyline(y, c, { x0 = -300, x1 = 2220, h = 170, zaad = 1, raam = '', b = 120 } = {}) {
  let s = '';
  for (let x = x0, i = 0; x < x1; i++) {
    const w = b * (0.7 + rnd(zaad * 11 + i) * 0.7), hh = h * (0.45 + rnd(zaad * 23 + i) * 0.6), k = Math.floor(rnd(zaad * 31 + i) * 4), yy = y - hh;
    s += f(k === 0 ? [[x, y], [x, yy], [x + w * 0.5, yy - w * 0.35], [x + w, yy], [x + w, y]] : k === 1 ? [[x, y], [x, yy], [x + w * 0.22, yy], [x + w * 0.22, yy - 22], [x + w * 0.4, yy - 22], [x + w * 0.4, yy - 48], [x + w * 0.6, yy - 48], [x + w * 0.6, yy - 22], [x + w * 0.78, yy - 22], [x + w * 0.78, yy], [x + w, yy], [x + w, y]] : k === 2 ? [[x, y], [x, yy], [x + w * 0.2, yy], [x + w * 0.2, yy - 54], [x + w * 0.36, yy - 54], [x + w * 0.36, yy], [x + w, yy], [x + w, y]] : [[x, y], [x, yy], [x + w, yy], [x + w, y]], c);
    if (raam) for (let r = 0; r < Math.floor(hh / 46); r++) for (let q = 0; q < Math.floor(w / 34); q++) if (rnd(zaad * 91 + i * 17 + r * 5 + q) > 0.62) s += vlak(x + 12 + q * 34, yy + 18 + r * 44, 12, 18, raam, 0.9);
    x += w + 3;
  }
  return s;
}
const planken = (y0, c, cs, x0 = -300, x1 = 2220) => vlak(x0, y0, x1 - x0, 1300 - y0, c) + Array.from({ length: 24 }, (_, i) => { const x = -900 + i * 160; return line([[960 + (x - 960) * 0.72, y0], [x, 1300]], 4, cs); }).join('') + line([[x0, y0], [x1, y0]], 6);

// ==================== A. Het kantoor in Albany ====================
const PA = {
  dag: { w: 'sAdag', l: '#6d3d29', ls: '#45231a', v: '#7a4a31', vs: '#4d2b1d', b: '#ffe2a6', bo: 0.17, lucht: 'sLdag', stad: '#5a7f86', lijst: '#8a5430', lijstS: '#4d2a18' },
  avond: { w: 'sAavond', l: '#5a2f28', ls: '#371a1c', v: '#64382b', vs: '#3d1f1b', b: '#ff9a52', bo: 0.17, lucht: 'sLavond', stad: '#4d2a4a', lijst: '#7a4629', lijstS: '#431f16' },
  nacht: { w: 'sAnacht', l: '#2b2438', ls: '#191526', v: '#2e2739', vs: '#1a1626', b: '#9cc4ff', bo: 0.13, lucht: 'sLnacht', stad: '#0d1530', lijst: '#4a3648', lijstS: '#271c2c' },
};
export const BORD_A = { x: 1010, y: 292, s: 0.8 }; // plek van het bord IN CHARGE. De haak zit in beeld op (1010, 265)
export const DEUR_A = { x: 1500, y: 250, b: 260, h: 630 };
// licht: 'dag' | 'avond' | 'nacht'. plankjes en haak: zie bordInCharge. boeken 0..3: rode boeken in de kast. deur 0..1 open. glas: svg achter het matglas (oorsprong midden onder in de deur)
// hoed: true = strohoed aan de kapstok. klok: [uur, minuut]. raam 0..1: hoe ver het onderraam open staat. kast: kastdeuren open (true) of dicht
export function decorA({ licht = 'dag', plankjes = [], haak = 0, boeken = 3, deur = 0, glas = '', hoed = false, klok = [11, 43], raam = 0, kast = true, bord = true } = {}) {
  const k = PA[licht], n = licht === 'nacht', wx = 170, wy = 170, wb = 290, wh = 400;
  let s = vul(k.w) +
    // deco-banen op de muur
    Array.from({ length: 15 }, (_, i) => vlak(-260 + i * 180, -300, 60, 940, INK, 0.09)).join('') + vlak(-500, 88, 2920, 12, k.l) + vlak(-500, 100, 2920, 5, INK, 0.4) +
    Array.from({ length: 30 }, (_, i) => f([[-300 + i * 90, 88], [-255 + i * 90, 58], [-210 + i * 90, 88]], k.l, 0.55)).join('') +
    // lambrisering
    vlak(-500, 640, 2920, 250, k.l) + line([[-500, 640], [2420, 640]], 6) + vlak(-500, 643, 2920, 16, k.ls) + Array.from({ length: 17 }, (_, i) => p([[-270 + i * 150, 690], [-160 + i * 150, 690], [-160 + i * 150, 842], [-270 + i * 150, 842]], k.ls, 4) + line([[-264 + i * 150, 836], [-264 + i * 150, 696], [-166 + i * 150, 696]], 3, k.l)).join('') + vlak(-500, 862, 2920, 20, k.ls) + planken(880, k.v, k.vs);
  // raam
  s += blok(wx - 30, wy - 34, wb + 60, wh + 64, k.lijst, 7) + f([[wx + wb, wy - 31], [wx + wb + 27, wy - 31], [wx + wb + 27, wy + wh + 27], [wx + wb, wy + wh]], k.lijstS) + `<svg x="${wx}" y="${wy}" width="${wb}" height="${wh}" viewBox="${wx} ${wy} ${wb} ${wh}">` + rect(wx, wy, wb, wh, `url(#${k.lucht})`) + (n ? maan(wx + 205, wy + 95, 36) + sterren(260, wy, wy + 240) : '') + skyline(wy + wh, k.stad, { x0: wx - 20, x1: wx + wb + 40, h: 170, b: 80, zaad: 4, raam: n ? '#ffc65e' : '' }) + '</svg>';
  const ruit = (y, h) => line([[wx + wb / 2, y], [wx + wb / 2, y + h]], 13) + line([[wx + wb / 2, y], [wx + wb / 2, y + h]], 5, k.lijst) + line([[wx, y + h / 2], [wx + wb, y + h / 2]], 13) + line([[wx, y + h / 2], [wx + wb, y + h / 2]], 5, k.lijst) + `<rect x="${wx + 6}" y="${y}" width="${wb - 12}" height="${h}" fill="none" stroke="${INK}" stroke-width="20"/><rect x="${wx + 6}" y="${y}" width="${wb - 12}" height="${h}" fill="none" stroke="${k.lijst}" stroke-width="10"/>` + f([[wx + 24, y + h - 14], [wx + 24, y + h * 0.4], [wx + 100, y + 14], [wx + 130, y + 14]], '#ffffff', 0.1);
  s += ruit(wy, wh / 2) + ruit(wy + (wh / 2) * (1 - raam * 0.82), wh / 2) + blok(wx - 46, wy + wh, wb + 92, 34, k.lijst, 7) + vlak(wx - 42, wy + wh + 22, wb + 84, 9, k.lijstS);
  // lichtbaan over muur en vloer
  s += f([[wx + 30, wy], [wx + wb, wy], [wx + wb + 760, 1300], [wx + 260, 1300]], k.b, k.bo) + (n ? '' : f([[wx + 60, 890], [wx + 420, 890], [wx + 760, 1300], [wx + 250, 1300]], k.b, k.bo));
  // archiefkast met de rode boeken
  const cx = 545, cy = 322;
  s += f([[cx + 176, cy + 10], [cx + 206, cy + 30], [cx + 206, 884], [cx + 176, 884]], INK, 0.4) + blok(cx, cy, 180, 562, k.lijst, 7) + f([[cx + 130, cy + 3], [cx + 177, cy + 3], [cx + 177, 881], [cx + 130, 881]], k.lijstS) + p([[cx - 12, cy - 26], [cx + 192, cy - 26], [cx + 180, cy], [cx, cy]], k.lijst, 6) + blok(cx + 16, cy + 20, 148, 190, '#1a0f14', 5);
  s += Array.from({ length: 3 }, (_, i) => (i < boeken ? g(boek({ nr: i + 1 }), { x: cx + 42 + i * 48, y: cy + 208, s: 0.7 }) : f([[cx + 24 + i * 48, cy + 206], [cx + 62 + i * 48, cy + 206], [cx + 62 + i * 48, cy + 194], [cx + 24 + i * 48, cy + 194]], '#5a4d48') + f([[cx + 30 + i * 48, cy + 206], [cx + 58 + i * 48, cy + 206], [cx + 58 + i * 48, cy + 197], [cx + 30 + i * 48, cy + 197]], '#1a0f14'))).join('');
  s += [0, 1, 2].map((i) => blok(cx + 16, cy + 226 + i * 108, 148, 92, k.l, 5) + f([[cx + 110, cy + 229 + i * 108], [cx + 161, cy + 229 + i * 108], [cx + 161, cy + 315 + i * 108], [cx + 90, cy + 315 + i * 108]], k.ls) + p([[cx + 62, cy + 252 + i * 108], [cx + 118, cy + 252 + i * 108], [cx + 118, cy + 278 + i * 108], [cx + 62, cy + 278 + i * 108]], n ? '#8d8878' : K.papier, 4) + ell(cx + 90, cy + 298 + i * 108, 8, 6, n ? '#6d5a3a' : K.goud, 3)).join('');
  if (bord) s += g(bordInCharge({ plankjes, haak }), BORD_A);
  // deur naar de trap
  const { x: dx, y: dy, b: db, h: dh } = DEUR_A;
  s += blok(dx - 34, dy - 40, db + 68, dh + 40, k.lijst, 7) + f([[dx + db, dy - 37], [dx + db + 31, dy - 37], [dx + db + 31, dy + dh - 3], [dx + db, dy + dh - 3]], k.lijstS) + p([[dx - 50, dy - 58], [dx + db + 50, dy - 58], [dx + db + 38, dy - 34], [dx - 38, dy - 34]], k.lijst, 6) +
    `<svg x="${dx}" y="${dy}" width="${db}" height="${dh}" viewBox="${dx} ${dy} ${db} ${dh}">` + rect(dx, dy, db, dh, n ? '#0c0a16' : '#221320') + f([[dx, dy], [dx + db, dy + 110], [dx + db, dy + dh], [dx, dy + dh]], n ? '#15122a' : '#3a1f2a') + [0, 1, 2, 3, 4].map((i) => vlak(dx + 40 + i * 48, dy + 400 + i * 48, 300, 300, i % 2 ? '#4d2a22' : '#5e3528') + line([[dx + 40 + i * 48, dy + 400 + i * 48], [dx + 400, dy + 400 + i * 48]], 4)).join('') + line([[dx + 10, dy + 230], [dx + 270, dy + 470]], 18) + line([[dx + 10, dy + 230], [dx + 270, dy + 470]], 9, '#8a5430') + (glas && deur > 0.05 ? g(glas, { x: dx + db / 2, y: dy + dh }) : '') + '</svg>';
  s += deurblad(dx, dy, db, dh, deur, k, glas);
  // kapstok
  s += g(line([[0, 0], [0, -560]], 20) + line([[0, 0], [0, -560]], 9, k.lijst) + p([[-62, 0], [-40, -22], [40, -22], [62, 0]], k.lijst, 5) + [-1, 1].map((q) => line([[0, -470], [q * 44, -496], [q * 50, -530]], 16) + line([[0, -470], [q * 44, -496], [q * 50, -530]], 7, k.lijst)).join('') + ell(0, -568, 14, 14, K.goud, 5) + (hoed ? g(strohoed(), { x: -50, y: -516, s: 0.62, r: -14 }) : ''), { x: 1380, y: 900 });
  s += g(wandklok({ uur: klok[0], minuut: klok[1] }), { x: 1362, y: 190, s: 0.68 });
  if (n) s += vlak(-500, -300, 2920, 1700, '#0b1030', 0.14);
  return { achter: s, meubel: tafelA({ licht }), voor: '' };
}
function deurblad(dx, dy, db, dh, open, k, glas) {
  const w = db * (1 - open * 0.8), sk = open * 46, X = (u) => dx + db - u * w, Y = (u, v) => dy + v * dh + (u * sk) * (v < 0.5 ? -1 : 1) * 0.6; // scharnier rechts
  const q = (u0, v0, u1, v1) => [[X(u0), Y(u0, v0)], [X(u1), Y(u1, v0)], [X(u1), Y(u1, v1)], [X(u0), Y(u0, v1)]];
  const gl = open < 0.05 && glas ? `<svg x="${dx + 36}" y="${dy + 44}" width="${db - 72}" height="270" viewBox="${dx + 36} ${dy + 44} ${db - 72} 270">${g(silhouet(glas, '#33435c'), { x: dx + db / 2, y: dy + dh, op: 0.75 })}</svg>` : '';
  return p(q(0, 0, 1, 1), k.lijst, 7) + f(q(0, 0, 0.16, 1), k.lijstS) + p(q(0.14, 0.07, 0.86, 0.5), k.w === 'sAnacht' ? '#5f6f96' : '#cfd9c8', 6) + f(q(0.14, 0.07, 0.42, 0.5), INK, 0.12) + gl + f([[X(0.8), Y(0.8, 0.48)], [X(0.8), Y(0.8, 0.3)], [X(0.5), Y(0.5, 0.09)], [X(0.36), Y(0.36, 0.09)]], '#ffffff', 0.18) + p(q(0.16, 0.58, 0.46, 0.92), k.ls, 5) + p(q(0.54, 0.58, 0.84, 0.92), k.ls, 5) + ell(X(0.91), Y(0.91, 0.54), 13, 13, K.goud, 5);
}
// Lange vergadertafel van voren. blad op y (achterrand y - 26), poten tot 1050. dicht: paneel tussen de poten, zodat het lijf van iemand achter de tafel niet onderuit komt
export function tafelA({ x = 420, b = 1080, y = 800, licht = 'dag', dicht = true } = {}) {
  const [c, cs, cd] = licht === 'nacht' ? ['#5a4256', '#33263a', '#241a2c'] : licht === 'avond' ? ['#a05c38', '#5e2f20', '#3c1c18'] : ['#b5703e', '#6d3d22', '#432314'];
  const poot = (px) => p([[px - 30, y + 90], [px + 30, y + 90], [px + 20, y + 124], [px + 28, y + 160], [px + 14, y + 250], [px - 14, y + 250], [px - 28, y + 160], [px - 20, y + 124]], c, 6) + f([[px + 4, y + 90], [px + 27, y + 93], [px + 18, y + 124], [px + 25, y + 160], [px + 12, y + 247], [px + 4, y + 247]], cs);
  return f([[x - 40, y + 236], [x + b + 40, y + 236], [x + b + 90, y + 262], [x - 60, y + 262]], INK, 0.35) + (dicht ? blok(x + 74, y + 94, b - 148, 96, cd, 6) + Array.from({ length: Math.floor((b - 190) / 128) }, (_, i) => line([[x + 118 + i * 128, y + 176], [x + 118 + i * 128, y + 110], [x + 210 + i * 128, y + 110]], 4, cs)).join('') : '') + poot(x + 70) + poot(x + b - 70) + blok(x + 24, y + 22, b - 48, 76, cs, 6) + Array.from({ length: Math.floor(b / 180) }, (_, i) => p([[x + 60 + i * 180, y + 60], [x + 90 + i * 180, y + 40], [x + 120 + i * 180, y + 60], [x + 90 + i * 180, y + 80]], cd, 4)).join('') + p([[x + 24, y - 26], [x + b - 24, y - 26], [x + b, y], [x + b, y + 26], [x, y + 26], [x, y]], c, 7) + f([[x + 3, y + 3], [x + b - 3, y + 3], [x + b - 3, y + 23], [x + 3, y + 23]], cs) + line([[x + 90, y - 13], [x + b * 0.4, y - 13]], 3, cs) + line([[x + b * 0.55, y - 9], [x + b * 0.85, y - 9]], 3, cs);
}
// Schrijfbureau van voren: oorsprong midden onder, b breed, blad op y = -330
export function bureau({ b = 760, licht = 'dag', la = true } = {}) {
  const [c, cs, cd] = licht === 'nacht' ? ['#4f3a50', '#2d2136', '#1f1728'] : ['#9a5630', '#5a2f1c', '#371b12'], w = b / 2;
  const kastje = (s) => blok(s * (w - 110) - 95, -296, 190, 296, c, 6) + f([[s * (w - 110) + 40, -293], [s * (w - 110) + 92, -293], [s * (w - 110) + 92, -3], [s * (w - 110) + 40, -3]], cs) + [0, 1, 2].map((i) => blok(s * (w - 110) - 74, -276 + i * 90, 148, 72, cs, 5) + line([[s * (w - 110) - 68, -210 + i * 90], [s * (w - 110) - 68, -270 + i * 90], [s * (w - 110) + 66, -270 + i * 90]], 3, c) + ell(s * (w - 110), -240 + i * 90, 11, 8, K.goud, 4)).join('');
  return f([[-w - 30, -8], [w + 30, -8], [w + 60, 14], [-w - 50, 14]], INK, 0.35) + blok(-w + 100, -296, b - 200, la ? 150 : 296, cd, 5) + kastje(-1) + kastje(1) + p([[-w + 10, -350], [w - 10, -350], [w + 16, -326], [w + 16, -296], [-w - 16, -296], [-w - 16, -326]], c, 7) + f([[-w - 13, -320], [w + 13, -320], [w + 13, -299], [-w - 13, -299]], cs) + f([[-w + 70, -346], [w - 70, -346], [w - 50, -329], [-w + 50, -329]], licht === 'nacht' ? '#22413f' : '#2f6148');
}
// Stoel van opzij in figuureenheden (gebruik dezelfde schaal als het figuur). Zitting op y = -zitH - 2; dir 1 = kijkt naar rechts. Teken achter het figuur
export const stoel = ({ dir = 1, zitH = 270, licht = 'dag' } = {}) => { const [c, cs] = licht === 'nacht' ? ['#5a4256', '#33263a'] : ['#a8633a', '#5f321e'], X = (x) => x * dir, z = -zitH + 2; return [[-88, 0, -78], [92, 0, 84]].map(([x, , x2]) => p([[X(x - 9), 0], [X(x + 9), 0], [X(x2 + 11), z], [X(x2 - 11), z]], cs, 5)).join('') + line([[X(-80), z * 0.42], [X(86), z * 0.42]], 9, cs) + p([[X(-104), z - 330], [X(-74), z - 334], [X(-66), z], [X(-94), z]], c, 6) + p([[X(-112), z - 356], [X(-70), z - 362], [X(-66), z - 316], [X(-108), z - 310]], c, 6) + p([[X(-104), z - 4], [X(112), z - 4], [X(116), z + 26], [X(-100), z + 26]], c, 6) + f([[X(-98), z + 12], [X(113), z + 12], [X(114), z + 23], [X(-98), z + 23]], cs); };

// ==================== B. Albany bij nacht ====================
// Scherpe vlammen: x midden, y onderkant
export const vlammen = (x, y, b, h, t = 0, n = 7) => ['#d8381f', '#f58a2a', '#ffd45e'].map((c, L) => { const q = 1 - L * 0.27, w = (b * q) / n; return Array.from({ length: n }, (_, i) => { const xx = x - (b * q) / 2 + (i + 0.5) * w, hh = h * q * (0.5 + 0.5 * Math.sin(Math.PI * ((i + 0.6) / (n + 0.2)))) * (0.78 + 0.22 * Math.sin(t * (7 + (i % 3)) + i * 2.3 + L)); return f([[xx - w * 0.72, y], [xx - w * 0.4, y - hh * 0.5], [xx + Math.sin(t * 6 + i) * w * 0.3, y - hh], [xx + w * 0.36, y - hh * 0.46], [xx + w * 0.72, y]], c); }).join(''); }).join('');
// Rookkolom die langzaam schuift
export const rookkolom = (x, y, t = 0, { c = '#3a2030', c2 = '#5c2c30', h = 620, wind = 200 } = {}) => Array.from({ length: 11 }, (_, i) => { const k = ((i / 11 + t * 0.018) % 1), r = 40 + k * 130; return [k, f(veelhoek(x + wind * k * k + Math.sin(i * 2.4 + t * 0.4) * 24, y - k * h, r, 8, rnd(i)), i % 2 ? c : c2, Math.min(1, (1 - k) * 2.6))]; }).sort((a, b) => b[0] - a[0]).map((q) => q[1]).join('');
const baksteen = (x0, y0, x1, y1, c, n, zaad = 1) => Array.from({ length: n }, (_, i) => { const x = x0 + 20 + rnd(zaad + i * 3) * (x1 - x0 - 90), y = y0 + Math.round((rnd(zaad + i * 5) * (y1 - y0 - 40)) / 30) * 30 + 12; return line([[x, y], [x + 46, y]], 5, c) + (i % 3 ? '' : line([[x + 24, y + 30], [x + 62, y + 30]], 5, c)); }).join('');
const hoekstenen = (x, y0, y1, c, cs) => { let s = ''; for (let y = y0, i = 0; y < y1; y += 62, i++) s += p([[x - (i % 2 ? 46 : 30), y], [x, y], [x, y + 58], [x - (i % 2 ? 46 : 30), y + 58]], c, 4) + p([[x, y], [x + (i % 2 ? 30 : 46), y], [x + (i % 2 ? 30 : 46), y + 58], [x, y + 58]], cs, 4); return s; };
export const lantaarn = (aan = true, c = '#1c1828') => p([[-26, 0], [-16, -30], [-8, -44], [8, -44], [16, -30], [26, 0]], c, 5) + p([[-7, -40], [7, -40], [6, -420], [-6, -420]], c, 5) + p([[-34, -470], [-22, -420], [22, -420], [34, -470]], aan ? '#ffd97a' : '#5f6f96', 5) + f([[6, -467], [30, -467], [20, -423], [6, -423]], aan ? '#e08a34' : '#33435c') + p([[-42, -470], [42, -470], [20, -500], [0, -522], [-20, -500]], c, 5);
// Voorkant: straat, rivier en de brand aan de overkant. brand 0..1. Lagen: achter (zet de menigte ervoor, y 1080), voor is leeg
export function decorBvoor({ t = 0, brand = 1 } = {}) {
  const fx = 640, H = 590;
  let s = vul('sBvoor', -700, 2000) + sterren(60, -300, 200, 0.6) + stralen(fx, H, '#ffb04a', 0.1 * brand, 16, Math.sin(t * 0.2) * 2, 180, 360) + gloed(fx, H, 760, 'vuur', 0.75 * brand * (0.93 + 0.07 * Math.sin(t * 9)));
  s += rookkolom(fx - 90, H - 120, t) + rookkolom(fx + 170, H - 100, t + 20, { h: 480, wind: 260 }) + skyline(H, '#3a1a30', { h: 120, zaad: 6, b: 90 }) + vlammen(fx - 60, H - 52, 380, 250 * brand, t, 8) + vlammen(fx + 250, H - 40, 170, 150 * brand, t + 3, 5) + skyline(H + 2, '#190d1e', { h: 104, zaad: 9, b: 110, raam: '#ff9a45' });
  // vonken
  s += Array.from({ length: 26 }, (_, i) => { const k = (rnd(i) + t * (0.1 + rnd(i * 3) * 0.13)) % 1, x = fx + (rnd(i * 7) - 0.5) * 460 + k * 160 + Math.sin(t * 3 + i) * 12, y = H - 80 - k * 520; return f([[x - 4, y], [x, y - 7], [x + 4, y], [x, y + 7]], i % 3 ? '#ffd45e' : '#ff8a2c', brand * (1 - k)); }).join('');
  // rivier met weerspiegeling
  s += vlak(-500, H, 2920, 260, '#1c1633') + vlak(-500, H, 2920, 10, '#0d0916') + Array.from({ length: 40 }, (_, i) => { const y = H + 16 + (i % 14) * 17, d = Math.abs(i % 14) * 7, x = fx + (rnd(i * 3) - 0.5) * (430 + d * 6) + Math.sin(t * 1.6 + i) * 16, w = 40 + rnd(i * 5) * 110; return f([[x - w, y], [x, y - 4], [x + w, y], [x, y + 5]], i % 3 ? '#f58a2a' : '#ffd45e', (0.85 - (i % 14) * 0.035) * brand); }).join('') + Array.from({ length: 22 }, (_, i) => line([[-300 + rnd(i) * 2500, H + 30 + rnd(i * 2) * 200], [-230 + rnd(i) * 2500, H + 30 + rnd(i * 2) * 200]], 4, '#3a2c58')).join('');
  // boot
  s += g(p([[-120, -14], [110, -14], [84, 18], [-96, 18]], '#0f0b1a', 4) + line([[-10, -14], [-10, -150]], 7, '#0f0b1a') + line([[-10, -140], [80, -20]], 3, '#0f0b1a') + line([[-10, -140], [-90, -20]], 3, '#0f0b1a'), { x: 1130, y: H + 92 + Math.sin(t * 1.2) * 3 });
  // kade, hek en straat
  s += vlak(-500, 830, 2920, 500, '#241c30') + vlak(-500, 806, 2920, 30, '#3d2c40') + line([[-500, 806], [2420, 806]], 6) + line([[-500, 836], [2420, 836]], 5) + Array.from({ length: 24 }, (_, i) => p([[-300 + i * 110, 806], [-290 + i * 110, 730], [-276 + i * 110, 730], [-266 + i * 110, 806]], '#17121f', 3)).join('') + line([[-500, 742], [2420, 742]], 9, '#17121f') + line([[-500, 736], [2420, 736]], 3, '#ff9a45') + Array.from({ length: 34 }, (_, i) => { const x = -300 + rnd(i * 9) * 2400, y = 860 + rnd(i * 4) * 300; return line([[x, y], [x + 70, y]], 5, '#352942'); }).join('');
  s += g(lantaarn(true), { x: 190, y: 850, s: 1.05 }) + gloed(190, 380, 170, 'warm', 0.8);
  // het spoorwegkantoor rechts
  const x0 = 1400, x1 = 2060;
  s += vlak(x0, -480, x1 - x0 + 500, 1360, '#4a2430') + f([[x0, -480], [x0 + 26, -480], [x0 + 26, 880], [x0, 880]], '#d8622f') + baksteen(x0 + 30, -460, x1, 860, '#331826', 90, 3) + line([[x0, -480], [x0, 880]], 8) + p([[x0 - 34, -560], [x1 + 40, -560], [x1 + 14, -480], [x0 - 10, -480]], '#6b3436', 7) + vlak(x0 - 40, -300, 3, 3, INK) +
    p([[x0 - 14, 330], [x1, 330], [x1, 366], [x0 - 14, 366]], '#6b3436', 6);
  const raamB = (x, y, w, h, l) => blok(x - 16, y - 16, w + 32, h + 32, '#7a4240', 6) + vlak(x, y, w, h, l ? '#ffc65e' : '#2a1b38') + (l ? f([[x + w * 0.5, y], [x + w, y], [x + w, y + h], [x + w * 0.3, y + h]], '#e08a34') : f([[x, y], [x + w * 0.5, y], [x, y + h * 0.7]], '#e0703a', 0.5)) + line([[x + w / 2, y], [x + w / 2, y + h]], 8) + line([[x, y + h / 2], [x + w, y + h / 2]], 8) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="7"/>` + blok(x - 26, y + h + 14, w + 52, 20, '#7a4240', 5);
  s += raamB(1470, -20, 130, 230, false) + raamB(1680, -20, 130, 230, true) + raamB(1880, -20, 110, 230, false) + raamB(1470, 480, 130, 220, true) + raamB(1880, 480, 110, 220, true);
  // deur en naambord
  s += blok(1650, 470, 180, 400, '#7a4240', 7) + blok(1668, 488, 144, 382, '#2f1a22', 5) + blok(1686, 508, 108, 150, '#ffc65e', 5) + ell(1794, 700, 8, 8, K.goud, 3) + p([[1630, 846], [1850, 846], [1866, 884], [1614, 884]], '#6d5560', 5);
  s += p([[1418, 384], [1914, 384], [1914, 456], [1418, 456]], '#14202a', 7) + `<rect x="1428" y="393" width="476" height="54" fill="none" stroke="${K.goud}" stroke-width="4"/>` + text('ALBANY & SUSQUEHANNA R.R.', 1666, 434, 38, { fill: '#ffd24a', sw: 0, ls: 2 });
  s += hoekstenen(x1, -480, 880, '#8a4a40', '#2b3552');
  return { achter: s, voor: '' };
}
export const RAAM_B = { x: 760, b: 250, boven: -130, dorpel: 250 }; // raam op de tweede verdieping
export const PIJP_B = { haak: [872, 560] }; // hier blijft de mand hangen
// Achterkant: kale muur, raam op de tweede verdieping, regenpijp, maan. Hoog decor: y van -700 tot 1200. raamlicht 0..1
// Lagen: achter, raam (kozijn en dorpel, teken met aanTafel(..., d.raam, 250) over de secretaris), pijp (regenpijp, vóór of achter de mand)
export function decorBachter({ t = 0, raamlicht = 1 } = {}) {
  const x0 = -80, x1 = 1330, R = RAAM_B, rx = R.x - R.b / 2;
  let s = vul('sBachter', -900, 2200) + sterren(110, -700, 420) + maan(1640, 60, 92) + gloed(1640, 60, 520, 'koud', 0.8) + skyline(800, '#101a36', { x0: 1200, h: 330, zaad: 12, b: 130, raam: '#ffc65e' }) + skyline(880, '#0a1024', { x0: 1200, h: 190, zaad: 15, b: 150 });
  s += vlak(-500, 870, 2920, 460, '#141a30') + Array.from({ length: 30 }, (_, i) => { const x = -300 + rnd(i * 9) * 2500, y = 900 + rnd(i * 4) * 260; return line([[x, y], [x + 70, y]], 5, '#25304f'); }).join('') + f([[1330, 880], [2420, 880], [2420, 1300], [1700, 1300]], '#a9c8ff', 0.07);
  // schutting rechts
  s += Array.from({ length: 11 }, (_, i) => p([[1350 + i * 84, 880], [1350 + i * 84, 640 + (i % 3) * 9], [1389 + i * 84, 612 + (i % 3) * 9], [1428 + i * 84, 640 + (i % 3) * 9], [1428 + i * 84, 880]], i % 2 ? '#1c2542' : '#222d4e', 5)).join('') + line([[1340, 700], [2420, 700]], 8, '#121a33');
  // muur
  s += vlak(x0 - 420, -640, x1 - x0 + 420, 1520, '#33456b') + f([[x1 - 210, -640], [x1, -640], [x1, 880], [x1 - 120, 880]], '#41588a') + f([[x0, -640], [x0 + 260, -640], [x0 + 420, 880], [x0, 880]], '#24324f') + baksteen(x0 + 30, -600, x1, 860, '#22304e', 170, 7) + baksteen(x0 + 420, -600, x1, 860, '#4c659a', 34, 21) + line([[x1, -640], [x1, 880]], 8) + line([[x1 - 7, -636], [x1 - 7, 876]], 6, '#a9c8ff') + p([[x0 - 10, -720], [x1 + 40, -720], [x1 + 14, -640], [x0 - 10, -640]], '#41547f', 7) + f([[x0, -665], [x1 + 20, -665], [x1 + 14, -643], [x0, -643]], '#1c2542') + vlak(x0 - 420, 846, x1 - x0 + 420, 34, '#22304e') + line([[x0, 846], [x1, 846]], 5);
  // dichtgemetseld boogje op de begane grond
  s += p([[250, 846], [250, 610], [290, 560], [370, 560], [410, 610], [410, 846]], '#2a3a5c', 6) + baksteen(250, 600, 410, 830, '#1c2846', 9, 2);
  // raamopening met licht
  s += blok(rx - 26, R.boven - 30, R.b + 52, R.dorpel - R.boven + 30, '#54689a', 7) + f([[rx + R.b, R.boven - 27], [rx + R.b + 23, R.boven - 27], [rx + R.b + 23, R.dorpel], [rx + R.b, R.dorpel]], '#7f9acb') + blok(rx, R.boven, R.b, R.dorpel - R.boven, raamlicht ? '#c9762f' : '#0f1428', 6) + (raamlicht ? f([[rx + 3, R.boven + 3], [rx + R.b - 3, R.boven + 3], [rx + R.b - 3, R.boven + 120], [rx + 3, R.boven + 230]], '#ffc65e') + f([[rx + 30, R.boven + 3], [rx + 90, R.boven + 3], [rx + 60, R.boven + 150]], '#ffe6a4') + gloed(R.x, 60, 330, 'warm', 0.55 * raamlicht) : '');
  // het raam staat opgeschoven: onderste helft open
  s += [0].map(() => vlak(rx, R.boven, R.b, 70, '#8a4f2c') + line([[rx, R.boven + 70], [rx + R.b, R.boven + 70]], 14) + line([[rx, R.boven + 70], [rx + R.b, R.boven + 70]], 6, '#a9c8ff') + line([[R.x, R.boven], [R.x, R.boven + 70]], 9)).join('');
  if (raamlicht) s += f([[rx - 10, R.dorpel + 40], [rx + R.b + 10, R.dorpel + 40], [rx + R.b + 110, 880], [rx - 90, 880]], '#ffc65e', 0.06);
  const raam = p([[rx - 46, R.dorpel], [rx + R.b + 46, R.dorpel], [rx + R.b + 34, R.dorpel + 40], [rx - 34, R.dorpel + 40]], '#6a80b4', 7) + f([[rx - 40, R.dorpel + 20], [rx + R.b + 40, R.dorpel + 20], [rx + R.b + 33, R.dorpel + 37], [rx - 33, R.dorpel + 37]], '#33456b') + line([[rx - 38, R.dorpel + 6], [rx + R.b + 38, R.dorpel + 6]], 5, raamlicht ? '#ffc65e' : '#a9c8ff');
  const px = 1010, qx = 890, B = (x, y) => p([[x - 32, y], [x + 32, y], [x + 32, y + 18], [x - 32, y + 18]], '#1c2542', 4), pijp = [[px, -700], [px, 440], [qx, 560], [qx, 846]];
  const pijpS = line(pijp, 42) + line(pijp, 30, '#4c5f8e') + line(pijp.map(([x, y]) => [x + 7, y]), 10, '#9db8ea') + B(px, -420) + B(px, -40) + B(px, 330) + B(qx, 566) + B(qx, 740) + p([[qx - 34, 548], [qx - 8, 536], [qx - 2, 572], [qx - 26, 580]], '#1c2542', 4);
  s += hoekstenen(x0, -640, 880, '#8a4a40', '#2b3552').replace(/#8a4a40/g, '#5a3a48');
  return { achter: s, raam, pijp: pijpS };
}
// Om de hoek van het gebouw: k 0 = voorkant, 1 = achterkant. voorop en achterop: personages per helft
export function panoramaB(k, { t = 0, menigte = '', brand = 1, achterop = '' } = {}) {
  const W = 2140, dx = -k * W, d = k < 1 ? decorBvoor({ t, brand }) : null, e = k > 0 ? decorBachter({ t }) : null;
  const knip = (id, x, b, s) => `<clipPath id="${id}"><rect x="${x}" y="-900" width="${b}" height="2400"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  return (e ? g(knip('pbA', -80, 2600, e.achter + e.raam + e.pijp + achterop), { x: dx + W }) : '') + (d ? g(knip('pbV', -500, 2560, d.achter) + menigte, { x: dx }) : '');
}

// ==================== K. De kaarttafel ====================
// Aardrijkskunde naar kaartpunten. In het gewone beeld (z = 1) staat de hele lijn Albany-Binghamton in het midden; hele staat: camera z 0.55 om (700, 560)
export const kaartXY = (lon, lat) => [960 + (lon + 74.95) * 0.737 * 430, 560 - (lat - 42.42) * 430];
const KP = { albany: [-73.76, 42.65], schoharie: [-74.3, 42.68], cobleskill: [-74.49, 42.67], oneonta: [-75.06, 42.45], sidney: [-75.39, 42.31], bainbridge: [-75.48, 42.29], afton: [-75.53, 42.22], harpursville: [-75.63, 42.17], tunnel: [-75.72, 42.155], binghamton: [-75.91, 42.1] };
export const PLAATS = Object.fromEntries(Object.entries(KP).map(([k, v]) => [k, kaartXY(...v)]));
const LIJN = ['albany', 'cobleskill', 'oneonta', 'bainbridge', 'harpursville', 'tunnel', 'binghamton'].map((k) => PLAATS[k]);
const ERIE = [[-74.05, 40.75], [-74.35, 41.3], [-74.69, 41.38], [-75.05, 41.62], [-75.28, 41.95], [-75.62, 41.96], [-75.91, 42.1], [-76.3, 42.05], [-76.8, 42.09], [-77.4, 42.3], [-78.2, 42.2], [-79.3, 42.48]].map(([a, b]) => kaartXY(a, b));
const langs = (pts, k) => { const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), T = L.reduce((a, b) => a + b, 0); let r = clamp(k) * T; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const u = r / L[i], a = pts[i], b = pts[i + 1]; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; } r -= L[i]; } };
// Punt [x, y, hoek] op de lijn: opLijn(0) = Albany, opLijn(1) = Binghamton. opErie(0) = New York, ongeveer 0.55 = Binghamton
export const opLijn = (k) => langs(LIJN, k);
export const opErie = (k) => langs(ERIE, k);
const deel = (pts, k, n = 60) => Array.from({ length: Math.max(2, Math.round(n * k) + 1) }, (_, i, A) => langs(pts, (i / (A.length - 1)) * k).slice(0, 2));
// Spoorlijn op de kaart met dwarsliggers, getekend tot k
export function kaartlijn(k = 1, { erie = false, kleur = K.groen, kleurS = K.groenS, dik = 9, van = 0 } = {}) {
  if (k <= van) return ''; const P0 = erie ? ERIE : LIJN, n = erie ? 90 : 46, pt = Array.from({ length: 81 }, (_, i) => langs(P0, lerp(van, k, i / 80)).slice(0, 2));
  return line(pt, dik + 9, kleurS) + Array.from({ length: n }, (_, i) => i / (n - 1)).filter((q) => q <= k && q >= van).map((q) => { const [x, y, a] = langs(P0, q), r = ((a + 90) * Math.PI) / 180, w = erie ? dik * 1.05 : dik * 1.5; return line([[x - Math.cos(r) * w, y - Math.sin(r) * w], [x + Math.cos(r) * w, y + Math.sin(r) * w]], 5, kleurS); }).join('') + line(pt, dik, kleur);
}
const STAAT = [[-79.76, 42.27], [-79.76, 42.0], [-75.35, 42.0], [-75.05, 41.78], [-75.05, 41.6], [-74.69, 41.36], [-73.9, 40.99], [-74.02, 40.68], [-73.6, 40.58], [-72.2, 40.88], [-71.9, 41.07], [-72.5, 40.98], [-73.2, 40.92], [-73.66, 41.0], [-73.49, 42.05], [-73.26, 42.75], [-73.25, 43.6], [-73.43, 44.0], [-73.34, 45.01], [-74.7, 45.0], [-75.7, 44.6], [-76.35, 44.15], [-76.2, 43.55], [-77.5, 43.27], [-79.05, 43.27], [-79.05, 42.9], [-78.9, 42.83], [-79.2, 42.55]].map(([a, b]) => kaartXY(a, b));
// Lagen: achter (tafel en kaart). namen: welke plaatsnamen, erie: rode lijn van de Erie tonen, lijn 0..1: hoe ver de groene lijn getekend is, licht: 'dag' | 'nacht'
export function decorK({ lijn = 1, erie = false, namen = ['albany', 'binghamton'], streken = true, titel = false, licht = 'dag', groenTot = null, stippen = false } = {}) {
  const n = licht === 'nacht', [hl, hd] = n ? ['#3a2a38', '#241a28'] : ['#6d3f26', '#452415'];
  const kx0 = kaartXY(-80.6, 0)[0], kx1 = kaartXY(-71.3, 0)[0], ky0 = kaartXY(0, 45.45)[1], ky1 = kaartXY(0, 40.3)[1], pap = n ? '#b8a98c' : '#e9d8ac', papS = n ? '#8d7f68' : '#c9b07c';
  let s = rect(kx0 - 900, ky0 - 700, kx1 - kx0 + 1800, ky1 - ky0 + 1400, hl) + Array.from({ length: 16 }, (_, i) => line([[kx0 - 900, ky0 - 640 + i * 210], [kx1 + 900, ky0 - 640 + i * 210]], 6, hd)).join('') + f([[kx0 + 26, ky0 + 34], [kx1 + 40, ky0 + 26], [kx1 + 44, ky1 + 40], [kx0 + 20, ky1 + 36]], INK, 0.45);
  // papier: buurstaten zijn het papier zelf, water lichtblauw, New York groenig
  s += p([[kx0, ky0], [kx0 + 900, ky0 - 8], [kx1, ky0 + 6], [kx1 + 8, ky1 - 900], [kx1 - 4, ky1], [kx0 + 1400, ky1 + 8], [kx0 - 6, ky1 - 4]], pap, 8);
  const XY = (l) => l.map(([a, b]) => kaartXY(a, b)), water = n ? '#7f9aa0' : '#a9c9bd';
  s += f(XY([[-80.6, 45.4], [-76.9, 45.4], [-76.35, 44.15], [-76.2, 43.55], [-77.5, 43.27], [-79.05, 43.27], [-79.8, 43.3], [-79.6, 43.7], [-78.4, 43.95], [-77.2, 44.0], [-76.6, 44.3], [-77.6, 45.4]].slice(2, 11)), water) + f(XY([[-80.58, 42.6], [-79.0, 42.88], [-78.9, 42.83], [-79.2, 42.55], [-79.76, 42.27], [-80.58, 41.98]]), water) + f(XY([[-74.02, 40.62], [-73.6, 40.58], [-72.2, 40.88], [-71.9, 41.07], [-71.35, 41.2], [-71.35, 40.34], [-74.0, 40.34], [-74.1, 40.45]]), water) + f(XY([[-73.66, 41.0], [-73.2, 40.92], [-72.5, 40.98], [-71.9, 41.07], [-71.35, 41.3], [-72.3, 41.27], [-73.1, 41.15]]), water);
  // grenzen van de buren
  s += line(XY([[-75.35, 42.0], [-75.05, 41.78], [-75.05, 41.6], [-74.69, 41.36], [-75.1, 40.9], [-75.2, 40.34]]), 5, papS) + line(XY([[-73.49, 42.05], [-71.34, 42.02]]), 5, papS) + line(XY([[-73.26, 42.75], [-71.34, 42.7]]), 5, papS) + line(XY([[-72.5, 42.72], [-72.35, 43.6], [-71.5, 45.1]]), 5, papS);
  s += f(STAAT.map(([x, y]) => [x + 9, y + 11]), papS) + f(STAAT, n ? '#8fa07c' : '#c9cf94') + f(XY([[-75.35, 42.0], [-75.05, 41.78], [-75.05, 41.6], [-74.69, 41.36], [-73.9, 40.99], [-73.66, 41.0], [-73.49, 42.05], [-73.26, 42.75], [-73.25, 43.6], [-73.43, 44.0], [-73.34, 45.01], [-74.2, 45.0], [-74.3, 43.4], [-74.5, 42.4]]), n ? '#7d8f70' : '#b5bf80') + `<polygon points="${STAAT.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#4d4428" stroke-width="7" stroke-linejoin="round"/>`;
  // Hudson en Susquehanna
  s += line(XY([[-74.02, 40.7], [-73.9, 41.2], [-73.97, 41.6], [-73.88, 42.2], [-73.73, 42.65], [-73.66, 43.1], [-73.9, 43.5]]), 13, n ? '#6b8a92' : '#8fb9b0') + line(XY([[-74.95, 42.75], [-75.1, 42.45], [-75.38, 42.32], [-75.52, 42.2], [-75.6, 42.0], [-75.75, 41.97], [-75.92, 42.08], [-76.25, 42.06], [-76.5, 41.95], [-76.4, 41.5]]), 9, n ? '#6b8a92' : '#8fb9b0');
  // heuveltjes
  s += [[-74.4, 42.25], [-74.15, 42.12], [-74.6, 42.05], [-74.3, 43.7], [-74.0, 44.1], [-74.5, 44.0], [-74.9, 43.8], [-75.75, 42.34], [-75.45, 42.6], [-76.6, 42.5], [-77.3, 42.45], [-73.0, 42.45], [-72.9, 43.2]].map(([a, b], i) => { const [x, y] = kaartXY(a, b), q = 26 + rnd(i) * 12; return line([[x - q, y + 12], [x - q * 0.3, y - q * 0.6], [x + q * 0.2, y + 4], [x + q * 0.6, y - q * 0.35], [x + q * 1.1, y + 12]], 5, n ? '#5f6b4c' : '#8f8a4e'); }).join('');
  // vouwen in het papier en windroos
  s += [-78.3, -75.9, -73.4].map((q) => { const x = kaartXY(q, 0)[0]; return line([[x, ky0 + 6], [x, ky1 - 6]], 4, papS) + f([[x, ky0 + 6], [x + 46, ky0 + 6], [x + 46, ky1 - 6], [x, ky1 - 6]], '#7a5a2c', 0.06); }).join('') + [43.75, 41.55].map((q) => { const y = kaartXY(0, q)[1]; return line([[kx0 + 6, y], [kx1 - 6, y]], 4, papS); }).join('');
  s += g([0, 1, 2, 3].map((i) => g(f([[0, -120], [16, -16], [0, 0]], '#4d4428') + f([[0, -120], [-16, -16], [0, 0]], '#a8894a'), { r: i * 90 })).join('') + `<circle r="66" fill="none" stroke="#4d4428" stroke-width="5"/>` + text('N', 0, -132, 44, { fill: '#4d4428', sw: 0 }), { x: kaartXY(-72.55, 0)[0], y: 870, s: 0.8 });
  if (streken) s += text('PENNSYLVANIA', ...kaartXY(-76.55, 41.62), 60, { fill: n ? '#5f5238' : '#8a7038', sw: 0, ls: 14 }) + text('NEW ENGLAND', ...kaartXY(-72.72, 42.86), 44, { fill: n ? '#5f5238' : '#8a7038', sw: 0, ls: 8 });
  if (titel) { const [x, y] = kaartXY(-75.15, 43.42); s += text('NEW YORK', x, y, 120, { fill: n ? '#55613f' : '#8d9858', sw: 0, ls: 34 }); }
  if (erie) s += kaartlijn(1, { erie: true, kleur: K.rood, kleurS: K.roodS, dik: 19 });
  if (lijn > 0) s += kaartlijn(lijn);
  if (stippen) s += ['cobleskill', 'oneonta', 'sidney', 'bainbridge', 'harpursville'].map((k) => ell(...PLAATS[k], 11, 11, '#f4ead2', 5)).join('');
  // plaatsen
  s += namen.map((k) => { const [x, y] = PLAATS[k], links = k === 'binghamton'; return p(veelhoek(x, y, 21, 8, 0.5), K.goud, 6) + ell(x, y, 7, 7, INK) + text(k.toUpperCase(), x + (links ? -26 : 34), y - (links ? 34 : 26), k === 'albany' || links ? 58 : 38, { sw: 10, anchor: links ? 'end' : 'start', ls: 2 }); }).join('');
  if (n) s += rect(kx0 - 900, ky0 - 700, kx1 - kx0 + 1800, ky1 - ky0 + 1400, '#0b1030', 0.28);
  return { achter: s, voor: '' };
}

// ==================== E. De rechtszaal ====================
const GORD = { rood: ['#a3222f', '#6b1322', '#d8444a'], groen: ['#2f7a4e', '#174a33', '#55a874'], grijs: ['#747a88', '#444a59', '#9aa1ae'], goud: ['#b5822f', '#74501c', '#dca94c'] };
export const BALIE_E = { x: 960, y: 560 }; // midden en bovenrand van de rechterstafel
// gordijn: 'rood' (Barnard) | 'groen' (Peckham) | 'grijs' (Rochester) | 'goud' (het parlement in Albany, hoofdstuk 2). licht 0..1
// Lagen: achter, dan de rechter (buste achter de tafel), balie, getuigen of voorwerpen, voor (hek)
export function decorE({ gordijn = 'rood', licht = 1, bordje = gordijn === 'goud' ? '' : 'JUDGE', stoelen = [] } = {}) {
  const [c, cs, cl] = GORD[gordijn];
  let s = vul('sErood') + vlak(-500, -300, 2920, 420, '#2a1418');
  // gordijn met scherpe plooien
  s += vlak(300, -300, 1320, 1150, c) + Array.from({ length: 15 }, (_, i) => { const x = 300 + i * 88; return f([[x + 44, -300], [x + 88, -300], [x + 88, 850], [x + 58, 850]], cs) + f([[x + 8, -300], [x + 20, -300], [x + 16, 850], [x + 4, 850]], cl, 0.6); }).join('') + line([[300, -300], [300, 850]], 7) + line([[1620, -300], [1620, 850]], 7);
  s += p([[260, -80], [1660, -80], [1660, 50], ...Array.from({ length: 15 }, (_, i) => [[1660 - i * 100, 50], [1610 - i * 100, 104]]).flat().slice(0, 28), [260, 50]], cs, 7) + line([[260, 30], [1660, 30]], 9, K.goud);
  // zuilen
  s += [150, 1770].map((x) => blok(x - 70, -300, 140, 1130, '#5a3630', 7) + f([[x + 16, -297], [x + 67, -297], [x + 67, 827], [x + 16, 827]], '#331c1d') + [-44, -14, 16].map((q) => line([[x + q, -290], [x + q, 800]], 5, q > 0 ? '#1f1013' : '#7a4a3c')).join('') + p([[x - 92, 90], [x + 92, 90], [x + 72, 136], [x - 72, 136]], K.goud, 6) + f([[x + 20, 93], [x + 86, 93], [x + 69, 133], [x + 20, 133]], K.goudS) + blok(x - 86, 800, 172, 60, '#5a3630', 6)).join('');
  // embleem: weegschaal in een deco-waaier
  s += g([-3, -2, -1, 0, 1, 2, 3].map((i) => { const a = (-90 + i * 24) * (Math.PI / 180), q = 0.17; return f([[0, 0], [Math.cos(a - q) * 150, Math.sin(a - q) * 150], [Math.cos(a + q) * 150, Math.sin(a + q) * 150]], i % 2 ? K.goudS : K.goud); }).join('') + line([[0, 6], [0, -96]], 16) + line([[-78, -78], [78, -78]], 16) + line([[0, 6], [0, -96]], 7, '#f4ead2') + line([[-78, -78], [78, -78]], 7, '#f4ead2') + [-1, 1].map((q) => line([[q * 78 - 24, -26], [q * 78, -78], [q * 78 + 24, -26]], 4) + p([[q * 78 - 32, -28], [q * 78 + 32, -28], [q * 78 + 18, -8], [q * 78 - 18, -8]], '#f4ead2', 4)).join(''), { x: 960, y: 236 });
  s += planken(850, '#4d2c22', '#2f1916');
  if (licht > 0) s += f([[820, -300], [1100, -300], [1500, 900], [420, 900]], '#ffe2a6', 0.13 * licht) + gloed(960, 330, 620, 'warm', 0.35 * licht);
  // hoge rechterstafel
  const y = BALIE_E.y, H = '#8a4f2f', D = '#4d2819';
  let b = p([[540, y + 60], [1380, y + 60], [1420, 900], [500, 900]], H, 8) + f([[1130, y + 63], [1377, y + 63], [1416, 897], [1170, 897]], D) + [0, 1, 2, 3].map((i) => p([[580 + i * 196, y + 100], [752 + i * 196, y + 100], [752 + i * 200, 862], [572 + i * 200, 862]], D, 5) + line([[580 + i * 199, 852], [586 + i * 196, y + 108], [744 + i * 196, y + 108]], 4, '#a8683f')).join('') + p([[500, y], [1420, y], [1440, y + 28], [1420, y + 62], [500, y + 62], [480, y + 28]], '#a8633a', 7) + f([[500, y + 36], [1430, y + 36], [1418, y + 59], [502, y + 59]], D) + line([[500, y + 10], [1418, y + 10]], 4, '#d89a60') + (bordje ? p([[840, y + 96], [1080, y + 96], [1100, y + 182], [820, y + 182]], '#1c1220', 6) + line([[838, y + 172], [1082, y + 172]], 5, K.goud) + text(bordje, 960, y + 162, 62, { fill: '#ffd24a', sw: 0, ls: 6 }) : '');
  // lampen op de tafel
  b += [600, 1320].map((x) => p([[x - 24, y], [x + 24, y], [x + 8, y - 24], [x + 6, y - 72], [x - 6, y - 72], [x - 8, y - 24]], K.goudS, 4) + p([[x - 46, y - 70], [x + 46, y - 70], [x + 26, y - 118], [x - 26, y - 118]], licht > 0.3 ? '#ffd97a' : '#3f4a5a', 5) + (licht > 0.3 ? gloed(x, y - 90, 130, 'warm', 0.7) : '')).join('');
  b += stoelen.map((q, i) => getuigenstoel(q, i ? 1560 : 250)).join('');
  const voor = blok(-500, 960, 2920, 42, '#7a4329', 7) + vlak(-500, 963, 2920, 9, '#b5703e') + Array.from({ length: 26 }, (_, i) => p([[-300 + i * 100, 1002], [-268 + i * 100, 1002], [-274 + i * 100, 1060], [-266 + i * 100, 1200], [-302 + i * 100, 1200], [-294 + i * 100, 1060]], '#5e3222', 5)).join('');
  return { achter: s, balie: b, voor };
}
// Lege getuigenstoel met naamkaartje (hoofdstuk 22), midden onder op (x, 930)
export const getuigenstoel = (naam, x = 0, y = 930) => g(p([[-70, -190], [70, -190], [78, -400], [40, -430], [-40, -430], [-78, -400]], '#8a4f2f', 6) + f([[20, -193], [67, -193], [75, -398], [38, -427], [20, -427]], '#4d2819') + p([[-84, -190], [84, -190], [96, -160], [-96, -160]], '#a8633a', 6) + [-74, 74].map((q) => p([[q - 12, -160], [q + 12, -160], [q + 10, 0], [q - 10, 0]], '#5e3222', 5)).join('') + (naam ? p([[-74, -330], [74, -330], [74, -256], [-74, -256]], K.papier, 5) + text(naam, 0, -274, 48, { fill: '#2a1a14', sw: 0, ls: 2 }) : ''), { x, y });

// ==================== F. Emplacement, spoor en treinen ====================
// Spoor van opzij: kop van de rail op y
export const spoor = (y, { x0 = -500, x1 = 2420, c = '#8f9bb0', bed = '#4a3a3c' } = {}) => f([[x0, y + 12], [x1, y + 12], [x1, y + 58], [x0, y + 58]], bed) + Array.from({ length: Math.ceil((x1 - x0) / 74) }, (_, i) => p([[x0 + i * 74, y + 14], [x0 + 44 + i * 74, y + 14], [x0 + 48 + i * 74, y + 34], [x0 - 4 + i * 74, y + 34]], '#5e3a26', 4)).join('') + line([[x0, y + 7], [x1, y + 7]], 15) + line([[x0, y + 5], [x1, y + 5]], 7, c) + line([[x0, y + 2], [x1, y + 2]], 2.5, '#e6ecf4');
const LOK = { groen: ['#2f6a4c', '#153a2a', '#4d9470'], rood: ['#8f2734', '#4d0f1e', '#c24a4e'], zwart: ['#3a3d4e', '#1b1c28', '#5f6680'] };
const spaakwiel = (x, r, hoek, n = 12) => ell(x, -r, r, r, INK) + ell(x, -r, r - 6, r - 6, '#b3303a') + ell(x, -r, r - 16, r - 16, '#2a1420') + Array.from({ length: n }, (_, i) => { const a = ((hoek + (i * 360) / n) * Math.PI) / 180; return line([[x, -r], [x + Math.cos(a) * (r - 12), -r + Math.sin(a) * (r - 12)]], r > 60 ? 8 : 6, '#d8444a'); }).join('') + ell(x, -r, r * 0.2, r * 0.2, K.goud, 4);
export const LOK_MAAT = { neus: 590, achter: -845, hoog: 660, schoorsteen: [398, -640], lamp: [474, -470] };
// Locomotief uit 1869 (4-4-0) met tender, rijdt naar rechts. Oorsprong: op de rail, onder de ketel. Lengte -845..590, hoog 660. Gebruik s 0.55 tot 1.1
// rij: afgelegde afstand in eigen eenheden (draait wielen en stangen). lamp 0..1. naam: tekst op de tender. rook wordt los getekend met stoom()
export function locomotief({ kleur = 'groen', rij = 0, lamp = 0, naam = '', tender = true, machinist = '', vlag = false, kapot = false, zak = 0 } = {}) {
  const [c, cs, cl] = LOK[kleur], R = 96, a = (rij / R) * (180 / Math.PI), b = (rij / 44) * (180 / Math.PI), ca = Math.cos((a * Math.PI) / 180) * 42, sa = Math.sin((a * Math.PI) / 180) * 42, x1 = -160, x2 = 52;
  let s = '';
  if (tender) s += g(p([[-840, -120], [-380, -120], [-380, -84], [-840, -84]], cs, 6) + [-770, -660, -560, -450].map((x) => spaakwiel(x, 44, b, 8)).join('') + p([[-832, -330], [-392, -330], [-392, -118], [-832, -118]], c, 7) + f([[-829, -170], [-395, -170], [-395, -121], [-829, -121]], cs) + `<rect x="-812" y="-308" width="400" height="124" fill="none" stroke="${K.goud}" stroke-width="6"/>` + p([[-820, -330], [-770, -372], [-700, -354], [-640, -388], [-560, -360], [-500, -380], [-404, -330]], K.kool, 6) + f([[-770, -366], [-740, -340], [-700, -350]], K.koolL) + f([[-560, -354], [-520, -336], [-500, -374]], K.koolL) + (naam ? text(naam, -612, -222, Math.min(76, 620 / naam.length + 14), { fill: '#ffd24a', sw: 8, ls: 3 }) : '') + line([[-392, -96], [-350, -96]], 14), {});
  s += p([[-350, -150], [440, -150], [440, -122], [-350, -122]], cs, 6);
  // hut
  s += p([[-346, -230], [-346, -500], [-176, -500], [-176, -230]], '#8a5030', 7) + f([[-343, -290], [-179, -290], [-179, -233], [-343, -233]], '#4d2818') + p([[-322, -470], [-204, -470], [-204, -330], [-322, -330]], '#ffd97a', 6) + (machinist ? `<svg x="-319" y="-467" width="112" height="134" viewBox="-319 -467 112 134">${machinist}</svg>` : f([[-260, -467], [-207, -467], [-207, -333], [-290, -333]], '#e08a34')) + line([[-263, -470], [-263, -330]], machinist ? 0 : 7) + p([[-380, -500], [-142, -500], [-160, -536], [-362, -536]], '#5e3222', 7) + p([[-352, -232], [-176, -232], [-176, -132], [-352, -132]], c, 6) + f([[-349, -170], [-179, -170], [-179, -135], [-349, -135]], cs);
  // ketel
  s += p([[-180, -392], [336, -392], [336, -232], [-180, -232]], c, 7) + f([[-177, -286], [333, -286], [333, -235], [-177, -235]], cs) + f([[-177, -376], [333, -376], [333, -358], [-177, -358]], cl) + [-110, 30, 180, 290].map((x) => blok(x, -395, 15, 166, K.goud, 4) + vlak(x + 1, -286, 13, 52, K.goudS)).join('') + p([[336, -402], [452, -402], [452, -222], [336, -222]], '#33364a', 7) + f([[339, -290], [449, -290], [449, -225], [339, -225]], '#171826') + [[356, -386], [430, -386], [356, -240], [430, -240]].map(([x, y]) => ell(x, y, 4, 4, '#8f9bb0')).join('');
  // dom, bel, zanddom, schoorsteen, lamp
  s += p([[-96, -392], [-92, -452], [-70, -480], [-34, -480], [-12, -452], [-8, -392]], K.goud, 6) + f([[-44, -477], [-35, -477], [-15, -451], [-11, -395], [-44, -395]], K.goudS) + p([[88, -392], [92, -440], [108, -458], [140, -458], [156, -440], [160, -392]], c, 6) + f([[128, -455], [139, -455], [153, -439], [157, -395], [128, -395]], cs) + line([[230, -392], [230, -452]], 7) + p([[212, -412], [220, -452], [240, -452], [248, -412]], K.goud, 5) + line([[206, -396], [206, -462], [254, -462], [254, -396]], 7);
  s += p([[370, -402], [376, -520], [420, -520], [426, -402]], '#33364a', 6) + f([[402, -517], [418, -517], [423, -405], [402, -405]], '#171826') + p([[372, -516], [330, -604], [356, -646], [440, -646], [466, -604], [424, -516]], '#33364a', 7) + f([[406, -519], [423, -519], [462, -603], [438, -643], [412, -643]], '#171826') + line([[334, -604], [462, -604]], 6, K.goud);
  s += p([[448, -402], [492, -402], [492, -420], [448, -420]], cs, 5) + p([[444, -420], [444, -512], [504, -512], [504, -420]], K.rood, 6) + p([[504, -424], [516, -432], [516, -500], [504, -508]], lamp && !kapot ? '#fff3c4' : '#8f9bb0', 5) + ell(474, -466, 21, 21, kapot ? '#2a1420' : '#ffd97a', 5) + (kapot ? line([[462, -480], [478, -462], [470, -450]], 4, '#f4ead2') : '') + p([[438, -512], [510, -512], [496, -534], [452, -534]], K.goudS, 5);
  // wielen, cilinder en stangen
  s += [x1, x2].map((x) => p([[x - 108, -176], [x - 84, -214], [x + 84, -214], [x + 108, -176], [x + 100, -166], [x - 100, -166]], c, 6) + spaakwiel(x, R, a)).join('') + spaakwiel(286, 44, b, 8) + spaakwiel(400, 44, b, 8) + p([[262, -186], [404, -186], [404, -106], [262, -106]], c, 6) + f([[265, -130], [401, -130], [401, -109], [265, -109]], cs) + blok(272, -196, 14, 100, K.goud, 4) + blok(380, -196, 14, 100, K.goud, 4);
  const y1 = -R + sa, kx = x2 + ca;
  s += line([[x1 + ca, y1], [kx, y1]], 24) + line([[x1 + ca, y1], [kx, y1]], 13, '#c7cdd6') + line([[kx, y1], [206 + ca * 0.9, -146]], 22) + line([[kx, y1], [206 + ca * 0.9, -146]], 11, '#c7cdd6') + line([[206 + ca * 0.9, -146], [264, -146]], 16) + line([[206 + ca * 0.9, -146], [264, -146]], 7, '#e6ecf4') + ell(kx, y1, 12, 12, K.goud, 4) + ell(x1 + ca, y1, 12, 12, K.goud, 4);
  // koevanger
  s += g(p([[440, -152], [474, -152], [590, -14], [440, -14]], K.rood, 7) + [0, 1, 2, 3].map((i) => line([[446 + i * 5, -146], [462 + i * 34, -18]], 6)).join('') + p([[430, -166], [482, -166], [482, -146], [430, -146]], cs, 5), { r: kapot ? 7 : 0, x: kapot ? -18 : 0, y: kapot ? -52 : 0 });
  if (vlag) s += [-1, 1].map((q) => line([[452 + q * 12, -404], [452 + q * 12 + 24, -350]], 5)).join('');
  if (lamp && !kapot) s += f([[516, -496], [516, -434], [1700, -190], [1700, -760]], '#fff0b0', 0.2 * lamp) + gloed(512, -466, 170, 'warm', lamp);
  return zak ? g(s, { r: zak }) : s;
}
// Personenrijtuig, 700 lang, oorsprong midden op de rail. hoofden: functie(i) die svg geeft voor raam i (oorsprong midden onder in het raam)
export function rijtuig({ kleur = 'groen', rij = 0, licht = 1, hoofden, naam = '' } = {}) {
  const [c, cs, cl] = LOK[kleur], b = (rij / 44) * (180 / Math.PI);
  return [-270, -170, 170, 270].map((x) => spaakwiel(x, 44, b, 8)).join('') + blok(-380, -104, 760, 24, '#2a1a20', 6) + p([[-340, -100], [-340, -390], [340, -390], [340, -100]], c, 7) + f([[-337, -160], [337, -160], [337, -103], [-337, -103]], cs) + line([[-336, -178], [336, -178]], 6, K.goud) + Array.from({ length: 7 }, (_, i) => { const x = -282 + i * 94; return `<svg x="${x - 32}" y="-352" width="64" height="132" viewBox="-32 -132 64 132">${rect(-32, -132, 64, 132, licht ? '#ffd97a' : '#1c2542')}${hoofden ? hoofden(i) : licht ? f([[6, -132], [32, -132], [32, 0], [-14, 0]], '#e08a34') : ''}</svg>` + `<rect x="${x - 32}" y="-352" width="64" height="132" fill="none" stroke="${INK}" stroke-width="7"/>`; }).join('') + p([[-392, -390], [392, -390], [366, -426], [-366, -426]], '#5e3222', 7) + p([[-300, -426], [300, -426], [286, -454], [-286, -454]], cs, 6) + [-1, 1].map((q) => line([[q * 372, -104], [q * 372, -390]], 9) + line([[q * 344, -190], [q * 374, -190]], 7)).join('') + (naam ? text(naam, 0, -116, 36, { fill: '#ffd24a', sw: 5, ls: 4 }) : '') + line([[-400, -92], [-370, -92]], 14) + line([[370, -92], [400, -92]], 14);
}
// Stoomwolken uit de schoorsteen. Geef de schoorsteenpunt in beeld; snelheid: horizontale drift (negatief = naar links weg), dik 0..1
export const stoom = (x, y, t, { s = 1, drift = -260, kleur = '#f4ead2', kleurS = '#b7a8a0', dik = 1, tempo = 0.5 } = {}) => Array.from({ length: 10 }, (_, i) => { const k = (i / 10 + t * tempo) % 1, r = (26 + k * 92) * s * dik, X = x + drift * k ** 1.2 * s, Y = y - (40 + 300 * k ** 0.7) * s; return [k, f(veelhoek(X, Y, r, 9, i * 0.37), kleur, Math.min(1, (1 - k) * 2.4)) + f(veelhoek(X + r * 0.24, Y + r * 0.26, r * 0.66, 8, i * 0.6), kleurS, 0.6 * Math.min(1, (1 - k) * 2.4))]; }).sort((a, b) => b[0] - a[0]).map((q) => q[1]).join('');
export const GROND_F = { perron: 800, spoor: 905 };
// moment: 'dag' | 'avond' | 'nacht'. Lagen: achter (alles tot en met het perron, mensen op y 800), spoor (rail op y 905; teken de trein op y 905), voor (grond vóór het spoor)
export function decorF({ moment = 'dag', t = 0, slinger = false, naam = 'BINGHAMTON', klok = [1, 55] } = {}) {
  const k = { dag: { l: 'sFdag', h1: '#6d8a7c', h2: '#4a6658', gr: '#5a4a3c', grS: '#40332c', w: '#9a4a36', ws: '#5c2824', dak: '#33283a', raam: '#31556a', per: '#a8794e', perS: '#5f3f28', st: '#5a6d78' }, avond: { l: 'sFavond', h1: '#8a4250', h2: '#5a2a42', gr: '#3f2b34', grS: '#2a1b26', w: '#83382f', ws: '#48202a', dak: '#251a2c', raam: '#ffc65e', per: '#865a42', perS: '#472c28', st: '#4a2a44' }, nacht: { l: 'sFnacht', h1: '#1c3150', h2: '#12213a', gr: '#161c30', grS: '#0e1322', w: '#2e2c4a', ws: '#1a1a30', dak: '#0e1020', raam: '#ffc65e', per: '#3a3a58', perS: '#1f2038', st: '#101a30' } }[moment];
  let s = vul(k.l, -400, 1800) + (moment === 'nacht' ? sterren(80, -300, 400) + maan(1500, 170, 60) : stralen(moment === 'dag' ? 1250 : 900, 560, '#fff0b8', 0.13, 18, t * 1.2) + ell(moment === 'dag' ? 1250 : 900, 470, 92, 92, '#fff0b8'));
  s += f([[-500, 650], [-160, 500], [180, 590], [560, 440], [900, 590], [1260, 480], [1600, 600], [1980, 470], [2420, 610], [2420, 900], [-500, 900]], k.h1) + f([[-500, 720], [0, 610], [420, 690], [860, 580], [1300, 690], [1780, 590], [2420, 700], [2420, 900], [-500, 900]], k.h2) + vlak(-500, 740, 2920, 600, k.gr);
  // werkplaats links met boogdeuren
  s += p([[-260, 790], [-260, 330], [40, 200], [340, 330], [340, 790]], k.w, 8) + f([[190, 268], [337, 331], [337, 787], [190, 787]], k.ws) + baksteen(-240, 360, 320, 780, k.ws, 40, 5) + p([[-300, 336], [40, 188], [380, 336], [380, 300], [40, 146], [-300, 300]], k.dak, 7) + [-150, 60].map((x) => p([[x, 790], [x, 520], [x + 40, 470], [x + 120, 470], [x + 160, 520], [x + 160, 790]], '#1a121c', 7) + line([[x + 80, 474], [x + 80, 790]], 5, k.w) + line([[x + 4, 560], [x + 156, 560]], 5, k.w)).join('') + p(veelhoek(40, 306, 42, 12), k.raam, 6) + line([[40, 264], [40, 348]], 5) + line([[-2, 306], [82, 306]], 5);
  // watertoren
  s += [-52, 52].map((q) => p([[1782 + q * 1.35, 800], [1800 + q * 1.35, 800], [1798 + q, 480], [1784 + q, 480]], k.perS, 5)).join('') + line([[1722, 760], [1850, 560]], 8, k.perS) + line([[1858, 760], [1732, 560]], 8, k.perS) + p([[1700, 480], [1690, 280], [1892, 280], [1882, 480]], k.w, 7) + f([[1816, 283], [1889, 283], [1879, 477], [1820, 477]], k.ws) + [330, 430].map((y) => line([[1694, y], [1888, y]], 7)).join('') + p([[1672, 282], [1910, 282], [1791, 196]], k.dak, 7);
  // station
  s += p([[640, 790], [640, 470], [1260, 470], [1260, 790]], moment === 'dag' ? '#d9b77c' : k.w, 8) + f([[1040, 473], [1257, 473], [1257, 787], [1080, 787]], moment === 'dag' ? '#93703f' : k.ws) + p([[570, 476], [1330, 476], [1230, 360], [670, 360]], k.dak, 8) + f([[1000, 364], [1228, 364], [1318, 472], [1040, 472]], INK, 0.35) + p([[880, 360], [880, 300], [950, 244], [1020, 300], [1020, 360]], moment === 'dag' ? '#d9b77c' : k.w, 7) + g(wandklok({ uur: klok[0], minuut: klok[1], r: 34 }), { x: 950, y: 312, s: 0.85 }) + [690, 1110].map((x) => blok(x, 560, 110, 130, k.raam, 7) + line([[x + 55, 560], [x + 55, 690]], 6) + line([[x, 625], [x + 110, 625]], 6)).join('') + blok(880, 560, 140, 230, '#5e2f24', 7) + line([[950, 562], [950, 790]], 5) + p([[790, 490], [1110, 490], [1110, 548], [790, 548]], '#14202a', 6) + text(naam, 950, 536, 44, { fill: '#ffd24a', sw: 0, ls: 4 });
  if (slinger) s += Array.from({ length: 22 }, (_, i) => { const x = 576 + i * 34, y = 424 + Math.sin((((i % 11) + 0.5) / 11) * Math.PI) * 26; return p([[x, y], [x + 30, y], [x + 15, y + 34]], [K.rood, '#f4ead2', K.blauw][i % 3], 4); }).join('');
  // perron
  s += blok(-500, 790, 2920, 24, k.per, 6) + vlak(-500, 814, 2920, 78, k.perS) + Array.from({ length: 40 }, (_, i) => line([[-480 + i * 74, 816], [-480 + i * 74, 890]], 4)).join('');
  const voor = f([[-500, 960], [2420, 952], [2420, 1300], [-500, 1300]], k.gr) + line([[-500, 960], [2420, 952]], 6) + Array.from({ length: 40 }, (_, i) => { const x = -300 + rnd(i * 9) * 2500, y = 985 + rnd(i * 4) * 200; return f([[x, y], [x + 24, y - 10], [x + 44, y + 2], [x + 20, y + 9]], i % 2 ? k.grS : k.perS); }).join('');
  return { achter: s, spoor: spoor(GROND_F.spoor, { bed: k.grS }), voor };
}
// Slagschaduw van een figuur over grond of muur: fig is svg, (x, y) de voeten, lengte 0..2 (1 = even lang als het figuur), scheef in graden. omhoog: true = de schaduw valt van de kijker af (iemand achter de camera)
export const slagschaduw = (fig, { x, y, s = 1, lengte = 0.5, scheef = 40, op = 0.5, omhoog = false, kleur = '#07060c' } = {}) => `<g transform="translate(${x} ${y}) skewX(${omhoog ? -scheef : scheef}) scale(${s} ${(omhoog ? 1 : -1) * s * lengte})" opacity="${op}">${silhouet(fig, kleur)}</g>`;
