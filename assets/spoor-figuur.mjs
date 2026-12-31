// Gewrichten, handen en gezichtsdelen voor de video over de spoorwegoorlog van 1869 (techniek overgenomen uit vrain-personages.mjs).
// Oorsprong van elk figuur: op de grond, midden tussen de voeten; omhoog is negatief. l en r zijn de plek van de greep van de hand (l = links in beeld).
import { p, f, o, line, ell, g, lerp, clamp, smooth, INK } from './teken.mjs';

// ---------- Gewrichten ----------
export const quad = (ax, ay, w1, bx, by, w2) => {
  const L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
  return { q: [[ax + nx * w1, ay + ny * w1], [bx + nx * w2, by + ny * w2], [bx - nx * w2, by - ny * w2], [ax - nx * w1, ay - ny * w1]], nx, ny };
};
// Schaduw aan de kant die van het licht (linksboven) af ligt; loopt vloeiend mee met de draaiing
export const schaduw = (ax, ay, w1, bx, by, w2, c, spits = false) => {
  const { nx, ny } = quad(ax, ay, w1, bx, by, w2), k = nx * 0.75 + ny * 0.66, s = Math.sign(k) || 1, d = 1 - 1.05 * Math.sqrt(Math.abs(k));
  const P = (x, y, w) => [x + nx * w * s, y + ny * w * s];
  return f([P(ax, ay, w1), P(bx, by, w2), P(bx, by, w2 * d), P(ax, ay, w1 * (spits ? 1 : d))], c);
};
// Twee aaneengesloten delen met één doorlopende contour. open: bovenkant loopt over in het lijf
export function ledemaat([ax, ay], w1, [bx, by], w2, [cx, cy], w3, c, cs, { open = true, sw = 6, c2 = c, cs2 = cs, w2b = w2 } = {}) {
  const A = quad(ax, ay, w1, bx, by, w2).q, B = quad(bx, by, w2b, cx, cy, w3).q, R = Math.max(w2, w2b);
  return (open ? line([A[0], A[1]], sw) + line([A[3], A[2]], sw) : p(A, INK, sw)) + ell(bx, by, w2 + sw / 2, w2 + sw / 2, INK) + p(B, INK, sw) +
    f(B, c2) + ell(bx, by, w2, w2, c) + f(A, c) + (open ? ell(ax, ay, w1, w1, c) : '') +
    schaduw(ax, ay, w1, bx, by, w2, cs, open) + schaduw(bx, by, R * 0.98, cx, cy, w3, cs2);
}
// Strepen dwars over een ledemaat (windsels)
const strepen = (ax, ay, w1, bx, by, w2, n, c, sw = 4) => Array.from({ length: n }, (_, i) => {
  const k = (i + 0.6) / n, { nx, ny } = quad(ax, ay, w1, bx, by, w2), w = lerp(w1, w2, k), x = lerp(ax, bx, k), y = lerp(ay, by, k), ux = ny, uy = -nx, z = (i % 2 ? 1 : -1) * 8;
  return line([[x + nx * w + ux * z, y + ny * w + uy * z], [x - nx * w - ux * z, y - ny * w - uy * z]], sw, c);
}).join('');

