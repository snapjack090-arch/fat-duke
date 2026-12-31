// Proefrun, short 1: de ballonrel van Leicester (1864). frame(t) geeft het SVG-beeld op tijdstip t (seconden).
// Met stem (Kokoro am_fenrir) en ondertiteling.
import { p, f, line, rect, g, text, silhouet, clamp, lerp, mix, prog, smooth, easeIn, easeOut, backOut, taper, INK } from '../../../assets/teken.mjs';
import { coxwell, geruchtman, loep, agent, agentHelm, toeschouwer, toeschouwerVoor } from '../../../assets/personages.mjs';
import { DEFS, DEFS_PARK, lucht, zon, hek, park, ballon, ballonDoek, ballonnetje, mand, vuur, streepdoek, reep, HALS } from '../../../assets/decors.mjs';

export const DUUR = 28;
export const SCENES = [0, 4, 10, 14, 20, 24];
export const KNAL = 27.6, ZWART = KNAL + 2 / 24;

// [van, tot, tekst]. \n = nieuwe regel
// Starttijd per stemregel (bron/stem/kort); de ondertitels volgen de stem
export const STEM = [0.35, 4.15, 6.02, 10.45, 14.25, 18.02, 20.15, 24.3, 26.22];
const ONDERTITELS = [
  [0.30, 1.51, 'THIS BALLOON\nIS ABOUT'],
  [1.51, 2.28, 'TO BE DESTROYED'],
  [2.28, 3.63, 'BY ITS OWN\nAUDIENCE.'],
  [4.10, 6.02, 'LEICESTER, ENGLAND,\n1864.'],
  [5.97, 7.57, 'AROUND\n50,000 PEOPLE'],
  [7.57, 8.31, 'CAME TO WATCH'],
  [8.31, 9.79, 'HENRY COXWELL\nFLY IT.'],
  [10.40, 11.49, 'THEN A RUMOUR\nSPREAD:'],
  [11.49, 12.16, 'THIS WASN\'T HIS'],
  [12.16, 13.24, 'BIGGEST BALLOON.'],
  [14.20, 15.09, 'AS TROUBLE GREW,'],
  [15.09, 16.57, 'COXWELL LET\nTHE GAS OUT.'],
  [17.97, 19.64, 'NOW IT WAS\nDEFINITELY SMALLER.'],
  [20.10, 21.38, 'THE CROWD TORE\nIT TO PIECES'],
  [21.38, 22.70, 'AND BURNED\nTHE BASKET.'],
  [24.25, 25.02, 'THE LOCALS EARNED'],
  [25.02, 25.89, 'A NEW NICKNAME:'],
];

const knipper = (t, ...m) => (m.some((x) => t >= x && t < x + 0.12) ? 1 : 0);
const cam = (inner, z, cx = 540, cy = 900, dx = 0, dy = 0) => g(inner, { x: cx - cx * z + dx, y: cy - cy * z + dy, s: z });
const schok = (t, t0, a = 30, d = 0.5) => (t < t0 || t > t0 + d ? [0, 0] : [Math.sin((t - t0) * 95) * a * (1 - (t - t0) / d) ** 2, Math.cos((t - t0) * 80) * a * (1 - (t - t0) / d) ** 2]);
const tussen = (t, a, b, v = 0.14) => smooth(prog(t, a, a + v)) * (1 - smooth(prog(t, b, b + v)));
const dun = (svg, w) => svg.replace(/stroke-width="[\d.]+"/g, `stroke-width="${w}"`);

