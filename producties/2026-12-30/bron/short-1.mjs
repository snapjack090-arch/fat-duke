// Short 1: de Kentucky meat shower. frame(t) geeft het SVG-beeld op tijdstip t (seconden).
import { p, f, line, ell, rect, g, text, silhouet, clamp, lerp, mix, prog, smooth, easeIn, easeOut, backOut, INK } from '../../../assets/teken.mjs';
import { vlees, crouch, proeverHoofd, proeverLijf, proeverArm, vork, vuist, gierVliegt, gierZit } from '../../../assets/personages.mjs';
import { DEFS, lucht, zon, erf, ketel, kamer, tafel, bord } from '../../../assets/decors.mjs';

export const DUUR = 23.4;
export const SCENES = [0, 3.4, 6.9, 9.4, 15.9, 19.7, DUUR];
// Start van elke stemregel
export const STEM = [0.25, 3.65, 7.15, 9.65, 11.75, 13.1, 14.5, 16.2, 17.35, 20.1];
export const ZWART = 22.85;

const ONDERTITELS = [
  [0.25, 1.75, 'ON A CLEAR DAY'], [1.75, 2.1, 'IN 1876,'], [2.1, 3.35, 'IT RAINED MEAT.'],
  [3.65, 5.05, 'MRS. CROUCH WAS ON HER'], [5.05, 5.5, 'KENTUCKY FARM,'], [5.5, 6.85, 'MAKING SOAP.'],
  [7.15, 8.0, 'CHUNKS CAME DOWN'], [8.0, 9.35, 'FOR SEVERAL MINUTES.'],
  [9.65, 10.3, 'SO TWO MEN DID'], [10.3, 11.6, 'THE SCIENTIFIC THING.'], [11.75, 12.9, 'THEY TASTED IT.'],
  [13.1, 14.3, 'THEIR VERDICT: MUTTON.'], [14.5, 15.85, 'OR MAYBE VENISON.'],
  [16.2, 17.2, 'THE LEADING THEORY?'], [17.35, 17.85, 'VULTURES,'], [17.85, 18.4, 'FLYING OVER,'], [18.4, 19.6, 'THROWING UP.'],
  [20.1, 20.75, "IF THAT'S RIGHT,"], [20.75, 21.6, "THOSE MEN WEREN'T"], [21.6, 22.8, 'THE FIRST TO TASTE IT.'],
];

const knipper = (t, ...m) => (m.some((x) => t >= x && t < x + 0.12) ? 1 : 0);
const cam = (inner, z, cx = 540, cy = 900, dx = 0, dy = 0) => g(inner, { x: cx - cx * z + dx, y: cy - cy * z + dy, s: z });
const schok = (t, t0, a = 30) => (t < t0 || t > t0 + 0.6 ? [0, 0] : [Math.sin((t - t0) * 95) * a * (1 - (t - t0) / 0.6) ** 2, Math.cos((t - t0) * 80) * a * (1 - (t - t0) / 0.6) ** 2]);

// ---------- 1: heldere lucht, vlees slaat in ----------
function s1(t) {
  const K = 2.6;
  const k = prog(t, 1.15, K), e = easeIn(k);
  let v = '';
  if (t < K && k > 0) {
    const x = lerp(330, 520, e), y = lerp(440, 1290, e), s = lerp(0.07, 4.4, e);
    for (const q of [-46, 0, 46]) v += line([[x + q * s * 0.7, y - 60 * s], [x + q * s * 0.6 + 30 * e, y - (90 + 120 * k) * s]], 3 + 7 * e, '#f4ead2');
    v += g(vlees(0, 6), { x, y, s, r: t * 260 });
  } else if (t >= K) {
    const a = t - K, sq = Math.exp(-a * 9) * Math.cos(a * 34) * 0.32;
    for (let i = 0; i < 12; i++) {
      const h = Math.PI * (1.04 + i * 0.084), sp = 760 + ((i * 137) % 420);
      const x = 520 + Math.cos(h) * sp * a * 1.2, y = 1400 + Math.sin(h) * sp * a * 1.7 + 2300 * a * a;
      v += g(p([[-16, 0], [0, -20], [18, -4], [6, 18]], i % 3 ? '#b3263a' : '#6d1024', 5), { x, y, r: i * 50 + a * 500, s: 1.3 });
    }
    v += f([[60, 1492], [240, 1452], [800, 1450], [1010, 1496], [820, 1540], [220, 1542]], INK, 0.6);
    v += g(vlees(0, 5), { x: 520, y: 1330 + sq * 90, s: 4.4, sx: 1 + sq, sy: 1 - sq, r: 8 });
  }
  const [dx, dy] = schok(t, K, 38);
  const flits = t >= K && t < K + 0.09 ? rect(-300, -300, 1700, 2600, '#fff3d6', 0.75) : '';
  return cam(lucht('dag') + zon(790, 560, 130, '#fff0b8', '#ffd98a', t * 2) + erf() + v, 1.03 + t * 0.012, 540, 1100, dx, dy) + flits +
    text('KENTUCKY, 1876', 540, 330, 118, { op: smooth(prog(t, 0.05, 0.3)), ls: 4 });
}