export const GREEP = 34;
const vinger = (x, y, l, r, w = 9) => { const c = Math.cos((r * Math.PI) / 180), s = Math.sin((r * Math.PI) / 180); return [[x - s * w, y + c * w], [x + c * l - s * w * 0.8, y + s * l + c * w * 0.8], [x + c * (l + 7), y + s * (l + 7)], [x + c * l + s * w * 0.8, y + s * l - c * w * 0.8], [x + s * w, y - c * w]]; };
// Hand langs +x; de pols zit op 0, de greep op (34, 0); duim aan de kant van -y
// soort: rust, greep, wijs, open, schrijf, plat
export function hand(soort, c, cs, donkerBoven, vast = '', { vlek = false, sw = 5 } = {}) {
  const vormen = {
    rust: [[-6, -15], [16, -23], [40, -21], [60, -8], [64, 6], [46, 18], [12, 19], [-6, 15]],
    greep: [[-6, -16], [12, -27], [44, -28], [56, -16], [56, 14], [44, 26], [12, 24], [-6, 15]],
    wijs: [[-6, -16], [12, -27], [40, -28], [50, -20], [50, 14], [40, 25], [12, 23], [-6, 15]],
    schrijf: [[-6, -16], [14, -26], [42, -20], [62, -2], [58, 10], [34, 20], [10, 20], [-6, 15]],
    plat: [[-6, -13], [26, -16], [62, -10], [74, 2], [64, 10], [8, 13], [-6, 13]],
    open: [[-6, -15], [14, -24], [42, -24], [48, -8], [46, 16], [30, 24], [8, 20], [-6, 14]],
  };
  const v = vormen[soort] ?? vormen.rust, zij = donkerBoven ? -1 : 1;
  const sch = f(donkerBoven ? v.map(([x, y]) => [x, Math.min(y, -3)]) : v.map(([x, y]) => [x, Math.max(y, 4)]), cs);
  const spat = vlek ? f([[38, -14], [54, -10], [56, 2], [44, 4]], '#1d2350') + f([[14, 6], [24, 4], [26, 12], [16, 14]], '#1d2350') : '';
  if (soort === 'open') {
    const vs = [vinger(40, -18, 34, -22), vinger(44, -6, 40, -6), vinger(44, 7, 36, 9), vinger(36, 17, 28, 27), vinger(14, -18, 32, -66, 10)];
    return vast + vs.map((q) => p(q, INK, sw)).join('') + p(v, INK, sw) + vs.map((q, i) => f(q, zij > 0 ? (i === 2 || i === 3 ? cs : c) : i < 2 || i === 4 ? cs : c)).join('') + f(v, c) + sch + (vlek ? f([[66, -9], [82, -11], [84, -5], [70, -3]], '#1d2350') + f([[60, 6], [74, 8], [72, 14], [60, 12]], '#1d2350') : '');
  }
  let s = f(v, c) + sch + o(v, sw), duim = '', vingers = '';
  if (soort === 'rust') { duim = p([[8, -17], [24, -34], [40, -32], [38, -20], [24, -8]], donkerBoven ? cs : c, 4); vingers = line([[42, -3], [61, 0]], 4) + line([[38, 8], [54, 11]], 4); }
  if (soort === 'plat') vingers = line([[42, -4], [70, 0]], 3.5) + line([[38, 4], [64, 6]], 3.5);
  if (soort === 'wijs') { const w = [[32, -28], [88, -22], [94, -14], [86, -7], [34, -8]]; s = p(w, donkerBoven ? cs : c, sw) + s; }
  if (soort === 'schrijf') { vingers = line([[36, -8], [58, 1]], 4) + line([[32, 6], [52, 10]], 4); duim = p([[10, -20], [30, -30], [54, -14], [50, -4], [28, -10]], donkerBoven ? cs : c, 4); }
  if (soort === 'greep' || soort === 'wijs') {
    const vg = [[26, -14], [50, -14], [56, -8], [56, 14], [44, 26], [24, 24], [20, 6]];
    vingers = f(vg, zij > 0 ? cs : c) + line([[26, -14], [20, 6], [24, 24]], 4) + line([[24, -1], [55, -1]], 4) + line([[24, 12], [52, 12]], 4) + o(v, sw);
    duim = p([[8, -20], [26, -30], [46, -24], [44, -11], [26, -12]], donkerBoven ? cs : c, 4);
  }
  return s + vast + vingers + spat + duim;
}