// ---------- 1: de hele ballon, en dan het publiek ----------
function s1(t) {
  const O = 2.4, S = 3.2;
  const uit = easeOut(prog(t, 0, 0.85));
  const stop = 1 - smooth(prog(t, S, S + 0.12));
  const wieg = Math.sin(t * 2.6) * 3.4 * stop + (t > S ? -2.5 * Math.exp(-(t - S) * 5) * Math.cos((t - S) * 26) : 0);
  let m = '';
  [[1240, 0.8, 130, '#2a2036', '#8a5a4a', 0.12], [1385, 1.12, 176, '#100b18', '#e0a05a', 0]].forEach(([y, s, stap, kleur, rand, na], r) => {
    for (let i = 0; i < 1300 / stap; i++) {
      const x = -40 + i * stap + (r ? 0 : 50), op = backOut(prog(t, O + na + (i % 4) * 0.05, O + na + 0.4 + (i % 4) * 0.05));
      const draai = smooth(prog(t, S, S + 0.14)), doel = x < 540 ? 1 : -1, dir = lerp((i * 7 + r) % 3 ? -doel : doel, doel, draai);
      if (op > 0) m += g(toeschouwer(i * 3 + r, { dir, kantel: -24 * draai, kleur, rand }), { x, y: y + (1 - op) * 620 + Math.sin(t * 4 + i) * 4 * stop, s });
    }
  });
  const wereld = zon(540, 640, 300, '#fff0b8', '#ffd98a', t * 3) + park({ h: 1160 }) + f([[300, 1300], [780, 1296], [840, 1330], [250, 1332]], INK, 0.5) + g(ballon(), { x: 540, y: 1310, s: 0.79, r: wieg });
  return lucht('dag') + cam(wereld, lerp(5.2, 1, uit) + t * 0.008, 540, lerp(640, 760, uit), ...schok(t, S, 12)) + m;
}

// ---------- 2: vijftigduizend mensen, een agent, Coxwell ----------
function s2(t) {
  const pan = smooth(prog(t, 7.75, 8.75)) * 1130 + lerp(0, 60, prog(t, 4, 7.75));
  const rijen = [[830, 0.42, 82, '#4b6076', '#7d97a8', 6.65], [905, 0.52, 98, '#37485f', '#7d8a94', 6.3], [1000, 0.66, 122, '#262f46', '#a87e5e', 5.95], [1115, 0.84, 150, '#1a1930', '#c4824e', 5.6], [1255, 1.05, 186, '#100b18', '#e0a05a', 4.15]];
  let m = '';
  rijen.forEach(([y, s, stap, kleur, rand, t0], r) => {
    for (let i = 0; i < 1330 / stap; i++) {
      const op = backOut(prog(t, t0 + (i % 5) * 0.04, t0 + 0.36 + (i % 5) * 0.04));
      if (op > 0) m += g(toeschouwer(i * 3 + r * 2 + (i >> 2), { dir: 1, kantel: -6 - ((i * 5) % 9), kleur, rand }), { x: -60 + i * stap + ((r * 37) % 60), y: y + (1 - op) * 420 + Math.sin(t * 5 + i * 1.7 + r) * 5, s });
    }
  });
  // agent kijkt om en slikt
  const om = tussen(t, 6.55, 7.2), sl = Math.sin(prog(t, 7.4, 7.7) * Math.PI);
  const ag = agent({
    l: [-88, -440 + Math.sin(t * 3) * 3], r: [88, -440 + Math.cos(t * 3) * 3],
    kop: { look: om, wide: smooth(prog(t, 6.75, 6.9)) * 0.9, blink: knipper(t, 4.9, 6.5, 7.28) }, kr: om * 7 + sl * 4, slik: sl * 34,
  });
  // Coxwell tikt aan zijn pet
  const tik = smooth(prog(t, 8.75, 9.0)) * (1 - smooth(prog(t, 9.45, 9.7)));
  const cx = coxwell({ l: [-168, -410], buigR: lerp(-1, 1, tik), r: mix([170, -410], [98, -962 + (t > 9.05 && t < 9.2 ? 14 : 0)], tik), kop: { blink: knipper(t, 8.6, 9.15), look: lerp(-0.7, 0, smooth(prog(t, 8.6, 8.8))) }, kr: tik * 5 });
  const tel = t < 5.6 ? 0 : Math.round(easeIn(prog(t, 5.6, 6.95)) * 500) * 100;
  const kl = t >= 6.95 ? lerp(1.35, 1, easeOut(prog(t, 6.95, 7.1))) : 1;
  return lucht('dag') + zon(860 - pan * 0.12, 430, 120, '#fff0b8', '#ffd98a', t * 2) + g(
    park({ h: 1130, x0: -300, x1: 2700 }) +
    g(ballon(), { x: 2010, y: 1395, s: 1.02, r: Math.sin(t * 2) * 1.4 }) + m +
    f([[330, 1408], [650, 1404], [690, 1430], [300, 1432]], INK, 0.5) + g(ag, { x: 490, y: 1420, s: 0.93 }) +
    f([[1380, 1408], [1800, 1404], [1850, 1432], [1340, 1434]], INK, 0.5) + g(cx, { x: 1590, y: 1420, s: 1.04 }), { x: -pan }) +
    (tel && t < 7.95 ? text(tel.toLocaleString('en-US'), 540, 215, 150 * kl, { fill: '#ffd24a', sw: 26, op: 1 - prog(t, 7.75, 7.95) }) : '');
}

