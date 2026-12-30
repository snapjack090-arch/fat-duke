// Tekenhulp: hoekige vormen, donkere contour, egale kleur met een harde schaduw.
export const INK = '#0b0910';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (k) => k * k * (3 - 2 * k);
export const easeIn = (k) => k * k * k;
export const easeOut = (k) => 1 - (1 - k) ** 3;
export const backOut = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const mix = (p, q, k) => p.map((v, i) => lerp(v, q[i], k));

const n = (v) => Math.round(v * 10) / 10;
const pts = (list) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');

// Vorm met contour
export const p = (list, fill, sw = 6) =>
  `<polygon points="${pts(list)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
// Kleurvlak zonder contour
export const f = (list, fill, o = 1) =>
  `<polygon points="${pts(list)}" fill="${fill}"${o < 1 ? ` fill-opacity="${n(o * 100) / 100}"` : ''}/>`;
// Alleen contour
export const o = (list, sw = 6) =>
  `<polygon points="${pts(list)}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
export const line = (list, sw = 6, color = INK) =>
  `<polyline points="${pts(list)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const ell = (x, y, rx, ry, fill, sw = 0) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${sw ? ` stroke="${INK}" stroke-width="${sw}"` : ''}/>`;
export const rect = (x, y, w, h, fill, op = 1) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" fill-opacity="${op}"/>`;

export const g = (inner, { x = 0, y = 0, s = 1, sx = 1, sy = 1, r = 0, op = 1 } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})"${op < 1 ? ` opacity="${op.toFixed(3)}"` : ''}>${inner}</g>`;

// Het hele beeld. formaat is [breedte, hoogte], bijvoorbeeld [1920, 1080] voor liggend
export const kader = (inner, defs = '', [b, h] = [1080, 1920]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${b}" height="${h}" viewBox="0 0 ${b} ${h}"><defs>${defs}</defs>${inner}</svg>`;

// Maakt van een tekening een egaal silhouet
export const silhouet = (svg, color) =>
  svg.replace(/(fill|stroke)="#[0-9a-fA-F]+"/g, `$1="${color}"`);

// Taps toelopend lichaamsdeel met een schaduwkant
export function taper(x1, y1, w1, x2, y2, w2, fill, shade, side = 1, open = false) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const q = [
    [x1 + nx * w1, y1 + ny * w1], [x2 + nx * w2, y2 + ny * w2],
    [x2 - nx * w2, y2 - ny * w2], [x1 - nx * w1, y1 - ny * w1],
  ];
  const h = [
    [x1 + nx * w1 * side, y1 + ny * w1 * side], [x2 + nx * w2 * side, y2 + ny * w2 * side],
    [x2 + nx * w2 * 0.1 * side, y2 + ny * w2 * 0.1 * side], [x1 + nx * w1 * 0.25 * side, y1 + ny * w1 * 0.25 * side],
  ];
  // open: geen lijn aan de schouderkant, zodat de arm overloopt in het lijf
  return f(q, fill) + f(h, shade) + (open ? line([q[0], q[1], q[2], q[3]]) : o(q));
}

// Elleboog tussen schouder en hand
export function elbow(ax, ay, bx, by, l1, l2, bend = 1) {
  const d = Math.min(Math.hypot(bx - ax, by - ay), l1 + l2 - 1) || 1;
  const a = Math.atan2(by - ay, bx - ax);
  const c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [ax + Math.cos(a + bend * c) * l1, ay + Math.sin(a + bend * c) * l1];
}

export function text(str, x, y, size, { fill = '#f4ead2', stroke = INK, sw = size * 0.16, r = 0, anchor = 'middle', op = 1, ls = 0 } = {}) {
  const a = `x="0" y="0" font-family="Anton" font-size="${n(size)}" text-anchor="${anchor}" letter-spacing="${ls}"`;
  const e = str.replace(/&/g, '&amp;');
  return g(
    `<text ${a} fill="${stroke}" stroke="${stroke}" stroke-width="${n(sw)}" stroke-linejoin="round">${e}</text><text ${a} fill="${fill}">${e}</text>`,
    { x, y, r, op },
  );
}