// ---------- 2: Mrs. Crouch roert zeep ----------
function s2(t) {
  const P = 5.95, kx = 745, ky = 1590, rim = ky - 328;
  const stil = smooth(prog(t, P - 0.02, P + 0.14));
  const a = Math.min(t, P) * 4.1;
  const tip = [kx + 88 * Math.cos(a), rim + 16 * Math.sin(a)];
  const gr = [kx - 150 + 46 * Math.cos(a), rim - 270 + 12 * Math.sin(a)];
  const S = 1.22, X = 300, Y = 1600;
  const loc = (q) => [(q[0] - X) / S, (q[1] - Y) / S];
  const dir = [(gr[0] - tip[0]) / 290, (gr[1] - tip[1]) / 290];
  const hoog = [gr[0] + dir[0] * 92, gr[1] + dir[1] * 92];
  const c = crouch({ hand1: loc(gr), hand2: loc(hoog), hoofd: lerp(12 + 2 * Math.sin(a), -14, smooth(prog(t, P + 0.25, P + 0.55))), blink: knipper(t, 4.5, P + 0.2), wide: stil, look: 2 });
  const stok = p([[tip[0] - 9, tip[1]], [tip[0] + 9, tip[1]], [hoog[0] + dir[0] * 90 + 8, hoog[1] + dir[1] * 90], [hoog[0] + dir[0] * 90 - 8, hoog[1] + dir[1] * 90]], '#a5713f', 6);
  let v = '';
  const k = prog(t, P - 0.42, P);
  if (k > 0 && t < P) v += g(vlees(1), { x: 800, y: lerp(-150, rim, k * k), s: 1.15, r: t * 420 });
  if (t >= P) {
    const b = t - P;
    for (let i = 0; i < 9; i++) {
      const h = Math.PI * (1.12 + i * 0.095);
      const y = rim + Math.sin(h) * 820 * b + 2000 * b * b;
      if (y < rim + 40) v += g(p([[-12, 0], [0, -22], [12, 0], [0, 14]], '#fbf3d0', 4), { x: 800 + Math.cos(h) * 420 * b, y, s: 1.2 });
    }
    v += g(vlees(1), { x: 800, y: rim - 12 + Math.sin(b * 7) * 5, s: 0.85, r: 20 });
  }
  let damp = '';
  for (let i = 0; i < 4; i++) {
    const q = (t * 0.32 + i * 0.25) % 1, y = rim - 30 - q * 640, w = 26 + q * 60, x = kx - 60 + i * 42 + Math.sin(q * 5 + i) * 40;
    damp += f([[x, y - w * 1.4], [x + w, y], [x + w * 0.3, y + w * 1.5], [x - w, y + w * 0.3]], '#f4ead2', 0.16 * (1 - q));
  }
  return cam(lucht('dag') + zon(700, 470, 120, '#fff0b8', '#ffd98a', t * 2) + erf() + f([[60, 1610], [980, 1600], [900, 1650], [120, 1660]], INK, 0.55) +
    g(c.achter, { x: X, y: Y, s: S }) + ketel(kx, ky, t) + stok + v + g(c.voor, { x: X, y: Y, s: S }) + damp,
    lerp(1.0, 1.1, smooth(prog(t, 3.4, 6.9))), 440, 900, ...schok(t, P, 12));
}

