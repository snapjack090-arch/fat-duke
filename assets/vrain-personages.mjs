// Personages voor de video over Vrain-Lucas en Chasles.
// Alle figuren staan op één gewricht-systeem (mens). Oorsprong: op de grond, midden tussen de voeten; omhoog is negatief.
// l en r zijn de plek van de greep van de hand (l = links in beeld). Ligt die te ver weg, dan strekt de arm en blijft alles vast.
import { p, f, o, line, ell, g, text, lerp, clamp, smooth, silhouet, INK } from './teken.mjs';
import { ganzenveer, medaille, hamer, koffer, GOUD, GOUD_S, WIT, ROOD, ROOD_S } from './vrain-voorwerpen.mjs';

// ---------- Gewrichten ----------
const quad = (ax, ay, w1, bx, by, w2) => {
  const L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
  return { q: [[ax + nx * w1, ay + ny * w1], [bx + nx * w2, by + ny * w2], [bx - nx * w2, by - ny * w2], [ax - nx * w1, ay - ny * w1]], nx, ny };
};
// Schaduw aan de kant die van het licht (linksboven) af ligt; loopt vloeiend mee met de draaiing
const schaduw = (ax, ay, w1, bx, by, w2, c, spits = false) => {
  const { nx, ny } = quad(ax, ay, w1, bx, by, w2), k = nx * 0.75 + ny * 0.66, s = Math.sign(k) || 1, d = 1 - 1.05 * Math.sqrt(Math.abs(k));
  const P = (x, y, w) => [x + nx * w * s, y + ny * w * s];
  return f([P(ax, ay, w1), P(bx, by, w2), P(bx, by, w2 * d), P(ax, ay, w1 * (spits ? 1 : d))], c);
};
// Twee aaneengesloten delen met één doorlopende contour. open: bovenkant loopt over in het lijf
function ledemaat([ax, ay], w1, [bx, by], w2, [cx, cy], w3, c, cs, { open = true, sw = 6, c2 = c, cs2 = cs, w2b = w2 } = {}) {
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

const GREEP = 34;
const vinger = (x, y, l, r, w = 9) => { const c = Math.cos((r * Math.PI) / 180), s = Math.sin((r * Math.PI) / 180); return [[x - s * w, y + c * w], [x + c * l - s * w * 0.8, y + s * l + c * w * 0.8], [x + c * (l + 7), y + s * (l + 7)], [x + c * l + s * w * 0.8, y + s * l - c * w * 0.8], [x + s * w, y - c * w]]; };
// Hand langs +x; de pols zit op 0, de greep op (34, 0); duim aan de kant van -y
// soort: rust, greep, wijs, open, schrijf, plat
function hand(soort, c, cs, donkerBoven, vast = '', { vlek = false, sw = 5 } = {}) {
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
function arm(S, zij, [sx, sy], [tx, ty], P) {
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
  let s = ledemaat([sx, sy], w, [ex, ey], w * 0.84, [px, py], S.pw, m, ms, { c2: v, cs2: vs, w2b: S.onderarm ? w * 0.72 : w * 0.84 });
  if (S.band) s += strepen(sx, sy, w * 0.96, ex, ey, w * 0.8, 4, S.band) + strepen(ex, ey, w * 0.8, px, py, S.pw * 0.96, 4, S.band);
  if (S.lap && zij < 0) s += g(p([[-20, -16], [16, -20], [20, 14], [-16, 18]], S.lap, 4) + line([[-14, -22], [-13, -11]], 3) + line([[13, 12], [14, 23]], 3) + line([[-22, 10], [-10, 9]], 3), { x: ex, y: ey, r: r * 0.5, s: w / 34 });
  // hand onder de manchet; het voorwerp hangt recht in beeld aan de greep
  const H = hand(P.hand ?? 'rust', k, ks, n < 0, '\u0000', { vlek: S.vlek });
  const [onder, boven] = H.split('\u0000');
  const T = { x: px, y: py, r, s: S.hs, sy: duim };
  s += g(onder, T) + (P.vast ? g(P.vast, { x: hx, y: hy }) : '') + g(boven ?? '', T);
  if (S.manchet) {
    const cw = S.pw * 1.22, X = (z, u) => [px + vx * z - vy * u, py + vy * z + vx * u], cv = [X(-S.ml, -cw), X(3, -cw * 1.04), X(3, cw * 1.04), X(-S.ml, cw)];
    s += f(cv, S.manchet[0]) + schaduw(px - vx * S.ml, py - vy * S.ml, cw, px + vx * 3, py + vy * 3, cw * 1.04, S.manchet[1]) + o(cv, 5);
  }
  return s;
}

// ---------- Benen ----------
const schoenVoor = (x, s, c, cs) => p([[x - s * 24, -36], [x + s * 24, -36], [x + s * 58, -12], [x + s * 60, 0], [x - s * 28, 0]], s < 0 ? c : cs, 5);
const schoenZij = (x, y, dir, c, r = 0) => g(p([[-22, -36], [18, -36], [56, -14], [62, 0], [-26, 0]], c, 5) + f([[-24, -8], [60, -8], [62, 0], [-26, 0]], '#07060b'), { x, y, sx: dir, r: r * dir });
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
function mens(S, P = {}) {
  const zit = P.houding === 'zit', loop = P.houding === 'loop', d = P.draai ?? 0, k = S.H / 430;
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
  const l = P.l ?? rustL, r = P.r ?? rustR, kin = nek[1] + 6;
  const AL = arm(S, -1, schL, l, { hand: P.handL, vast: P.vastL, hr: P.hrL, buig: P.buigL, duim: P.duimL }), AR = arm(S, 1, schR, r, { hand: P.handR, vast: P.vastR, hr: P.hrR, buig: P.buigR, duim: P.duimR });
  if (P.deel === 'voor') { const id = `rand${++teller}`; return `<clipPath id="${id}"><rect x="-900" y="${(P.rand ?? -480).toFixed(1)}" width="1800" height="1400"/></clipPath><g clip-path="url(#${id})">${AL + AR}</g>`; }
  const lijf = g(S.lijf(d, P), { y: hipY, r: leun }), onder = P.benen === false ? '' : (S.benen ?? benen)(S, P, hipY);
  const pand = S.pand && !zit && P.benen !== false ? S.pand(d, zw * dir, hipY) : '';
  const kop = g(S.kop({ draai: d, ...(P.kop ?? {}) }), { x: nek[0] + (P.kx ?? 0), y: nek[1] + (P.ky ?? 0), r: leun * 0.6 + (P.kr ?? 0), s: S.ks ?? 1 });
  const hoogL = P.voorL ?? l[1] < kin, hoogR = P.voorR ?? r[1] < kin;
  const ring = ([x, y]) => ell(x, y, S.aw + 3, S.aw + 3, INK);
  return (P.achter ?? '') + ring(schL) + ring(schR) + (P.armAchterL ? AL : '') + (P.armAchterR ? AR : '') + (zit ? lijf + onder : onder + pand + lijf) + (P.tussen ?? '') +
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
function ogen(x, y, b, h, { look = 0, lookY = 0, blink = 0, wide = 0, knijp = 0, lid = 0 } = {}, { huid = '#c08a68', schuin = 3, wit = '#f6efdf', sw = 7 } = {}) {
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
function brauwen(x, y, b, h, c, { brow = 0, wide = 0, liftL = 0, liftR = 0 } = {}, c2 = c) {
  return [-1, 1].map((s) => {
    const li = (s < 0 ? liftL : liftR) * 13 + wide * 9, bi = y + brow * 9 - li * 0.6, bu = y - 4 - brow * 5 - li, i = s * (x - b), u = s * (x + b);
    return f([[i, bi - h / 2], [s * x, (bi + bu) / 2 - h / 2 - 4], [u, bu - h * 0.2], [u + s * 3, bu + h * 0.35], [s * x, (bi + bu) / 2 + h / 2 - 3], [i, bi + h / 2]], s < 0 ? c : c2);
  }).join('');
}
// mond: 0 neutraal, 1 tevreden, -1 zuinig; praat/open 0..1
const mondje = (x, y, b, { mond = 0, open = 0 } = {}) => open > 0.15 ? p([[x - b * 0.8, y - 3], [x + b * 0.8, y - 3], [x + b * 0.55, y + 3 + open * 18], [x - b * 0.55, y + 3 + open * 18]], '#2a0c10', 4) : line([[x - b, y - mond * 5], [x - b * 0.5, y + mond * 2], [x + b * 0.5, y + mond * 2], [x + b, y - mond * 5]], 5);

const HUID = ['#dca37d', '#96583f'];

// ---------- Vrain-Lucas ----------
const VL = { jas: '#7d6a3c', jasS: '#40331e', vest: '#4f6b4a', vestS: '#273a2a', huid: ['#e8bf9b', '#a87356'], haar: '#4a2a1a', haarL: '#75452a', grijs: '#a39c94', grijsL: '#cfc9bf' };
export function vrainHoofd({ draai = 0, oud = false, hoed = false, veer = true, baard = false, pruik = false, mond = 0, open = 0, bol = 0, ...e } = {}) {
  const q = draai * 15, j = open * 8, h = oud ? VL.grijs : VL.haar, hl = oud ? VL.grijsL : VL.haarL, [v, vs] = VL.huid;
  const face = [[-60, -178], [58, -178], [64, -112], [56 + bol * 10 + q * 0.3, -46 + j * 0.4], [24 + q * 0.7, 6 + j], [-20 + q * 0.7, 6 + j], [-54 - bol * 10 + q * 0.3, -46 + j * 0.4], [-64, -112]];
  const oor = (s) => p([[s * 60 - q * 0.6, -122], [s * 84 - q * 0.9, -132], [s * 80 - q * 0.9, -92], [s * 60 - q * 0.6, -78]], s < 0 ? v : vs, 5);
  let s = pruik ? cleoHaarAchter(q * 0.4) : '';
  if (veer) s += g(ganzenveer({ inkt: false }), { x: 74 - q * 0.8, y: -128, r: 52, s: 0.86 });
  s += (draai > -0.75 ? '' : '') + oor(-1) + oor(1) + f(face, v) +
    f([[24 + q, -178], [58, -178], [64, -112], [56 + bol * 10 + q * 0.3, -46 + j * 0.4], [24 + q * 0.7, 6 + j], [2 + q, 6 + j], [26 + q, -38], [30 + q, -100]], vs) + f([[-60, -178], [58, -178], [60, -152], [-62, -148]], '#8a5740');
  // ingevallen wang, neus, mond
  s += g(f([[-46, -66], [-34, -60], [-30, -30], [-38, -36]], vs, 0.75) +
    ogen(28, -110, 18, 20, e, { huid: vs, schuin: 0 }) + brauwen(29, -138, 20, 11, oud ? '#8a827a' : '#331b10', { brow: -0.2, ...e }, oud ? '#5f5954' : '#1c0e08') +
    f([[2 + q * 0.2, -112], [12, -104], [24 + q * 0.5, -52], [4, -46]], '#7e4c38') + p([[-6, -60], [-4, -46], [6, -42], [26 + q * 0.5, -50], [18 + q * 0.3, -76]], vs, 0) + line([[4 + q * 0.2, -104], [-4, -92], [-10, -56], [-2, -45], [16 + q * 0.4, -44], [26 + q * 0.5, -53]], 5) +
    mondje(2, -20 + j * 0.3, 19, { mond, open }) + (oud ? line([[-44, -92], [-32, -88]], 3, vs) + line([[-26, -30], [-32, -18]], 3, vs) : ''), { x: q });
  if (oud) s += f([[-61, -92], [-50, -50], [-20 + q, -8], [22 + q, -8], [50, -50], [62, -92], [56 + q * 0.3, -46], [24 + q * 0.7, 4], [-20 + q * 0.7, 4], [-54 + q * 0.3, -46]], '#8f8a84', 0.7);
  s += o(face, 6);
  if (baard) s += p([[-68, -100], [-46 + q, -56], [-22 + q, -46], [2 + q, -52], [26 + q, -46], [50 + q, -56], [70, -100], [64 + q, -10], [40 + q, 58], [16 + q, 40], [4 + q, 96], [-14 + q, 44], [-36 + q, 62], [-60 + q, -8]], '#d9d2c2', 5) + f([[70, -100], [64 + q, -10], [40 + q, 58], [16 + q, 40], [4 + q, 96], [0 + q, 30], [30 + q, -10], [48 + q, -54]], '#908877') + line([[-14 + q, -26], [18 + q, -26]], 6) + line([[-68, -100], [-62, -126]], 4, '#d9c391') + line([[70, -100], [64, -126]], 4, '#d9c391');
  if (pruik) return s + cleoHaarVoor(q);
  if (hoed) s += p([[-66, -128], [-60, -186], [-46, -170], [-48, -130], [-58, -104]], h, 4) + p([[66, -128], [60, -186], [48, -170], [50, -130], [60, -104]], oud ? '#66605a' : '#26140c', 4) +
    p([[-70, -172], [-66, -246], [-40, -272], [44, -272], [68, -246], [72, -172]], '#3a4152', 6) + f([[22, -270], [44, -270], [66, -244], [70, -174], [28, -174]], '#1b1f2c') + p([[-72, -196], [72, -196], [72, -170], [-72, -170]], '#1b1f2c', 5) + p([[-112, -178], [-84, -188], [84, -188], [112, -178], [92, -156], [-92, -156]], '#3a4152', 6) + f([[20, -186], [84, -186], [108, -177], [90, -159], [24, -159]], '#1b1f2c');
  else s += p([[-66, -104], [-74, -150], [-82, -176], [-64, -190], [-70, -214], [-38, -212], [-22, -238], [6, -216], [34, -232], [44, -206], [72, -200], [66, -176], [74, -150], [66, -104], [56, -134], [50, -160], [22, -148], [-4, -166], [-30, -144], [-50, -160], [-56, -130]], h) +
    f([[-62, -170], [-54, -196], [-24, -218], [2, -202], [-22, -186], [-34, -164], [-50, -168]], hl) + f([[34, -228], [42, -203], [68, -198], [63, -175], [71, -150], [65, -110], [57, -136], [51, -164], [34, -182]], oud ? '#66605a' : '#26140c');
  return s;
}
const vrainLijf = (d) => {
  const q = d * 16, t = [[-32, -350], [32, -350], [92, -316], [100, -268], [78, -100], [84, 12], [-84, 12], [-78, -100], [-100, -268], [-92, -316]];
  return f(t, VL.jas) + f([[16 + q, -350], [32, -350], [92, -316], [100, -268], [78, -100], [84, 12], [26 + q, 12], [40 + q, -150]], VL.jasS) +
    p([[-26 + q, -330], [26 + q, -330], [30 + q, -200], [22 + q, 12], [-26 + q, 12], [-32 + q, -200]], VL.vest, 5) + f([[6 + q, -330], [26 + q, -330], [30 + q, -200], [22 + q, 10], [6 + q, 10]], VL.vestS) + [-190, -140, -90, -40].map((y) => ell(q - 1, y, 6, 6, GOUD, 3)).join('') +
    p([[-24, -396], [24, -396], [30, -336], [2 + q, -300], [-28, -336]], VL.huid[1], 5) + p([[-30, -354], [2 + q, -318], [34, -354], [36, -330], [2 + q, -286], [-34, -330]], '#d8ccb0', 5) + p([[-10 + q, -314], [14 + q, -314], [22 + q, -226], [4 + q, -212], [-14 + q, -230]], '#7a2f35', 4) + f([[4 + q, -312], [13 + q, -312], [19 + q, -228], [5 + q, -216]], '#421319') +
    p([[-44, -346], [-28, -344], [-14 + q, -180], [-62, -290], [-46, -300]], '#93804c', 5) + p([[44, -346], [30, -344], [20 + q, -180], [64, -290], [48, -300]], '#5b4a29', 5) + o(t) +
    // rafels en verstelling
    g(p([[-20, -20], [18, -16], [16, 20], [-18, 18]], '#a3814a', 4) + line([[-12, -27], [-11, -14]], 3) + line([[8, -24], [9, -11]], 3) + line([[-8, 12], [-7, 25]], 3), { x: -54, y: -76, r: 6 }) + line([[52, -56], [76, -52]], 5);
};
const vrainPand = (d, zw, y) => {
  const z = zw * 18, v = [[-80, y - 6], [80, y - 6], [104 + z, y + 158], [86 + z, y + 148], [74 + z, y + 170], [56 + z, y + 154], [30 + z, y + 164], [14, y + 60], [-6, y + 60], [-22 + z, y + 166], [-48 + z, y + 154], [-66 + z, y + 172], [-84 + z, y + 152], [-104 + z, y + 162]];
  return f(v, VL.jas) + f([[24, y - 6], [80, y - 6], [104 + z, y + 158], [86 + z, y + 148], [74 + z, y + 170], [56 + z, y + 154], [30 + z, y + 164], [14, y + 60]], VL.jasS) + o(v) + f([[-76, y - 12], [22, y - 12], [22, y + 6], [-76, y + 6]], VL.jas) + f([[22, y - 12], [76, y - 12], [76, y + 6], [22, y + 6]], VL.jasS);
};
const vrainSpec = (kopOpt) => ({ H: 440, T: 344, SW: 96, aw: 27, l1: 156, l2: 122, pw: 17, hs: 0.92, hx: 32, bw: 28, nek: 26, broek: ['#4a4650', '#26232e'], schoen: ['#3a2a20', '#1c130f'], mouw: [VL.jas, VL.jasS], mouwR: ['#665530', '#33281a'], huid: VL.huid, manchet: ['#d8ccb0', '#958a6e'], ml: 15, vlek: true, lap: '#a3814a', lijf: vrainLijf, pand: vrainPand, kop: (k) => vrainHoofd({ ...k, ...kopOpt }) });
// Hoogte ongeveer 1040. oud: grijs, stoppels. hoed, veer (achter het oor), baard (Galileo-vermomming), pruik (Cleopatra-vermomming).
// dik 0..1: jas zwelt op van gestolen boeken
export function vrain({ oud = false, hoed = false, veer = true, baard = false, pruik = false, dik = 0, ...P } = {}) {
  const S = vrainSpec({ oud, hoed, veer, baard, pruik });
  if (!dik) return mens(S, P);
  const B = dik * 78, bult = (d) => {
    const q = d * 16, v = [[-36, -346], [36, -346], [88 + B * 0.8, -314], [96 + B, -262], [90 + B * 1.2, -130], [80 + B * 1.1, 14], [-80 - B * 1.1, 14], [-90 - B * 1.2, -130], [-96 - B, -262], [-88 - B * 0.8, -314]];
    const boek = (x, y, r) => line([[x - 26, y - 20], [x + 22, y - 26], [x + 28, y + 22]], 4);
    const uit = (x, y, r, i) => g(p([[-22, 30], [-22, -34], [22, -34], [22, 30]], ['#8d2f34', '#3c4a78', '#b5803a', '#3a5a4a'][i], 5) + f([[-19, -24], [19, -24], [19, -17], [-19, -17]], GOUD) + f([[6, -10], [19, -10], [19, 28], [6, 28]], INK, 0.35), { x, y, r });
    return (dik > 0.3 ? uit(-84 - B, -36, -28, 0) : '') + (dik > 0.6 ? uit(88 + B, -52, 26, 1) : '') + f(v, VL.jas) + f([[30 + q, -346], [36, -346], [88 + B * 0.8, -314], [96 + B, -262], [90 + B * 1.2, -130], [80 + B * 1.1, 14], [44 + q, 14]], VL.jasS) + o(v) + (dik > 0.8 ? uit(-52, -262, -12, 3) + f([[-88, -262], [-20, -254], [-20, -210], [-88, -214]], VL.jas) + line([[-86, -262], [-20, -254]], 5) : '') + p([[-34, -352], [34, -352], [40, -316], [q, -250], [-40, -316]], '#d8ccb0', 5) + p([[-10 + q, -314], [14 + q, -314], [20 + q, -256], [2 + q, -244], [-14 + q, -258]], '#7a2f35', 4) + p([[-24, -396], [24, -396], [26, -346], [0, -330], [-26, -346]], VL.huid[1], 5) +
      line([[q, -250], [q + 6, 12]], 6) + (dik > 0.25 ? boek(-66 - B * 0.6, -180) + boek(-60 - B * 0.6, -70) : '') + (dik > 0.5 ? boek(70 + B * 0.4, -150) : '') + [-190, -130, -70].map((y) => ell(q + 18, y, 7, 7, GOUD_S, 3)).join('') + g(boekPunt(), { x: 40 + q, y: -262, r: 14, s: dik > 0.7 ? 1 : 0 });
  };
  const pand = (d, zw, y) => { const z = zw * 18, v = [[-78 - B * 1.1, y - 4], [78 + B * 1.1, y - 4], [104 + B + z, y + 160], [20 + z, y + 166], [4, y + 50], [-16 + z, y + 166], [-104 - B + z, y + 160]]; return f(v, VL.jas) + f([[30, y - 4], [78 + B * 1.1, y - 4], [104 + B + z, y + 160], [20 + z, y + 166], [4, y + 50]], VL.jasS) + o(v) + f([[-72 - B, y - 10], [74 + B, y - 10], [74 + B, y + 8], [-72 - B, y + 8]], VL.jas) + f([[40, y - 10], [74 + B, y - 10], [74 + B, y + 8], [36, y + 8]], VL.jasS); };
  return mens({ ...S, SW: 96 + B * 0.86, lijf: bult, pand }, P);
}
const boekPunt = () => p([[-24, 10], [-24, -50], [24, -50], [24, 10]], '#8d2f34', 4) + f([[-20, -40], [20, -40], [20, -34], [-20, -34]], GOUD);

// ---------- Michel Chasles ----------
const CH = { jas: '#34364f', jasS: '#171824', huid: ['#e2ab86', '#9c5f46'], haar: '#e4dfd3', haarS: '#97918c' };
export function chaslesHoofd({ draai = 0, mond = 0, open = 0, ...e } = {}) {
  const q = draai * 16, [v, vs] = CH.huid;
  const face = [[-76, -150], [-70, -196], [-40, -222], [40, -222], [70, -196], [76, -150], [78, -80], [62 + q * 0.4, -20], [34 + q * 0.6, 8], [-34 + q * 0.6, 8], [-62 + q * 0.4, -20], [-78, -80]];
  const bak = (s) => [[s * 80 - q * 0.4, -166], [s * 62 - q * 0.2, -150], [s * 58 + q * 0.2, -92], [s * 44 + q * 0.5, -56], [s * 30 + q * 0.6, -34], [s * 34 + q * 0.6, 2], [s * 62 + q * 0.3, 20], [s * 80, 6], [s * 106 - q * 0.2, -14], [s * 100 - q * 0.3, -46], [s * 114 - q * 0.3, -74], [s * 100 - q * 0.4, -104], [s * 106 - q * 0.4, -138]];
  return f(face, v) + f([[30 + q, -221], [40, -222], [70, -196], [76, -150], [78, -80], [62 + q * 0.4, -20], [34 + q * 0.6, 8], [4 + q, 8], [28 + q, -36], [38 + q, -110]], vs) + f([[-54, -186], [-36, -206], [-8, -208], [-30, -188], [-44, -164]], '#f3cdac') +
    g(ogen(31, -106, 19, 18, e, { huid: vs, schuin: -1 }) + brauwen(32, -134, 25, 17, CH.haar, { brow: -0.55, ...e }, CH.haarS) + (e.zonderlijn ? '' : line([[-18, -164], [16, -164]], 4, '#a86d50')) + line([[-46, -88], [-20, -86]], 3.5, vs) + line([[22, -86], [48, -88]], 3.5, '#6d3c2b') +
      f([[4 + q * 0.2, -108], [14, -102], [26 + q * 0.4, -58], [4, -50]], '#7e4632') + line([[-18, -66], [-20, -54], [-6, -50], [4, -46], [16, -50], [28 + q * 0.4, -56], [24 + q * 0.4, -68]], 5) +
      mondje(2, -24, 20, { mond, open }) + line([[-10, -4], [14, -4]], 3.5, vs), { x: q }) + o(face) +
    p(bak(-1), CH.haar) + f([[-106 - q * 0.2, -14], [-100 - q * 0.3, -46], [-114 - q * 0.3, -74], [-88, -56], [-70, -20], [-52 + q * 0.4, 2], [-62 + q * 0.3, 19], [-80, 5]].map(([x, y]) => [x * 0.97, y]), CH.haarS) + line([[-88, -128], [-84, -92], [-66, -52]], 4, CH.haarS) +
    p(bak(1), CH.haarS) + f([[80 - q * 0.4, -160], [64, -148], [61 + q * 0.2, -92], [48 + q * 0.5, -56], [66, -60], [78, -100]], CH.haar) + line([[90, -112], [86, -70], [66, -26]], 4, '#625c5c');
}
const chaslesLijf = (d, { medaille: med = true, medY = 0 } = {}) => {
  const q = d * 20, t = [[-46, -372], [46, -372], [140, -330], [156, -262], [134, -90], [130, 14], [-130, 14], [-134, -90], [-156, -262], [-140, -330]];
  return f(t, CH.jas) + f([[34 + q, -372], [46, -372], [140, -330], [156, -262], [134, -90], [130, 14], [50 + q, 14], [70 + q, -160]], CH.jasS) +
    p([[-44 + q, -350], [44 + q, -350], [56 + q, -220], [46 + q, 14], [-50 + q, 14], [-58 + q, -220]], '#8b8478', 5) + f([[12 + q, -350], [44 + q, -350], [56 + q, -220], [46 + q, 12], [16 + q, 12], [26 + q, -200]], '#4b4643') + [-150, -100, -50].map((y) => ell(q - 2, y, 7, 7, GOUD, 3)).join('') + line([[2 + q, -80], [40 + q, -56], [78 + q, -74]], 5, GOUD) +
    p([[-34, -400], [34, -400], [40, -352], [0, -330], [-40, -352]], CH.huid[1], 5) + p([[-44, -386], [-4 + q * 0.4, -352], [-10 + q * 0.6, -320], [-54, -344]], '#f4ead2', 5) + p([[44, -386], [4 + q * 0.4, -352], [10 + q * 0.6, -320], [54, -344]], '#b5a98c', 5) +
    p([[q * 0.7, -334], [-46 + q * 0.7, -356], [-44 + q * 0.7, -304], [q * 0.7, -322], [44 + q * 0.7, -304], [46 + q * 0.7, -356]], '#1b1a28', 5) +
    p([[-62, -368], [-48, -368], [-30 + q, -150], [-92, -290], [-70, -302]], '#4a4d6e', 5) + p([[62, -368], [48, -368], [34 + q, -150], [94, -290], [72, -302]], '#23253a', 5) + o(t) + (med ? p([[-60, -372], [-42, -374], [8 + q, -196 + medY], [-8 + q, -186 + medY]], '#2f5aa0', 5) + p([[60, -372], [42, -374], [-8 + q, -196 + medY], [8 + q, -186 + medY]], '#1c3766', 5) + g(medaille({ schijf: true }), { x: q, y: -254 + medY, s: 1.04 }) : '');
};
const chaslesPand = (d, zw, y) => {
  const z = zw * 16, v = [[-128, y - 6], [128, y - 6], [156 + z, y + 190], [42 + z, y + 196], [16, y + 50], [-14, y + 50], [-36 + z, y + 196], [-156 + z, y + 190]];
  return f(v, CH.jas) + f([[46, y - 6], [128, y - 6], [156 + z, y + 190], [42 + z, y + 196], [16, y + 50]], CH.jasS) + o(v) + f([[-124, y - 12], [46, y - 12], [46, y + 6], [-124, y + 6]], CH.jas) + f([[46, y - 12], [124, y - 12], [124, y + 6], [46, y + 6]], CH.jasS);
};
const CHASLES = { H: 420, T: 372, SW: 150, aw: 39, l1: 164, l2: 126, pw: 24, hs: 1.05, hx: 48, bw: 40, nek: 6, broek: ['#4d4b57', '#282733'], schoen: ['#1f1d2a', '#100e17'], mouw: [CH.jas, CH.jasS], mouwR: ['#292b41', '#12131d'], huid: CH.huid, manchet: ['#f4ead2', '#a99d80'], ml: 16, lijf: chaslesLijf, pand: chaslesPand, kop: chaslesHoofd };
// Hoogte ongeveer 1020. medaille: true/false
export const chasles = (P = {}) => mens(CHASLES, P);

// ---------- Prosper Faugère ----------
const FA = { jas: '#2f6a72', jasS: '#143339', huid: ['#e6b794', '#a56c50'], haar: '#2a2030', haarL: '#58466a' };
// kin 0..1: kin omhoog (standaard 0.8)
export function faugereHoofd({ draai = 0, kin = 0.8, mond = -0.6, open = 0, lid = 0.3, ...e } = {}) {
  const q = draai * 15, u = -kin * 16, [v, vs] = FA.huid;
  const face = [[-54, -204], [54, -204], [62, -140], [54 + q * 0.3, -56], [28 + q * 0.7, -10 + u * 0.7], [-28 + q * 0.7, -10 + u * 0.7], [-54 + q * 0.3, -56], [-62, -140]];
  const punt = -6 + u * 1.1;
  return p([[-60 - q * 0.6, -132 + u * 0.4], [-80 - q * 0.8, -138 + u * 0.4], [-78 - q * 0.8, -96 + u * 0.4], [-58 - q * 0.6, -84]], v, 5) + p([[60 - q * 0.6, -132 + u * 0.4], [80 - q * 0.8, -138 + u * 0.4], [78 - q * 0.8, -96 + u * 0.4], [58 - q * 0.6, -84]], vs, 5) +
    // onderkant van de kaak
    p([[-52 + q * 0.3, -56], [54 + q * 0.3, -56], [34, 14], [-32, 14]], '#7d4a37', 5) + f(face, v) + f([[22 + q, -204], [54, -204], [62, -140], [54 + q * 0.3, -56], [28 + q * 0.7, -10 + u * 0.7], [2 + q, -10 + u * 0.7], [22 + q, -54], [30 + q, -120]], vs) +
    g(ogen(26, -120 + u, 17, 17, { lid, ...e }, { huid: vs }) + brauwen(27, -148 + u, 20, 10, FA.haar, { liftL: 0.35, liftR: 0.9, ...e }, '#130d18') +
      f([[0, -122 + u], [12, -116 + u], [24 + q * 0.5, -76 + u * 1.5], [2, -64 + u]], '#84503b') + line([[-2, -118 + u], [-8, -84 + u], [-12, -68 + u], [0, -62 + u], [14, -64 + u], [26 + q * 0.5, -78 + u * 1.4]], 5) +
      p([[0, -52 + u], [30, -46 + u], [44, -56 + u], [30, -36 + u], [0, -42 + u], [-30, -36 + u], [-44, -56 + u], [-30, -46 + u]], FA.haar, 4) + mondje(0, -30 + u, 14, { mond, open }), { x: q }) + o(face) +
    p([[-14 + q, -22 + u], [16 + q, -22 + u], [20 + q, -4 + u * 0.8], [4 + q * 1.2, punt + 38], [-16 + q, -4 + u * 0.8]], FA.haar, 5) +
    // glad achterovergekamd haar
    p([[-60, -112], [-68, -160], [-62, -214], [-30, -240], [34, -240], [64, -214], [70, -160], [62, -112], [54, -160], [34, -190], [2 + q, -164], [-32, -190], [-52, -160]], FA.haar) + f([[-58, -170], [-54, -208], [-26, -230], [10, -230], [-24, -206], [-44, -176]], FA.haarL) + line([[8, -232], [30, -204]], 4, FA.haarL);
}
const faugereLijf = (d) => {
  const q = d * 16, t = [[-36, -392], [36, -392], [110, -356], [120, -300], [82, -110], [90, 14], [-90, 14], [-82, -110], [-120, -300], [-110, -356]];
  return f(t, FA.jas) + f([[24 + q, -392], [36, -392], [110, -356], [120, -300], [82, -110], [90, 14], [30 + q, 14], [44 + q, -170]], FA.jasS) + p([[-30 + q, -370], [30 + q, -370], [38 + q, -230], [2 + q, -150], [-38 + q, -230]], '#c98f2b', 5) + f([[8 + q, -368], [30 + q, -368], [38 + q, -230], [6 + q, -156]], '#7d5317') +
    p([[-28, -450], [28, -450], [32, -376], [0, -350], [-32, -376]], FA.huid[1], 5) + p([[-38, -432], [-8 + q * 0.4, -384], [-12 + q * 0.6, -356], [-48, -374]], '#f4ead2', 5) + p([[38, -432], [8 + q * 0.4, -384], [12 + q * 0.6, -356], [48, -374]], '#b5a98c', 5) + p([[-16 + q * 0.7, -380], [16 + q * 0.7, -380], [24 + q, -290], [q, -262], [-24 + q, -290]], '#5a2040', 5) + f([[4 + q * 0.7, -378], [14 + q * 0.7, -378], [21 + q, -290], [q + 2, -268]], '#2e0e20') +
    p([[-54, -388], [-40, -388], [-6 + q, -160], [-78, -316], [-58, -326]], '#43858d', 5) + p([[54, -388], [40, -388], [8 + q, -160], [80, -316], [60, -326]], '#1d474e', 5) + o(t) + [-116, -66].map((y) => ell(-26 + q, y, 7, 7, GOUD, 3) + ell(26 + q, y, 7, 7, GOUD_S, 3)).join('');
};
const faugerePand = (d, zw, y) => {
  const z = zw * 18, v = [[-88, y - 6], [88, y - 6], [118 + z, y + 230], [30 + z, y + 238], [12, y + 50], [-8, y + 50], [-26 + z, y + 238], [-118 + z, y + 230]];
  return f(v, FA.jas) + f([[28, y - 6], [88, y - 6], [118 + z, y + 230], [30 + z, y + 238], [12, y + 50]], FA.jasS) + o(v) + f([[-84, y - 12], [28, y - 12], [28, y + 6], [-84, y + 6]], FA.jas) + f([[28, y - 12], [84, y - 12], [84, y + 6], [28, y + 6]], FA.jasS);
};
const FAUGERE = { H: 500, T: 392, SW: 116, aw: 30, l1: 178, l2: 142, pw: 19, hs: 1, hx: 36, bw: 30, nek: 40, broek: ['#54505e', '#2b2936'], schoen: ['#1f1d2a', '#100e17'], mouw: [FA.jas, FA.jasS], mouwR: ['#24545b', '#0f292e'], huid: FA.huid, manchet: ['#f4ead2', '#a99d80'], ml: 15, lijf: faugereLijf, pand: faugerePand, kop: faugereHoofd };
// Hoogte ongeveer 1170
export const faugere = (P = {}) => mens(FAUGERE, P);

// ---------- Cleopatra ----------
const CL = { huid: ['#c98a58', '#7f4a30'], haar: '#1f1b3a', haarL: '#4a4a86', wit: '#f0e6cf', witS: '#a99a86', turk: '#2a9a94', turkS: '#145450' };
function cleoHaarAchter(q = 0) { return p([[-84, -196], [-46, -232], [46, -232], [84, -196], [102 - q, -60], [110 - q, 34], [60, 44], [-60, 44], [-110 - q, 34], [-102 - q, -60]], '#141128'); }
function cleoHaarVoor(q = 0) {
  const lok = (s) => [[s * 58 - q * 0.5, -168], [s * 86, -190], [s * 104 - q * 0.3, -60], [s * 114 - q * 0.3, 40], [s * 66 - q * 0.2, 48], [s * 58 - q * 0.2, -50]];
  return p(lok(-1), CL.haar) + p(lok(1), '#141128') + f([[-80, -180], [-66, -170], [-72, -50], [-82, 36], [-100, 34], [-92, -60]], CL.haarL) +
    p([[-86, -188], [-50, -236], [50, -236], [86, -188], [76, -142], [-76, -142]], CL.haar) + f([[20, -234], [50, -234], [83, -188], [74, -145], [26, -145]], '#141128') + f([[-74, -186], [-44, -224], [-16, -224], [-42, -188], [-48, -150], [-68, -150]], CL.haarL) +
    // gouden band met slang
    p([[-88, -196], [88, -196], [84, -170], [-84, -170]], GOUD, 5) + f([[26, -194], [86, -194], [82, -172], [28, -172]], GOUD_S) + p([[-8 + q, -170], [-14 + q, -204], [-4 + q, -236], [14 + q, -240], [22 + q, -222], [8 + q, -214], [14 + q, -170]], GOUD, 4) + [-52, -30, 40, 62].map((x) => f([[x - 6, -183], [x, -191], [x + 6, -183], [x, -175]], CL.turk)).join('');
}
export function cleopatraHoofd({ draai = 0, mond = -0.3, open = 0, lid = 0.42, ...e } = {}) {
  const q = draai * 14, [v, vs] = CL.huid;
  const face = [[-62, -180], [62, -180], [66, -100], [48 + q * 0.4, -34], [18 + q * 0.8, 4], [-18 + q * 0.8, 4], [-48 + q * 0.4, -34], [-66, -100]];
  // oogmake-up met lange lijn
  const kohl = [-1, 1].map((s) => f([[s * 8, -106], [s * 26, -120], [s * 48, -116], [s * 64, -106], [s * 46, -98], [s * 28, -90], [s * 12, -98]], CL.turkS) + line([[s * 44, -106], [s * 63, -106]], 6)).join('');
  return cleoHaarAchter(q * 0.4) + f(face, v) + f([[22 + q, -180], [62, -180], [66, -100], [48 + q * 0.4, -34], [18 + q * 0.8, 4], [2 + q, 4], [22 + q, -40], [28 + q, -100]], vs) + f([[-62, -160], [62, -160], [64, -134], [-64, -134]], '#5d3426') +
    g(kohl + ogen(29, -104, 18, 20, { lid, ...e }, { huid: CL.turk, schuin: -2 }) + brauwen(30, -130, 21, 8, '#1f1b3a', e) + f([[2, -100], [10, -94], [18 + q * 0.4, -56], [2, -52]], '#7a4129') + line([[-10, -58], [0, -51], [18 + q * 0.4, -56]], 4) +
      (open > 0.15 ? mondje(1, -26, 16, { open }) : p([[-19, -29 - mond * 4], [-6, -35], [1, -32], [8, -35], [21, -29 - mond * 4], [8, -19], [-6, -19]], '#a8323c', 3) + line([[-18, -28 - mond * 4], [2, -27], [20, -28 - mond * 4]], 3.5)), { x: q }) + o(face) + cleoHaarVoor(q) +
    // oorhangers
    [-1, 1].map((s) => p([[s * 60 - q * 0.3 - 7, -66], [s * 60 - q * 0.3 + 7, -66], [s * 60 - q * 0.3 + 10, -34], [s * 60 - q * 0.3, -22], [s * 60 - q * 0.3 - 10, -34]], s < 0 ? GOUD : GOUD_S, 4)).join('');
}
const cleoLijf = (d) => {
  const q = d * 14, t = [[-36, -330], [36, -330], [92, -306], [96, -250], [58, -110], [76, 12], [-76, 12], [-58, -110], [-96, -250], [-92, -306]];
  const [v, vs] = CL.huid, rij = (r, n, c1, c2) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.06 + (0.88 * i) / n), b = Math.PI * (0.06 + (0.88 * (i + 0.86)) / n), R = r + 26, pt = (h, z) => [q * 0.5 + Math.cos(h) * z * 1.08, -336 + Math.sin(h) * z]; return f([pt(a, r), pt(b, r), pt(b, R), pt(a, R)], i < n * 0.42 ? c2 : c1); }).join('');
  const kraag = [[-32, -346], [32, -346], [112, -326], [98, -266], [52, -218], [q * 0.5, -206], [-52, -218], [-98, -266], [-112, -326]];
  return f(t, v) + f([[-80, -262], [-40, -240], [40, -240], [80, -262], [58, -110], [76, 12], [-76, 12], [-58, -110]], CL.wit) + f([[20 + q, -240], [80, -262], [96, -250], [58, -110], [76, 12], [24 + q, 12], [34 + q, -110]], CL.witS) + line([[-20 + q, -190], [-14 + q, 18]], 4, CL.witS) + o(t) +
    p([[-24, -372], [24, -372], [30, -330], [-30, -330]], vs, 5) + p(kraag, GOUD) + f([[30 + q, -344], [112, -326], [98, -266], [52, -218], [20 + q, -210]], GOUD_S) + rij(44, 9, CL.turk, CL.turkS) + rij(78, 13, '#c23a32', '#741827') + o(kraag) +
    p([[-62, -122], [62, -122], [66, -90], [-66, -90]], GOUD, 5) + f([[20 + q, -120], [60, -120], [64, -92], [22 + q, -92]], GOUD_S) + p([[-14 + q, -106], [q, -124], [14 + q, -106], [q, -86]], CL.turk, 4) + p([[-16 + q, -90], [16 + q, -90], [22 + q, 20], [-22 + q, 20]], '#c98f2b', 4) + [-60, -30, 0].map((y) => line([[-18 + q, y], [18 + q, y]], 5, CL.turk)).join('');
};
// Lange jurk in plaats van benen
const jurk = (S, P, y) => {
  const d = P.draai ?? 0, zit = P.houding === 'zit', F = P.houding === 'loop' ? Math.sin((P.fase ?? 0) * Math.PI * 2) * 18 : 0;
  const v = zit ? [[-74, y - 10], [74, y - 10], [112 + d * 60, y + 40], [104 + d * 70, y + 110], [96 + d * 70, -14], [-96 + d * 70, -14], [-104 + d * 70, y + 110], [-112 + d * 60, y + 40]] : [[-78, y - 4], [78, y - 4], [92, y + 120], [84 + F, -14], [-84 + F, -14], [-92, y + 120]];
  const m = zit ? d * 70 : F;
  return p([[-56 + m, -20], [-10 + m, -20], [-14 + m, 0], [-66 + m, 0]], GOUD, 5) + p([[56 + m, -20], [10 + m, -20], [14 + m, 0], [66 + m, 0]], GOUD_S, 5) + f(v, CL.wit) + f([[26, y - 6], v[1], v[2], v[3], v[4 - (zit ? 0 : 1)], zit ? [36 + d * 70, -14] : [30 + F, -14], [40 + m * 0.5, y + 110]], CL.witS) + (zit ? line([[-104 + m, y + 108], [-40 + m, y + 70], [40 + m, y + 70], [102 + m, y + 108]], 5) : '') + line([[-40 + m * 0.6, y + 120], [-46 + m, -20]], 4, CL.witS) + o(v) + p([[-18, y - 6], [18, y - 6], [24 + m * 0.7, y + (zit ? 170 : 220)], [m * 0.7, y + (zit ? 190 : 244)], [-24 + m * 0.7, y + (zit ? 170 : 220)]], '#c98f2b', 5) + [34, 70, 106, 142].map((z) => { const c = (m * 0.7 * z) / (zit ? 170 : 220); return line([[-17 + c, y + z], [17 + c, y + z]], 5, CL.turk); }).join('');
};
const CLEO = { H: 440, T: 326, SW: 100, aw: 23, l1: 148, l2: 116, pw: 14, hs: 0.86, hx: 34, bw: 26, nek: 24, sz: 6, broek: [CL.wit, CL.witS], schoen: [GOUD, GOUD_S], mouw: CL.huid, huid: CL.huid, manchet: [GOUD, GOUD_S], ml: 20, lijf: cleoLijf, benen: jurk, kop: cleopatraHoofd };
// Hoogte ongeveer 1020. Achter een tafel: benen: false
export const cleopatra = (P = {}) => mens(CLEO, P);

// ---------- Caesarion ----------
const lauwer = (x, s) => [0, 1, 2, 3, 4].map((i) => { const a = -0.15 + i * 0.36; return g(p([[0, 0], [10, -14], [34, -18], [26, 2]], i % 2 ? '#6f9a45' : s > 0 ? '#3f6330' : '#8fb556', 3), { x: x + s * Math.cos(a) * 74, y: -140 - Math.sin(a) * 62, r: s > 0 ? -60 - i * 18 : 0, sx: s, sy: 1, s: 1 }); }).join('');
export function caesarionHoofd({ draai = 0, mond = -1, open = 0, ...e } = {}) {
  const q = draai * 14, [v, vs] = ['#d9a273', '#935a3c'];
  const face = [[-68, -168], [68, -168], [74, -96], [60 + q * 0.3, -30], [28 + q * 0.7, 2], [-28 + q * 0.7, 2], [-60 + q * 0.3, -30], [-74, -96]];
  return p([[-70 - q * 0.6, -104], [-90 - q * 0.8, -110], [-86 - q * 0.8, -70], [-68 - q * 0.6, -62]], v, 5) + p([[70 - q * 0.6, -104], [90 - q * 0.8, -110], [86 - q * 0.8, -70], [68 - q * 0.6, -62]], vs, 5) + f(face, v) + f([[26 + q, -168], [68, -168], [74, -96], [60 + q * 0.3, -30], [28 + q * 0.7, 2], [8 + q, 2], [32 + q, -36], [38 + q, -96]], vs) +
    g(ogen(32, -86, 19, 24, e, { huid: vs, schuin: 6 }) + brauwen(32, -114, 24, 13, '#241726', { brow: 0.9, ...e }) + f([[2, -80], [10, -74], [14 + q * 0.3, -50], [0, -46]], vs) + line([[-8, -50], [2, -45], [14 + q * 0.3, -50]], 4) + mondje(1, -22, 16, { mond, open }), { x: q }) + o(face) +
    p([[-72, -100], [-80, -156], [-50, -198], [50, -198], [80, -156], [72, -100], [62, -136], [40, -142], [30, -130], [10, -142], [-8, -130], [-28, -142], [-44, -130], [-62, -138]], '#2c1c30') + f([[-68, -146], [-46, -184], [-14, -184], [-40, -160], [-46, -142]], '#5b4064') + lauwer(0, -1) + lauwer(0, 1);
}
const caesarionLijf = (d) => {
  const q = d * 10, t = [[-30, -164], [30, -164], [72, -144], [78, -110], [64, 20], [-64, 20], [-78, -110], [-72, -144]];
  return f(t, '#f0e6cf') + f([[20 + q, -164], [30, -164], [72, -144], [78, -110], [64, 20], [22 + q, 20]], '#a99a86') + o(t) + p([[-16, -186], [16, -186], [22, -160], [-22, -160]], '#935a3c', 5) + p([[-52, -158], [-26, -164], [64, -20], [62, 20], [20, 20]], '#b03038', 5) + f([[20, -88], [64, -20], [62, 18], [40, 18]], '#5f1420') + p([[-60, -152], [-34, -164], [-24, -142], [-46, -126]], GOUD, 4);
};
const tuniek = (S, P, y) => { const z = P.houding === 'zit'; return benen(S, P, y) + (z ? p([[-68, y - 8], [68, y - 8], [86 + (P.draai ?? 0) * 40, y + 40], [-86 + (P.draai ?? 0) * 40, y + 40]], '#f0e6cf', 6) : p([[-66, y - 4], [66, y - 4], [86, y + 96], [-86, y + 96]], '#f0e6cf', 6) + f([[24, y - 2], [64, y - 2], [82, y + 93], [30, y + 93]], '#a99a86') + f([[-82, y + 76], [83, y + 76], [84, y + 93], [-84, y + 93]], '#b03038') + f([[-60, y - 8], [22, y - 8], [22, y + 4], [-60, y + 4]], '#f0e6cf') + f([[22, y - 8], [60, y - 8], [60, y + 4], [22, y + 4]], '#a99a86')); };
const CAES = { H: 200, T: 162, SW: 74, aw: 21, l1: 76, l2: 58, pw: 14, hs: 0.72, hx: 26, bw: 20, nek: 8, ks: 0.96, sz: 2, broek: ['#d9a273', '#935a3c'], schoen: ['#8a5530', '#4a2a16'], mouw: ['#f0e6cf', '#a99a86'], onderarm: ['#d9a273', '#935a3c'], huid: ['#d9a273', '#935a3c'], lijf: caesarionLijf, benen: tuniek, kop: caesarionHoofd };
export const schooltasRiem = () => p([[-62, -352], [-42, -362], [66, -200], [54, -184]], '#7a4a28', 5);
export const schooltas = () => p([[34, -214], [118, -206], [112, -120], [30, -128]], '#a0623a', 6) + f([[84, -208], [115, -204], [110, -123], [78, -126]], '#623619') + p([[30, -216], [122, -208], [114, -166], [38, -174]], '#7a4a28', 5) + p([[66, -180], [86, -178], [84, -156], [64, -158]], GOUD, 4);
// Hoogte ongeveer 580. tas en koffer: true zet schooltas om en koffer "MARSEILLE" in de rechterhand
export const caesarion = ({ tas = false, koffer: kf = false, ...P } = {}) => mens(CAES, { ...P, tussen: tas ? g(schooltasRiem() + schooltas(), { sx: -1 }) : '', ...(kf ? { handR: 'greep', r: P.r ?? [150, -190], vastR: koffer() } : {}) });

// ---------- Kleine Newton ----------
const PRUIK = '#cdb491', PRUIK_S = '#7f654a', PRUIK_L = '#ecd9b6';
// pruik 0..1: zakt over de ogen
export function newtonHoofd({ draai = 0, pruik = 0, mond = 0, open = 0, bol = 0, ...e } = {}) {
  const q = draai * 14, z = pruik * 74, [v, vs] = ['#f0c6a4', '#b27a5c'];
  const face = [[-64, -160], [64, -160], [70, -90], [58 + bol * 12 + q * 0.3, -28], [28 + q * 0.7, 2], [-28 + q * 0.7, 2], [-58 - bol * 12 + q * 0.3, -28], [-70, -90]];
  // hoekige krullen, veel te groot
  const krul = (s) => [[s * 40, -190], [s * 88, -196], [s * 126, -160], [s * 116, -132], [s * 146, -104], [s * 128, -72], [s * 156, -40], [s * 132, -14], [s * 138, 12], [s * 104, 32], [s * 74, 24], [s * 66, 0], [s * 74, -60], [s * 56, -120]];
  const lijn = (s, c) => line([[s * 70, -166], [s * 104, -150], [s * 92, -128]], 5, c) + line([[s * 84, -100], [s * 122, -96], [s * 104, -72]], 5, c) + line([[s * 86, -40], [s * 128, -34], [s * 108, -8]], 5, c);
  const top = [[-92, -184], [-78, -236], [-36, -262], [-6, -240], [28, -264], [76, -238], [92, -184], [70, -128], [48, -146], [22, -124], [2, -148], [-22, -124], [-48, -146], [-70, -128]];
  return p([[-90, -170 + z], [90, -170 + z], [92, 14 + z * 0.4], [-92, 14 + z * 0.4]], '#5f4934', 6) + f(face, v) + f([[22 + q, -160], [64, -160], [70, -90], [58 + bol * 12 + q * 0.3, -28], [28 + q * 0.7, 2], [8 + q, 2], [30 + q, -34], [36 + q, -90]], vs) +
    g(ogen(29, -82, 19, 28, e, { huid: vs, schuin: 1 }) + brauwen(30, -114, 18, 9, '#7a4d2e', e) + f([[2, -72], [10, -66], [14 + q * 0.3, -46], [0, -42]], vs) + line([[-8, -46], [2, -41], [14 + q * 0.3, -46]], 4) + mondje(1, -19, 15, { mond, open }) + [[-44, -52], [-36, -46], [-46, -42]].map(([x, y]) => ell(x, y, 2.6, 2.6, vs)).join(''), { x: q }) + o(face) +
    g(p(krul(-1), PRUIK) + f([[-126, -160], [-100, -170], [-96, -60], [-104, 14], [-82, 26], [-104, 30], [-136, 12], [-132, -14], [-154, -40], [-128, -72], [-144, -104], [-116, -132]], PRUIK_L, 0.9) + o(krul(-1)) + lijn(-1, PRUIK_S) + p(krul(1), PRUIK_S) + lijn(1, '#4f3b2a') + p(top, PRUIK) + f([[28, -262], [76, -236], [90, -184], [70, -131], [48, -148], [24, -128], [34, -190]], PRUIK_S) + f([[-76, -190], [-66, -228], [-36, -246], [-18, -232], [-46, -208], [-52, -176]], PRUIK_L) + line([[-6, -240], [2, -196], [2, -150]], 5), { y: z, x: -pruik * 6, r: pruik * -4 });
}
const newtonLijf = (d) => {
  const q = d * 10, t = [[-32, -186], [32, -186], [76, -164], [82, -126], [70, 16], [-70, 16], [-82, -126], [-76, -164]];
  return f(t, '#4a63a0') + f([[24 + q, -186], [32, -186], [76, -164], [82, -126], [70, 16], [26 + q, 16]], '#22305a') + p([[-20 + q, -176], [20 + q, -176], [26 + q, 16], [-26 + q, 16]], '#c9b88e', 5) + f([[6 + q, -174], [20 + q, -174], [26 + q, 14], [8 + q, 14]], '#80704c') + [-104, -66, -28].map((y) => ell(q, y, 6, 6, GOUD, 3)).join('') + o(t) + p([[-16, -206], [16, -206], [22, -180], [-22, -180]], '#b27a5c', 5) + p([[-36, -192], [36, -192], [30, -152], [q + 14, -120], [q, -140], [q - 14, -120], [-30, -152]], '#f4ead2', 5);
};
const newtonPand = (d, zw, y) => { const z = zw * 10, v = [[-69, y - 4], [69, y - 4], [94 + z, y + 98], [20 + z, y + 102], [8, y + 30], [-8, y + 30], [-20 + z, y + 102], [-94 + z, y + 98]]; return f(v, '#4a63a0') + f([[24, y - 4], [69, y - 4], [94 + z, y + 98], [20 + z, y + 102], [8, y + 30]], '#22305a') + o(v) + f([[-65, y - 8], [26, y - 8], [26, y + 4], [-65, y + 4]], '#4a63a0') + f([[26, y - 8], [65, y - 8], [65, y + 4], [26, y + 4]], '#22305a'); };
const NEWT = { H: 214, T: 184, SW: 78, aw: 23, l1: 86, l2: 62, pw: 16, hs: 0.74, hx: 27, bw: 21, nek: 8, ks: 0.98, sz: 3, broek: ['#e6dcc4', '#988c74'], schoen: ['#2a2030', '#15101c'], mouw: ['#4a63a0', '#22305a'], mouwR: ['#3a4f86', '#1a264a'], huid: ['#f0c6a4', '#b27a5c'], manchet: ['#f4ead2', '#a99d80'], ml: 14, lijf: newtonLijf, pand: newtonPand, kop: newtonHoofd };
// Hoogte ongeveer 660
export const newton = (P = {}) => mens(NEWT, P);
// Egaal silhouet, bijvoorbeeld voor het doek in de zaal
export const newtonSilhouet = (P = {}, kleur = '#1a1422') => silhouet(newton(P), kleur);

// ---------- Alexander: alleen achter een tafel, helm en arm ----------
const BR = '#c98f3c', BR_S = '#74491c', BR_L = '#f2cf7c';
export function alexanderHoofd({ draai = 0, blink = 0, look = 0 } = {}) {
  const q = draai * 14, h = [[-78, -130], [-66, -192], [-30, -222], [30, -222], [66, -192], [78, -130], [80, -40], [54 + q, 26], [18 + q, -14], [16 + q, -66], [-16 + q, -66], [-18 + q, -14], [-54 + q, 26], [-80, -40]];
  const kam = [[-30, -214], [-40, -262], [-22, -312], [30, -326], [74, -300], [92, -240], [96, -150], [88, -70], [70, -100], [66, -192], [30, -224]];
  return p(kam, ROOD) + f([[36, -322], [74, -298], [92, -240], [96, -150], [88, -70], [76, -130], [70, -210], [48, -270]], ROOD_S) + [[-20, -264, -6, -220], [2, -306, 12, -222], [38, -314, 36, -222], [74, -270, 58, -204]].map(([a, b, c, e]) => line([[a, b], [c, e]], 4, ROOD_S)).join('') +
    f([[-56, -120], [56, -120], [50, 10], [-50, 10]], '#2a130e') + f(h, BR) + f([[22 + q, -222], [30, -222], [66, -192], [78, -130], [80, -40], [54 + q, 26], [18 + q, -14], [16 + q, -66], [34 + q, -90]], BR_S) + f([[-60, -178], [-30, -208], [-14, -208], [-44, -174], [-54, -132], [-66, -132]], BR_L) + o(h) +
    // ooggaten
    [-1, 1].map((s) => { const x = q + s * 34; return p([[x - s * 20, -92], [x + s * 26, -110], [x + s * 24, -82], [x - s * 14, -72]], '#1c0b0a', 5) + (blink ? '' : f([[x - 8 + look * 8, -96], [x + 6 + look * 8, -97], [x + 5 + look * 8, -82], [x - 6 + look * 8, -81]], '#f6efdf')); }).join('') + p([[-8 + q, -128], [8 + q, -128], [12 + q, -54], [q, -36], [-12 + q, -54]], BR_L, 5) + line([[-74, -132], [-10 + q, -124]], 5) + line([[74, -132], [10 + q, -124]], 5);
}
const alexLijf = (d) => {
  const q = d * 16, t = [[-44, -360], [44, -360], [150, -316], [160, -250], [116, -100], [124, 20], [-124, 20], [-116, -100], [-160, -250], [-150, -316]];
  return p([[-150, -340], [150, -340], [190, 20], [-190, 20]], '#8d2430', 6) + f(t, BR) + f([[30 + q, -360], [44, -360], [150, -316], [160, -250], [116, -100], [124, 20], [30 + q, 20]], BR_S) + o(t) + p([[-34, -400], [34, -400], [40, -350], [-40, -350]], '#96583f', 5) +
    line([[-112, -200], [-60, -172], [-6 + q, -196], [56, -172], [112, -200]], 6) + line([[q, -330], [q, -40]], 5) + line([[-74, -110], [74, -110]], 5) + line([[-70, -60], [70, -60]], 5) + f([[-96, -300], [-60, -316], [-50, -280], [-84, -240]], BR_L) + p([[-160, -326], [-96, -348], [-64, -316], [-84, -268], [-166, -262]], BR_L, 6) + p([[160, -326], [96, -348], [64, -316], [84, -268], [166, -262]], BR, 6);
};
const ALEX = { H: 440, T: 356, SW: 152, aw: 36, l1: 168, l2: 134, pw: 25, hs: 1.08, hx: 46, bw: 38, nek: 14, broek: ['#dca37d', '#96583f'], schoen: ['#8a5530', '#4a2a16'], mouw: HUID, onderarm: [BR, BR_S], huid: HUID, manchet: [BR_L, BR_S], ml: 14, lijf: alexLijf, kop: alexanderHoofd };
export const alexander = (P = {}) => mens(ALEX, { benen: false, ...P });

// ---------- Lazarus ----------
const WS = '#dfd3b4', WS_S = '#9c8c6a', WS_L = '#6d5f45';
export function lazarusHoofd({ draai = 0, blink = 0, wide = 0, look = 0, lookY = 0, lid = 0, liep = 0 } = {}) {
  const q = draai * 14, v = [[-62, -176], [-34, -204], [34, -204], [62, -176], [68, -100], [52, -26], [24, 4], [-24, 4], [-52, -26], [-68, -100]];
  return p([[52, -170], [104, -196 + liep], [128, -178 + liep], [86, -156], [60, -146]], WS_S, 5) + f(v, WS) + f([[20 + q, -204], [34, -204], [62, -176], [68, -100], [52, -26], [24, 4], [0, 4], [26 + q, -40], [34 + q, -110]], WS_S) +
    p([[-64, -124], [64 + q * 0.3, -132], [66, -84], [-66, -80]], '#3a241d', 4) + g(ogen(28, -104, 19, 26, { blink, wide, look, lookY, lid }, { huid: '#8a5a44', schuin: 0 }), { x: q }) +
    [[[-60, -178], [50, -196]], [[-64, -156], [64, -166]], [[-66, -136], [66, -146]], [[-67, -66], [66, -76]], [[-58, -44], [60, -54]], [[-46, -20], [52, -30]], [[-32, -4], [40, -10]]].map((l) => line(l, 4, WS_L)).join('') + line([[-16 + q, -36], [18 + q, -38]], 5) + o(v);
}
const lazLijf = (d) => {
  const q = d * 14, t = [[-32, -338], [32, -338], [98, -308], [104, -256], [70, -100], [78, 20], [-78, 20], [-70, -100], [-104, -256], [-98, -308]];
  return p([[-24, -380], [24, -380], [30, -330], [-30, -330]], WS_S, 5) + f(t, WS) + f([[24 + q, -338], [32, -338], [98, -308], [104, -256], [70, -100], [78, 20], [24 + q, 20], [34 + q, -140]], WS_S) + [[[-90, -304], [84, -250]], [[96, -300], [-94, -226]], [[-86, -204], [88, -180]], [[-80, -160], [80, -140]], [[-72, -124], [74, -96]], [[72, -74], [-72, -58]], [[-74, -30], [76, -10]]].map((l) => line(l, 4, WS_L)).join('') + o(t) + p([[-10, -98], [12, -100], [20, -16], [4, -24], [-14, -12]], WS, 4);
};
const LAZ = { H: 430, T: 334, SW: 106, aw: 27, l1: 152, l2: 120, pw: 19, hs: 0.92, hx: 36, bw: 29, nek: 20, broek: [WS, WS_S], schoen: [WS, WS_S], mouw: [WS, WS_S], huid: [WS, WS_S], band: WS_L, lijf: lazLijf, kop: lazarusHoofd };
// Hoogte ongeveer 1000. Zwaaien: handR 'open', r rond [170, -900 + ...]
export const lazarus = (P = {}) => mens(LAZ, P);
// Losse onderarm in windsels die omhoogkomt. Oorsprong: waar de arm uit de grond of van de tafelrand komt. hand op (dx, -h)
export function lazarusArm({ h = 300, dx = 20, hand: soort = 'open', vast = '', hr = 0 } = {}) {
  const S = { ...LAZ, aw: 32, l1: h * 0.5 + 30, l2: h * 0.5 };
  return arm(S, 1, [0, 40], [dx, -h], { hand: soort, vast, hr });
}

// ---------- Galileo ----------
const GA = { huid: ['#dfae88', '#98604a'], baard: '#e6e0d2', baardS: '#9a938a', jas: '#5a2e3a', jasS: '#2c141d' };
// vingers 0..1: de hand voor de ogen gaat open en één oog kijkt. look en blink sturen dat oog. hand: 0..1 hand voor de ogen
export function galileoHoofd({ vingers = 0, look = 0, lookY = 0, blink = 0, mond = 0, hand: hv = 1, draai = 0, wide = 0 } = {}) {
  const [v, vs] = GA.huid, face = [[-66, -190], [66, -190], [74, -110], [60, -30], [30, 0], [-30, 0], [-60, -30], [-74, -110]];
  const oogOpen = hv < 0.5 || vingers > 0.3;
  return p([[-76, -124], [-96, -130], [-92, -86], [-72, -78]], v, 5) + p([[76, -124], [96, -130], [92, -86], [72, -78]], vs, 5) + f(face, v) + f([[28, -190], [66, -190], [74, -110], [60, -30], [30, 0], [10, 0], [34, -60], [38, -120]], vs) + f([[-66, -188], [66, -188], [69, -150], [-69, -150]], '#744635') +
    ogen(33, -110, 21, 24, { look, lookY, wide, blink: oogOpen ? blink : 1 }, { huid: vs, schuin: 2 }) + brauwen(34, -140, 24, 15, GA.baard, {}, GA.baardS) + f([[2, -106], [14, -100], [26, -62], [2, -52]], '#7e4632') + line([[-16, -62], [0, -51], [26, -60]], 5) + o(face) +
    // baard
    p([[-76, -96], [-56, -62], [-24, -52], [0, -58], [26, -52], [56, -62], [76, -96], [82, -20], [60, 60], [36, 56], [24, 116], [4, 92], [-14, 130], [-30, 70], [-56, 78], [-80, -10]], GA.baard) + f([[76, -96], [82, -20], [60, 60], [36, 56], [24, 116], [4, 92], [-14, 130], [-8, 40], [30, 10], [50, -58]], GA.baardS) + line([[-46, -30], [-40, 30]], 4, GA.baardS) + line([[-22, 0], [-20, 56]], 4, GA.baardS) + line([[-15, -18 - mond * 4], [2, -14 + mond * 2], [19, -18 - mond * 4]], 6) + p([[1, -54], [30, -46], [56, -14], [28, -22], [1, -32], [-26, -22], [-54, -14], [-28, -46]], GA.baard, 5) + f([[1, -51], [30, -43], [48, -18], [28, -25], [1, -35]], GA.baardS) +
    // muts
    p([[-80, -164], [-74, -222], [-30, -246], [38, -246], [78, -222], [82, -164], [0, -178]], '#2b2736') + f([[26, -244], [38, -244], [76, -220], [79, -167], [28, -174]], '#12101a') + line([[-60, -206], [-28, -230]], 6, '#585068');
}
// De hand voor de ogen: vier vingers van rechts naar links over het gezicht, de duim langs de slaap. Hoofdcoördinaten
function galileoHand(k) {
  const [v, vs] = GA.huid, X = 44, st = [[-146, 6], [-122, 3], [-97, -3], [-73, -6]];
  const draai = [10, 9, -11, -15].map((q) => q * k * 1.9), vs2 = st.map(([y, hel], i) => { const a = ((180 + draai[i] + hel * 0.3) * Math.PI) / 180, L = [106, 120, 114, 92][i], w = 13, c = Math.cos(a), s = Math.sin(a), Q = (l, u) => [X + c * l - s * u, y + s * l + c * u]; return [Q(-16, w), Q(L - 8, w * 0.86), Q(L, 0), Q(L - 8, -w * 0.86), Q(-16, -w)]; });
  const palm = [[22, -160], [92, -164], [124, -138], [128, -90], [108, -56], [24, -58]];
  const duim = [[70, -152], [84, -196], [104, -200], [110, -186], [104, -146]];
  return p(duim, v, 5) + p(palm, INK, 6) + vs2.map((q, i) => p(q, v, 5) + f([q[0], q[1], q[2], [lerp(q[4][0], q[0][0], 0.5), lerp(q[4][1], q[0][1], 0.55)]].map((z) => z), i > 1 ? vs : '#c08a68', 0.9) + o(q, 5)).reverse().join('') + f(palm, v) + f([[96, -160], [122, -138], [126, -90], [107, -60], [84, -62], [100, -100]], vs) + line([[34, -128], [50, -126]], 4) + line([[34, -108], [50, -108]], 4) + line([[34, -88], [50, -90]], 4);
}
// Buste, van onder afgesneden door een lijst, doek of tafel. Oorsprong midden onder; schouders op -300, hoogte ongeveer 590.
export function galileo({ kop = {}, vingers = 0, handVoor = 1, l = [-120, -10], kr = 0, adem = 0 } = {}) {
  const y = -adem * 3, t = [[-52, -330], [52, -330], [150, -284], [176, -180], [186, 20], [-186, 20], [-176, -180], [-150, -284]];
  const S = { l1: 150, l2: 128, aw: 40, pw: 25, hs: 1.05, mouw: [GA.jas, GA.jasS], huid: GA.huid, manchet: ['#f4ead2', '#a99d80'], ml: 16 };
  // rechterarm: elleboog buiten, pols achter de palm bij de slaap
  const pols = [lerp(150, 122, handVoor), lerp(-120, -398, handVoor) + y], el = [lerp(196, 236, handVoor), lerp(-150, -200, handVoor) + y], sch = [126, -262 + y];
  const armR = ledemaat(sch, 42, el, 38, pols, 26, '#472430', GA.jasS), q = quad(...el, 34, ...pols, 32), u = [q.ny, -q.nx], C = (z, w) => [pols[0] + u[0] * z + q.nx * w, pols[1] + u[1] * z + q.ny * w];
  const manch = p([C(-14, -32), C(14, -33), C(14, 33), C(-14, 32)], '#d8ccb0', 5);
  return [-124, 126].map((x) => ell(x, -262 + y, 44, 44, INK)).join('') + f(t, GA.jas) + f([[40, -330], [52, -330], [150, -284], [176, -180], [186, 20], [50, 20]], GA.jasS) + o(t) + p([[-20, -300], [20, -300], [30, 20], [-30, 20]], '#8a4a58', 5) + [-120, -70, -20].map((z) => ell(0, z, 8, 8, GOUD, 3)).join('') +
    arm(S, -1, [-124, -262 + y], l, { hand: 'plat' }) + p([[-90, -318], [90, -318], [104, -268], [0, -240], [-104, -268]], '#f4ead2', 6) + f([[30, -316], [89, -316], [102, -269], [10, -244]], '#a99d80') +
    g(galileoHoofd({ ...kop, vingers, hand: handVoor }) , { y: -318 + y, r: kr }) + (handVoor > 0.9 ? armR + manch + g(galileoHand(vingers), { y: -318 + y, r: kr }) : armR + manch + g(hand('rust', GA.huid[0], GA.huid[1], false), { x: pols[0], y: pols[1], r: (Math.atan2(u[1], u[0]) * 180) / Math.PI, s: 1.1 }));
}

// ---------- De rechter: silhouet achter de hoge balie. Oorsprong midden onder (de balierand) ----------
// hamer 0 = omhoog, 1 = op de balie; kantel: hoofd
export function rechter({ hamer: hk = 1, kantel = 0, kleur = '#120d18', rand = '#d98a4a', ogen: og = false } = {}) {
  const lijf = [[-190, 40], [-176, -150], [-120, -216], [-44, -240], [44, -240], [120, -216], [176, -150], [190, 40]];
  const kop = [[-56, 10], [-86, -34], [-92, -96], [-72, -120], [-70, -170], [-84, -178], [-78, -256], [78, -256], [84, -178], [70, -170], [72, -120], [92, -96], [86, -34], [56, 10], [24, 36], [-24, 36]];
  const vorm = (c) => f(lijf, c) + g(f(kop, c), { y: -256, r: kantel });
  const h = [lerp(236, 230, hk), lerp(-300, -64, hk)], a = lerp(-24, 90, hk);
  const armm = (c) => { const e = [lerp(226, 250, hk), lerp(-160, -120, hk)]; return f(quad(136, -170, 42, ...e, 34).q, c) + ell(...e, 34, 34, c) + f(quad(...e, 34, h[0], h[1], 24).q, c) + ell(h[0], h[1], 28, 28, c) + ell(136, -170, 42, 42, c); };
  const ham = g(hamer(), { x: h[0], y: h[1], r: a });
  return g(vorm(rand) + armm(rand), { x: -7, y: -5 }) + g(silhouet(ham, rand), { x: -5, y: -4 }) + vorm(kleur) + silhouet(ham, kleur) + armm(kleur) + f([[-30, -222], [30, -222], [22, -150], [0, -130], [-22, -150]], '#d9d0ba') + g(f([[-78, -196], [78, -196], [78, -182], [-78, -182]], rand, 0.8) + (og ? f([[-44, -92], [-14, -88], [-16, -78], [-42, -80]], '#f4ead2') + f([[44, -92], [14, -88], [16, -78], [42, -80]], '#f4ead2') : ''), { y: -256, r: kantel });
}

// ---------- Academieleden: silhouetten met bakkebaarden. Oorsprong op de bankrand (borsthoogte), hoogte ongeveer 330 ----------
const HAAR = [
  [[-62, -110], [-66, -160], [-30, -186], [34, -184], [66, -156], [62, -110]],
  [[-60, -120], [-44, -164], [0, -176], [44, -164], [60, -120]],
  [[-66, -104], [-84, -140], [-56, -150], [-60, -186], [-20, -176], [6, -200], [30, -174], [64, -182], [56, -148], [84, -136], [66, -104]],
  [[-90, -132], [-62, -140], [-58, -262], [58, -262], [62, -140], [90, -132], [80, -118], [-80, -118]],
];
const BAK = [
  [[56, -120], [88, -92], [98, -40], [80, 4], [46, 18], [40, -20]],
  [[56, -120], [80, -88], [112, -52], [84, -40], [100, -2], [62, 10], [40, -16]],
  [[56, -120], [76, -80], [82, -20], [60, 34], [36, 40], [34, -10]],
  [[56, -120], [94, -104], [108, -64], [92, -22], [58, -4], [42, -24]],
];
// buig 0..1: naar voren leunen; ogen: lichte spleetogen (gezicht naar ons toe), zonder ogen lijkt hij op de rug gezien
export function academielid(i = 0, { buig = 0, kantel = 0, ogen: og = false, look = 0, blink = 0, kleur = '#150f1e', rand = '#c4703a' } = {}) {
  const kop = [[-58, -120], [58, -120], [56, -30], [30, 14], [-30, 14], [-56, -30]], b = BAK[i % 4], w = 1 + ((i * 7) % 5) * 0.05;
  const romp = [[-138 * w, 30], [-138 * w, -30], [-116 * w, -84], [-44, -116], [44, -116], [116 * w, -84], [138 * w, -30], [138 * w, 30]];
  const K = { y: -122 + buig * 34, s: 1 + buig * 0.14, r: kantel };
  const vorm = (c) => g(f(romp, c), { sy: 1 - buig * 0.16 }) + g(f(kop, c) + f(HAAR[i % 4], c) + f(b, c) + f(b.map(([x, y]) => [-x, y]), c), K);
  return g(vorm(rand), { x: -6, y: -5 }) + vorm(kleur) + g((og ? [-1, 1].map((s) => f(blink ? [[s * 14, -72], [s * 40, -72], [s * 40, -68], [s * 14, -68]] : [[s * 12 + look * 5, -76], [s * 42 + look * 5, -80], [s * 38 + look * 5, -62], [s * 14 + look * 5, -62]], '#f4ead2') + (blink ? '' : f([[s * 27 - 5 + look * 11, -78], [s * 27 + 5 + look * 11, -78], [s * 27 + 5 + look * 11, -62], [s * 27 - 5 + look * 11, -62]], kleur))).join('') : '') + [-1, 1].map((s) => line([[s * 66, -84], [s * 78, -48], [s * 62, -10]], 5, rand)).join(''), K);
}
// Hele rij. x0: eerste plaats, stap: afstand, n: aantal. buig mag een getal zijn of een functie (i) => 0..1
export function academierij({ n = 7, stap = 260, x0 = 120, y = 0, s = 1, buig = 0, zaad = 0, ...rest } = {}) {
  return Array.from({ length: n }, (_, i) => g(academielid((i * 3 + zaad) % 4, { ...rest, buig: typeof buig === 'function' ? buig(i) : buig }), { x: x0 + i * stap + (((i + zaad) * 53) % 31) - 15, y, s: s * (0.94 + (((i + zaad) * 37) % 13) / 100) })).join('');
}

// ---------- Toegevoegd voor hoofdstuk 2 ----------
// Vrain-Lucas als jongen op het land, ongeveer 640 hoog. veer: ganzenveer achter het oor
const jongLijf = (d) => {
  const q = d * 10, t = [[-30, -186], [30, -186], [72, -164], [78, -126], [68, 16], [-68, 16], [-78, -126], [-72, -164]];
  return f(t, '#c9b894') + f([[22 + q, -186], [30, -186], [72, -164], [78, -126], [68, 16], [24 + q, 16]], '#857450') + o(t) + p([[-16, -206], [16, -206], [22, -180], [0, -158], [-22, -180]], VL.huid[1], 5) +
    [-1, 1].map((s) => p([[s * 50, -174], [s * 34, -180], [s * 24 + q, -60], [s * 40 + q, -56]], '#6b4a2c', 4)).join('') + p([[-44 + q, -78], [44 + q, -78], [66, 16], [-66, 16]], '#4f6b4a', 5) + f([[14 + q, -76], [42 + q, -76], [63, 14], [18 + q, 14]], '#273a2a') + g(p([[-13, -13], [12, -11], [11, 13], [-12, 12]], '#a3814a', 4), { x: -34, y: -14, r: 8 });
};
const JONG = { H: 214, T: 184, SW: 76, aw: 22, l1: 86, l2: 62, pw: 14, hs: 0.74, hx: 28, bw: 22, nek: 8, sz: 3, broek: ['#4f6b4a', '#273a2a'], schoen: ['#a5713f', '#6b421f'], mouw: ['#c9b894', '#857450'], mouwR: ['#a8976f', '#6d5e3e'], huid: VL.huid, lijf: jongLijf };
export const jongeVrain = ({ veer = false, ...P } = {}) => mens({ ...JONG, kop: (k) => g(vrainHoofd({ ...k, veer }), { sx: 1.02, sy: 0.88 }) }, P);

// Losse arm van Vrain-Lucas voor close-ups. Oorsprong: de greep van de hand. zij: 1 = komt van links, -1 = van rechts.
// hoek: graden waarmee de arm naar het lichaam toe daalt; lang: lengte van de mouw (laat die buiten beeld eindigen)
export function vrainArm({ zij = -1, hoek = 25, lang = 1100, hand: soort = 'greep', vast = '', hr = 0 } = {}) {
  const S = { ...vrainSpec({}), aw: 36, l1: lang, l2: 170 }, D = lang + 170 + GREEP * S.hs - 1, a = (hoek * Math.PI) / 180;
  return arm(S, -zij, [-zij * Math.cos(a) * D, Math.sin(a) * D], [0, 0], { hand: soort, vast, hr });
}

// ---------- Toegevoegd voor hoofdstuk 3 ----------
// Chasles als jonge man: zelfde kop en jas, maar met bruin haar en bruine bakkebaarden, zonder medaille
const jongHaar = (q) => p([[-80, -146], [-92, -196], [-70, -240], [-24, -262], [34, -256], [78, -232], [92, -190], [80, -146], [66 - q * 0.4, -178], [34 + q, -204], [-10 + q, -190], [-44 + q, -200], [-64, -176]], '#7a4a2a', 6) + f([[34, -253], [76, -230], [89, -190], [79, -152], [66, -181], [36 + q, -206], [50, -226]], '#45261a') + line([[-62, -222], [-30, -240], [8, -242]], 4, '#a5713f');
export const jongeChasles = (P = {}) => mens({ ...CHASLES, kop: ({ draai = 0, ...k }) => chaslesHoofd({ draai, zonderlijn: true, ...k }).replace(/#e4dfd3/g, '#7a4a2a').replace(/#97918c/g, '#45261a').replace(/#625c5c/g, '#2a1510') + jongHaar(draai * 16) }, { medaille: false, ...P });
// Losse mouw in een andere kleur, van dezelfde bouw als vrainArm. jas, huid: [kleur, schaduw]
export function andereArm({ jas = [CH.jas, CH.jasS], huid = CH.huid, zij = -1, hoek = 25, lang = 1100, hand: soort = 'greep', vast = '', hr = 0 } = {}) {
  const S = { ...vrainSpec({}), aw: 36, l1: lang, l2: 170, mouw: jas, mouwR: jas, huid, lap: null, vlek: false }, D = lang + 170 + GREEP * S.hs - 1, a = (hoek * Math.PI) / 180;
  return arm(S, -zij, [-zij * Math.cos(a) * D, Math.sin(a) * D], [0, 0], { hand: soort, vast, hr });
}

// ---------- Toegevoegd voor hoofdstuk 6 ----------
// Galileo zittend, in een lange toga. Oorsprong op de grond tussen de voeten, zithoogte 300 zoals de anderen op de getuigenbank. P: zie galileo()
export function galileoZit(P = {}) {
  const toga = [[-184, -330], [184, -330], [214, -262], [196, -30], [-196, -30], [-214, -262]];
  return [-1, 1].map((s) => p([[s * 40, -34], [s * 118, -34], [s * 150, -10], [s * 150, 0], [s * 36, 0]], s < 0 ? '#1f1d2a' : '#100e17', 5)).join('') + f(toga, GA.jas) + f([[44, -330], [184, -330], [214, -262], [196, -30], [70, -30], [84, -250]], GA.jasS) +
    line([[-120, -246], [-108, -60]], 5, GA.jasS) + line([[-40, -240], [-30, -60]], 5, GA.jasS) + line([[-212, -262], [-60, -246], [60, -246], [212, -262]], 5) + o(toga) + g(galileo(P), { y: -318 });
}
