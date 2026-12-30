// Decors van 1080x1920. Verlopen mogen hier wel, op personages niet.
import { p, f, line, ell, rect, g, INK } from './teken.mjs';

export const grad = (id, stops) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([k, c]) => `<stop offset="${k}" stop-color="${c}"/>`).join('')}</linearGradient>`;

export const DEFS =
  grad('dag', [[0, '#0d2438'], [0.4, '#1f5a73'], [0.72, '#d99a4e'], [1, '#f2cf7c']]) +
  grad('rood', [[0, '#1c0510'], [0.45, '#7d1220'], [0.85, '#e0502c'], [1, '#f59a45']]) +
  grad('hoog', [[0, '#07111f'], [0.5, '#143a52'], [1, '#c4703a']]) +
  grad('kamer', [[0, '#0a0a14'], [1, '#1c1a2c']]) +
  '<radialGradient id="vignet" cx="0.5" cy="0.46" r="0.78"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.72"/></radialGradient>';

// Art-decozon met harde stralen
export function zon(x, y, r, kleur, straal, draai = 0) {
  let s = '';
  for (let i = 0; i < 18; i++) {
    const a = ((i * 20 + draai) * Math.PI) / 180, b = a + 0.13;
    s += f([[x, y], [x + Math.cos(a) * 2400, y + Math.sin(a) * 2400], [x + Math.cos(b) * 2400, y + Math.sin(b) * 2400]], straal, 0.13);
  }
  return s + ell(x, y, r * 1.22, r * 1.22, straal).replace('/>', ' fill-opacity="0.3"/>') + ell(x, y, r, r, kleur);
}

export const lucht = (id) => rect(-300, -400, 1680, 3300, `url(#${id})`);
// Voor liggend beeld van 1920x1080, met ruimte voor camerabeweging
export const luchtBreed = (id) => rect(-400, -200, 2720, 1480, `url(#${id})`);

export function schuur(x, y, s, a, b, dak) {
  return g(
    f([[-150, 0], [-150, -190], [-96, -290], [0, -350], [96, -290], [150, -190], [150, 0]], a) +
      f([[30, 0], [30, -331], [96, -290], [150, -190], [150, 0]], b) +
      f([[-172, -178], [-108, -304], [0, -374], [108, -304], [172, -178], [146, -186], [92, -284], [0, -344], [-92, -284], [-146, -186]], dak) +
      f([[-54, 0], [-54, -130], [54, -130], [54, 0]], dak) + line([[-50, -4], [50, -126]], 7, a) + line([[50, -4], [-50, -126]], 7, a) +
      f([[-22, -210], [22, -210], [22, -258], [-22, -258]], dak),
    { x, y, s },
  );
}

export function hek(y, kleur, h = 120, stap = 170) {
  let s = '';
  for (let x = -260; x < 1400; x += stap) s += f([[x, y + 10], [x + 4, y - h], [x + 15, y - h - 16], [x + 26, y - h], [x + 30, y + 10]], kleur);
  return s + f([[-300, y - h * 0.8], [1400, y - h * 0.84], [1400, y - h * 0.66], [-300, y - h * 0.62]], kleur) + f([[-300, y - h * 0.4], [1400, y - h * 0.43], [1400, y - h * 0.25], [-300, y - h * 0.22]], kleur);
}

export function erf(rood = false) {
  const k = rood
    ? { h1: '#4d0d1a', h2: '#2d0711', gr: '#14040a', a: '#1d060d', b: '#12030a', d: '#0c0206' }
    : { h1: '#8a5a38', h2: '#53382f', gr: '#2c2026', a: '#8b2b2c', b: '#4d141d', d: '#1c0e16' };
  return (
    f([[-300, 1330], [60, 1220], [420, 1290], [820, 1190], [1400, 1300], [1400, 1700], [-300, 1700]], k.h1) +
    f([[-300, 1430], [260, 1340], [700, 1400], [1400, 1330], [1400, 1800], [-300, 1800]], k.h2) +
    schuur(860, 1430, 1.15, k.a, k.b, k.d) +
    hek(1470, k.d) +
    f([[-300, 1470], [500, 1450], [1400, 1480], [1400, 2400], [-300, 2400]], k.gr) +
    f([[-300, 1620], [200, 1600], [900, 1650], [1400, 1610], [1400, 1660], [860, 1690], [100, 1650], [-300, 1670]], INK, 0.45)
  );
}

export function ketel(x, y, t, vlam = true) {
  let v = '';
  if (vlam) for (let i = 0; i < 6; i++) {
    const h = 170 + 50 * Math.sin(t * 11 + i * 2.1), fx = -190 + i * 76;
    v += f([[fx - 38, 20], [fx - 16, -h * 0.5], [fx + 6 * Math.sin(t * 9 + i), -h], [fx + 20, -h * 0.4], [fx + 38, 20]], i % 2 ? '#f0a02e' : '#d8481f');
  }
  const pot = [[-190, -330], [-214, -200], [-168, -70], [-80, -26], [80, -26], [168, -70], [214, -200], [190, -330]];
  return g(
    p([[-190, 26], [190, 26], [160, -8], [-160, -8]], '#3a2418') + v +
      p(pot, '#3a4152', 7) + f([[40, -330], [187, -326], [210, -200], [165, -73], [79, -30], [10, -30], [90, -150]], '#171a26') +
      line([[-168, -290], [-184, -200], [-150, -110]], 9, '#7f8aa3') +
      ell(0, -330, 200, 48, '#232838', 7) + ell(0, -326, 174, 36, '#e2d3a0', 4) +
      f([[-120, -334], [-40, -350], [30, -340], [-30, -326]], '#fbf3d0'),
    { x, y },
  );
}

export function kamer() {
  let pl = '';
  for (let i = 0; i < 8; i++) pl += line([[i * 160 - 60, -300], [i * 160 - 60, 1340]], 5, '#07070f');
  return (
    rect(-300, -400, 1680, 2700, 'url(#kamer)') + pl +
    f([[-300, 60], [-300, -400], [420, -400], [1300, 1340], [180, 1340]], '#2f3f63', 0.75) +
    f([[-300, -120], [-300, -400], [160, -400], [860, 1340], [420, 1340]], '#5673a0', 0.45)
  );
}

export function tafel() {
  return (
    p([[-300, 1330], [1400, 1330], [1400, 1430], [-300, 1430]], '#8a5530', 7) +
    f([[-300, 1330], [660, 1330], [520, 1430], [-300, 1430]], '#b87842') +
    p([[-300, 1430], [1400, 1430], [1400, 2400], [-300, 2400]], '#24130f', 7) +
    [1560, 1700, 1840].map((y) => line([[-300, y], [1400, y]], 6, '#120807')).join('')
  );
}

export function bord(x, y) {
  return ell(x, y + 12, 228, 50, INK) + ell(x, y, 224, 46, '#e8e2d2', 6) + ell(x + 14, y + 4, 160, 28, '#a9a294');
}

// ---------- Ballonrel van Leicester ----------
export const DEFS_PARK =
  grad('avond', [[0, '#0a0a1c'], [0.4, '#2b1c45'], [0.66, '#8a3348'], [0.8, '#d9743c']]) +
  grad('mist', [[0, '#14283a'], [1, '#54707c']]);

const ROOD = '#c23a32', ROOD_S = '#741827', CREME = '#efdfb6', CREME_S = '#a08a60';
const VOL = [[56, 0, 0], [150, 0, -110], [290, 0, -240], [425, 0, -390], [512, 0, -560], [524, 0, -720], [462, 0, -870], [330, 0, -985], [160, 0, -1050], [4, 0, -1068]];
const SLAP = [[30, 0, 0], [70, 0, -45], [96, 6, -96], [100, 26, -150], [92, 66, -190], [80, 116, -190], [68, 160, -150], [54, 186, -96], [36, 196, -48], [4, 200, -10]];
// Ballondoek vanaf de hals. slap: 0 = vol, 1 = leeg zakje. tril: rimpelen tijdens het leeglopen
export function ballonDoek({ slap = 0, tril = 0, t = 0 } = {}) {
  const pr = VOL.map((v, i) => v.map((q, j) => q + (SLAP[i][j] - q) * slap)).map(([w, x, y], i) => [w * (1 - 1.5 * slap * slap * (1 - slap)) * (1 + tril * 0.13 * Math.sin(i * 2.4 + t * 38)), x + tril * 18 * Math.sin(i * 1.1 - t * 30) * (i / 9), y]);
  const nor = pr.map((_, i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(9, i + 1)], dx = b[1] - a[1], dy = b[2] - a[2], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; });
  const pt = (i, u, z = 0) => [pr[i][1] + nor[i][0] * u * pr[i][0], pr[i][2] + nor[i][1] * u * pr[i][0] + z];
  const N = 9, U = Array.from({ length: N + 1 }, (_, k) => Math.sin(((k / N) - 0.5) * Math.PI));
  let s = '';
  for (let k = 0; k < N; k++) {
    const donker = k >= 6;
    s += f([...pr.map((_, i) => pt(i, U[k])), ...pr.map((_, i) => pt(9 - i, U[k + 1]))], k % 2 ? (donker ? CREME_S : CREME) : donker ? ROOD_S : ROOD);
  }
  for (let k = 1; k < N; k++) s += line(pr.map((_, i) => pt(i, U[k])), 4);
  // gouden band met driehoeken, buigt mee met de bolling
  const zak = 60 * (1 - slap), rij = (i) => Array.from({ length: 13 }, (_, k) => { const u = Math.sin(((k / 12) - 0.5) * Math.PI); return pt(i, u, zak * (1 - u * u)); });
  const onder = rij(4), boven = rij(5);
  s += p([...onder, ...boven.slice().reverse()], '#d8a83a', 6) + f([...onder.slice(8), ...boven.slice(8).reverse()], '#8a6320');
  for (let k = 0; k < 12; k++) s += f([onder[k], onder[k + 1], [(boven[k][0] + boven[k + 1][0]) / 2, (boven[k][1] + boven[k + 1][1]) / 2]], k >= 8 ? '#3a0e1c' : '#741827');
  return s + `<polygon points="${[...pr.map((_, i) => pt(i, -1)), ...pr.map((_, i) => pt(9 - i, 1))].map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
}

// Rieten mand, oorsprong midden onder
export function mand(verkoold = false) {
  const [a, b, c, d] = verkoold ? ['#3a1d18', '#1e0d0e', '#5e2a1c', '#140809'] : ['#b57a3e', '#6b421f', '#dba75c', '#4a2a16'];
  let s = f([[-118, 0], [-136, -166], [136, -166], [118, 0]], a) + f([[34, 0], [40, -166], [136, -166], [118, 0]], b);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) if ((r + k) % 2 === 0) s += f([[-114 + k * 34, -14 - r * 36], [-86 + k * 34, -14 - r * 36], [-86 + k * 34, -34 - r * 36], [-114 + k * 34, -34 - r * 36]], k > 3 ? d : c);
  return s + `<polygon points="-118,0 -136,-166 136,-166 118,0" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + p([[-150, -160], [150, -160], [146, -192], [-146, -192]], verkoold ? '#4a2219' : '#dba75c', 6);
}
const zandzak = (x) => line([[x, -176], [x, -120]], 5) + p([[x - 20, -122], [x + 20, -122], [x + 28, -62], [x - 28, -62]], '#cbb98c', 5) + f([[x + 4, -120], [x + 18, -120], [x + 25, -64], [x + 6, -64]], '#857350');