// ---------- 3: silhouet in de vleesregen ----------
const DRUPPELS = Array.from({ length: 30 }, (_, i) => ({ x: (i * 397) % 1240 - 80, f: (i * 0.618) % 1, s: 0.45 + ((i * 7) % 10) / 8, v: 0.75 + ((i * 3) % 7) / 12, i }));
function s3(t) {
  const regen = (voor) => DRUPPELS.filter((d) => (d.s > 1.3) === voor).map((d) => {
    const q = (d.f + (t - 6.9) * d.v) % 1, y = -200 + q * (voor ? 2300 : 1780);
    return line([[d.x, y - 70 * d.s], [d.x, y - 190 * d.s]], 4 * d.s, voor ? '#0c0206' : '#ffb067') + g(voor ? silhouet(vlees(d.i), '#0c0206') : vlees(d.i), { x: d.x, y, s: d.s, r: d.i * 60 + t * 200 * (d.i % 2 ? 1 : -1) });
  }).join('');
  const c = crouch({ hand1: [150, -400], hand2: [168, -440], hoofd: lerp(4, -38, smooth(prog(t, 7.25, 8.1))) });
  const fig = c.achter + c.voor;
  const S = 1.18;
  return cam(lucht('rood') + zon(540, 830, 330, '#ffd27a', '#ff7a3c', t * 4) + erf(true) + regen(false) +
    g(silhouet(fig, '#ffb067'), { x: 491, y: 1606, s: S }) + g(silhouet(fig, '#12030a'), { x: 500, y: 1610, s: S }) + regen(true),
    1.12, 540, 1000, 0, lerp(-60, 60, smooth(prog(t, 6.9, 9.4))));
}

// ---------- 4: de proevers ----------
function proever(t, o) {
  const { hand, tip, metVlees, kop = {}, kr = 0, ky = 0 } = o;
  const r = (Math.atan2(tip[1] - hand[1], tip[0] - hand[0]) * 180) / Math.PI;
  return {
    achter: proeverLijf() + proeverArm(905, 1085, 850, 1345, -1, true) + g(proeverHoofd(kop), { x: 540, y: 872 + ky, r: kr }),
    voor: vuist(845, 1350, 0, 1.1) + proeverArm(178, 1085, hand[0], hand[1], 1) + vork(hand[0], hand[1], tip[0], tip[1], metVlees) + vuist(hand[0], hand[1], r + 20, 1.1),
  };
}
function s4(t) {
  const PL = [[330, 1160], [500, 1345]], OP = [[330, 1010], [520, 805]], RUST = [[300, 1230], [430, 1090]];
  const heen = smooth(prog(t, 9.7, 10.25)), op = smooth(prog(t, 11.35, 11.95)), weg = smooth(prog(t, 12.2, 12.6));
  let hand = mix(mix([230, 1240], PL[0], heen), OP[0], op), tip = mix(mix([330, 1080], PL[1], heen), OP[1], op);
  hand = mix(hand, RUST[0], weg); tip = mix(tip, RUST[1], weg);
  const kauw = t > 12.3 && t < 15.6 ? Math.abs(Math.sin((t - 12.3) * 7.2)) * 0.32 : 0;
  const hap = t > 11.75 && t < 12.12 ? 1 : 0;
  const denk = smooth(prog(t, 12.8, 13.1)) * (1 - smooth(prog(t, 14.45, 14.6)));
  const P = proever(t, {
    hand, tip, metVlees: t > 10.25 && t < 12.1,
    kop: { kaak: hap || kauw, bol: kauw * 2, knijp: denk, look: t < 11.4 ? 0 : lerp(0, t > 14.5 ? 0.9 : -0.7, smooth(prog(t, 12.9, 13.1))), lookY: 0, brow: denk, blink: knipper(t, 9.95, 12.35, 14.45) },
    ky: Math.sin(t * 2.4) * 3 + kauw * 6, kr: denk * -3 + smooth(prog(t, 14.5, 14.7)) * 4,
  });
  // tweede man: alleen een hand met vork
  const k2 = backOut(prog(t, 14.45, 14.72));
  const tw = t > 14.45 ? g(p([[60, -64], [560, -110], [560, 90], [60, 52]], '#6b7f56', 7) + f([[60, 6], [560, -6], [560, 88], [60, 50]], '#3c4a30') + p([[36, -52], [84, -62], [84, 52], [36, 44]], '#e6d6b0', 5) + vork(0, 0, -150, 116) + vuist(0, 0, 200, 1.05), { x: lerp(1300, 775, k2), y: 1215 }) : '';
  const z1 = t < 11.35 ? lerp(1.06, 1.1, prog(t, 9.4, 11.35)) : t < 14.45 ? lerp(1.3, 1.36, prog(t, 11.35, 14.45)) : 1.1;
  const cy = t < 11.35 || t >= 14.45 ? 1200 : 760;
  const dy = t < 11.35 || t >= 14.45 ? 50 : 150;
  const lab = (s, a, r) => t >= a ? text(s, 540, 300, 160 * lerp(1.7, 1, easeOut(prog(t, a, a + 0.14))), { fill: '#ffd24a', r, sw: 26 }) : '';
  return cam(kamer() + P.achter + tafel() + bord(560, 1370) + g(vlees(2), { x: 610, y: 1346, s: 1.05 }) + (t < 10.25 ? g(vlees(1), { x: 505, y: 1346, s: 0.95 }) : '') + P.voor + tw, z1, 540, cy, 0, dy) +
    (t < 14.45 ? lab('MUTTON?', 13.55, -4) : lab('VENISON?', 14.85, 3));
}