// ---------- 3: het gerucht ----------
const KOPX = (i) => 1500 + i * 540;
export const HOP = [11.5, 11.85, 12.2, 12.55], BOOS = 13.0;
function s3(t) {
  let dx = 0;
  // schokkerige camera: springt per kop
  HOP.forEach((h, i) => { dx = lerp(dx, KOPX(i) - 540, easeOut(prog(t, h - 0.07, h + 0.09))); });
  const uit = smooth(prog(t, 12.72, 12.95));
  dx = lerp(dx, KOPX(2) - 540, uit);
  const z = lerp(lerp(1, 1.25, prog(t, 11.43, 11.59)), lerp(0.68, 0.76, prog(t, 13, 14)), uit);
  // man: vergrootglas, dan fluisteren achter zijn hand
  const fl = smooth(prog(t, 10.98, 11.2)), r = mix([112, -640], [142, -520], fl);
  const man = t < 11.7 ? geruchtman({
    knopen: [-560], // lagere knopen lezen als apostrof in de ondertitel
    r, l: mix([-190, -440], [-112, -838], fl), buigL: lerp(1, -1, fl),
    vastR: g(loep({ look: Math.sin(t * 5) * 0.7, blink: knipper(t, 10.55) }), { x: r[0], y: r[1], r: lerp(-14, 38, fl), s: 1.05 }),
    kop: { look: lerp(0.3, 0.95, fl), lookY: -0.6 * (1 - fl), knijp: 0.35, lift: 1 - fl, brow: 0.4, blink: knipper(t, 10.55), praat: fl * Math.abs(Math.sin(t * 17)) }, kr: lerp(-3, 6, fl), ky: Math.sin(t * 3) * 3,
  }) : '';
  const b = smooth(prog(t, BOOS, BOOS + 0.09));
  let m = '';
  for (let i = t < 11.7 ? 0 : -2; i < 9; i++) m += g(toeschouwerVoor(i + 5, { kleur: '#33202f', rand: '#7d4a3c', oog: '#c9b48c', boos: b }), { x: KOPX(i) - 270, y: 1090, s: 1.55 });
  for (let i = 0; i < 7; i++) {
    const h = HOP[i] ?? 12.7, weet = smooth(prog(t, h, h + 0.1));
    m += g(toeschouwerVoor(i + 4, { wide: weet * (1 - b), boos: b, look: t < h + 0.16 ? -0.9 : t < 12.8 ? 0.9 : 0, schuin: weet * 6 * (1 - b), blink: knipper(t, h + 0.05) }), { x: KOPX(i), y: 1290 + b * 14, s: 2.05 });
  }
  // tekstwolkje met ballon springt van hoofd naar hoofd; de ballon krimpt telkens
  let w = '';
  if (t > 11.12) {
    const P = [[815, 400], ...HOP.map((_, i) => [KOPX(i) + 40, 460])], T = [11.12, ...HOP];
    const n = Math.max(0, T.findLastIndex((a) => t >= a - 0.06)), k = n ? smooth(prog(t, T[n] - 0.06, T[n] + 0.12)) : 1;
    const q = mix(P[Math.max(0, n - 1)], P[n], k), kr = [0.2, 0.17, 0.14, 0.11, 0.075][n];
    const vorm = [[-150, -60], [-110, -190], [0, -236], [110, -190], [150, -60], [100, 50], [10, 72], [-34, 140], [-50, 64], [-110, 40]];
    w = g(p(vorm, '#f4ead2', 8) + f([[60, -212], [110, -190], [150, -60], [100, 50], [10, 72], [74, -30]], '#c9b48c') + g(dun(ballonDoek(), 26), { y: -80 + 534 * kr, s: kr }),
      { x: q[0], y: q[1] - (n ? Math.sin(k * Math.PI) * 130 : 0), s: n ? 0.85 : 0.95 * backOut(prog(t, 11.12, 11.3)) });
  }
  const [sx, sy] = schok(t, BOOS, 20, 0.35);
  return streepdoek(dx * 0.35) + rect(0, 0, 1080, 1920, '#1a0c1c', 0.18) +
    g(g(man, { x: 460, y: 2190, s: 1.65 }) + m + w, { x: 540 - (dx + 540) * z + sx, y: 1000 - 1000 * z + sy, s: z });
}