// Complete ballon, oorsprong onder de mand; de hals zit op y = -390
export const HALS = -390;
export function ballon(opt = {}) {
  const { slap = 0 } = opt, hy = HALS + (HALS * -1 - 196) * slap;
  const touw = (x, y, u) => line([[x, -180], [u, hy + y]], 6, '#d9c391');
  const k = 1 - slap;
  return line([[-128, -180], [-300 * k - 60 * slap, hy - 250 * k]], 6, '#7d6a42') + line([[128, -180], [300 * k + 60 * slap, hy - 250 * k]], 6, '#7d6a42') +
    g(ballonDoek(opt), { y: hy }) + (slap < 0.98 ? touw(-128, -112 * k, -150 * k - 40 * slap) + touw(128, -112 * k, 150 * k + 40 * slap) + touw(-50, 0, -50 * k) + touw(50, 0, 50 * k) : '') +
    mand() + zandzak(-104) + zandzak(104);
}

// Hoekige vlammen, oorsprong midden onder
export function vuur(t, b = 150, h = 300, n = 6) {
  const laag = (sch, c, c2, fase) => Array.from({ length: n }, (_, i) => {
    const x = ((i + 0.5) / n - 0.5) * 2 * b * (0.7 + sch * 0.3), w = (b / n) * 1.7, H = h * sch * (0.62 + 0.38 * Math.sin(t * 10 + i * 2.3 + fase)) * (1 - 0.45 * Math.abs((i + 0.5) / n - 0.5) * 2), z = 14 * Math.sin(t * 8 + i + fase);
    return f([[x - w, 0], [x - w * 0.9, -H * 0.34], [x - w * 0.3 + z * 0.4, -H * 0.62], [x + z, -H], [x + w * 0.35 + z * 0.3, -H * 0.55], [x + w * 0.9, -H * 0.3], [x + w, 0]], i % 2 ? c : c2);
  }).join('');
  return laag(1, '#d8481f', '#a82a1c', 0) + laag(0.68, '#f0a02e', '#e8751f', 1.4) + laag(0.36, '#ffe38a', '#ffd24a', 2.9);
}