// Volledige arm. zij: -1 links in beeld, 1 rechts. mouw en huid: [kleur, schaduw]
export function arm(S, zij, [sx, sy], [tx, ty], P) {
  const L1 = S.l1, L2 = S.l2 + GREEP * S.hs, w = S.aw;
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1;
  const D = clamp(d, Math.abs(L1 - L2) + 12, L1 + L2 - 0.5), ux = dx / d, uy = dy / d;
  const hx = sx + ux * D, hy = sy + uy * D, a = (L1 * L1 + D * D - L2 * L2) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const score = (-uy * zij * 0.55 + ux * 1) / 1.14, b = P.buig ?? clamp(score * 3.2, -1, 1);
  const ex = sx + ux * a - uy * h * b, ey = sy + uy * a + ux * h * b;
  const q = Math.hypot(hx - ex, hy - ey) || 1, vx = (hx - ex) / q, vy = (hy - ey) / q, G = GREEP * S.hs;
  const px = hx - vx * G, py = hy - vy * G, r = (Math.atan2(vy, vx) * 180) / Math.PI + (P.hr ?? 0);
  const [m, ms] = zij > 0 && S.mouwR ? S.mouwR : S.mouw, [v, vs] = S.onderarm ?? [m, ms], [k, ks] = S.huid;
  const duim = (P.duim ?? 1) * -zij, rad = (r * Math.PI) / 180, n = (-Math.sin(rad) * 0.6 + Math.cos(rad) * 0.8) * duim;
  const hang = P.vast ? g(P.vast, { x: G, y: 0, r: 0 }) : '';
  let s = ledemaat([sx, sy], w, [ex, ey], w * 0.84, [px, py], S.pw, m, ms, { c2: v, cs2: vs, w2b: S.onderarm ? w * 0.8 : w * 0.84 });
  if (S.band) s += strepen(sx, sy, w * 0.96, ex, ey, w * 0.8, 4, S.band) + strepen(ex, ey, w * 0.8, px, py, S.pw * 0.96, 4, S.band);
  if (S.lap && zij < 0) s += g(p([[-20, -16], [16, -20], [20, 14], [-16, 18]], S.lap, 4) + line([[-14, -22], [-13, -11]], 3) + line([[13, 12], [14, 23]], 3) + line([[-22, 10], [-10, 9]], 3), { x: ex, y: ey, r: r * 0.5, s: w / 34 });
  // opgerolde mouw net boven de elleboog
  if (S.rol) {
    const ax = (ex - sx) / L1, ay = (ey - sy) / L1, X = (z, u) => [ex + ax * z - ay * u, ey + ay * z + ax * u], w2 = w * 0.98, rl = [X(-w * 0.2, -w2), X(w * 0.78, -w2 * 1.04), X(w * 0.78, w2 * 1.04), X(-w * 0.2, w2)];
    s += f(rl, S.rol[0]) + schaduw(ex - ax * w * 0.2, ey - ay * w * 0.2, w2, ex + ax * w * 0.78, ey + ay * w * 0.78, w2 * 1.04, S.rol[1]) + line([X(w * 0.3, -w2), X(w * 0.3, w2)], 3.5) + o(rl, 5);
  }
  // hand onder de manchet; het voorwerp hangt recht in beeld aan de greep
  const H = hand(P.hand ?? 'rust', k, ks, n < 0, '\u0000', { vlek: S.vlek });
  const [onder, boven] = H.split('\u0000');
  const T = { x: px, y: py, r, s: S.hs, sy: duim };
  s += g(onder, T) + (P.vast ? g(P.vast, { x: hx, y: hy }) : '') + g(boven ?? '', T);
  if (S.manchet) {
    const cw = S.pw * 1.22, X = (z, u) => [px + vx * z - vy * u, py + vy * z + vx * u], cv = [X(-S.ml, -cw), X(3, -cw * 1.04), X(3, cw * 1.04), X(-S.ml, cw)];
    s += f(cv, S.manchet[0]) + schaduw(px - vx * S.ml, py - vy * S.ml, cw, px + vx * 3, py + vy * 3, cw * 1.04, S.manchet[1]) + o(cv, 5);
  }
  // epaulet: ligt over de schouder en kantelt mee als de arm omhoog gaat
  if (S.epaulet) s += g(S.epaulet(zij), { x: sx, y: sy, r: clamp((-uy - 0.1) * 34, -34, 34) * -zij * (uy < 0.2 ? 1 : 0) });
  return s;
}