// ---------- 5: de gieren ----------
function s5(t) {
  const V = 17.3, U = 18.42;
  const k = backOut(prog(t, V, V + 0.3)), uit = prog(t, U, U + 0.12);
  const slag = Math.sin(t * 7.5) * 0.85;
  const zak = smooth(prog(t, 18.75, 19.7)) * -520;
  let s = lucht('hoog') + zon(560, 760, 250, '#ffe2a0', '#ffb35c', t * 5);
  [[180, 520, 0.24], [900, 430, 0.2], [930, 1080, 0.3], [140, 1150, 0.27], [700, 250, 0.16]].forEach(([x, y, q], i) => {
    const b = smooth(prog(t, V + 0.1 + i * 0.05, V + 0.4 + i * 0.05));
    if (b > 0) s += g(silhouet(gierVliegt({ slag: Math.sin(t * 7 + i * 1.7) * 0.9 }), '#0a0a16'), { x: x + (t - V) * 26, y, s: q * b });
  });
  if (t < V) {
    const q = prog(t, 15.95, V);
    s += g(silhouet(gierVliegt({ slag: Math.sin(t * 5) * 0.5 }), '#05060d'), { x: lerp(-900, 1500, smooth(q)), y: lerp(1150, 700, q), s: 2.3, r: -14, op: 0.88 });
  } else {
    const spuug = t > U;
    const kop = lerp(0, 34, smooth(prog(t, U - 0.22, U))) + (spuug ? Math.sin(t * 40) * 2.5 : 0);
    const S = 0.86 * k, bx = 520, by = 830 + Math.sin(t * 7.5 + 1.2) * 16;
    s += g(gierVliegt({ slag, open: uit, kop }), { x: bx, y: by, s: S });
    if (spuug) for (let i = 0; i < 16; i++) {
      const a = t - U - i * 0.06;
      if (a > 0) s += g(vlees(i), { x: bx + 214 * S + a * (60 + ((i * 53) % 130)), y: by - 22 + 260 * a + 900 * a * a, s: 0.7 + ((i * 7) % 5) * 0.14, r: a * 400 + i * 70 });
    }
  }
  return g(s, { y: zak }) + rect(0, 1920, 1080, 1, INK) + text('LEADING THEORY', 540, 330, 132, { fill: '#ffd24a', op: smooth(prog(t, 15.95, 16.15)), ls: 3 });
}

// ---------- 6: de proever begrijpt het ----------
function s6(t) {
  if (t >= ZWART) return rect(0, 0, 1080, 1920, '#000000');
  const bes = smooth(prog(t, 20.75, 20.95));
  const kauw = t < 20.7 ? Math.abs(Math.sin((t - 19.7) * 7.2)) * 0.3 : 0;
  const P = proever(t, {
    hand: [330, 1060], tip: [500, 885], metVlees: true,
    kop: { kaak: kauw, bol: kauw * 2, wide: bes, look: t < 20.75 ? -0.6 : t < 21.35 ? lerp(-0.6, 0.95, bes) : lerp(0.95, 0, smooth(prog(t, 21.75, 21.9))), blink: knipper(t, 20.72, 21.7) },
    ky: kauw * 6,
  });
  const kn = Math.sin(prog(t, 21.15, 21.65) * Math.PI) * 26;
  return cam(kamer() + g(P.achter, { x: -120 }) + tafel() + g(bord(470, 1372) + g(vlees(2), { x: 520, y: 1346 }), { x: -60 }) + g(P.voor, { x: -120 }) +
    g(gierZit({ knik: kn, look: t > 21.7 ? -0.6 : 0.3, blink: knipper(t, 20.4, 21.35) }), { x: 850, y: 1378, s: 1.12 }),
    lerp(1.02, 1.12, prog(t, 19.7, ZWART)), 540, 900);
}

export function frame(t) {
  const s = [s1, s2, s3, s4, s5, s6][clamp(SCENES.findLastIndex((x) => t >= x), 0, 5)];
  const c = t < ZWART ? ONDERTITELS.find(([a, b]) => t >= a && t < b) : null;
  const pop = c ? lerp(0.9, 1, easeOut(prog(t, c[0], c[0] + 0.1))) : 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${DEFS}</defs>${s(t)}` +
    rect(0, 0, 1080, 1920, 'url(#vignet)') + (c ? text(c[2], 500, 1520, 78 * pop, { sw: 16, ls: 1 }) : '') + '</svg>';
}