const boom = (x, y, s, a, b, st) => g(f([[-12, 0], [-9, -90], [9, -90], [12, 0]], st) + f([[-96, -80], [-112, -150], [-70, -230], [-6, -266], [66, -236], [108, -160], [92, -80], [10, -56]], a) + f([[10, -56], [24, -150], [-6, -266], [66, -236], [108, -160], [92, -80]], b), { x, y, s });

// Park met daken, schoorstenen en een torenspits. h: horizon, x0..x1: breedte van het decor
export function park({ avond = false, h = 1180, x0 = -300, x1 = 1400 } = {}) {
  const k = avond ? { v: '#3a1e3e', d: '#22122e', a: '#1d1a33', b: '#120f22', g: '#1d2436', g2: '#151a2b', raam: '#ffb35c' } : { v: '#35566a', d: '#1f3448', a: '#2f6650', b: '#17382f', g: '#4d7f47', g2: '#36623d', raam: '#f2cf7c' };
  let s = '';
  const huis = [[0, 150, 96], [150, 120, 150], [270, 170, 110], [440, 90, 210], [530, 160, 130], [690, 140, 90], [830, 180, 160]];
  for (let b = Math.floor(x0 / 1010) * 1010; b < x1; b += 1010) {
    for (const [x, w, hh] of huis) {
      const X = b + x;
      s += f([[X, h + 20], [X, h - hh], [X + w / 2, h - hh - 54], [X + w, h - hh], [X + w, h + 20]], (x / 10) % 2 ? k.v : k.d) + f([[X + w * 0.7, h - hh], [X + w * 0.7, h - hh - 84], [X + w * 0.86, h - hh - 84], [X + w * 0.86, h - hh]], k.d) +
        f([[X + w * 0.3, h - hh + 24], [X + w * 0.45, h - hh + 24], [X + w * 0.45, h - hh + 54], [X + w * 0.3, h - hh + 54]], k.raam, 0.8);
    }
    s += f([[b + 440, h], [b + 440, h - 250], [b + 485, h - 470], [b + 530, h - 250], [b + 530, h]], k.d) + f([[b + 340, h], [b + 346, h - 330], [b + 374, h - 330], [b + 380, h]], k.v);
    for (const [x, q] of [[40, 0.8], [250, 1], [640, 0.9], [800, 0.7], [950, 1.05]]) s += boom(b + x, h + 26, q, k.a, k.b, k.b);
  }
  s += f([[x0, h], [x1, h], [x1, 2500], [x0, 2500]], k.g);
  [[60, 70], [190, 100], [380, 150], [640, 240]].forEach(([y, d]) => { s += f([[x0, h + y], [x1, h + y - 16], [x1, h + y + d], [x0, h + y + d + 12]], k.g2); });
  return s + line([[x0, h], [x1, h]], 6);
}