// ---------- Benen ----------
export const schoenVoor = (x, s, c, cs) => p([[x - s * 24, -36], [x + s * 24, -36], [x + s * 58, -12], [x + s * 60, 0], [x - s * 28, 0]], s < 0 ? c : cs, 5);
export const schoenZij = (x, y, dir, c, r = 0) => g(p([[-22, -36], [18, -36], [56, -14], [62, 0], [-26, 0]], c, 5) + f([[-24, -8], [60, -8], [62, 0], [-26, 0]], '#07060b'), { x, y, sx: dir, r: r * dir });
// Lengte (in eigen eenheden) die een figuur per hele loopfase (0..1) aflegt; laat x met stap * schaal * fase meelopen
export const STAP = 380;
function benen(S, P, hipY) {
  const [b, bs] = S.broek, bw = S.bw, hx = S.hx, d = P.draai ?? 0;
  if (P.houding === 'loop') {
    const dir = P.richting ?? (d < 0 ? -1 : 1), k = S.H / 430, A = 95 * k;
    const been = (fase, c, cs, ver) => {
      const u = ((fase % 1) + 1) % 1, stand = u < 0.5, x = stand ? lerp(A, -A, u * 2) : lerp(-A, A, smooth(u * 2 - 1)), til = stand ? 0 : Math.sin((u * 2 - 1) * Math.PI) * 52 * k;
      const fx = dir * x + (ver ? 8 : -8) * dir, fy = -til, ex = fx, ey = fy - 30, l1 = (S.H - 22) * 0.52, l2 = (S.H - 22) * 0.5;
      const sx = (ver ? 12 : -12) * dir, sy = hipY + 4, D = Math.min(Math.hypot(ex - sx, ey - sy), l1 + l2 - 0.5), a = Math.atan2(ey - sy, ex - sx), cc = Math.acos(clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1));
      const kn = [sx + Math.cos(a - dir * cc) * l1, sy + Math.sin(a - dir * cc) * l1];
      const voet = stand ? (u < 0.08 ? -14 * (1 - u / 0.08) : u > 0.4 ? (u - 0.4) * 160 : 0) : lerp(22, -14, u * 2 - 1);
      const op = Math.sin((Math.abs(voet) * Math.PI) / 180) * (voet > 0 ? 58 : 24);
      return schoenZij(fx, fy - (stand ? op : 0), dir, ver ? S.schoen[1] : S.schoen[0], voet) + ledemaat([sx, sy], bw, kn, bw * 0.8, [ex, ey], bw * 0.6, c, cs) + (S.band ? strepen(...kn, bw * 0.78, ex, ey, bw * 0.6, 5, S.band) : '');
    };
    const F = P.fase ?? 0;
    return been(F + 0.5, bs, bs, true) + been(F, b, bs, false);
  }
  if (P.houding === 'zijzit') {
    // van opzij op een stoel: bovenbeen vooruit, onderbeen recht omlaag. richting 1 = naar rechts
    const dir = P.richting ?? (d < 0 ? -1 : 1), L = (S.H - 22) * 0.5, been = (ver, c) => { const sx = (ver ? 16 : -8) * dir, sy = hipY + 6 - (ver ? 6 : 0), kx = sx + dir * L, ky = hipY + 14, vx = kx + dir * ((P.voetUit ?? 0) + (ver ? 18 : -6)); return schoenZij(vx, 0, dir, ver ? S.schoen[1] : S.schoen[0]) + ledemaat([sx, sy], bw * 1.12, [kx, ky], bw * 0.92, [vx, -30], bw * 0.6, c, bs); };
    const v = [[-dir * S.SW * 0.55, hipY - 40], [dir * S.SW * 0.5, hipY - 26], [dir * S.SW * 0.72, hipY + 26], [-dir * S.SW * 0.3, hipY + 40], [-dir * S.SW * 0.86, hipY + 118 * (S.H / 430)], [-dir * S.SW * 1.02, hipY + 96 * (S.H / 430)]];
    return been(true, bs) + been(false, b) + (S.pand ? p(v, dir > 0 ? S.mouw[0] : S.mouw[1], 6) : '');
  }
  if (P.houding === 'zit') {
    const flap = S.pand ? [-1, 1].map((s) => p([[s * hx * 0.4, hipY - 12], [s * (S.SW * 0.82), hipY - 14], [s * (S.SW * 0.96) + d * 24, hipY + 96], [s * hx * 0.6 + d * 24, hipY + 104]], S.mouw[s < 0 ? 0 : 1], 6)).join('') : '';
    const been = (s) => {
      const kx = s * (hx + bw * 0.75) + d * 62, ky = hipY + 34, vx = kx + s * 3 + d * 8, a1 = s < 0 ? b : bs, W = bw * 1.12;
      const dij = [[s * 3, hipY - 8], [s * (hx + bw * 0.95), hipY - 20], [kx + s * W, ky - 26], [kx + s * W, ky + 12], [kx + s * W * 0.72, ky + 30], [kx - s * W * 0.72, ky + 30], [kx - s * W, ky + 8]];
      return schoenVoor(vx, Math.abs(d) > 0.4 ? Math.sign(d) : s, S.schoen[0], S.schoen[1]) + p([[kx - bw * 0.86, ky], [kx + bw * 0.86, ky], [vx + bw * 0.62, -28], [vx - bw * 0.62, -28]], a1) + f([[kx + bw * 0.1, ky], [kx + bw * 0.8, ky], [vx + bw * 0.55, -31], [vx + bw * 0.05, -31]], bs) + (S.band ? strepen(kx, ky + 34, bw * 0.86, vx, -30, bw * 0.62, 5, S.band) : '') +
        f(dij, a1) + f([[kx + s * W, ky + 4], [kx + s * W, ky + 12], [kx + s * W * 0.72, ky + 30], [kx - s * W * 0.72, ky + 30], [kx - s * W, ky + 8], [kx - s * W, ky + 4]], bs) + o(dij) + (S.band ? line([[s * 14, hipY + 4], [kx + s * W * 0.9, ky - 20]], 4, S.band) + line([[s * 22, hipY + 22], [kx + s * W * 0.9, ky + 2]], 4, S.band) : '');
    };
    return flap + (d > 0 ? been(1) + been(-1) : been(-1) + been(1));
  }
  const been = (s) => schoenVoor(s * (hx + 8) + d * 6, Math.abs(d) > 0.6 ? Math.sign(d) : s, S.schoen[0], S.schoen[1]) + ledemaat([s * hx, hipY], bw, [s * (hx + 3), hipY / 2], bw * 0.84, [s * (hx + 7) + d * 6, -28], bw * 0.66, s < 0 ? b : bs, bs) + (S.band ? strepen(s * hx, hipY, bw, s * (hx + 7), -30, bw * 0.7, 8, S.band) : '');
  return been(-1) + been(1);
}

