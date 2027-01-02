// Short: de schapenpaniek van Oxfordshire (1888). frame(t) geeft het SVG-beeld op tijdstip t (seconden).
import { p, f, line, rect, g, text, kader, silhouet, clamp, lerp, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import { DEFS, kamer, tafel } from '../../../assets/decors.mjs';
import { DEFS_SCHAAP, schaapKop, schaapVoor, schaapOpzij, donkerOgen, stip, boer, boerArm, lantaarn, grappenmaker, kenner, kennerArm, nacht, horde, ochtend, heg, onderHeg, grasVoor, bureau, map, foto, kaartje, GRAAFSCHAP, klok, nachtlampje } from '../../../assets/schapen.mjs';
import { loep } from '../../../assets/personages.mjs';

export const DUUR = 34.25;
// Start van elke stemregel
export const STEM = [0.3, 5.05, 7.1, 11.0, 14.55, 18.45, 19.25, 23.4, 24.5, 28.75, 29.5, 31.6];
export const VLUCHT = 3.62, BLAAT = 6.25, STEMPEL = 22.42, UIT = 28.0, LAMP = 32.3, ZWART = 34.0;
const HEK = 10.95, KAART2 = 12.7, KENNER = 24.38, DOSSIER = 26.25;
export const SCENES = [0, 4.75, 6.95, 14.35, 18.25, 23.2, UIT, DUUR];

const ONDERTITELS = [
  [0.3, 1.9, 'ONE NIGHT IN 1888,'], [1.9, 3.0, 'TENS OF THOUSANDS'], [3.0, 4.3, 'OF SHEEP FLED.'],
  [5.05, 5.58, 'NO WARNING.'], [5.58, 6.2, 'NO MEETING.'],
  [7.1, 8.12, "AROUND EIGHT O'CLOCK,"], [8.12, 9.85, 'IN AND AROUND OXFORDSHIRE,'], [9.85, 10.9, 'THEY JUST WENT.'],
  [11.0, 12.4, 'THEY BURST OUT OF THEIR PENS'], [12.4, 14.25, 'OVER SOME 200 SQUARE MILES.'],
  [14.55, 15.35, 'BY MORNING,'], [15.35, 16.75, 'FARMERS FOUND THEM MILES AWAY,'], [16.75, 18.15, 'PANTING UNDER HEDGES.'],
  [18.45, 19.15, 'PRANKSTERS?'], [19.25, 20.25, 'THE TIMES REPORTED'], [20.25, 21.15, 'THAT A THOUSAND MEN'], [21.15, 22.4, "COULDN'T HAVE PULLED IT OFF."],
  [23.4, 24.35, 'THEN IT HAPPENED AGAIN.'], [24.5, 26.28, 'SO A NATURALIST INVESTIGATED,'], [26.28, 27.5, 'AND NAMED HIS SUSPECT.'],
  [29.5, 31.25, 'JUST A REALLY, REALLY DARK NIGHT.'], [31.6, 32.3, 'SOMEBODY SHOULD HAVE'], [32.3, 33.3, 'LEFT A LIGHT ON.'],
];

const knipper = (t, ...m) => (m.some((x) => t >= x && t < x + 0.12) ? 1 : 0);
const cam = (inner, z, cx = 540, cy = 900, dx = 0, dy = 0, r = 0) => g(g(inner, { x: -cx * z, y: -cy * z, s: z }), { x: cx + dx, y: cy + dy, r });
const schok = (t, t0, a = 30) => (t < t0 || t > t0 + 0.6 ? [0, 0] : [Math.sin((t - t0) * 95) * a * (1 - (t - t0) / 0.6) ** 2, Math.cos((t - t0) * 80) * a * (1 - (t - t0) / 0.6) ** 2]);
const weerlicht = (t, ...m) => Math.max(0, ...m.map((x) => (t < x || t > x + 0.45 ? 0 : (1 - (t - x) / 0.45) * (Math.sin((t - x) * 42) > -0.4 ? 1 : 0.3))));
const titel = (t, a, s, y, size, opt = {}) => (t < a ? '' : text(s, 540, y, size * lerp(1.4, 1, easeOut(prog(t, a, a + 0.16))), { fill: '#ffd24a', sw: size * 0.17, ls: 3, ...opt }));
const stof = (x, y, k, s = 1) => (k <= 0 || k >= 1 ? '' : [0, 1, 2].map((i) => g(f([[-40, 10], [-22, -24], [14, -34], [42, -8], [30, 20], [-16, 26]], '#8fa3bf', 0.5 * (1 - k)), { x: x + (i - 1) * 60 * s, y: y - k * 70 * s - i * 8, s: s * (0.6 + k), r: i * 40 })).join(''));

// Kudde in de kooi: [x, y, schaal]; het hoofdschaap staat apart
const KUDDE = [
  ...[40, 215, 395, 560, 730, 900, 1060].map((x, i) => [x, 1085 + (i % 2) * 14, 0.56]),
  ...[110, 350, 745, 980].map((x, i) => [x, 1235 + (i % 2) * 18, 0.78]),
  ...[150, 935].map((x, i) => [x, 1420 + i * 12, 1.06]),
];
const HELD = [540, 1470, 1.3];
const achterhek = () => [-60, 320, 700, 1080].map((x) => g(horde(390, 170, '#5a4a52', '#31293a'), { x, y: 1010 })).join('');
const voorhek = () => [110, 970].map((x, i) => g(horde(420, 190), { x, y: 1640, r: i ? 2 : -2 })).join('');

// ---------- 1: de kooi, dan de vlucht ----------
function s1(t) {
  const W = 3.24, wakker = prog(t, W, W + 0.07), adem = (i) => Math.sin(t * 2.1 + i * 1.3) * 4;
  let v = '';
  KUDDE.forEach(([x, y, s], i) => {
    const start = VLUCHT + ((i * 37) % 11) * 0.028, a = t - start, r = i % 2 ? 1 : -1;
    if (a > 0) {
      v += stof(x, y, a / 0.6, s);
      v += g(schaapOpzij({ fase: t * 21 + i }), { x: x + r * (500 * a + 2300 * a * a), y: y + Math.sin(i) * 20, s, sx: r });
    } else {
      const spring = Math.sin(prog(t, W + 0.02 + (i % 3) * 0.03, W + 0.32) * Math.PI) * 60;
      v += g(schaapVoor({ kop: { blink: 1 - wakker, wide: wakker, brow: wakker, oor: wakker, look: wakker ? Math.sin(i * 2) * 0.4 : 0 }, ky: wakker ? 0 : adem(i), kr: wakker ? 0 : Math.sin(i * 2.2) * 5 }), { x, y: y - spring * s, s });
    }
  });
  // hoofdschaap: gluurt even met een half oog, slaapt door, schrikt
  const gluur = t > 1.25 && t < 2.05 ? 1 : 0;
  v += g(schaapVoor({ kop: { blink: wakker ? 0 : gluur ? 0.45 : 1, wide: wakker, brow: wakker, oor: wakker, look: gluur ? (t < 1.65 ? -1 : 1) : 0 }, ky: wakker ? 0 : adem(0) }), { x: HELD[0], y: HELD[1] - Math.sin(prog(t, W, W + 0.28) * Math.PI) * 50, s: HELD[2] });
  const z = t < W ? lerp(1.42, 1.56, smooth(prog(t, 0, W))) : lerp(1.56, 1.0, easeOut(prog(t, W, W + 0.24)));
  return cam(nacht({ flits: weerlicht(t, 0.5, 2.45) }) + achterhek() + v + voorhek(), z, 540, 1140, ...schok(t, VLUCHT, 22)) + titel(t, -1, 'CASE FILE: 1888', 330, 128, { fill: '#f4ead2' });
}

// ---------- 2: een getuige ----------
function s2(t) {
  const b = t >= BLAAT && t < BLAAT + 0.5 ? Math.min(1, (t - BLAAT) * 16, (BLAAT + 0.5 - t) * 10) : 0;
  const look = t < 5.62 ? 0 : t < 5.86 ? -1 : t < 6.1 ? 1 : 0;
  const h = schaapVoor({ kop: { wide: 1, brow: 1, oor: b, look, open: b * (0.85 + 0.15 * Math.sin(t * 60)), blink: knipper(t, 4.98, 5.5, 6.1, 6.82) }, kr: b * -4 });
  return cam(nacht() + achterhek() + stof(160, 1380, prog(t, 4.3, 6.4), 1.6) + stof(900, 1330, prog(t, 4.4, 6.6), 1.3) + g(h, { x: HELD[0], y: HELD[1], s: HELD[2] }), 1.75, 540, 1180, 0, -130);
}

// ---------- 3: de kaart, het hek, de kaart ----------
const IN = GRAAFSCHAP.map(([x, y]) => [x, y]);
const binnen = (x, y) => { let c = false; for (let i = 0, j = IN.length - 1; i < IN.length; j = i++) { const [a, b] = IN[i], [d, e] = IN[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
const STIPPEN = [];
for (let i = 0; STIPPEN.length < 38; i++) { const x = (i * 173.3) % 640, y = 40 + ((i * 97.7) % 740); if (binnen(x, y) && !(Math.abs(y - 360) < 62 && x > 260 && x < 490) && !(Math.abs(y - 232) < 46)) STIPPEN.push([x, y, STIPPEN.length]); }
function kaart(t) {
  const ren = Math.max(0, t - 10.05);
  let s = kaartje();
  for (const [x, y, i] of STIPPEN) {
    const k = backOut(prog(t, 8.3 + i * 0.035, 8.45 + i * 0.035));
    if (k <= 0) continue;
    const a = Math.atan2(y - 430, x - 340) + Math.sin(i * 5) * 0.7, d = ren * (34 + (i % 5) * 9) + Math.min(ren, 0.3) * 60, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d + (ren ? Math.sin(t * 26 + i) * 4 : 0);
    if (ren) s += line([[px - Math.cos(a) * Math.min(d, 46), py - Math.sin(a) * Math.min(d, 46)], [px - Math.cos(a) * 20, py - Math.sin(a) * 20]], 5, '#fbf5e2');
    s += stip(px, py, 0.92 * k, (a * 180) / Math.PI);
  }
  return s;
}
function s3(t) {
  if (t >= HEK && t < KAART2) return s3hek(t);
  if (t < HEK) {
    const uur = lerp(6.2, 8, smooth(prog(t, 7.0, 7.85))), weg = smooth(prog(t, 8.1, 8.5)), z = lerp(1, 1.16, smooth(prog(t, 8.1, 10.9)));
    return cam(bureau() + map(540, 1010, 900, 1020, -2) + g(kaart(t), { x: 215, y: 620, r: -2 }), z, 540, 1000, ...schok(t, 10.05, 10)) +
      g(klok(uur, 1.25), { x: 540, y: lerp(420, -400, easeIn(weg)), r: t > 7.85 && t < 8.1 ? Math.sin(t * 70) * 3 : 0 }) + (t < 8.2 ? titel(t, 7.0, 'AROUND 8 P.M.', 740, 110) : '');
  }
  const q = smooth(prog(t, KAART2, 14.35));
  return cam(bureau() + map(540, 1010, 900, 1020, 2) + g(kaart(t), { x: 215, y: 590, r: 2 }), lerp(1.1, 1.2, q), 540, 940) + titel(t, 12.95, '200 SQUARE MILES', 320, 134);
}
function s3hek(t) {
  const B = HEK + 0.22, a = Math.max(0, t - B);
  let v = '';
  // schapen komen op de camera af, de achterste eerst getekend
  const rij = Array.from({ length: 13 }, (_, i) => {
    const q = clamp(0.1 + a * 0.95 - i * 0.085, 0, 1.2), d = q * q;
    return { i, q, s: lerp(0.5, 2.7, d), x: 540 + (((i * 5) % 7) - 3) * lerp(62, 330, d), y: lerp(1120, 2150, d) };
  }).sort((m, n) => m.s - n.s);
  for (const { i, q, s, x, y } of rij) if (q < 1.15) v += g(schaapVoor({ loop: t * 20 + i * 1.7, kop: { wide: 1, brow: 1, oor: 0.5 + 0.5 * Math.sin(t * 20 + i), open: i % 3 === 0 ? 0.6 : 0, look: Math.sin(i * 3) * 0.5 } }), { x, y, s });
  const open = easeOut(prog(t, B, B + 0.3)), duw = t < B ? Math.sin(prog(t, HEK, B) * Math.PI * 3) * 9 : 0;
  const paneel = (s) => g(g(horde(470, 330), { x: s * -235 }), { x: 540 + s * 480, y: 1300 + open * 130 - duw, sx: lerp(1, 0.42, open) , s: 1 + open * 0.35, r: s * (open * 62 + duw * 0.25) });
  const spl = a > 0 && a < 0.8 ? Array.from({ length: 12 }, (_, i) => g(p([[-34, -6], [30, -11], [38, 4], [-28, 9]], i % 2 ? '#8b6549' : '#4a3138', 5), { x: 540 + (i - 5.5) * (26 + a * 260), y: 1130 - a * (700 + (i % 4) * 160) + 1900 * a * a, r: a * 700 + i * 50 })).join('') : '';
  return cam(nacht({ flits: weerlicht(t, HEK + 0.1) }) + [-60, 1140].map((x) => g(horde(390, 170, '#5a4a52', '#31293a'), { x, y: 1120 })).join('') + v + paneel(-1) + paneel(1) + spl, lerp(1.02, 1.12, prog(t, HEK, KAART2)), 540, 1100, ...schok(t, B, 34));
}

// ---------- 4: koude ochtend ----------
function s4(t) {
  const k = smooth(prog(t, 15.5, 17.0)), z = Math.sin(t * 2.2) * 5;
  const hx = lerp(560, 690, smooth(prog(t, 14.5, 15.5))), hy = 880 + Math.sin(t * 1.6) * 6;
  const hijg = (i) => 0.5 + 0.5 * Math.sin(t * 13 + i * 1.9);
  const kop = (x, y, i, s) => {
    const h = hijg(i);
    const damp = (((t * 1.5 + i * 0.37) % 1) + 1) % 1;
    return g(schaapVoor({ kop: { wide: 0.25, brow: 1, open: 0.3 + h * 0.5, tong: 0.3 + h * 0.7, look: t < 15.9 ? 0 : i === 0 ? 1 : i === 2 ? -1 : 0, lookY: -0.6, blink: knipper(t, 15.1 + i * 0.5, 16.9 + i * 0.3) }, ky: h * 7 }), { x, y: y + 250, s }) +
      g(f([[-30, 8], [-12, -18], [20, -20], [38, 2], [14, 20]], '#e6f0f0', 0.5 * (1 - damp)), { x: x + 50 + damp * 46, y: y + 122 - damp * 40, s: 0.5 + damp });
  };
  const gloed = f([[hx - 90, 960], [hx + 90, 960], [hx + 430, 1420], [hx - 430, 1420]], '#ffd873', 0.3);
  return cam(ochtend(t * 2) + g(boer({ look: 0.7, lookY: lerp(0, 1, prog(t, 15.2, 15.4)), ky: lerp(0, 14, smooth(prog(t, 15.0, 15.5))), kr: lerp(0, 7, smooth(prog(t, 15.0, 15.5))), blink: knipper(t, 14.9, 16.1), op: smooth(prog(t, 15.7, 15.9)) }), { x: 380, y: 640, s: 1.02 }) +
    onderHeg() + gloed + kop(215, 1235, 0, 0.94) + kop(860, 1230, 2, 0.94) + kop(535, 1262, 1, 1.05) + heg() + grasVoor() + boerArm(590, 720, hx, hy) + g(lantaarn(z), { x: hx, y: hy + 4 }), lerp(1.02, 1.22, k), 540, 1000, 0, lerp(25, -130, k));
}

// ---------- 5: de verdachte ----------
function s5(t) {
  const D = 20.3, sla = t < 19.2 || t > 21.3 ? 0 : Math.abs(Math.sin((t - 19.2) * 6.5)) ** 3, schrik = t > STEMPEL ? 1 : 0;
  let m = '';
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
    const k = backOut(prog(t, D + (3 - r) * 0.07 + (i % 3) * 0.03, D + 0.25 + (3 - r) * 0.07 + (i % 3) * 0.03));
    if (k > 0) m += g(f([[-46, 400], [-46, 30], [-18, 8], [-24, -14], [-26, -52], [-40, -54], [-22, -66], [-18, -86], [18, -86], [22, -66], [40, -54], [26, -52], [24, -14], [18, 8], [46, 30], [46, 400]], ['#1b3040', '#264255', '#33566a', '#456d80'][3 - r]), { x: -310 + i * 76 + (r % 2) * 36, y: lerp(260, -215 + r * 62, k) });
  }
  const lijnen = [-300, -220, -140, -60, 20, 100, 180].map((y, i) => rect(-290, y, 580, 5, '#4f7d8c')).join('');
  const in2 = rect(-300, -360, 600, 620, '#8fb5b5') + f([[60, -360], [300, -360], [300, 260], [180, 260]], '#6d9499') + lijnen + m + g(grappenmaker({ sla, look: t < 19.2 ? 0 : schrik ? 0 : Math.sin(t * 3) * 0.7, blink: knipper(t, 18.9, 20.2, 21.6), kr: schrik ? 0 : Math.sin(t * 5) * 3, schrik }), { x: 0, y: 30, s: 0.92 });
  const k = prog(t, STEMPEL - 0.1, STEMPEL), dicht = easeOut(prog(t, STEMPEL - 0.12, STEMPEL + 0.06));
  const stempel = k <= 0 ? '' : g(`<polygon points="-310,-98 310,-98 310,98 -310,98" fill="#f2ead4" fill-opacity="0.86" stroke="#c0202e" stroke-width="20"/>` + text('CLEARED', 0, 58, 158, { fill: '#c0202e', stroke: '#c0202e', sw: 2, ls: 8 }), { x: 540, y: 850, r: -13, s: lerp(2.6, 1, easeIn(k)), op: lerp(0.2, 1, k) });
  const inn = backOut(prog(t, 18.2, 18.5));
  return cam(bureau() + map(560, 960, 880, 1080, 3) + foto(in2, t < D ? 'PRANKSTERS?' : '1,000 PRANKSTERS?', { x: 530, y: lerp(1500, 900, inn), r: lerp(14, -3, inn), s: 1.15 }) + stempel, lerp(1, 1.04, prog(t, 18.25, STEMPEL)) + dicht * 0.12, 540, 900, ...schok(t, STEMPEL, 30));
}

// ---------- 6: het gebeurt opnieuw, en het onderzoek ----------
function s6(t) {
  if (t < KENNER) {
    const a = t - 23.2, rij = (n, y, s, v, o, kl) => Array.from({ length: n }, (_, i) => {
      const x = -260 - i * 330 * s + v * a + o, h = schaapOpzij({ fase: t * 20 + i * 1.6, wide: 1 });
      return x < -400 || x > 1500 ? '' : stof(x - 190 * s, y, ((t * 2.4 + i * 0.3) % 1), s * 0.8) + g(kl ? silhouet(h, kl) : h, { x, y: y + Math.sin(i * 2) * 12, s });
    }).join('');
    return cam(nacht({ dx: -a * 260, flits: weerlicht(t, 23.35) }) + rij(14, 1090, 0.5, 1700, 900, '#33476b') + rij(10, 1270, 0.86, 2100, 900) + rij(8, 1480, 1.3, 2700, 700), 1.06, 540, 1100, Math.sin(t * 40) * 4, Math.sin(t * 52) * 5);
  }
  if (t < DOSSIER) {
    const b = smooth(prog(t, 25.0, 25.55)), hx = lerp(820, 648, b), hy = lerp(1130, 872, b);
    return cam(kamer() + g(kenner({ look: lerp(-0.3, 0, b), lookY: 0.9, kr: lerp(0, 5, b), ky: lerp(0, 40, b), blink: knipper(t, 24.7, 25.1) }), { x: 540, y: 920, s: 1.25 }) + tafel() +
      p([[170, 1400], [250, 1322], [800, 1322], [880, 1400]], '#b98a4a', 7) + p([[220, 1388], [284, 1332], [766, 1332], [830, 1388]], '#eadfc0', 5) + [1348, 1362, 1376].map((y, i) => line([[300 - i * 16, y], [600 + i * 10, y]], 5, '#85714b')).join('') +
      kennerArm(330, 1010, 300, 1330, 1) + kennerArm(755, 1010, hx + 10, hy + 150, -1) + g(loep({ look: Math.sin(t * 5) * 0.5, blink: knipper(t, 25.8) }), { x: hx, y: hy + 130, s: 1.1, r: lerp(28, 0, b) }),
    lerp(1.0, 1.16, smooth(prog(t, KENNER, DOSSIER))), 540, 940);
  }
  // dossier van bovenaf: een volledig zwarte foto
  const k = smooth(prog(t, DOSSIER, 27.05)), lx = lerp(990, 735, k) + Math.sin(t * 3) * 14, ly = lerp(1330, 950, k) + Math.cos(t * 2.3) * 12;
  const leeg = rect(-300, -360, 600, 620, '#050409') + f([[-290, -350], [-120, -350], [-290, -80]], '#2c2840', 0.7);
  const ring = Array.from({ length: 12 }, (_, i) => [Math.cos(i * 0.5236) * 150, Math.sin(i * 0.5236) * 150]);
  const glas = g(p([[-20, 150], [20, 150], [26, 460], [-26, 460]], '#8a5530', 7) + f(ring, '#3b3658', 0.55) + f([[-120, -40], [-50, -128], [-16, -138], [-104, 20]], '#ffffff', 0.35) + p(ring, 'none', 34) + `<polygon points="${ring.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#d8a83a" stroke-width="18"/>`, { x: lx, y: ly, r: -28 });
  return cam(bureau() + map(540, 960, 900, 1120, -3) + foto(leeg, 'PRIME SUSPECT', { x: 530, y: 900, r: 3, s: 1.15 }) + glas, lerp(1.0, 1.16, smooth(prog(t, DOSSIER, UIT))), 530, 830, 0, lerp(-170, 0, easeOut(prog(t, DOSSIER, DOSSIER + 0.5))));
}

// ---------- 7: het donker ----------
function s7(t) {
  if (t >= ZWART) return rect(0, 0, 1080, 1920, '#000000');
  const X = 470, Y = 1390, S = 1.5, oog = [X, Y + (-268 * S) + -34 * 1.06 * S];
  if (t < LAMP) {
    let v = '';
    [[150, 1130, 0.5], [880, 1090, 0.55], [300, 1290, 0.7], [800, 1310, 0.75], [640, 1130, 0.45], [960, 1230, 0.6], [110, 1265, 0.6]].forEach(([x, y, s], i) => { if (t > 28.2 + i * 0.07) v += donkerOgen(x, y, s, { blink: knipper(t, 28.6 + i * 0.23, 29.9 + ((i * 0.31) % 1), 31.0 + ((i * 0.43) % 1)), look: Math.sin(i * 2 + Math.floor(t * 1.4)) }); });
    const held = donkerOgen(oog[0], oog[1], S * 1.06, { wide: 1, blink: knipper(t, 28.5, 29.35, 30.9, 31.45), look: t > 30.0 && t < 30.4 ? -1 : t >= 30.4 && t < 30.8 ? 1 : 0 });
    return rect(0, 0, 1080, 1920, '#000000') + cam(v + held, lerp(1, 1.06, prog(t, UIT, LAMP)), 540, 900) + (t < 31.45 ? titel(t, STEM[9], 'THE DARK', 560, 240, { fill: '#f4ead2', ls: 6 }) : '');
  }
  const a = t - LAMP, rust = smooth(prog(t, LAMP + 0.35, LAMP + 0.7)), lx = 850, ly = 1420;
  const achter = [[130, 1240, 0.72], [820, 1180, 0.62], [330, 1160, 0.55]].map(([x, y, s], i) => g(schaapVoor({ kop: { look: 0.8, blink: knipper(t, LAMP + 0.3 + i * 0.2), brow: 1 - rust, blij: rust }, k: { w: '#6f5f6c', ws: '#3b3350', s: '#2c2640', ss: '#1a1629', oor: '#4a3244' } }), { x, y, s })).join('');
  const straal = [420, 640, 900].map((r, i) => f(Array.from({ length: 14 }, (_, q) => [lx + Math.cos(q * 0.4488) * r * (1 + 0.01 * Math.sin(t * 9 + i)), ly - 140 + Math.sin(q * 0.4488) * r]), '#ffb84a', 0.1)).join('');
  return cam(rect(-300, -300, 1700, 2600, '#0a0812') + straal + f([[-300, 1380], [1400, 1360], [1400, 2300], [-300, 2300]], '#2a1c28') + achter +
    g(schaapVoor({ kop: { wide: lerp(0.9, 0, rust), brow: 1, oor: -0.3 * rust, blij: rust, look: a < 0.12 ? 0 : a < 0.95 ? 1 : 0, blink: a > 0.95 ? 0.3 : knipper(t, LAMP + 0.5) }, ky: rust * 10 + Math.sin(prog(t, LAMP + 0.35, LAMP + 0.95) * Math.PI) * -14, k: { w: '#ffe2ae', ws: '#a0637a', s: '#54405c', ss: '#2a1e38', oor: '#a8646a' } }), { x: X, y: Y, s: S }) +
    g(nachtlampje(1), { x: lx, y: ly, s: 1.15 }), lerp(1.06, 1.1, prog(t, LAMP, ZWART)), 540, 900);
}

export function frame(t) {
  const s = [s1, s2, s3, s4, s5, s6, s7][clamp(SCENES.findLastIndex((x) => t >= x), 0, 6)];
  const c = ONDERTITELS.find(([a, b]) => t >= a && t < b);
  const pop = c ? lerp(0.9, 1, easeOut(prog(t, c[0], c[0] + 0.1))) : 1, gr = c ? Math.min(78, 1900 / c[2].length) : 78;
  return kader(s(t) + (t < UIT ? rect(0, 0, 1080, 1920, 'url(#vignet)') : '') + (c ? text(c[2], 500, 1530, gr * pop, { sw: 20, ls: 1 }) : ''), DEFS + DEFS_SCHAAP);
}