// Scherm vol ballonstof: strepen met naden, dx schuift mee met de camera
export function streepdoek(dx = 0) {
  let s = '';
  for (let i = -2; i < 9; i++) {
    const x = i * 240 - (((dx % 480) + 480) % 480), wit = ((i % 2) + 2) % 2;
    s += f([[x, -400], [x + 240, -400], [x + 210, 2400], [x - 30, 2400]], wit ? '#b39c6d' : '#8c2430') + f([[x + 150, -400], [x + 240, -400], [x + 210, 2400], [x + 110, 2400]], wit ? '#85714b' : '#5d1424') + line([[x, -400], [x - 30, 2400]], 7);
  }
  return s;
}
// Losse reep ballonstof
export const reep = (i = 0, golf = 0) => {
  const B = [-150, -90, -30, 30, 90, 150], y = (k) => Math.sin(k * 1.3 + golf + i) * 26;
  return B.slice(0, -1).map((x, k) => f([[x, y(k) - 34], [B[k + 1], y(k + 1) - 34], [B[k + 1], y(k + 1) + 34], [x, y(k) + 34]], (k + i) % 2 ? CREME : ROOD)).join('') +
    `<polygon points="${[...B.map((x, k) => [x + (k === 0 ? -18 : k === 5 ? 20 : 0), y(k) - 34]), ...B.map((_, k) => [B[5 - k], y(5 - k) + 34])].map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
};
// Klein ballonnetje aan een touwtje, oorsprong in de hand
export const ballonnetje = (z = 0) => line([[0, 0], [z * 0.4 - 6, -50], [z, -104]], 5, '#f4ead2') + g(ballonDoek(), { x: z, y: -100, s: 0.125 }).replace(/stroke-width="[\d.]+"/g, 'stroke-width="34"') ;