// ---------- 4: leeglopen, stilte, "definitely smaller" ----------
export const LEEG = [14.75, 17.12];
function s4(t) {
  const k = prog(t, ...LEEG), slap = 0.92 * k ** 1.25 + 0.08 * easeIn(k), tr = t > LEEG[0] && k < 1 ? 1 : 0;
  const trek = smooth(prog(t, 14.45, 14.68)), los = smooth(prog(t, 17.0, 17.12));
  const naar = tussen(t, 18.05, 19.0, 0.18), pub = smooth(prog(t, 19.0, 19.15));
  const mandX = 800, Y = 1400, s = 0.94;
  let m = '';
  [[1085, 0.62, 118, '#262f46', '#a87e5e'], [1180, 0.8, 150, '#1a1930', '#c4824e']].forEach(([y, q, stap, kleur, rand], r) => {
    for (let i = 0; i < 1300 / stap; i++) m += g(toeschouwerVoor(i * 3 + r, { kleur, rand, boos: 1, look: (i * stap < 540 ? 1 : -1) * 0.7, blink: knipper(t, 14.4 + ((i * 7) % 5) * 0.4) }), { x: -40 + i * stap + r * 40, y: y + (t < 17.12 ? Math.sin(t * 6 + i * 2) * 4 : 0), s: q });
  });
  const hr = mix([lerp(176, 196, trek), lerp(-930, -740, trek) + Math.sin(t * 46) * 5 * tr], [172, -400], los);
  const cx = coxwell({ l: [-168, -410], r: hr, buigR: lerp(1, -1, los), kop: { look: t < 14.4 ? -0.8 : t < 17.05 ? 0.7 : naar * 1.1 - pub * 0.75, lookY: t < 17.05 ? -0.7 : naar * 0.9, blink: knipper(t, 14.25, 16.1, 18.97, 19.6), wide: pub * 0.55 }, kr: naar * 9 - pub * 3 });
  const CX = 400, CS = 1.06, hand = [CX + hr[0] * CS, Y + 8 + hr[1] * CS];
  const koord = los < 1 ? line([[hand[0] + 4, hand[1] + 130], [hand[0] + 2, hand[1]], [lerp(mandX - 90, mandX - 40, slap), Y + s * (HALS + 194 * slap) - 60 * (1 - slap)]], 7, '#e6d6b0') : '';
  let gas = '';
  if (tr) for (let i = 0; i < 7; i++) { const q = (t * 2.6 + i / 7) % 1; gas += f([[0, -26], [30, 0], [6, 30], [-28, 6]].map(([x, y]) => [mandX + 40 + (i % 2 ? 1 : -1) * q * (150 + i * 28) + x * (1 + q), Y - 300 * (1 - slap * 0.3) - q * 120 + y * (1 + q)]), '#f4ead2', 0.5 * (1 - q)); }
  const e = smooth(prog(t, 18.5, 19.95));
  return lucht('dag') + zon(300, 420, 120, '#fff0b8', '#ffd98a', Math.min(t, 17.2) * 2) + cam(park({ h: 1010 }) + m + f([[-300, 1290], [1400, 1290], [1400, 2500], [-300, 2500]], '#36623d') + f([[-300, 1560], [1400, 1545], [1400, 1740], [-300, 1760]], '#4d7f47') + hek(1296, '#2a1c22', 100, 150) + f([[180, Y], [1000, Y - 6], [1040, Y + 26], [150, Y + 28]], INK, 0.5) +
    g(ballon({ slap, tril: tr * (0.5 + k * 0.6), t }), { x: mandX, y: Y, s, r: tr * Math.sin(t * 27) * lerp(1.5, 7, k) * (1 - k * 0.4) }) + gas + koord + g(cx, { x: CX, y: Y + 8, s: CS }), lerp(1, 1.72, e), lerp(540, 330, e), 560, 0, 160 * e);
}