// ---------- Het gezamenlijke figuur ----------
// Houding P: l, r, handL, handR, vastL, vastR (svg in de hand), hrL, hrR (extra draai hand), buigL, buigR (elleboog -1..1),
// draai (-1..1), leun (graden), kr (hoofdkanteling), kx, ky (hoofd verschuiven), adem, houding 'sta'|'zit'|'loop', fase, richting,
// zitH (zithoogte), benen (false = weglaten), kop {}, tussen (svg tussen lijf en armen), armAchterL/R (arm achter het lijf),
// voorL/voorR (true = arm vóór het hoofd; gebeurt vanzelf als de hand boven de kin komt)
let teller = 0;
export function mens(S, P = {}) {
  const zij = P.houding === 'zijzit', zit = P.houding === 'zit' || zij, loop = P.houding === 'loop', d = P.draai ?? 0, k = S.H / 430;
  const bob = loop ? -Math.abs(Math.sin((P.fase ?? 0) * Math.PI * 2)) * -8 * k - 10 * k : 0;
  const hipY = -(zit ? (P.zitH ?? S.H * 0.66) + 30 : S.H) - bob - (P.adem ?? 0) * 3;
  const leun = P.leun ?? 0, a = (leun * Math.PI) / 180, R = (x, y) => [x * Math.cos(a) - y * Math.sin(a), hipY + x * Math.sin(a) + y * Math.cos(a)];
  const zw = loop ? Math.cos((P.fase ?? 0) * Math.PI * 2) : 0, dir = P.richting ?? (d < 0 ? -1 : 1);
  const sx = S.SW - S.aw * 0.86, sy = -S.T + S.aw * 0.95 + (S.sz ?? 16);
  const schL = R(-sx + d * (S.sd ?? 6), sy), schR = R(sx + d * (S.sd ?? 6), sy), nek = R(d * 8, -S.T - (S.nek ?? 20));
  const RU = (S.l1 + S.l2 + GREEP * S.hs) * 0.985;
  const rustL = loop ? [schL[0] - 14 - dir * zw * 95 * k, schL[1] + RU * 0.98 - Math.abs(zw) * 24] : [-S.SW - 8, schL[1] + RU];
  const rustR = loop ? [schR[0] + 14 + dir * zw * 95 * k, schR[1] + RU * 0.98 - Math.abs(zw) * 24] : [S.SW + 8, schR[1] + RU];
  if (zit) { rustL[0] = -S.hx - S.bw * 0.9 + d * 60; rustL[1] = hipY - 4; rustR[0] = S.hx + S.bw * 0.9 + d * 60; rustR[1] = hipY - 4; }
  if (zij) { const D = P.richting ?? (d < 0 ? -1 : 1); rustL[0] = D * S.H * 0.3 - 26; rustR[0] = D * S.H * 0.3 + 26; rustL[1] = rustR[1] = hipY - 14; }
  const l = P.l ?? rustL, r = P.r ?? rustR, kin = nek[1] + 6;
  const AL = arm(S, -1, schL, l, { hand: P.handL, vast: P.vastL, hr: P.hrL, buig: P.buigL, duim: P.duimL }), AR = arm(S, 1, schR, r, { hand: P.handR, vast: P.vastR, hr: P.hrR, buig: P.buigR, duim: P.duimR });
  if (P.deel === 'voor') { const id = `rand${++teller}`; return `<clipPath id="${id}"><rect x="-900" y="${(P.rand ?? -480).toFixed(1)}" width="1800" height="1400"/></clipPath><g clip-path="url(#${id})">${AL + AR}</g>`; }
  const lijf = g(S.lijf(d, P), { y: hipY, r: leun }), onder = P.benen === false ? '' : (S.benen ?? benen)(S, P, hipY);
  const pand = S.pand && !zit && P.benen !== false ? S.pand(d, zw * dir, hipY, P) : '';
  const kop = g(S.kop({ draai: d, ...(P.kop ?? {}) }), { x: nek[0] + (P.kx ?? 0), y: nek[1] + (P.ky ?? 0), r: leun * 0.6 + (P.kr ?? 0), s: S.ks ?? 1 });
  const hoogL = P.voorL ?? l[1] < kin, hoogR = P.voorR ?? r[1] < kin;
  const ring = ([x, y]) => ell(x, y, S.aw + 3, S.aw + 3, INK);
  return (P.achter ?? '') + ring(schL) + ring(schR) + (P.armAchterL ? AL : '') + (P.armAchterR ? AR : '') + (zij ? lijf + onder : zit ? lijf + onder : onder + pand + lijf) + (P.tussen ?? '') +
    (!P.armAchterR && !hoogR && d < 0 ? AR : '') + (!P.armAchterL && !hoogL ? AL : '') + (!P.armAchterR && !hoogR && d >= 0 ? AR : '') + kop + (!P.armAchterL && hoogL ? AL : '') + (!P.armAchterR && hoogR ? AR : '');
}

// Figuur achter een tafel met de handen er zichtbaar bovenop. fig: bijvoorbeeld vrain; meubel: de tafellaag; tafelY: achterrand van het blad (beeld-y)
// Zet de handen (l, r) op of net boven het blad: handY = (blad-y - y) / s. Voorwerpen op tafel achter de handen horen bij meubel.
export function aanTafel(fig, P, { x, y, s = 1 }, meubel, tafelY = 784) {
  const Q = { benen: false, ...P };
  return g(fig(Q), { x, y, s }) + meubel + g(fig({ ...Q, deel: 'voor', rand: (tafelY - y) / s }), { x, y, s });
}

// ---------- Gezicht ----------
// Ogenpaar. lid 0..1: zwaar ooglid (verveeld). q: verschuiving door draaien
export function ogen(x, y, b, h, { look = 0, lookY = 0, blink = 0, wide = 0, knijp = 0, lid = 0 } = {}, { huid = '#c08a68', schuin = 3, wit = '#f6efdf', sw = 7 } = {}) {
  const oh = Math.max(3, h * (1 + wide * 0.6) * (1 - knijp * 0.55) * (1 - blink)), dicht = blink > 0.6;
  return [-1, 1].map((s) => {
    const cx = s * x, top = y - h * 0.55 * (1 + wide * 0.6) + (h * 0.5) * blink + knijp * h * 0.25, px = cx + look * b * 0.52, ty = (X) => top + schuin * (1 - (s * (X - cx)) / b) * 0.9 - schuin * 0.5;
    if (dicht) return line([[cx - b, y + 2], [cx, y + 6], [cx + b, y + 2]], sw * 0.8);
    const bo = top + oh * lid * 0.62, ph = (top + oh - bo) * 0.94, py = clamp(top + oh * (0.06 + lookY * 0.4), bo, top + oh - 3);
    return f([[cx - b, ty(cx - b)], [cx + b, ty(cx + b)], [cx + b * 0.8, top + oh], [cx - b * 0.8, top + oh]], wit) +
      f([[px - b * 0.36, py], [px + b * 0.36, py], [px + b * 0.32, Math.min(top + oh, py + ph)], [px - b * 0.32, Math.min(top + oh, py + ph)]], INK) +
      (lid > 0.02 ? f([[cx - b - 1, ty(cx - b) - 2], [cx + b + 1, ty(cx + b) - 2], [cx + b, bo], [cx - b, bo]], huid) + line([[cx - b - 1, bo], [cx + b + 1, bo]], sw * 0.8) : '') + line([[cx - b - 3, ty(cx - b)], [cx + b + 3, ty(cx + b)]], sw);
  }).join('');
}
// brow: 1 fronst, -1 bezorgd; liftL en liftR tillen één wenkbrauw op
export function brauwen(x, y, b, h, c, { brow = 0, wide = 0, liftL = 0, liftR = 0 } = {}, c2 = c) {
  return [-1, 1].map((s) => {
    const li = (s < 0 ? liftL : liftR) * 13 + wide * 9, bi = y + brow * 9 - li * 0.6, bu = y - 4 - brow * 5 - li, i = s * (x - b), u = s * (x + b);
    return f([[i, bi - h / 2], [s * x, (bi + bu) / 2 - h / 2 - 4], [u, bu - h * 0.2], [u + s * 3, bu + h * 0.35], [s * x, (bi + bu) / 2 + h / 2 - 3], [i, bi + h / 2]], s < 0 ? c : c2);
  }).join('');
}
// mond: 0 neutraal, 1 tevreden, -1 zuinig; praat/open 0..1
// Contour van een jas die onderaan doorloopt in de panden: laat de zijde tussen punt i en i + 1 open
export const open = (t, i, sw = 6) => line([...t.slice(i + 1), ...t.slice(0, i + 1)], sw);
export const mondje = (x, y, b, { mond = 0, open = 0 } = {}) => open > 0.15 ? p([[x - b * 0.8, y - 3], [x + b * 0.8, y - 3], [x + b * 0.55, y + 3 + open * 18], [x - b * 0.55, y + 3 + open * 18]], '#2a0c10', 4) : line([[x - b, y - mond * 5], [x - b * 0.5, y + mond * 2], [x + b * 0.5, y + mond * 2], [x + b, y - mond * 5]], 5);