// ---------- 5: de stofwolk en het vuur ----------
export const SCHEUR = [20.12, 20.5, 20.88, 21.26, 21.64, 21.95], BRAND = 22.2, FLUIT = 20.55, ZUIG = 21.55;
function wolk(t, R) {
  const st = Math.floor(t * 12), rn = (i, k) => ((i * 73 + st * 31 + k * 17) % 97) / 97 - 0.5;
  const pof = (n, r, br, c, d, off) => Array.from({ length: n }, (_, i) => {
    const h = (i / n) * Math.PI * 2 + off, x = Math.cos(h) * r + rn(i, 1) * 34, y = Math.sin(h) * r * 0.82 + rn(i, 2) * 34, b = br * (1 + rn(i, 3) * 0.3);
    const v = Array.from({ length: 7 }, (_, k) => [x + Math.cos(k * 0.9 + i) * b, y + Math.sin(k * 0.9 + i) * b]);
    return [p(v, d, 7), f(v.map(([a, q]) => [x + (a - x) * 0.72 - b * 0.16, y + (q - y) * 0.7 - b * 0.2]), c)];
  }).reduce((a, [u, w]) => [a[0] + u, a[1] + w], ['', '']).join('');
  return p(Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.628) * R * 0.9, Math.sin(i * 0.628) * R * 0.74]), '#cdb28a', 7) + pof(13, R, R * 0.36, '#cdb28a', '#8f7152', 0) + pof(8, R * 0.5, R * 0.42, '#e2cda2', '#b89a70', 0.4) + pof(3, R * 0.16, R * 0.34, '#efdfb6', '#cdb28a', 1);
}
function brand(t) {
  const a = t - BRAND, op = backOut(prog(t, BRAND, BRAND + 0.3)), Z = '#0c0206';
  let m = '', vonk = '';
  for (let i = 0; i < 7; i++) {
    const x = -20 + i * 185, y = 1420 - Math.abs(Math.sin(t * 7 + i * 1.9)) * 46, V = i % 2 ? -1 : 1, hx = x + V * 66 + Math.sin(t * 9 + i) * 20;
    if (i !== 1 && i !== 3 && i !== 5) m += taper(x + V * 60, y + 40, 40, x + V * 124, y - 200, 30, Z, Z) + taper(x + V * 124, y - 200, 30, hx + V * 40, y - 470, 22, Z, Z) + p([[-34, -30], [26, -38], [36, 10], [10, 34], [-32, 24]].map(([q, w]) => [q + hx + V * 40, w + y - 485]), Z);
    if (i === 4) m += g(silhouet(agentHelm(), '#ff8a3c'), { x: hx + V * 40 - 6, y: y - 335 }) + g(silhouet(agentHelm(), Z), { x: hx + V * 40, y: y - 330 });
    m += g(toeschouwer(i * 3 + 1, { dir: x < 540 ? 1 : -1, kantel: -12, kleur: Z, rand: '#ff8a3c', oog: '#ffd27a' }), { x, y, s: 1.2 });
  }
  for (let i = 0; i < 22; i++) { const q = (a * 0.55 + i * 0.137) % 1; vonk += f([[-7, 0], [0, -11], [7, 0], [0, 11]].map(([x, y]) => [540 + Math.sin(i * 2.7 + q * 4) * (120 + q * 380) + x, 1000 - q * 1000 + y]), i % 2 ? '#ffd24a' : '#ff8a3c', 1 - q * 0.6); }
  return cam(lucht('rood') + zon(540, 780, 330, '#ffd27a', '#ff7a3c', t * 5) + silhouet(park({ h: 1080 }), '#2d0711') +
    g(g(vuur(t, 128, 620, 7), { y: -90 }) + mand(true) + g(vuur(t + 3, 130, 230, 6), { y: 10 }), { x: 540, y: 1130, s: 1.35 * op }) + vonk + m, 1.04 + a * 0.05, 540, 900, ...schok(t, BRAND, 24)) + (a < 0.1 ? rect(0, 0, 1080, 1920, '#ffb04a', 0.8) : '');
}
function s5(t) {
  if (t >= BRAND) return brand(t);
  const G = ZUIG, laatste = SCHEUR.findLast((x) => t >= x) ?? 19;
  const stoot = Math.exp(-(t - laatste) * 9), R = 285 + stoot * 34, X = 610, Y = 800;
  // armen en hoeden die uit de wolk steken
  let bu = '', rp = '', gel = '', m = '';
  for (let i = 0; i < 9; i++) {
    const st = Math.floor(t * 8 + i * 0.37), h = (((st * 97 + i * 151) % 360) * Math.PI) / 180, L = R * (1.2 + ((st * 13 + i * 29) % 10) / 28);
    const x = Math.cos(h), y = Math.sin(h) * 0.9, kl = [['#7a3355', '#40162f'], ['#2f6250', '#16332b'], ['#4a4a66', '#24233a']][i % 3];
    if (i < 6) bu += taper(X + x * R * 0.7, Y + y * R * 0.7, 44, X + x * L, Y + y * L, 30, ...kl) + g(p([[-36, -28], [14, -40], [42, -16], [40, 24], [10, 42], [-34, 32]], i % 2 ? '#dba380' : '#b9784f') + line([[2, -34], [8, -8]], 4) + line([[20, -34], [26, -6]], 4), { x: X + x * (L + 22), y: Y + y * (L + 22), r: (h * 180) / Math.PI });
    else bu += g(p([[-52, 0], [-60, -130], [60, -130], [52, 0]], '#322845') + p([[-58, -36], [58, -36], [54, 0], [-54, 0]], '#c98f2b', 5) + p([[-92, 0], [92, 0], [80, 20], [-80, 20]], '#322845'), { x: X + x * L * 1.12, y: Y + y * L * 1.1, r: (st * 61) % 360 });
  }
  SCHEUR.forEach((q, j) => {
    const a = t - q;
    if (a >= 0 && a < 1.1) for (let i = 0; i < 5; i++) { const h = -Math.PI * (0.1 + 0.8 * ((i * 0.23 + j * 0.31) % 1)), v = 1000 + ((i * 131 + j * 71) % 500); rp += g(reep(i + j, t * 14), { x: X + Math.cos(h) * v * a, y: Y - 60 + Math.sin(h) * v * a + 1500 * a * a, r: i * 50 + a * 300, s: 0.75 }); }
  });
  // agent fluit en wordt de wolk in getrokken
  const zuig = easeIn(prog(t, G, G + 0.38)), rek = Math.sin(prog(t, G - 0.12, G + 0.1) * Math.PI);
  const ag = t < G + 0.38 ? g(agent({ buigL: t > G - 0.05 ? -1 : 1,
    l: mix([-88, -440], [-150, -930], smooth(prog(t, G - 0.1, G + 0.05))), r: mix(mix([88, -440], [70, -850], smooth(prog(t, 20.25, 20.45))), [330, -720], smooth(prog(t, G - 0.12, G))),
    kop: { look: 0.5, wide: t > G - 0.12 ? 1 : 0.2, fluit: t > 20.45 }, kr: t > FLUIT && t < G ? Math.sin(t * 60) * 2 : 0,
  }), { x: lerp(170, X, zuig), y: lerp(1420, 1080, zuig), s: lerp(0.98, 0.45, zuig), r: zuig * 60 + rek * 8 }) : '';
  if (t > FLUIT && t < G) for (const [q, w] of [[-84, 1], [-50, 1.25], [-16, 1]]) { const h = (q * Math.PI) / 180, r0 = 70 + ((t * 9) % 1) * 24; gel += line([[240 + Math.cos(h) * r0, 540 + Math.sin(h) * r0], [240 + Math.cos(h) * (r0 + 52 * w), 540 + Math.sin(h) * (r0 + 52 * w)]], 9, '#ffd24a'); }
  // zijn helm vliegt er weer uit
  const hh = t - (G + 0.36), helm = hh > 0 ? g(agentHelm(), { x: X - 530 * hh, y: 560 - 700 * hh + 1300 * hh * hh, r: -hh * 420 }) : '';
  for (let i = 0; i < 8; i++) m += g(toeschouwer(i * 3, { dir: i * 160 < X ? 1 : -1, kantel: -10, kleur: '#33202f', rand: '#7d4a3c' }), { x: -20 + i * 165, y: 1130 - Math.abs(Math.sin(t * 8 + i * 2)) * 36, s: 1.0 });
  return cam(streepdoek(200) + rect(-300, -400, 1700, 2700, '#1a0c1c', 0.3) + m + f([[-300, 1330], [1400, 1300], [1400, 2400], [-300, 2400]], '#2c1a2a') + f([[200, 1330], [980, 1320], [1040, 1372], [140, 1376]], INK, 0.5) + bu + (zuig > 0.4 ? ag : '') + g(wolk(t, R), { x: X, y: Y }) + rp + helm + (zuig > 0.4 ? '' : ag) + gel, 1.06, 540, 900, ...schok(t, laatste, 30, 0.3));
}

// ---------- 6: Balloonatics ----------
function s6(t) {
  const woord = t >= 26.2 ? text('BALLOONATICS.', 520, 1530, 148 * lerp(1.5, 1, easeOut(prog(t, 26.2, 26.36))), { fill: '#ffd24a', r: -3, sw: 26 }) : '';
  if (t >= ZWART) return rect(0, 0, 1080, 1920, '#000000') + woord;
  const pak = smooth(prog(t, 26.0, 26.2)), toon = backOut(prog(t, 26.2, 26.48)), bons = t >= KNAL ? 1 : 0;
  const kn = Math.sin(prog(t, 26.95, 27.2) * Math.PI) + Math.sin(prog(t, 27.22, 27.45) * Math.PI) * 0.7;
  const r = mix(mix([-64, -520], [90, -380], pak), [262, -650], toon);
  const bal = t > 26.4 && !bons ? g(ballonnetje(Math.sin(t * 3) * 10), { x: r[0], y: r[1] - 10, s: backOut(prog(t, 26.38, 26.56)) * 1.15, r: 4 }) : '';
  const sj = g(reep(1, t * 2), { x: -92, y: -610, r: 84, s: 0.72 }) + g(reep(0, 0.4), { y: -738, s: 0.86 });
  const kijk = t < 24.8 ? 0.8 : t < 26.1 ? 0 : 0.85;
  const man = geruchtman({ l: [66, -470], r, sjaal: sj, vastR: bal, buigR: lerp(-1, 1, clamp(toon)), kop: { look: kijk * (1 - tussen(t, 26.85, 27.5)), lookY: t > 26.2 && t < 26.85 ? -0.8 : 0, blink: knipper(t, 24.75, 26.05) || (t > 26.98 && t < 27.42 ? 1 : 0), knijp: bons ? 0 : 0.35, wide: bons, lift: smooth(prog(t, 25.2, 25.35)) * (1 - prog(t, 26, 26.1)) }, ky: kn * 16 + Math.sin(t * 2.2) * 2, kr: kn * 2 });
  let ster = '', vonk = '';
  if (bons) { const [a, b] = [430 + 1.05 * 266, 1415 - 1.05 * 850], v = Array.from({ length: 18 }, (_, i) => { const h = (i / 18) * Math.PI * 2, q = i % 2 ? 60 : 150; return [a + Math.cos(h) * q, b + Math.sin(h) * q]; }); ster = p(v, '#ffd24a', 8) + f(v.map(([x, y]) => [a + (x - a) * 0.55, b + (y - b) * 0.55]), '#fff3d6'); }
  for (let i = 0; i < 12; i++) { const q = (t * 0.4 + i * 0.137) % 1; vonk += f([[-6, 0], [0, -9], [6, 0], [0, 9]].map(([x, y]) => [850 + Math.sin(i * 2.7 + q * 5) * (50 + q * 90) + x, 1160 - q * 620 + y]), i % 2 ? '#ffd24a' : '#ff8a3c', 1 - q); }
  return cam(lucht('avond') + zon(850, 1080, 190, '#e8804a', '#ff8a4c', t * 1.5) + park({ avond: true, h: 1120 }) +
    f([[560, 1420], [1000, 1410], [1130, 1470], [480, 1476]], '#d8743a', 0.35) + f([[180, 1400], [660, 1396], [600, 1436], [120, 1440]], INK, 0.55) +
    f([[640, 1400], [1060, 1396], [1080, 1424], [620, 1428]], INK, 0.6) + g(g(vuur(t, 130, 330, 6), { y: -120 }) + mand(true) + g(vuur(t + 2, 110, 120, 5), { y: 4 }), { x: 850, y: 1410, s: 0.95 }) + vonk +
    g(man, { x: 430, y: 1415, s: 1.05 }) + ster, lerp(1, 1.13, prog(t, 24, ZWART)), 520, 760) + woord;
}

export function frame(t) {
  const n = clamp(SCENES.findLastIndex((x) => t >= x - 1e-6), 0, 5);
  const c = ONDERTITELS.find(([a, b]) => t >= a - 1e-6 && t < b - 1e-6);
  const pop = c ? lerp(0.88, 1, easeOut(prog(t, c[0], c[0] + 0.1))) : 1;
  const r = c ? c[2].split('\n') : [];
  const onder = r.map((q, i) => text(q, 500, (r.length > 1 ? 1470 : 1520) + i * 112, 96 * pop, { sw: 19, ls: 1 })).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${DEFS}${DEFS_PARK}</defs>${[s1, s2, s3, s4, s5, s6][n](t)}` +
    (t >= ZWART ? '' : rect(0, 0, 1080, 1920, 'url(#vignet)')) + onder + '</svg>';
}
