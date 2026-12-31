// Personages voor hoofdstuk 3 tot en met 22 van de video over de spoorwegoorlog van 1869. Alles is eigen ontwerp.
// Zelfde houdingen P als spoor-personages.mjs, met extra houdingen: ren, duw, trek, sluip, kniel, buk, klim, spring. Uitleg: ontwerp-gids-personages2.md
import { p, f, o, line, ell, g, text, lerp, clamp, smooth, silhouet, INK } from './teken.mjs';
import { mens, arm, ledemaat, ogen, brauwen, mondje, open as openRand, GREEP, STAP, schoenVoor } from './spoor-figuur.mjs';
import { bijrolHoofd, gould, valkenburg, fisk, ramsey, ramseyHoofd, fiskHoofd, aanTafel } from './spoor-personages.mjs';
import { K, veelhoek, krabbel, strohoed } from './spoor-voorwerpen.mjs';
export { STAP, aanTafel, silhouet };

// ---------- Kleuren ----------
const HUID = { licht: ['#e8bb98', '#a87356'], midden: ['#d29a6c', '#8a5237'], donker: ['#8a5a40', '#4d2d20'], rood: ['#e6a07e', '#a35a44'], bleek: ['#e6c6a8', '#a07a66'] };
const KL = { grijs: ['#7a7f8c', '#454956'], bruin: ['#7a5538', '#41291b'], blauw: ['#3f5878', '#1f2e46'], zwart: ['#3a3747', '#191722'], paars: ['#5f4468', '#30203a'], oker: ['#a87c38', '#5f431d'], roest: ['#96503a', '#52261c'], linnen: ['#c9b78e', '#84744e'], petrol: ['#2f6470', '#15353f'], bordeaux: ['#6e2a3c', '#38121f'], hemd: ['#e2d5b4', '#97875f'], zomer: ['#e9dcb8', '#a9966a'], marine: ['#2b3a63', '#131b33'], rood: ['#a83440', '#5a1624'], groen: ['#3f7a56', '#1d4434'], wit: ['#f1e8d2', '#a89f8a'] };
const DOEK = { groen: ['#3fa05c', '#1d5c38'], rood: ['#d43a40', '#7d1a28'] };
const WIT = KL.wit;
const midden = (a, b, k = 0.4) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');

// ---------- Benen met extra houdingen ----------
// Voet met de enkel op (0,0); de grond ligt 30 lager. soort: schoen | laars | bloot
const voet = (x, y, dir, r, S, ver) => {
  const c = S.schoen[ver ? 1 : 0], bloot = S.schoeisel === 'bloot', [h, hs] = S.huid;
  return g(bloot ? p([[-20, 4], [-14, -14], [14, -14], [44, 10], [60, 16], [62, 30], [-22, 30]], ver ? hs : h, 5) + line([[46, 22], [60, 22]], 3) + line([[42, 14], [54, 20]], 3)
    : p([[-22, -6], [18, -6], [56, 16], [62, 30], [-26, 30]], c, 5) + f([[-24, 22], [60, 22], [62, 30], [-26, 30]], '#07060b'), { x, y, sx: dir, r: r * dir });
};
// Plek van de enkel als de voet afrolt: r > 0 hiel omhoog (draait om de teen), r < 0 teen omhoog (draait om de hiel)
const enkel = (x, y, r, dir) => { const a = (r * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = r > 0 ? 58 : -25, vx = -px, vy = -30; return [x + dir * (px + vx * c - vy * s), y + 30 + (vx * s + vy * c)]; };
// Eén been van heup naar enkel. knie: 1 = knie naar voren
function been(S, dir, heup, ex, ey, r, ver) {
  const b = S.bw, l1 = (S.H - 33) * 0.506, l2 = (S.H - 33) * 0.5, D = clamp(Math.hypot(ex - heup[0], ey - heup[1]), 20, l1 + l2 - 0.4), a = Math.atan2(ey - heup[1], ex - heup[0]);
  const X = heup[0] + Math.cos(a) * D, Y = heup[1] + Math.sin(a) * D, c = Math.acos(clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1));
  const kn = [heup[0] + Math.cos(a - dir * c) * l1, heup[1] + Math.sin(a - dir * c) * l1], [k, ks] = S.broek, kl = ver ? ks : k;
  return pijp(S, heup, kn, [X, Y], kl, ks, ver, voet(X, Y, dir, r, S, ver), ver);
}
// Broekspijp met schoeisel: laars, blote voet, nat tot de knie, of één pijp afgeknipt
function pijp(S, heup, kn, en, c, cs, ver, schoen, rechts) {
  const b = S.bw, kaal = S.eenPijp && rechts, bloot = S.schoeisel === 'bloot', [h, hs] = S.huid, tussen = (k) => [lerp(kn[0], en[0], k), lerp(kn[1], en[1], k)];
  const NAT = [midden(c, '#0d1526', 0.62), midden(cs, '#0d1526', 0.62)];
  const L = (q) => Math.hypot(en[0] - kn[0], en[1] - kn[1]) * q, hoek = (Math.atan2(en[1] - kn[1], en[0] - kn[0]) * 180) / Math.PI - 90;
  let s = schoen;
  if (kaal) s += ledemaat(heup, b * 0.62, kn, b * 0.5, en, b * 0.36, ver ? hs : h, hs) + ledemaat(heup, b, [lerp(heup[0], kn[0], 0.45), lerp(heup[1], kn[1], 0.45)], b * 0.94, [lerp(heup[0], kn[0], 0.6), lerp(heup[1], kn[1], 0.6)], b * 0.96, c, cs);
  else if (bloot) s += ledemaat(heup, b * 0.6, kn, b * 0.5, en, b * 0.36, ver ? hs : h, hs) + ledemaat(heup, b, kn, b * 0.8, tussen(0.72), b * 0.72, c, cs);
  else s += ledemaat(heup, b, kn, b * 0.82, en, b * 0.62, c, cs, S.nat ? { c2: NAT[0], cs2: NAT[1] } : {});
  if (S.nat && !kaal) s += [0.4, 0.8].map((k, i) => g(f([[0, -14], [7, 2], [0, 10], [-7, 2]], '#9fd0e0'), { x: tussen(k)[0] + (i ? -b * 0.95 : b * 0.98), y: tussen(k)[1] })).join('');
  if (S.schoeisel === 'laars') s += g(p([[-b * 0.86, -L(0.62)], [b * 0.86, -L(0.62)], [b * 0.74, 4], [-b * 0.74, 4]], S.schoen[ver ? 1 : 0], 5) + f([[b * 0.15, -L(0.6)], [b * 0.8, -L(0.6)], [b * 0.68, 2], [b * 0.15, 2]], S.schoen[1]) + line([[-b * 0.9, -L(0.62) + 12], [b * 0.9, -L(0.62) + 12]], 4), { x: en[0], y: en[1], r: hoek });
  return s;
}
const heupen = (dir, hipY) => [[-12 * dir, hipY + 4], [12 * dir, hipY + 4]];
// Afstand per hele cyclus bij rennen (in figuureenheden, maal H / 430 maal de schaal)
export const RENSTAP = 760;
const frac = (v) => ((v % 1) + 1) % 1;
// Geeft per houding: hoeveel de heup zakt, hoe ver hij leunt, waar de voeten staan en waar de handen standaard zijn
const STAND = {
  loop(S, F, k) {
    const A = 95 * k, L = S.H - 31, st = (u) => { const x = lerp(A, -A, frac(u) * 2); return frac(u) < 0.5 ? L - Math.sqrt(L * L - x * x) : 99; };
    const w = (u) => { u = frac(u); if (u < 0.5) return { x: lerp(A, -A, u * 2), y: 0, r: u < 0.1 ? -16 * (1 - u / 0.1) : u > 0.4 ? ((u - 0.4) / 0.1) * 12 : 0 }; const v = u * 2 - 1; return { x: lerp(-A, A, smooth(v)), y: -Math.sin(v * Math.PI) * 46 * k, r: v < 0.3 ? lerp(12, 34, v / 0.3) : lerp(34, -16, (v - 0.3) / 0.7) }; };
    return { zak: Math.min(st(F), st(F + 0.5)), voeten: [w(F), w(F + 0.5)], leun: 2 };
  },
  ren(S, F, k) {
    const A = 137 * k, w = (u) => { u = frac(u); if (u < 0.36) return { x: lerp(A, -A, u / 0.36), y: 0, r: u > 0.2 ? ((u - 0.2) / 0.16) * 42 : u < 0.05 ? -8 : 0 }; const v = (u - 0.36) / 0.64; return { x: lerp(-A, A, smooth(v)) - Math.sin(v * Math.PI) * 26 * k, y: -(Math.sin(Math.min(0.999, v * 1.08) * Math.PI) ** 0.8) * 150 * k * (1 - v * 0.35), r: v < 0.35 ? lerp(42, 82, v / 0.35) : lerp(82, -12, (v - 0.35) / 0.65) }; };
    return { zak: 34 * k + Math.cos(F * Math.PI * 4 - 0.9) * 13 * k, voeten: [w(F), w(F + 0.5)], leun: 13 };
  },
  duw(S, F, k) {
    const A = 70 * k, w = (u) => { u = frac(u); if (u < 0.6) return { x: lerp(A, -A, u / 0.6) - 118 * k, y: 0, r: 8 + (u / 0.6) * 26 }; const v = (u - 0.6) / 0.4; return { x: lerp(-A, A, smooth(v)) - 118 * k, y: -Math.sin(v * Math.PI) * 26 * k, r: lerp(34, 4, v) }; };
    return { zak: 52 * k, voeten: [w(F), w(F + 0.5)], leun: 27 };
  },
  trek(S, F, k) {
    const A = 58 * k, w = (u) => { u = frac(u); if (u < 0.6) return { x: lerp(-A, A, u / 0.6) + 122 * k, y: 0, r: -8 }; const v = (u - 0.6) / 0.4; return { x: lerp(A, -A, smooth(v)) + 122 * k, y: -Math.sin(v * Math.PI) * 24 * k, r: 0 }; };
    return { zak: 58 * k, voeten: [w(F), w(F + 0.5)], leun: -20 };
  },
  sluip(S, F, k) {
    const A = 88 * k, w = (u) => { u = frac(u); if (u < 0.6) return { x: lerp(A, -A, u / 0.6), y: 0, r: 34 }; const v = (u - 0.6) / 0.4; return { x: lerp(-A, A, smooth(v)), y: -Math.sin(v * Math.PI) * 120 * k, r: 28 }; };
    return { zak: 6 * k, voeten: [w(F), w(F + 0.5)], leun: 8 };
  },
  kniel: (S, F, k) => ({ zak: S.H * 0.46 - 14, voeten: [{ x: S.H * 0.4, y: 0, r: 0 }, { x: -S.H * 0.43, y: 4, r: 62 }], leun: 5 }),
  buk: (S, F, k) => ({ zak: 26 * k, voeten: [{ x: 40 * k, y: 0, r: 0 }, { x: -56 * k, y: 0, r: 0 }], leun: 52 }),
  klim: (S, F, k) => ({ zak: 6 * k, voeten: [{ x: 104 * k, y: -(S.trede ?? 150) * k, r: 0 }, { x: -46 * k, y: 0, r: 22 }], leun: 14 }),
  spring: (S, F, k) => ({ zak: -36 * k, voeten: [{ x: 116 * k, y: -150 * k, r: -14 }, { x: -104 * k, y: -126 * k, r: 58 }], leun: 10 }),
};
// Speelt elke houding. Onbekende (sta, zit, zijzit) gaan naar het gewone systeem, met eigen staande benen als schoeisel, nat of eenPijp is gezet
export function speel(S, P = {}, bestaand) {
  const d = P.draai ?? 0, dir = P.richting ?? (d < 0 ? -1 : 1), k = S.H / 430, H = P.houding ?? 'sta';
  if (P.opHoed) { // hand op de hoedrand: 'l' of 'r', klopt in elke houding
    const z = P.opHoed === 'l' ? -1 : 1, zit = H === 'zit' || H === 'zijzit', Q0 = STAND[H]?.(S, P.fase ?? 0, k), hy = -(zit ? (P.zitH ?? S.H * 0.66) + 30 : S.H) + (Q0?.zak ?? 0) - (P.adem ?? 0) * 3, le = (P.leun ?? 0) + (Q0?.leun ?? 0) * dir, a = (le * Math.PI) / 180, b = ((le * 0.6 + (P.kr ?? 0)) * Math.PI) / 180;
    const nx = d * 8, ny = -S.T - (S.nek ?? 20), X = nx * Math.cos(a) - ny * Math.sin(a) + (P.kx ?? 0), Y = hy + nx * Math.sin(a) + ny * Math.cos(a) + (P.ky ?? 0), u = z * (S.rand?.[0] ?? 92), v = S.rand?.[1] ?? -158;
    const pt = [X + u * Math.cos(b) - v * Math.sin(b), Y + u * Math.sin(b) + v * Math.cos(b)];
    P = { ...P, ...(z < 0 ? { l: pt, handL: 'greep', buigL: P.buigL ?? -1, voorL: true, armAchterL: false } : { r: pt, handR: 'greep', buigR: P.buigR ?? 1, voorR: true, armAchterR: false }) };
  }
  if (!STAND[H]) {
    const eigen = H === 'sta' && (S.schoeisel || S.nat || S.eenPijp);
    if (bestaand) return bestaand(P);
    return mens(eigen ? { ...S, benen: staBenen } : S, P);
  }
  const F = P.fase ?? 0, Q = STAND[H]({ ...S, trede: P.trede }, F, k), [va, vb] = Q.voeten, leun = (P.leun ?? 0) + Q.leun * dir;
  const bob = H === 'loop' ? Math.abs(Math.sin(F * Math.PI * 2)) * 8 * k - 10 * k : 0;
  const adem = (P.adem ?? 0) - (Q.zak + bob) / 3, hipY = -S.H + Q.zak - (P.adem ?? 0) * 3;
  const benen = (S2, P2, hy) => {
    const [ha, hb] = heupen(dir, hy), t = (v, h, ver) => { const [ex, ey] = enkel(v.x * dir + (ver ? 8 : -8) * dir, v.y - 30, v.r, dir); return been(S, dir, h, ex, ey, v.r, ver); };
    return t(vb, hb, true) + t(va, ha, false);
  };
  const A = { ...P, leun, adem };
  if (H !== 'loop') {
    const a = (leun * Math.PI) / 180, sx = S.SW - S.aw * 0.86, sy = -S.T + S.aw * 0.95 + (S.sz ?? 16), R = (x, y) => [x * Math.cos(a) - y * Math.sin(a), hipY + x * Math.sin(a) + y * Math.cos(a)];
    const L = R(-sx + d * (S.sd ?? 6), sy), Re = R(sx + d * (S.sd ?? 6), sy), arml = S.l1 + S.l2 + GREEP * S.hs, z = arml / 302, c = Math.cos(F * Math.PI * 2);
    const zet = (naam, buig, pt, h) => { if (!A[naam]) { A[naam] = pt; A[buig] ??= dir; A[naam === 'l' ? 'handL' : 'handR'] ??= h; } };
    if (H === 'spring') { const na = dir > 0 ? L : Re, ver = dir > 0 ? Re : L, p1 = [na[0] - dir * 120 * z, na[1] + 60 * z], p2 = [ver[0] + dir * 200 * z, ver[1] - 60 * z]; zet('l', 'buigL', dir > 0 ? p1 : p2, 'open'); zet('r', 'buigR', dir > 0 ? p2 : p1, 'open'); }
    if (H === 'ren') { const q = c, h = (b, v) => [b[0] + dir * (16 + v * 118) * z, b[1] + (118 - Math.max(0, v) * 62) * z]; zet('l', 'buigL', h(L, -q), 'greep'); zet('r', 'buigR', h(Re, q), 'greep'); }
    if (H === 'duw') { const w = P.wand ?? Math.max(L[0] * dir, Re[0] * dir) + arml * 0.72; zet('l', 'buigL', [dir * w, L[1] + 34], 'open'); zet('r', 'buigR', [dir * w, Re[1] + 4], 'open'); }
    if (H === 'trek') { const w = P.wand ?? Math.max(L[0] * dir, Re[0] * dir) + arml * 0.74, y = P.greepY ?? L[1] + 90; zet('l', 'buigL', [dir * w, y], 'greep'); zet('r', 'buigR', [dir * (w - 46), y + 4], 'greep'); }
    if (H === 'sluip') { zet('l', 'buigL', [L[0] + dir * 128 * z, L[1] + (46 + c * 20) * z], 'rust'); zet('r', 'buigR', [Re[0] + dir * 96 * z, Re[1] + (56 - c * 20) * z], 'rust'); }
    if (H === 'kniel') { zet('l', 'buigL', [dir * S.H * 0.4, hipY - 30], 'rust'); zet('r', 'buigR', [dir * S.H * 0.4, hipY - 38], 'rust'); }
    if (H === 'buk') { zet('l', 'buigL', [L[0] + dir * 30, Math.min(-70, L[1] + arml * 0.93)], 'rust'); zet('r', 'buigR', [Re[0] + dir * 30, Math.min(-70, Re[1] + arml * 0.93)], 'rust'); }
    if (H === 'klim') { const na = dir > 0 ? L : Re, ver = dir > 0 ? Re : L, p1 = [na[0] + dir * 262 * z, na[1] + 18], p2 = [ver[0] + dir * 176 * z, ver[1] - 96 * z]; zet('l', 'buigL', dir > 0 ? p1 : p2, 'greep'); zet('r', 'buigR', dir > 0 ? p2 : p1, 'greep'); }
  }
  if (H === 'ren' || H === 'spring') A.vlieg ??= -dir * (1.4 + Math.sin(F * 12.6) * 0.6);
  if (H === 'duw') A.vlieg ??= dir * 0.6;
  // De verste arm gaat achter het lijf langs, behalve als die hand iets vasthoudt of een eigen plek heeft
  if (H !== 'buk' && !(bestaand && H === 'loop') && Math.abs(d) > 0.3) { if (dir > 0 && !P.r && !P.vastR) A.armAchterR ??= true; if (dir < 0 && !P.l && !P.vastL) A.armAchterL ??= true; }
  const pand = S.pand && Math.abs(leun) > 4 ? (a, b, y, p2) => `<g transform="rotate(${leun.toFixed(1)} 0 ${y.toFixed(1)})">${S.pand(a, b, y, p2)}</g>` : S.pand;
  if (bestaand) return H === 'loop' ? bestaand(P) : bestaand({ ...A, benen: false, achter: (P.achter ?? '') + benen(S, P, hipY) + (pand ? pand(d, 0, hipY, A) : '') });
  return mens({ ...S, benen, pand }, A);
}
// Staand van voren met eigen schoeisel
function staBenen(S, P, hipY) {
  const d = P.draai ?? 0, hx = S.hx;
  return [-1, 1].map((s) => {
    const x = s * (hx + 7) + d * 6, kant = Math.abs(d) > 0.6 ? Math.sign(d) : s, c = s < 0 ? S.broek[0] : S.broek[1];
    const [h, hs] = S.huid, sch = S.schoeisel === 'bloot' ? p([[x - kant * 18, -30], [x + kant * 16, -30], [x + kant * 40, -14], [x + kant * 48, 0], [x - kant * 22, 0]], s < 0 ? h : hs, 5) + [28, 38].map((q) => line([[x + kant * q, -9], [x + kant * (q + 1), -2]], 3)).join('') : schoenVoor(x, kant, S.schoen[0], S.schoen[1]);
    return pijp(S, [s * hx, hipY], [s * (hx + 3), hipY / 2], [x, -28], c, S.broek[1], s > 0, sch, s > 0);
  }).join('');
}

// ---------- Rompen ----------
// Contour van de romp zonder streep door de hals (tussen punt 0 en 1). onder: true = onderkant ook open, omdat de jas doorloopt in de panden
const contour = (t, onder, sw = 6) => (onder ? line(t.slice(1, 6), sw) + line([...t.slice(6), t[0]], sw) : line([...t.slice(1), t[0]], sw));
const knopen = (q, T, ks, c = INK, r = 5.5) => ks.map((k) => ell(q, -T * k, r, r, c, c === INK ? 0 : 3)).join('');
const halsdoek = (q, T, kl) => { const [a, b] = DOEK[kl]; return p([[-50, -T - 20], [50, -T - 20], [58, -T + 16], [22 + q, -T + 44], [30 + q, -T + 118], [4 + q, -T + 104], [-20 + q, -T + 120], [-20 + q, -T + 44], [-58, -T + 16]], a, 5) + f([[14 + q, -T - 17], [48, -T - 17], [55, -T + 14], [21 + q, -T + 41], [28 + q, -T + 110], [6 + q, -T + 100]], b) + line([[-54, -T + 4], [q, -T + 34], [54, -T + 4]], 4); };
const DAS = {
  strik: (q, T, c = '#2a2433') => p([[q, -T + 44], [q - 30, -T + 27], [q - 30, -T + 64], [q, -T + 50], [q + 30, -T + 64], [q + 30, -T + 27]], c, 4),
  lang: (q, T, c = '#251f30') => p([[-14 + q, -T + 6], [16 + q, -T + 6], [18 + q, -T + 34], [28 + q, -T + 90], [2 + q, -T + 112], [-24 + q, -T + 90], [-16 + q, -T + 34]], c, 5),
  geen: () => '',
};
const boord = (q, T, h = 0) => p([[-36, -T - 4 - h], [-24, -T - 12 - h], [q, -T + 40], [-26 + q, -T + 58], [-40, -T + 14]], WIT[0], 5) + p([[36, -T - 4 - h], [24, -T - 12 - h], [q, -T + 40], [26 + q, -T + 58], [40, -T + 14]], WIT[1], 5);
const hals = (q, T, hv) => p([[-29, -T - 34], [29, -T - 34], [34, -T + 8], [q, -T + 44], [-34, -T + 8]], hv[1], 5);
// Jas met revers en vest; loopt door in de panden. A: { T, SW, m, jas, vest, rev, huid, das, dasC, ketting, kort, extra(q, T) }
const jasLijf = (A) => (d, P) => {
  const { T, SW: w, m = w * 0.84, jas: [c, cs], vest: [v, vs], huid } = A, q = d * 15, dik = A.buik ?? 0, vb = A.vb ?? 34;
  const t = [[-38, -T], [38, -T], [w - 8, -T + 22], [w + 2, -T + 68], [m + dik, -T * 0.3], [m + dik * 0.7, A.kort ? 26 : 14], [-m - dik * 0.7, A.kort ? 26 : 14], [-m - dik, -T * 0.3], [-w - 2, -T + 68], [-w + 8, -T + 22]];
  return f(t, c) + f([[26 + q, -T], [38, -T], [w - 8, -T + 22], [w + 2, -T + 68], [m + dik, -T * 0.3], [m + dik * 0.7, A.kort ? 26 : 14], [30 + q, A.kort ? 26 : 14]], cs) +
    p([[-34 + q, -T + 10], [34 + q, -T + 10], [vb + 8 + dik * 0.6 + q, -T * 0.3], [vb + dik * 0.5 + q, 12], [-vb - dik * 0.5 + q, 12], [-vb - 8 - dik * 0.6 + q, -T * 0.3]], v, 5) + f([[8 + q, -T + 12], [32 + q, -T + 12], [vb + 5 + dik * 0.6 + q, -T * 0.3], [vb - 3 + dik * 0.5 + q, 10], [8 + q, 10]], vs) + (A.ruit ? ruit(q, T, vb + dik * 0.5, A.ruit) : '') + knopen(q, T, [0.56, 0.42, 0.28, 0.14], A.knoop) +
    hals(q, T, huid) + boord(q, T, A.boord) + DAS[A.das ?? 'strik'](q, T, A.dasC) +
    p([[-42, -T + 2], [-32, -T + 4], [-vb * 0.55 - dik * 0.5 + q, -T * 0.42], [-w * 0.68, -T * 0.74], [-w * 0.5, -T * 0.79]], A.rev?.[0] ?? c, 5) + p([[42, -T + 2], [34, -T + 4], [vb * 0.6 + dik * 0.5 + q, -T * 0.42], [w * 0.7, -T * 0.74], [w * 0.52, -T * 0.79]], A.rev?.[1] ?? cs, 5) +
    line([[-vb * 0.55 - dik * 0.5 + q, -T * 0.42], [-vb - dik * 0.5 + q, 12]], 5) + line([[vb * 0.6 + dik * 0.5 + q, -T * 0.42], [vb + dik * 0.5 + q, 12]], 5) + contour(t, !A.kort) +
    (A.ketting ? line([[4 + q, -T * 0.42], [-vb * 0.2 + q, -T * 0.27], [-vb * 0.95 - dik * 0.4 + q, -T * 0.3]], 5, K.goud) : '') + (A.sjaal ? halsdoek(q, T, A.sjaal) : '') + (A.extra?.(q, T, P) ?? '');
};
const ruit = (q, T, b, c) => [0.62, 0.48, 0.34, 0.2, 0.08].map((k) => line([[q - b * 0.9, -T * k], [q + b * 0.9, -T * k]], 3, c)).join('') + [-0.55, 0.55].map((k) => line([[q + b * k * 0.7, -T * 0.66], [q + b * k, 4]], 3, c)).join('');
const jasPand = (A) => (d, zw0, y, P = {}) => { const { SW: w, m = w * 0.84, jas: [c, cs] } = A, zw = P.vlieg ?? zw0, dik = (A.buik ?? 0) * 0.7, z = zw * 16, L = A.H * (A.lengte ?? 0.36), M = m + dik, v = [[-M, y - 4], [M, y - 4], [M + 16 + z, y + L], [18 + z, y + L + 5], [3, y + L * 0.36], [-3, y + L * 0.36], [-18 + z, y + L + 5], [-M - 16 + z, y + L]]; return f(v, c) + f([[28, y - 4], [M, y - 4], [M + 16 + z, y + L], [18 + z, y + L + 5], [3, y + L * 0.36]], cs) + o(v) + f([[-M + 2, y - 10], [28, y - 10], [28, y + 5], [-M + 2, y + 5]], c) + f([[28, y - 10], [M - 2, y - 10], [M - 2, y + 5], [28, y + 5]], cs); };
// Hemd met vest, bretels of niets. A.over: 'vest' | 'bretels' | 'tuinbroek'
const hemdLijf = (A) => (d, P) => {
  const { T, SW: w, m = w * 0.8, vest: [v, vs], huid } = A, q = d * 15, [c, cs] = A.hemd ?? KL.hemd, dik = A.buik ?? 0;
  const t = [[-38, -T], [38, -T], [w - 10, -T + 26], [w, -T + 74], [m + dik, -T * 0.3], [m + dik * 0.8, 14], [-m - dik * 0.8, 14], [-m - dik, -T * 0.3], [-w, -T + 74], [-w + 10, -T + 26]];
  let s = f(t, c) + f([[26 + q, -T], [38, -T], [w - 10, -T + 26], [w, -T + 74], [m + dik, -T * 0.3], [m + dik * 0.8, 14], [30 + q, 14]], cs);
  if (A.streep) s += [-0.78, -0.46, -0.16, 0.16, 0.46, 0.78].map((k) => line([[k * w * 0.86, -T + 30], [k * (m + dik) * 0.94, 8]], 5, k > 0.1 ? A.streep[1] : A.streep[0])).join('');
  if (A.over === 'bretels' || A.over === 'tuinbroek') {
    s += line([[q, -T + 40], [q, 0]], 4) + knopen(q, T, [0.7, 0.52, 0.34]);
    if (A.over === 'tuinbroek') s += p([[-m * 0.62 + q, -T * 0.62], [m * 0.62 + q, -T * 0.62], [m * 0.72 + q, -T * 0.3], [m + dik * 0.8, -20], [m + dik * 0.8, 14], [-m - dik * 0.8, 14], [-m - dik * 0.8, -20], [-m * 0.72 + q, -T * 0.3]], v, 5) + f([[18 + q, -T * 0.62 + 3], [m * 0.6 + q, -T * 0.62 + 3], [m * 0.7 + q, -T * 0.3], [m + dik * 0.8 - 3, -20], [m + dik * 0.8 - 3, 11], [24 + q, 11]], vs) + p([[-30 + q, -T * 0.48], [30 + q, -T * 0.48], [26 + q, -T * 0.3], [-26 + q, -T * 0.3]], v, 4);
    s += [-1, 1].map((z) => p([[z * w * 0.5 - 9, -T + 14], [z * w * 0.5 + 9, -T + 14], [z * m * 0.56 + 9 + q * 0.6, A.over === 'tuinbroek' ? -T * 0.58 : 2], [z * m * 0.56 - 9 + q * 0.6, A.over === 'tuinbroek' ? -T * 0.58 : 2]], z < 0 ? v : vs, 4)).join('') + (A.over === 'bretels' ? p([[-m - dik * 0.8, -12], [m + dik * 0.8, -12], [m + dik * 0.8, 14], [-m - dik * 0.8, 14]], '#33241a', 5) + p([[-14 + q, -14], [14 + q, -14], [14 + q, 16], [-14 + q, 16]], K.goud, 4) : [-1, 1].map((z) => ell(z * m * 0.54 + q * 0.7, -T * 0.57, 7, 7, K.goud, 3)).join(''));
  } else if (A.over !== 'niets') {
    const z = m * 0.94 + dik * 0.86;
    s += p([[-w * 0.36, -T + 8], [w * 0.36, -T + 8], [w * 0.62, -T + 90], [z + 6, -T * 0.3], [z, 14], [-z, 14], [-z - 6, -T * 0.3], [-w * 0.62, -T + 90]], v, 5) + f([[8 + q, -T + 12], [w * 0.34, -T + 11], [w * 0.6, -T + 90], [z + 3, -T * 0.3], [z - 3, 11], [8 + q, 11]], vs) + line([[q, -T + 60], [q, 12]], 4) + knopen(q - 13, T, [0.56, 0.42, 0.28, 0.14], A.knoop);
  }
  s += hals(q, T, huid) + boord(q, T) + (A.sjaal ? '' : DAS[A.das ?? 'strik'](q, T, A.dasC ?? '#7a2f35')) + contour(t) + (A.sjaal ? halsdoek(q, T, A.sjaal) : '');
  if (A.schort) s += p([[-m * 0.62 + q, -T * 0.6], [m * 0.62 + q, -T * 0.6], [m * 0.98 + dik, -T * 0.26], [m + dik * 0.9, 16], [-m - dik * 0.9, 16], [-m * 0.98 - dik, -T * 0.26]], WIT[0], 5) + f([[22 + q, -T * 0.6 + 3], [m * 0.6 + q, -T * 0.6 + 3], [m * 0.95 + dik, -T * 0.26], [m + dik * 0.86, 13], [30 + q, 13]], WIT[1]) + line([[-m * 0.6 + q, -T * 0.6], [-w * 0.3, -T + 14]], 7, WIT[0]) + line([[m * 0.6 + q, -T * 0.6], [w * 0.3, -T + 14]], 7, WIT[1]);
  return s + (A.extra?.(q, T, P) ?? '');
};
// Uniform: gesloten jas met twee rijen knopen, hoge kraag en riem
const uniformLijf = (A) => (d, P) => {
  const { T, SW: w, m = w * 0.82, jas: [c, cs], huid } = A, q = d * 15, dik = A.buik ?? 0, kb = A.kb ?? w * 0.32;
  const t = [[-40, -T], [40, -T], [w - 8, -T + 22], [w + 2, -T + 70], [m + dik, -T * 0.32], [m + dik * 0.8 + 6, 26], [-m - dik * 0.8 - 6, 26], [-m - dik, -T * 0.32], [-w - 2, -T + 70], [-w + 8, -T + 22]];
  return f(t, c) + f([[30 + q, -T], [40, -T], [w - 8, -T + 22], [w + 2, -T + 70], [m + dik, -T * 0.32], [m + dik * 0.8 + 6, 26], [34 + q, 26]], cs) + line([[kb + 14 + q, -T + 40], [kb + 6 + q, -34]], 4) +
    [0.76, 0.58, 0.4, 0.22].map((k) => ell(-kb * 0.8 + q, -T * k, 9, 9, K.goud, 4) + (A.eenRij ? '' : ell(kb * 0.8 + q, -T * k, 9, 9, K.goudS, 4))).join('') +
    p([[-m - dik * 0.9 - 3, -32], [m + dik * 0.9 + 3, -32], [m + dik * 0.8 + 6, -4], [-m - dik * 0.8 - 6, -4]], '#1a1622', 5) + p([[-20 + q, -36], [20 + q, -36], [20 + q, 0], [-20 + q, 0]], K.goud, 5) + f([[3 + q, -33], [17 + q, -33], [17 + q, -3], [3 + q, -3]], K.goudS) + contour(t) +
    hals(q, T, huid) + p([[-46, -T - 26], [-10 + q * 0.4, -T + 6], [-2 + q * 0.4, -T + 34], [-52, -T + 14]], c, 5) + p([[46, -T - 26], [14 + q * 0.4, -T + 6], [2 + q * 0.4, -T + 34], [52, -T + 14]], cs, 5) + (A.sjaal ? halsdoek(q, T, A.sjaal) : '') + (A.extra?.(q, T, P) ?? '');
};
// Toga met gekleurde voering en wijde mouwen
const togaLijf = (A) => (d, P) => {
  const { T, SW: w, m = w * 1.02, jas: [c, cs], voer: [r, rs], vest: [v, vs], huid } = A, q = d * 15, b = A.opening ?? 40;
  const t = [[-44, -T], [44, -T], [w - 6, -T + 20], [w + 4, -T + 70], [m, -T * 0.3], [m + 8, 14], [-m - 8, 14], [-m, -T * 0.3], [-w - 4, -T + 70], [-w + 6, -T + 20]];
  return f(t, c) + f([[b + 20 + q, -T], [44, -T], [w - 6, -T + 20], [w + 4, -T + 70], [m, -T * 0.3], [m + 8, 14], [b + 26 + q, 14]], cs) +
    p([[-b + q, -T + 8], [b + q, -T + 8], [b + 6 + q, 14], [-b - 6 + q, 14]], v, 4) + f([[8 + q, -T + 10], [b - 2 + q, -T + 10], [b + 3 + q, 13], [8 + q, 13]], vs) + knopen(q, T, [0.5, 0.36, 0.22, 0.08], K.goud, 6) +
    hals(q, T, huid) + boord(q, T, A.boord) + (A.dasSvg ? A.dasSvg(q, T) : DAS.lang(q, T)) +
    p([[-48, -T - 14], [-30, -T - 4], [-b * 0.7 + q, -T * 0.5], [-b - 4 + q, 14], [-b - 34 + q, 14], [-b - 42 + q, -T * 0.5], [-70, -T + 16]], r, 5) + p([[48, -T - 14], [32, -T - 4], [b * 0.7 + q, -T * 0.5], [b + 4 + q, 14], [b + 34 + q, 14], [b + 42 + q, -T * 0.5], [70, -T + 16]], rs, 5) +
    line([[-w * 0.66, -T + 60], [-m * 0.74, 10]], 4, cs) + line([[-w * 0.44, -T + 90], [-m * 0.56, 10]], 4, cs) + contour(t, true);
};
const togaPand = (A) => (d, zw0, y, P = {}) => {
  const zw = P.vlieg ?? zw0;
  const { SW: w, m = w * 1.02, jas: [c, cs], voer: [r, rs] } = A, q = d * 15, b = A.opening ?? 40, L = A.H * 0.84, z = zw * 22, M = m + 8;
  const zij = (s) => { const kl = s < 0 ? c : cs, rl = s < 0 ? r : rs, v = [[s * M, y + 10], [s * (b + 4) + q, y + 10], [s * (b + 12) + q + z, y + L], [s * (M + 44) + z, y + L - 6]]; return f(v, kl) + p([[s * (b + 4) + q, y + 8], [s * (b + 34) + q, y + 8], [s * (b + 50) + q + z, y + L], [s * (b + 12) + q + z, y + L]], rl, 5) + (s < 0 ? [0.42, 0.72].map((k) => line([[-lerp(b + 34, M, k) + q * 0.5, y + 14], [-lerp(b + 50, M + 44, k) + z, y + L - 12]], 4, cs)).join('') : '') + line([v[0], v[3], v[2]], 6); };
  return zij(1) + zij(-1);
};

// ---------- Hoofddelen ----------
const oren = (w, q, v, vs, y = -122, g2 = 0) => [-1, 1].map((s) => p([[s * w - q * 0.6, y], [s * (w + 21 + g2) - q * 0.8, y - 7 - g2 * 0.4], [s * (w + 17 + g2 * 0.6) - q * 0.8, y + 36], [s * w - q * 0.6, y + 46]], s < 0 ? v : vs, 5)).join('');
const neus = (x0, y0, x1, y1, y2, vs, sw = 5) => f([[2, y0], [x0 + 12, y0 + 8], [x1, y1], [0, y2]], vs) + line([[-14, y1 + 2], [-6, y2], [10, y2], [x1, y1]], sw);

// ---------- Rechter Barnard: brede toga met rode voering, kuif, zware kaken, brede grijns ----------
const BA = { jas: ['#33293f', '#150f1c'], voer: ['#c22c3c', '#6e1422'], huid: ['#dda07a', '#935540'], haar: ['#2a2029', '#120c13'] };
export function barnardHoofd({ draai = 0, mond = 1, open = 0, ...e } = {}) {
  const q = draai * 17, [v, vs] = BA.huid, [h, hs] = BA.haar, j = open * 9;
  const face = [[-60, -190], [60, -190], [72, -124], [92, -56], [88 + q * 0.2, -6 + j], [54 + q * 0.4, 28 + j], [-54 + q * 0.4, 28 + j], [-88 + q * 0.2, -6 + j], [-92, -56], [-72, -124]];
  return oren(74, q, v, vs) + f(face, v) + f([[30 + q, -190], [60, -190], [72, -124], [92, -56], [88 + q * 0.2, -6 + j], [54 + q * 0.4, 28 + j], [12 + q, 28 + j], [52 + q, -16], [44 + q, -104]], vs) +
    // baardschaduw en onderkin
    f([[-90, -46], [-54 + q, -40], [-30 + q, -58], [34 + q, -58], [60 + q, -40], [90, -46], [88 + q * 0.2, -6 + j], [54 + q * 0.4, 28 + j], [-54 + q * 0.4, 28 + j], [-88 + q * 0.2, -6 + j]], '#4d3640', 0.36) +
    g(ogen(33, -112, 19, 17, { lid: 0.35, ...e }, { huid: vs, schuin: 2 }) + brauwen(35, -142, 27, 17, h, { brow: 0.35, liftR: 0.5, ...e }, hs) + neus(8, -110, 36, -68, -52, vs, 5.5) +
      (open > 0.15 ? mondje(0, -26, 34, { open }) : p([[-46, -30 - mond * 8], [0, -24], [48, -30 - mond * 8], [30, -10 + mond * 4], [-26, -10 + mond * 4]], '#f6efdf', 5) + line([[-54, -38 - mond * 7], [-44, -28 - mond * 7]], 5) + line([[56, -38 - mond * 7], [46, -28 - mond * 7]], 5) + [-16, 0, 16].map((x) => line([[x, -25], [x, -9]], 2.5, '#a89f8a')).join('')) + line([[-26, 10 + j], [28, 10 + j]], 4.5, '#6d3a30'), { x: q }) + o(face, 7) +
    // hoge kuif met zilveren lok
    p([[-74, -112], [-82, -170], [-90, -218], [-58, -262], [-4, -282], [58, -268], [92, -226], [78, -176], [74, -112], [62, -160], [44, -188], [2, -182], [-34, -180], [-60, -164]], h, 6) + f([[34, -271], [57, -264], [88, -225], [74, -176], [72, -132], [65, -164], [47, -192], [22, -186], [56, -230]], hs) + p([[-52, -256], [-18, -276], [-6, -244], [-26, -196], [-48, -180], [-40, -222]], '#cfcad0', 4) + line([[8, -272], [22, -240], [12, -208]], 4, '#5a4a58') + line([[40, -262], [50, -236], [40, -206]], 4, '#5a4a58');
}
const BARN = { H: 400, T: 372, SW: 164, aw: 48, l1: 158, l2: 118, pw: 42, hs: 1.18, hx: 44, bw: 34, nek: 16, broek: ['#3a3747', '#191722'], schoen: ['#2b2430', '#15111a'], mouw: BA.jas, mouwR: ['#281f33', '#120c18'], huid: BA.huid, manchet: BA.voer, ml: 20 };
{ const A = { ...BARN, ...BA, vest: ['#8d8494', '#4d4656'], opening: 42, dasSvg: (q, T) => g(p([[-13, -6], [14, -8], [17, 20], [34, 96], [10, 124], [-16, 98], [-12, 20]], '#e0a93c', 5) + f([[4, 22], [16, 22], [31, 95], [12, 117]], '#8a5a1c') + p([[-17, -12], [18, -14], [15, 20], [-13, 20]], '#ecc05c', 5), { x: q + 2, y: -T + 32, r: 19 }) }; BARN.lijf = togaLijf(A); BARN.pand = togaPand(A); BARN.kop = barnardHoofd; }
// Hoogte 1070, breedte 420
export const barnard = (P = {}) => speel(BARN, P);

// ---------- Rechter Peckham: smalle, kaarsrechte toga met groene voering, kaal voorhoofd en strakke bakkebaarden ----------
const PE = { jas: ['#3a4356', '#171c29'], voer: ['#2f8a55', '#154a30'], huid: ['#ecc5a4', '#ab7a60'], haar: ['#c9c6c4', '#85828a'] };
export function peckhamHoofd({ draai = 0, mond = -0.6, open = 0, ...e } = {}) {
  const q = draai * 14, [v, vs] = PE.huid, [h, hs] = PE.haar, j = open * 7;
  const face = [[-46, -232], [46, -232], [62, -200], [62, -100], [54 + q * 0.2, -24 + j], [30 + q * 0.5, 8 + j], [-30 + q * 0.5, 8 + j], [-54 + q * 0.2, -24 + j], [-62, -100], [-62, -200]];
  return oren(60, q, v, vs, -126) + f(face, v) + f([[18 + q, -232], [46, -232], [62, -200], [62, -100], [54 + q * 0.2, -24 + j], [30 + q * 0.5, 8 + j], [6 + q, 8 + j], [30 + q, -44], [32 + q, -110]], vs) + f([[-36 + q, -218], [-6 + q, -222], [-14 + q, -186], [-34 + q, -182]], '#fae3c8') +
    line([[-24 + q, -170], [24 + q, -170]], 3.5, vs) + o(face, 6) +
    g(ogen(26, -112, 16, 13, e, { huid: vs, schuin: 3, sw: 6 }) + brauwen(27, -136, 20, 12, h, { brow: 0.6, ...e }, hs) + neus(2, -112, 20, -62, -52, vs) + mondje(1, -24 + j * 0.4, 18, { mond, open }) + line([[-10, -6 + j], [12, -6 + j]], 3.5, vs), { x: q }) +
    // strakke bakkebaarden, onderaan recht afgesneden
    [-1, 1].map((s) => { const c = s < 0 ? h : hs; return p([[s * 58 - q * 0.3, -214], [s * 74 - q * 0.6, -196], [s * 76 - q * 0.6, -140], [s * 68 - q * 0.4, -124], [s * 82 - q * 0.6, -58], [s * 74 - q * 0.4, 4], [s * 38, 4], [s * 42, -56], [s * 48, -120], [s * 52, -164]], c, 5) + line([[s * 66 - q * 0.4, -92], [s * 62 - q * 0.3, -14]], 3.5, s < 0 ? hs : '#5d5a64') + line([[s * 54, -70], [s * 51, -12]], 3.5, s < 0 ? hs : '#5d5a64'); }).join('');
}
const PECK = { H: 470, T: 356, SW: 106, aw: 34, l1: 160, l2: 122, pw: 32, hs: 0.95, hx: 32, bw: 26, nek: 34, broek: ['#3a3747', '#191722'], schoen: ['#2b2430', '#15111a'], mouw: PE.jas, mouwR: ['#2c3444', '#131722'], huid: PE.huid, manchet: PE.voer, ml: 18 };
{ const A = { ...PECK, ...PE, vest: ['#4d4a5c', '#262433'], opening: 30, boord: 12, dasSvg: (q, T) => p([[q - 5, -T + 34], [q - 26, -T + 40], [q - 30, -T + 112], [q - 6, -T + 112]], WIT[0], 4) + p([[q + 5, -T + 34], [q + 26, -T + 40], [q + 30, -T + 112], [q + 6, -T + 112]], WIT[1], 4) + p([[q - 13, -T + 24], [q + 13, -T + 24], [q + 11, -T + 44], [q - 11, -T + 44]], WIT[0], 4) }; PECK.lijf = togaLijf(A); PECK.pand = togaPand(A); PECK.kop = peckhamHoofd; }
// Hoogte 1095
export const peckham = (P = {}) => speel(PECK, P);

// ---------- Rechter in Rochester: rond hoofd met witte krullen en volle witte baard, grijze voering. Ook als silhouet ----------
export function rochesterHoofd({ draai = 0, mond = 0, open = 0, ...e } = {}) {
  const q = draai * 15, [v, vs] = HUID.rood, h = '#e4e0da', hs = '#99969f', j = open * 8;
  const krul = [[-70, -100], [-98, -120], [-92, -152], [-104, -182], [-78, -202], [-72, -232], [-40, -236], [-16, -258], [14, -248], [44, -256], [64, -230], [90, -218], [90, -186], [106, -160], [92, -132], [96, -106], [70, -96]];
  return p(krul, h, 6) + f([[20, -246], [44, -252], [62, -227], [86, -216], [86, -186], [102, -160], [88, -132], [92, -108], [70, -98], [58, -180]], hs) + f([[-60, -188], [60, -188], [66, -100], [50, -30], [-50, -30], [-66, -100]], v) + f([[24 + q, -188], [60, -188], [66, -100], [50, -30], [18 + q, -30], [34 + q, -106]], vs) + o([[-60, -188], [60, -188], [66, -100], [50, -30], [-50, -30], [-66, -100]], 5) +
    g(ogen(28, -114, 17, 15, e, { huid: vs, schuin: 1 }) + brauwen(29, -140, 24, 18, h, e, hs), { x: q }) +
    p([[-74, -96], [-52, -80], [-30 + q, -62], [q, -70], [30 + q, -62], [52, -80], [74, -96], [82, -30], [62 + q * 0.5, 40], [30 + q * 0.6, 76], [-30 + q * 0.6, 76], [-62 + q * 0.5, 40], [-82, -30]], h, 6) + f([[26 + q, -60], [52, -78], [71, -90], [79, -30], [60 + q * 0.5, 38], [29 + q * 0.6, 73], [4 + q, 73], [36 + q, 10]], hs) + [-34, 0].map((x) => line([[x + q, -4], [x * 0.8 + q, 46]], 4, hs)).join('') +
    g(neus(2, -112, 26, -70, -58, vs) + mondje(0, -34 + j * 0.3, 18, { mond, open }), { x: q });
}
const ROCH = { H: 420, T: 360, SW: 134, aw: 40, l1: 156, l2: 118, pw: 36, hs: 1.02, hx: 36, bw: 30, nek: 26, broek: KL.zwart, schoen: ['#2b2430', '#15111a'], mouw: ['#454859', '#1e202c'], mouwR: ['#363947', '#191b25'], huid: HUID.rood, manchet: ['#a5aab8', '#656a7a'], ml: 18 };
{ const A = { ...ROCH, jas: ['#454859', '#1e202c'], voer: ['#a5aab8', '#656a7a'], vest: ['#2c2a38', '#15131c'], opening: 36 }; ROCH.lijf = togaLijf(A); ROCH.pand = togaPand(A); ROCH.kop = rochesterHoofd; }
// Hoogte 1065. schaduw: kleur (bijvoorbeeld '#171522') maakt er een egaal silhouet van
export const rechterRochester = ({ schaduw, ...P } = {}) => { const s = speel(ROCH, P); return schaduw ? silhouet(s, schaduw) : s; };

// ---------- Thomas Shearman: mager als een reiger, boord tot de kaken, lange neus, horlogeketting ----------
const SH = { jas: ['#74304a', '#3a1426'], rev: ['#8d4260', '#4d1c33'], vest: ['#9ea3b2', '#5a5f70'], huid: ['#e4c3a6', '#a07560'], haar: ['#4a3c38', '#241a1a'] };
export function shearmanHoofd({ draai = 0, mond = -0.4, open = 0, ...e } = {}) {
  const q = draai * 14, [v, vs] = SH.huid, [h, hs] = SH.haar, j = open * 7;
  const face = [[-52, -200], [52, -200], [56, -120], [46 + q * 0.3, -44 + j], [20 + q * 0.6, 10 + j], [-20 + q * 0.6, 10 + j], [-46 + q * 0.3, -44 + j], [-56, -120]];
  return oren(54, q, v, vs, -128) + f(face, v) + f([[18 + q, -200], [52, -200], [56, -120], [46 + q * 0.3, -44 + j], [20 + q * 0.6, 10 + j], [4 + q, 10 + j], [26 + q, -46], [28 + q, -110]], vs) + f([[-50 + q * 0.4, -82], [-32 + q, -72], [-24 + q, -34], [-40 + q * 0.4, -46]], vs, 0.6) + o(face, 6) +
    // glad achterovergekamd met een punt op het voorhoofd
    p([[-58, -118], [-64, -178], [-46, -220], [0, -236], [46, -220], [64, -178], [58, -118], [50, -164], [34, -196], [0, -166], [-34, -196], [-50, -164]], h, 5) + f([[14, -231], [45, -217], [61, -178], [56, -132], [52, -168], [36, -200], [6, -174]], hs) + line([[-30, -222], [-22, -194]], 3.5, '#75625c') + line([[-6, -230], [-4, -184]], 3.5, '#75625c') +
    g(ogen(25, -112, 15, 14, { knijp: 0.15, ...e }, { huid: vs, schuin: 4, sw: 6 }) + brauwen(26, -137, 21, 9, h, { brow: 0.7, ...e }, hs) + f([[0, -114], [12, -104], [34, -50], [4, -40]], vs) + line([[2, -104], [-6, -52], [4, -40], [34, -50], [14, -100]], 5) + mondje(0, -18 + j * 0.4, 18, { mond, open }), { x: q });
}
const shBoord = (q, T) => p([[-46, -T - 66], [-34, -T - 60], [-4 + q, -T + 24], [-14 + q, -T + 40], [-44, -T + 14]], WIT[0], 5) + p([[46, -T - 66], [36, -T - 60], [6 + q, -T + 24], [16 + q, -T + 40], [44, -T + 14]], WIT[1], 5) + DAS.strik(q, T - 6, '#1d1a26');
const SHEA = { H: 500, T: 348, SW: 94, aw: 24, l1: 166, l2: 128, pw: 15, hs: 0.92, hx: 30, bw: 23, nek: 38, broek: ['#4d5060', '#262834'], schoen: ['#2b2430', '#15111a'], mouw: SH.jas, mouwR: ['#5e2440', '#321020'], huid: SH.huid, manchet: WIT, ml: 18 };
{ const A = { ...SHEA, ...SH, das: 'geen', lengte: 0.46, vb: 30 }; const lijf = jasLijf(A); SHEA.lijf = (d, P) => { const q = d * 15, T = A.T; return lijf(d, P) + shBoord(q, T) + (P.horloge === false ? '' : line([[q, -T * 0.5], [q - 10, -T * 0.24], [q - 44, -T * 0.16]], 9) + line([[q, -T * 0.5], [q - 10, -T * 0.24], [q - 44, -T * 0.16]], 4.5, '#ffd24a')); }; SHEA.pand = jasPand(A); SHEA.kop = shearmanHoofd; }
// Hoogte 1120. boekje: true = regelboekje in de linkerhand; horloge: 'hand' = open zakhorloge in de rechterhand
export const shearman = ({ boekje = false, horloge, ...P } = {}) => speel(SHEA, { horloge: horloge === 'hand' ? false : undefined, ...(boekje ? { l: [-40, -600], handL: 'greep', vastL: g(regelboek(), { y: -40 }) } : {}), ...(horloge === 'hand' ? { r: [120, -640], handR: 'greep', vastR: g(zakhorloge({ sec: P.sec, min: P.min, uur: P.uur }), { y: -62 }) } : {}), ...P });

// ---------- Gouverneur Hoffman: zomerjas, reusachtige snor, wallen onder de ogen, strandhoed ----------
const HO = { jas: KL.zomer, rev: ['#f6ecd0', '#bba87c'], vest: ['#7fa6b8', '#456677'], huid: ['#e39f7c', '#9c5742'], haar: ['#8a6a4a', '#4f3826'] };
// Losse strandhoed, oorsprong midden op de rand, 300 breed
export const strandhoed = () => p([[-66, -6], [-74, -62], [-46, -92], [-6, -80], [46, -94], [74, -62], [66, -6]], '#f3e6bd', 6) + f([[24, -84], [45, -90], [70, -61], [62, -8], [26, -8]], '#b59d66') + p([[-68, -34], [68, -34], [66, -6], [-66, -6]], '#2f5f8a', 5) + f([[24, -32], [65, -32], [63, -8], [24, -8]], '#17344f') + p([[-150, 12], [-96, -14], [96, -14], [150, 12], [92, 8], [0, 22], [-92, 8]], '#f3e6bd', 6) + f([[24, -11], [95, -11], [134, 6], [90, 5], [24, 16]], '#b59d66') + [-60, -48].map((y) => line([[-66, y], [4, y]], 2.5, '#b59d66')).join('');
export function hoffmanHoofd({ draai = 0, mond = 0, open = 0, hoed = true, ...e } = {}) {
  const q = draai * 16, [v, vs] = HO.huid, [h, hs] = HO.haar, j = open * 9;
  const face = [[-68, -186], [68, -186], [74, -110], [76 + q * 0.2, -40 + j], [48 + q * 0.5, 16 + j], [-48 + q * 0.5, 16 + j], [-76 + q * 0.2, -40 + j], [-74, -110]];
  return oren(72, q, v, vs) + f(face, v) + f([[28 + q, -186], [68, -186], [74, -110], [76 + q * 0.2, -40 + j], [48 + q * 0.5, 16 + j], [8 + q, 16 + j], [42 + q, -30], [40 + q, -108]], vs) + (hoed ? f([[-68, -186], [68, -186], [72, -138], [-72, -132]], vs, 0.8) : '') + f([[-34 + q, -74], [36 + q, -74], [30 + q, -52], [-28 + q, -52]], '#d9705a', 0.35) + o(face, 6) +
    g([-1, 1].map((s) => f([[s * 14, -98], [s * 52, -98], [s * 46, -78], [s * 22, -76]], s < 0 ? '#b0708a' : '#7a4358', 0.75) + line([[s * 18, -80], [s * 32, -75], [s * 48, -80]], 3.5, '#7a4358')).join('') + ogen(32, -112, 19, 16, { lid: 0.5, ...e }, { huid: v, schuin: -3 }) + brauwen(33, -142, 25, 14, h, { brow: -0.7, ...e }, hs) + neus(8, -110, 30, -68, -56, vs) +
      (open > 0.1 ? p([[-24, -14], [26, -14], [20, 0 + open * 14], [-18, 0 + open * 14]], '#2a0c10', 4) : line([[-16, 0 - mond * 3], [2, 1], [20, 0 - mond * 3]], 4.5)) +
      // de snor: een walrusdak dat breder is dan de kaak
      p([[0, -58], [34, -56], [70, -36], [104, -20], [112, 4], [84, 14], [56, 2], [28, -14], [2, -18], [-24, -14], [-52, 2], [-80, 14], [-108, 4], [-100, -20], [-66, -36], [-30, -56]], h, 6) + f([[8, -40], [36, -40], [70, -20], [104, -8], [107, 2], [84, 10], [57, -2], [29, -18], [8, -22]], hs) + line([[-20, -44], [-56, -26], [-88, -6]], 4, '#b8946c') + line([[-14, -30], [-44, -16]], 4, '#b8946c'), { x: q }) +
    [-1, 1].map((s) => p([[s * 76, -178], [s * 58, -170], [s * 62, -128], [s * 76, -104]], s < 0 ? h : hs, 4)).join('') +
    (hoed ? g(strandhoed(), { y: -148, s: 1.14 }) : p([[-76, -128], [-82, -178], [-62, -214], [-10, -230], [50, -220], [80, -186], [76, -128], [64, -168], [30, -192], [12, -178], [-30, -192], [-62, -166]], h, 5) + f([[30, -223], [48, -217], [77, -184], [73, -140], [66, -170], [32, -196], [22, -206]], hs) + line([[-60, -172], [-30, -206], [10, -214]], 4, '#b8946c'));
}
const HOFF = { H: 380, T: 364, SW: 138, aw: 36, l1: 156, l2: 120, pw: 23, hs: 1.05, hx: 44, bw: 36, nek: 22, broek: ['#d8c79c', '#94825a'], schoen: ['#a5764a', '#5f3f24'], mouw: HO.jas, mouwR: ['#cfbf96', '#94835a'], huid: HO.huid, manchet: WIT, ml: 14 };
{ const A = { ...HOFF, ...HO, buik: 20, das: 'strik', dasC: '#2f5f8a', lengte: 0.3 }; HOFF.lijf = jasLijf(A); HOFF.pand = jasPand(A); HOFF.kop = hoffmanHoofd; }
const zandvoet = [[-86, -3], [-60, -7], [-20, -4], [18, -8], [60, -4], [96, -2], [110, 3], [-104, 3]];
// Hoogte 1050 met hoed. hoed: false = kaal hoofd in het kantoor; zand: true = zand aan de schoenen en op de vloer
export const hoffman = ({ hoed = true, zand = false, ...P } = {}) => speel({ ...HOFF, kop: (k) => hoffmanHoofd({ hoed, ...k }) }, P) + (zand && P.benen !== false ? f(zandvoet, '#e6cc88') + [[-68, -20], [-48, -26], [56, -22], [78, -14], [-84, -10]].map(([x, y]) => ell(x, y, 4, 3, '#e6cc88')).join('') : '');

// ---------- De sheriff van Binghamton: eindeloos lang gezicht, brede platte hoed, reuzenster ----------
export const ster = (r = 46, c = '#ffd24a', cs = '#b57f2c') => { const pt = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * 0.55 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }); return p(pt, c, 5) + f([[0, 0], ...pt.slice(1, 6)], cs) + Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; return ell(Math.cos(a) * r, Math.sin(a) * r, r * 0.13, r * 0.13, c, 3); }).join('') + ell(0, 0, r * 0.27, r * 0.27, c, 3); };
const SE = { jas: ['#8a6440', '#4a3020'], vest: ['#4f5a50', '#28302a'], huid: ['#d9a27c', '#925c44'], haar: ['#6a5a4e', '#3a2f28'] };
export function sheriffHoofd({ draai = 0, mond = -0.8, open = 0, hoed = true, ...e } = {}) {
  const q = draai * 14, [v, vs] = SE.huid, [h, hs] = SE.haar, j = open * 9;
  const face = [[-54, -246], [54, -246], [58, -150], [52 + q * 0.2, -56 + j], [36 + q * 0.5, 10 + j], [-36 + q * 0.5, 10 + j], [-52 + q * 0.2, -56 + j], [-58, -150]];
  return oren(56, q, v, vs, -168, 4) + f(face, v) + f([[20 + q, -246], [54, -246], [58, -150], [52 + q * 0.2, -56 + j], [36 + q * 0.5, 10 + j], [6 + q, 10 + j], [30 + q, -50], [30 + q, -140]], vs) + (hoed ? f([[-54, -240], [54, -240], [57, -186], [-57, -182]], vs, 0.8) : '') + [-1, 1].map((s) => line([[s * 38 + q * 0.6, -116], [s * 34 + q * 0.6, -62]], 4, s < 0 ? vs : '#6d3f2e')).join('') + o(face, 6) +
    [-1, 1].map((s) => p([[s * 58, -226], [s * 42, -220], [s * 46, -176], [s * 48, -118], [s * 58, -130]], s < 0 ? h : hs, 4)).join('') +
    g(ogen(26, -156, 16, 15, e, { huid: vs, schuin: -1, sw: 6 }) + brauwen(27, -182, 22, 12, h, { brow: -0.2, ...e }, hs) + f([[2, -154], [12, -144], [24, -80], [0, -70]], vs) + line([[-14, -80], [-6, -70], [10, -70], [24, -80]], 5) + line([[4, -146], [-2, -104]], 3.5, vs) + mondje(0, -36 + j * 0.4, 21, { mond, open }) + line([[-13, -14 + j], [15, -14 + j]], 4, vs), { x: q }) +
    (hoed ? p([[-58, -204], [-66, -262], [-34, -296], [0, -276], [34, -296], [66, -262], [58, -204]], '#5a4636', 6) + f([[22, -288], [34, -292], [62, -261], [54, -207], [22, -207]], '#2f2219') + p([[-60, -228], [60, -228], [58, -204], [-58, -204]], '#2b1d16', 5) + p([[-146, -214], [-60, -210], [60, -210], [146, -214], [140, -196], [-140, -196]], '#6b5442', 6) + f([[22, -207], [142, -211], [137, -199], [22, -199]], '#33251b')
      : p([[-60, -160], [-64, -226], [-44, -262], [8, -272], [50, -258], [64, -224], [60, -160], [50, -218], [10, -236], [-48, -214]], h, 5) + f([[22, -268], [48, -255], [61, -223], [58, -176], [52, -221], [16, -238]], hs));
}
const SHER = { H: 470, T: 344, SW: 112, aw: 29, l1: 160, l2: 124, pw: 18, hs: 1, hx: 36, bw: 29, nek: 26, broek: KL.zwart, schoen: ['#5f3f24', '#33200f'], schoeisel: 'laars', mouw: SE.jas, mouwR: ['#6f4e32', '#3d271a'], huid: SE.huid, manchet: WIT, ml: 12 };
{ const A = { ...SHER, ...SE, das: 'lang', dasC: '#2b2433', lengte: 0.4, extra: (q, T, P) => (P.ster === false ? '' : g(ster(46), { x: -57 + q * 0.6, y: -T * 0.6 })) }; SHER.lijf = jasLijf(A); SHER.pand = jasPand(A); SHER.kop = sheriffHoofd; }
// Hoogte 1130 met hoed. papieren: true = stapel bevelen onder de arm (links); hoed: false; ster: false = ster los in de hand tekenen met ster()
export const sheriff = ({ papieren = false, hoed = true, ...P } = {}) => { const zit = P.houding === 'zit' || P.houding === 'zijzit', hy = -(zit ? (P.zitH ?? 310) + 30 : 470); return speel({ ...SHER, kop: (k) => sheriffHoofd({ hoed, ...k }) }, { ...(papieren ? { l: [-88, hy - 40], handL: 'greep', buigL: 1 } : {}), ...P, tussen: (papieren ? g(bevelen(7), { x: -98, y: hy - 96, r: -14 }) : '') + (P.tussen ?? '') }); };

// ---------- De jonge advocaat: te grote jas, sproeten, flaporen, strohoed ----------
const JA = { jas: ['#b98a42', '#6d4c20'], rev: ['#cfa158', '#7d5926'], vest: ['#e2d5b4', '#97875f'], huid: ['#efc7a4', '#b07c5c'], haar: ['#c2622c', '#7a3614'] };
export function jongeAdvocaatHoofd({ draai = 0, mond = 0.2, open = 0, hoed = true, ...e } = {}) {
  const q = draai * 16, [v, vs] = JA.huid, [h, hs] = JA.haar, j = open * 8;
  const face = [[-58, -180], [58, -180], [62, -104], [54 + q * 0.2, -44 + j], [24 + q * 0.6, 4 + j], [-24 + q * 0.6, 4 + j], [-54 + q * 0.2, -44 + j], [-62, -104]];
  return oren(60, q, v, vs, -118, 12) + f(face, v) + f([[24 + q, -180], [58, -180], [62, -104], [54 + q * 0.2, -44 + j], [24 + q * 0.6, 4 + j], [6 + q, 4 + j], [32 + q, -44], [36 + q, -104]], vs) + (hoed ? f([[-58, -180], [58, -180], [61, -136], [-61, -130]], vs, 0.75) : '') + o(face, 6) +
    g(ogen(28, -106, 18, 23, e, { huid: vs, schuin: -1, sw: 6 }) + brauwen(29, -138, 18, 10, h, { brow: -0.4, ...e }, hs) + [[-46, -74], [-36, -66], [-27, -76], [-40, -56], [30, -74], [40, -66], [48, -76]].map(([x, y]) => ell(x, y, 3.6, 3.2, '#a85a34')).join('') + f([[2, -100], [10, -92], [20, -66], [2, -58]], vs) + line([[-10, -64], [-3, -57], [10, -57], [20, -66]], 4.5) + mondje(1, -24 + j * 0.4, 16, { mond, open }), { x: q }) +
    [-1, 1].map((s) => p([[s * 64, -170], [s * 44, -166], [s * 50, -128], [s * 58, -98], [s * 66, -112]], s < 0 ? h : hs, 4)).join('') +
    (hoed ? p([[-46, -138], [-34, -118], [-22, -134], [-8, -112], [4, -136]], h, 4) + g(strohoed(), { y: -146, s: 0.96, r: -3 })
      : p([[-64, -122], [-72, -176], [-58, -206], [-66, -226], [-34, -222], [-22, -250], [4, -226], [30, -244], [36, -218], [66, -214], [60, -194], [72, -168], [64, -122], [54, -158], [34, -148], [26, -172], [2, -146], [-10, -172], [-32, -146], [-40, -170], [-54, -152]], h, 5) + f([[34, -214], [60, -211], [57, -193], [69, -167], [63, -134], [55, -163], [36, -154], [28, -178], [18, -166], [28, -200]], hs) + line([[-46, -200], [-28, -214]], 4, '#e08a4c'));
}
const JONG = { H: 372, T: 310, SW: 112, aw: 33, l1: 146, l2: 124, pw: 27, hs: 0.84, hx: 30, bw: 25, nek: 32, sz: 24, broek: ['#6a6f7e', '#3a3e4b'], schoen: ['#4a3426', '#291a12'], mouw: JA.jas, mouwR: ['#99703a', '#5b3f1c'], huid: JA.huid };
{ const A = { ...JONG, ...JA, das: 'strik', dasC: '#3f7a9a', m: 104, vb: 38, lengte: 0.58, extra: (q, T) => [-1, 1].map((s) => line([[s * 84 - 22, -T * 0.16], [s * 84 + 20, -T * 0.16]], 5)).join('') }; JONG.lijf = jasLijf(A); JONG.pand = jasPand(A); JONG.kop = jongeAdvocaatHoofd; }
// Hoogte 930 met hoed. hoed: false = hoed af (de losse hoed is V.strohoed()); inkt: true = inktvlekken aan de handen
export const jongeAdvocaat = ({ hoed = true, inkt = false, ...P } = {}) => speel({ ...JONG, vlek: inkt, kop: (k) => jongeAdvocaatHoofd({ hoed, ...k }) }, P);

// ---------- Voorwerpen die bij handen horen: greep op (0,0) ----------
export const regelboek = () => p([[-62, -44], [0, -36], [62, -44], [62, 40], [0, 48], [-62, 40]], K.papier, 5) + f([[4, -34], [59, -41], [59, 37], [4, 45]], K.papierS, 0.6) + line([[0, -36], [0, 48]], 4) + [0, 1, 2].map((i) => text(String(i + 1), -48, -14 + i * 24, 19, { fill: '#a02032', sw: 0 }) + krabbel(-36, -20 + i * 24, 26, i) + krabbel(14, -20 + i * 24, 34, i + 5)).join('');
export const zakhorloge = ({ uur = 11, min = 43, sec } = {}) => { const w = (a, l, b, c = INK) => { const r = (a * Math.PI) / 180; return line([[0, 0], [Math.sin(r) * l, -Math.cos(r) * l]], b, c); }; return line([[0, -46], [0, -62], [16, -74]], 9) + line([[0, -46], [0, -62], [16, -74]], 4, K.goud) + p(veelhoek(0, 0, 50, 14, 0.5), K.goud, 5) + f(veelhoek(0, 0, 47, 14, 0.5).filter(([x, y]) => x + y > 0), K.goudS) + p(veelhoek(0, 0, 38, 14, 0.5), '#f4ead2', 4) + [0, 90, 180, 270].map((a) => g(line([[0, -34], [0, -27]], 4), { r: a })).join('') + w((uur + min / 60) * 30, 18, 6) + w(min * 6, 29, 4.5) + (sec == null ? '' : w(sec * 6, 30, 2.5, K.rood)); };
export const bevelen = (n = 6, b = 78) => Array.from({ length: n }, (_, i) => { const dx = ((i * 37) % 17) - 8; return p([[-b + dx, -i * 9], [-b + dx, -i * 9 - 9], [b + dx, -i * 9 - 9], [b + dx, -i * 9]], i % 3 ? K.papier : '#d9c391', 3); }).join('');

// ---------- Handvoorwerpen, greep op (0,0), rechtop in beeld (draai met g(..., { r })) ----------
export const stok = (L = 250) => p([[-9, 40], [9, 40], [13, -L + 60], [16, -L + 10], [2, -L], [-13, -L + 12], [-10, -L + 60]], '#9a6a3a', 5) + f([[2, 38], [7, 38], [11, -L + 60], [13, -L + 12], [3, -L + 5]], '#5c3a1c') + line([[-4, -L * 0.3], [2, -L * 0.36]], 3) + line([[0, -L * 0.62], [6, -L * 0.67]], 3);
export const moersleutel = () => p([[-9, 44], [9, 44], [9, -96], [-9, -96]], '#8f98a8', 5) + f([[2, 42], [7, 42], [7, -94], [2, -94]], '#4a5164') + p([[-12, -92], [-34, -112], [-32, -146], [-14, -152], [-13, -124], [13, -124], [14, -152], [32, -146], [34, -112], [12, -92]], '#aeb6c4', 5) + f([[4, -121], [14, -121], [17, -147], [29, -142], [31, -113], [11, -95], [4, -95]], '#5b6377');
export const knuppel = () => p([[-9, 46], [9, 46], [11, -20], [15, -130], [8, -142], [-8, -142], [-15, -130], [-11, -20]], '#5f3a20', 5) + f([[3, 43], [6, 43], [8, -20], [12, -128], [6, -138], [3, -138]], '#341d0f') + line([[-11, 22], [11, 22]], 4, K.goud);
export const lantaarn = ({ aan = 1, kleur = '#ffd97a' } = {}) => line([[-26, 46], [-20, 4], [0, -6], [20, 4], [26, 46]], 8) + p([[-20, 34], [20, 34], [28, 52], [-28, 52]], '#4a5164', 5) + p([[-24, 52], [24, 52], [28, 112], [-28, 112]], aan ? kleur : '#39404f', 5) + (aan ? f([[-8, 104], [0, 68], [9, 104]], '#fff3c8') : f([[-16, 58], [-4, 58], [-12, 106], [-20, 106]], '#5a6376')) + [-12, 12].map((x) => line([[x, 54], [x * 1.1, 110]], 3)).join('') + p([[-34, 110], [34, 110], [30, 130], [-30, 130]], '#4a5164', 5) + f([[6, 113], [31, 113], [28, 127], [6, 127]], '#20232f');
export const aktetas = ({ nat = false } = {}) => line([[-30, 24], [-26, 2], [26, 2], [30, 24]], 13) + line([[-30, 24], [-26, 2], [26, 2], [30, 24]], 6, '#7a4a2a') + p([[-82, 22], [82, 22], [88, 128], [-88, 128]], '#8a5530', 6) + f([[26, 25], [79, 25], [85, 125], [32, 125]], '#4c2b17') + p([[-82, 22], [82, 22], [70, 74], [-70, 74]], '#9c6339', 5) + p([[-14, 62], [14, 62], [14, 90], [-14, 90]], K.goud, 4) + (nat ? [-60, -10, 48].map((x, i) => p([[x, 128], [x + 7, 144 + i * 4], [x, 152 + i * 4], [x - 7, 144 + i * 4]], '#9fd0e0', 3)).join('') : '');
export const koffer = ({ kleur = ['#a8633a', '#5f321c'] } = {}) => line([[-26, 22], [-22, 2], [22, 2], [26, 22]], 13) + line([[-26, 22], [-22, 2], [22, 2], [26, 22]], 6, '#3a2418') + p([[-96, 20], [96, 20], [96, 140], [-96, 140]], kleur[0], 6) + f([[34, 23], [93, 23], [93, 137], [34, 137]], kleur[1]) + [-58, 58].map((x) => p([[x - 9, 20], [x + 9, 20], [x + 9, 140], [x - 9, 140]], '#3a2418', 4) + p([[x - 11, 66], [x + 11, 66], [x + 11, 88], [x - 11, 88]], K.goud, 3.5)).join('') + g(p([[-26, -18], [26, -18], [26, 18], [-26, 18]], '#7fa6b8', 3.5) + ell(8, -4, 7, 7, '#ffd24a'), { x: -14, y: 100, r: -9 });
export const boeket = () => p([[-14, 60], [14, 60], [58, -70], [-58, -70]], '#efe2bd', 5) + f([[4, 58], [13, 58], [54, -68], [18, -68]], '#b39a66') + [[-46, -92, '#d43a40'], [-14, -112, '#ffd24a'], [22, -116, '#f1e8d2'], [50, -92, '#d43a40'], [-30, -76, '#f1e8d2'], [4, -84, '#d43a40'], [34, -76, '#ffd24a']].map(([x, y, c]) => p(veelhoek(x, y, 21, 7), c, 4) + ell(x, y, 6, 6, '#7a3a20')).join('') + p([[-20, 30], [20, 30], [24, 46], [-24, 46]], '#2c63d6', 4);
export const geldbuidel = ({ tekst = '$' } = {}) => p([[-26, -34], [-12, -20], [12, -20], [26, -34], [30, -12], [-30, -12]], '#b8925a', 5) + p([[-18, -14], [18, -14], [58, 48], [48, 92], [-48, 92], [-58, 48]], '#b8925a', 6) + f([[12, -11], [17, -11], [55, 48], [46, 89], [14, 89], [30, 40]], '#6d5026') + p([[-24, -18], [24, -18], [22, -6], [-22, -6]], K.rood, 4) + text(tekst, -4, 74, 62, { fill: '#3a2814', sw: 0 });
export const sleutelbos = ({ hoek = 0 } = {}) => g(`<circle cx="0" cy="30" r="26" fill="none" stroke="${INK}" stroke-width="13"/><circle cx="0" cy="30" r="26" fill="none" stroke="${K.goud}" stroke-width="6"/>` + [-34, 0, 34].map((r, i) => g(p([[-5, 0], [5, 0], [5, 62], [20, 62], [20, 74], [5, 74], [5, 84], [-5, 84]], i === 1 ? K.goud : '#aeb6c4', 4) + p(veelhoek(0, 0, 13, 8), i === 1 ? K.goud : '#aeb6c4', 4), { y: 56, r: r * 0.9, x: -r * 0.3 })).join(''), { r: hoek });
export const vergrootglas = () => p([[-9, 50], [9, 50], [9, -16], [-9, -16]], K.hout, 5) + `<circle cx="0" cy="-66" r="46" fill="#cfe9ee" fill-opacity="0.35" stroke="${INK}" stroke-width="17"/><circle cx="0" cy="-66" r="46" fill="none" stroke="${K.goud}" stroke-width="8"/>` + line([[-26, -72], [-12, -92]], 6, '#f4ffff');
export const kniptang = () => line([[-12, 44], [0, -8], [-14, -44]], 16) + line([[12, 44], [0, -8], [14, -44]], 16) + line([[-12, 44], [0, -8], [-14, -44]], 8, '#aeb6c4') + line([[12, 44], [0, -8], [14, -44]], 8, '#6b7386') + ell(0, -8, 6, 6, K.goud, 3);
export const muskiet = () => p([[-10, 70], [12, 70], [9, -60], [-7, -60]], '#6b4326', 5) + p([[-5, -40], [6, -40], [4, -300], [-3, -300]], '#4a5164', 4) + p([[-3, -300], [4, -300], [2, -386]], '#dfe5ec', 4);
export const geweer = muskiet;
export const boterham = ({ half = true } = {}) => g(p(half ? [[-44, 22], [44, 22], [0, -36]] : [[-44, -40], [44, -40], [44, 34], [-44, 34]], '#e6c07a', 5) + p(half ? [[-48, 12], [48, 12], [46, 24], [-46, 24]] : [[-48, 22], [48, 22], [46, 36], [-46, 36]], '#b3263a', 4), { y: -34 });
export const speelkaarten = ({ n = 5, waaier = 1 } = {}) => Array.from({ length: n }, (_, i) => g(p([[-28, -96], [28, -96], [28, -14], [-28, -14]], '#f4ead2', 4) + (i % 2 ? p([[0, -72], [11, -55], [0, -38], [-11, -55]], K.rood, 2) : p([[0, -74], [14, -50], [4, -48], [8, -36], [-8, -36], [-4, -48], [-14, -50]], INK, 1)), { r: (i - (n - 1) / 2) * 15 * waaier })).join('');
export const munten = (n = 3) => Array.from({ length: n }, (_, i) => ell((i % 3) * 16 - 16, -i * 7, 15, 7, i % 2 ? K.goudS : K.goud, 3)).join('');
export const biljetten = (n = 4) => Array.from({ length: n }, (_, i) => g(p([[-52, -24], [52, -24], [52, 24], [-52, 24]], '#9fbf8a', 4) + ell(0, 0, 14, 14, '#5f8454', 3), { r: (i - (n - 1) / 2) * 11, y: -i * 4 - 20 })).join('');
export const vlag = ({ t = 0, kleur = DOEK.groen } = {}) => { const pt = (k, y) => [k * 150, y + Math.sin(k * 5 - t * 7) * 11 * k]; return p([[-6, 60], [6, 60], [6, -270], [-6, -270]], K.hout, 5) + p([pt(0.03, -262), pt(0.35, -262), pt(0.7, -262), pt(1, -258), pt(0.84, -214), pt(1, -168), pt(0.7, -166), pt(0.35, -166), pt(0.03, -166)], kleur[0], 5) + f([pt(0.03, -192), pt(0.35, -192), pt(0.7, -192), pt(0.92, -188), pt(1, -168), pt(0.7, -166), pt(0.35, -166), pt(0.03, -166)], kleur[1]); };

// ---------- Bijrollen ----------
const BOUW = {
  gewoon: { H: 430, T: 340, SW: 112 }, smal: { H: 450, T: 330, SW: 94, aw: 24 }, breed: { H: 400, T: 370, SW: 158, aw: 40, l1: 162, l2: 124, pw: 24, hs: 1.2, bw: 38, hx: 48 },
  dik: { H: 330, T: 356, SW: 134, aw: 34, hx: 54, bw: 38, buik: 44 }, kast: { H: 370, T: 400, SW: 196, aw: 52, l1: 174, l2: 132, pw: 32, hs: 1.42, bw: 46, hx: 56, nek: -8, sz: 30 },
  mini: { H: 118, T: 156, SW: 66, aw: 19, l1: 74, l2: 54, pw: 12, hs: 0.64, bw: 21, hx: 24, nek: 12, ks: 0.74 }, reus: { H: 540, T: 440, SW: 196, aw: 52, l1: 200, l2: 152, pw: 32, hs: 1.42, bw: 48, hx: 60, nek: 26, ks: 1.12 }, klein: { H: 250, T: 230, SW: 86, aw: 24, l1: 108, l2: 82, pw: 15, hs: 0.8, bw: 24, hx: 28, ks: 0.92 },
};
// Eigen hoofddeksels bovenop een kaal hoofd: oorsprong de kin
const HOOFDDEKSEL = {
  kepi: (w, [c, cs, b]) => p([[-w - 4, -150], [-w + 2, -216], [-w + 14, -232], [w - 8, -224], [w + 8, -150]], c, 6) + f([[w * 0.4, -226], [w - 9, -221], [w + 4, -153], [w * 0.46, -153]], cs) + p([[-w - 5, -170], [w + 5, -170], [w + 7, -148], [-w - 6, -148]], b, 4) + p([[-w + 4, -150], [w - 4, -150], [w - 14, -126], [-w + 14, -126]], '#14111c', 5),
  helm: (w, [c, cs, b]) => p([[-w - 4, -150], [-w - 2, -226], [-w * 0.5, -276], [0, -290], [w * 0.5, -276], [w + 2, -226], [w + 4, -150]], c, 6) + f([[w * 0.4, -278], [w * 0.5, -273], [w - 1, -226], [w + 1, -153], [w * 0.46, -153]], cs) + p([[-w - 5, -174], [w + 5, -174], [w + 5, -152], [-w - 5, -152]], b, 4) + p([[-w - 22, -138], [-w - 3, -154], [w + 3, -154], [w + 22, -138], [w - 4, -134], [-w + 4, -134]], c, 5) + ell(0, -294, 9, 9, K.goud, 4) + g(ster(26), { y: -210 }),
  matroos: (w, [c, cs, b]) => p([[-w - 20, -166], [-w - 12, -200], [-w * 0.4, -218], [w * 0.5, -216], [w + 16, -196], [w + 18, -166]], c, 6) + f([[w * 0.4, -213], [w * 0.5, -213], [w + 13, -195], [w + 15, -169], [w * 0.46, -169]], cs) + p([[-w - 3, -172], [w + 3, -172], [w + 2, -146], [-w - 2, -146]], b, 5) + p([[w + 2, -160], [w + 40, -140], [w + 34, -118], [w + 6, -146]], b, 4),
  kalot: (w, [c, cs]) => p([[-w - 4, -160], [-w * 0.8, -210], [0, -228], [w * 0.8, -210], [w + 4, -160]], c, 5) + f([[w * 0.35, -220], [w * 0.8, -207], [w, -163], [w * 0.4, -163]], cs) + line([[0, -228], [26, -246], [44, -226]], 5, K.goud),
  geblutst: (w, [c, cs, b]) => p([[-w - 2, -148], [-w - 8, -188], [-w * 0.7, -226], [-w * 0.2, -206], [w * 0.55, -222], [w + 8, -186], [w + 2, -148]], c, 6) + f([[w * 0.35, -214], [w * 0.54, -218], [w + 5, -186], [w, -152], [w * 0.4, -152]], cs) + p([[-w - 4, -168], [w + 4, -168], [w + 3, -148], [-w - 3, -148]], b, 4) + p([[-w - 26, -154], [-w - 4, -148], [w + 4, -148], [w + 28, -160], [w + 12, -132], [-w - 12, -134]], c, 5),
  zwart: (w) => p([[-w - 12, -146], [-w - 30, -176], [w + 30, -176], [w + 12, -146]], '#2f2b3c', 6) + p([[-w + 4, -172], [-w * 0.7, -216], [w * 0.7, -216], [w - 4, -172]], '#2f2b3c', 6) + f([[w * 0.35, -213], [w * 0.68, -213], [w - 8, -175], [w * 0.4, -175]], '#14111c'),
};
const DEKKLEUR = { kepi: ['#3b5a86', '#1b2c4a', '#22304c'], helm: KL.marine.concat('#0f152a'), matroos: ['#f1e8d2', '#a89f8a', '#26335c'], kalot: KL.paars, geblutst: ['#4d4654', '#241f2c', '#7a2f35'], zwart: [] };
// Ronde schedel voor kale hoofden
const schedel = (w, q, [v, vs]) => { const t = [[-w, -176], [-w + 5, -204], [-w * 0.5, -226], [w * 0.45, -226], [w - 5, -204], [w, -176]]; return f([...t, [w - 3, -166], [-w + 3, -166]], v) + f([[22 + q, -226], [w * 0.45, -226], [w - 5, -204], [w, -176], [w - 3, -166], [24 + q, -166]], vs) + f([[-w * 0.55, -206], [-w * 0.2, -214], [-w * 0.3, -194], [-w * 0.56, -190]], '#fff2dc', 0.45) + line(t, 6); };
// Het algemene figuur. dracht: 'jas' (panden), 'kort' (werkjas tot de heup), 'hemd', 'uniform', 'toga'. dek: hoofddeksel uit de lijst hierboven; hoed: gewone hoeden van bijrolHoofd
// Verder: jas, vest, broek (kleurnaam of [kleur, schaduw]), over ('vest'|'bretels'|'tuinbroek'|'niets'), sjaal, streep, ruit, das, ketting, buik, schort, schoeisel, nat, eenPijp, blauwOog, pleister, hoofdExtra(q), extra(q, T, P)
export function man({ bouw = 'gewoon', dracht = 'jas', jas = 'bruin', vest = 'linnen', broek = 'grijs', huid = 'midden', haar = 'bruin', hoed = 'bol', hoedkleur, dek, snor = 'borstel', bril, sproeten, kin, w, pleister, hoofdExtra, laarskleur, hemd, schaduw, ...P } = {}) {
  const kl = (n) => (Array.isArray(n) ? n : KL[n]), B = { aw: 28, l1: 152, l2: 118, pw: 17, hs: 0.95, hx: 34, bw: 29, nek: 26, ...BOUW[bouw] }, hv = HUID[huid], inHemd = dracht === 'hemd', hm = hemd ? kl(hemd) : KL.hemd, wd = w ?? { kast: 78, reus: 76, breed: 68 }[bouw] ?? 64;
  const A = { ...B, ...P, jas: kl(jas), vest: kl(vest), huid: hv, hemd: hm, kort: dracht === 'kort' }, mc = P.mouwKleur ?? (inHemd ? hm : A.jas);
  const S = { ...B, broek: kl(broek), schoen: laarskleur ?? ['#33261f', '#1a120f'], schoeisel: P.schoeisel, nat: P.nat, eenPijp: P.eenPijp, mouw: mc, mouwR: [midden(mc[0], mc[1]), mc[1]], huid: hv, ml: 13, manchet: inHemd ? undefined : dracht === 'uniform' ? [K.goud, K.goudS] : dracht === 'kort' ? undefined : WIT, ...(inHemd && P.over !== 'niets' ? { onderarm: hv, rol: hm, pw: B.pw + 3 } : {}), ...(P.manchet ? { manchet: P.manchet } : {}),
    lijf: (inHemd ? hemdLijf : dracht === 'uniform' ? uniformLijf : dracht === 'toga' ? togaLijf : jasLijf)(A), pand: dracht === 'jas' ? jasPand(A) : dracht === 'toga' ? togaPand(A) : undefined,
    kop: (k) => { const q = (k.draai ?? 0) * 15; return bijrolHoofd({ huid, haar, hoed: dek ? 'kaal' : hoed, hoedkleur, snor, bril, sproeten, w: wd, kin: kin ?? { kast: 66, reus: 58, breed: 54 }[bouw] ?? 40, ...k }) + (!dek && hoed === 'kaal' ? schedel(wd, q, hv) : '') + (dek ? HOOFDDEKSEL[dek](wd, hoedkleur ?? DEKKLEUR[dek]) : '') + (pleister ? g(p([[-26, -8], [26, -8], [26, 8], [-26, 8]], '#f1e8d2', 3.5), { x: 34 + q, y: -76, r: -24 }) : '') + (hoofdExtra?.(q, k) ?? ''); } };
  const s = speel(S, P);
  return schaduw ? silhouet(s, schaduw) : s;
}
const maak = (vast) => (P = {}) => man({ ...vast, ...P });
const badge = (x, ky, r = 26) => (q, T) => g(ster(r), { x: x + q * 0.6, y: -T * ky });

// De kleine nepagent: komt tot de riem van Fisk (hoogte 450). open: true = jas open met spoorweghemd en kniptang; fluit: true = fluit in de mond
const fluitje = (q) => g(p([[-6, -7], [36, -7], [36, 0], [30, 14], [12, 16], [2, 6], [-6, 6]], K.goud, 4) + f([[4, 5], [33, 2], [28, 12], [13, 13]], K.goudS), { x: q + 2, y: -14, s: 1.3 });
export function nepagent({ open = false, fluit = false, ...P } = {}) {
  const basis = { bouw: 'mini', snor: 'hang', haar: 'zwart', huid: 'rood', hoed: 'pet', hoedkleur: ['#2b3a63', '#131b33', '#1b2747'], broek: 'marine', w: 66, kin: 48, hoofdExtra: fluit ? fluitje : undefined, ...P };
  if (!open) return man({ ...basis, dracht: 'uniform', jas: 'marine', eenRij: true, extra: badge(26, 0.52, 19) });
  // Hij houdt zijn jas zelf open: gestreept spoorweghemd, A. & S. op de borst en een kniptang aan de riem
  const c = KL.marine, flap = (z) => p([[z * 22, -162], [z * 60, -150], [z * 104, -96], [z * 112, 34], [z * 60, 44], [z * 40, -40]], z < 0 ? c[0] : c[1], 5) + p([[z * 24, -158], [z * 46, -140], [z * 74, -40], [z * 82, 38], [z * 60, 43], [z * 40, -40]], z < 0 ? '#d9b25a' : '#8a6a26', 4) + (z > 0 ? g(ster(15), { x: 94, y: -34 }) : '');
  return man({ ...basis, dracht: 'hemd', over: 'niets', hemd: ['#f1e8d2', '#b9ad92'], streep: ['#3f7a56', '#1d4434'], das: 'strik', dasC: DOEK.groen[0], mouwKleur: c, manchet: [K.goud, K.goudS], l: [-100, -196], r: [100, -196], handL: 'greep', handR: 'greep', buigL: 1, buigR: -1, ...P, extra: (q) => flap(-1) + flap(1) + p([[-46, -12], [46, -12], [48, 12], [-48, 12]], '#33241a', 4) + p([[-29 + q, -96], [29 + q, -96], [29 + q, -58], [-29 + q, -58]], '#1d5c38', 4) + text('A. & S.', q, -68, 22, { sw: 0 }) + g(kniptang(), { x: -18, y: 30, s: 0.66 }) });
}
// De echte agent: hoogte 1290, breedte 480. knuppel: true
export const agent = ({ knuppel: k = false, ...P } = {}) => man({ bouw: 'reus', dracht: 'uniform', jas: 'marine', broek: 'marine', dek: 'helm', snor: 'hang', haar: 'bruin', huid: 'rood', extra: badge(-84, 0.68, 30), ...(k ? { r: [250, -560], handR: 'greep', vastR: knuppel() } : {}), ...P });
// Hulpsheriff die Ramsey op de arm tikt
export const hulpsheriff = maak({ bouw: 'gewoon', jas: 'grijs', vest: 'bruin', broek: 'zwart', hoed: 'slap', hoedkleur: ['#6b5442', '#33251b', '#2b1d16'], snor: 'hang', haar: 'grijs', huid: 'midden', schoeisel: 'laars', extra: badge(-54, 0.62, 29) });
// Morgans advocaat: hoge hoed, puntbaardje, parelgrijze jas. nat: broek tot de knieën nat; tas: true = aktetas in de rechterhand
const sik = (q) => p([[-22 + q, -14], [0 + q, -20], [24 + q, -14], [20 + q, 14], [2 + q, 46], [-16 + q, 14]], '#5a3a26', 5) + f([[6 + q, -16], [22 + q, -12], [18 + q, 13], [3 + q, 42]], '#2f1c12') + line([[-14 + q, -28], [18 + q, -28]], 4.5);
export const morganAdvocaat = ({ nat = false, tas = false, ...P } = {}) => man({ bouw: 'smal', jas: ['#8b93a8', '#4d5468'], vest: 'bordeaux', broek: ['#565c70', '#2d3140'], hoed: 'hoog', hoedkleur: ['#343046', '#171522', '#a08a5a'], snor: 'krul', haar: 'bruin', huid: 'licht', kin: 30, das: 'lang', dasC: '#8a6a26', ketting: true, nat, hoofdExtra: sik, ...(tas ? { handR: 'greep', vastR: aktetas({ nat }) } : {}), ...P });
export const vriendAanBoord = maak({ bouw: 'dik', jas: 'petrol', vest: 'oker', broek: 'zwart', hoed: 'hoog', snor: 'bak', haar: 'grijs', huid: 'rood', ketting: true });
// De makelaar: ruitjesvest, bolhoed, streepsnor
export const makelaar = maak({ bouw: 'gewoon', jas: ['#5b7a8c', '#2c404d'], vest: ['#e0b75a', '#94702a'], ruit: '#7a3a20', broek: 'bruin', hoed: 'bol', hoedkleur: ['#6b4a34', '#37241a', '#e0a93c'], snor: 'streep', haar: 'zwart', huid: 'midden', das: 'lang', dasC: '#a02c3c', ketting: true, kin: 34 });
// De cafébaas: rond, kaal, schort, krulsnor, doek over de schouder. lepels: true = bosje lepels in de hand
const theedoek = (q, T) => p([[-110, -T + 18], [-66, -T - 2], [-44, -T + 104], [-96, -T + 112]], '#f1e8d2', 5) + line([[-104, -T + 86], [-50, -T + 80]], 5, K.rood) + line([[-102, -T + 72], [-53, -T + 66]], 5, K.rood);
export const lepel = () => p([[-5, 40], [5, 40], [5, -40], [-5, -40]], '#cfd6e0', 4) + p(veelhoek(0, -58, 19, 9), '#dfe5ec', 4) + f(veelhoek(4, -56, 11, 8), '#8f98a8');
export const cafebaas = ({ lepels = false, ...P } = {}) => man({ bouw: 'dik', dracht: 'hemd', vest: 'roest', over: 'vest', schort: true, broek: 'bruin', hoed: 'kaal', haar: 'zwart', snor: 'krul', huid: 'rood', w: 70, kin: 56, extra: theedoek, hoofdExtra: (q) => f([[-34 + q, -166], [-6 + q, -172], [-14 + q, -148], [-32 + q, -146]], '#f6c0a0'), ...(lepels ? { l: [-60, -520], handL: 'greep', vastL: [-22, 0, 22].map((r) => g(lepel(), { r, y: -14 })).join(''), r: [70, -560], handR: 'wijs', kop: { lookY: 1, look: -0.4 } } : {}), ...P });
// De advocaat met de duimen in zijn vest: standaard staan de duimen er al in
export const vestAdvocaat = ({ duimen = true, ...P } = {}) => man({ bouw: 'dik', jas: 'bordeaux', vest: ['#ead9a8', '#a08a55'], broek: 'grijs', hoed: 'haar', haar: 'grijs', snor: 'bak', huid: 'rood', das: 'strik', ketting: true, kin: 50, ...(duimen ? { l: [-58, -560], r: [66, -560], handL: 'greep', handR: 'greep', buigL: 1, buigR: -1, hrL: 40, hrR: -40 } : {}), ...P });
// De onopvallende man van de Delaware & Hudson
export const onbekende = ({ hoed = true, ...P } = {}) => man({ bouw: 'gewoon', jas: ['#8c909a', '#53575f'], vest: ['#a2a6ae', '#666a72'], broek: 'grijs', hoed: hoed ? 'bol' : 'haar', hoedkleur: ['#7d818b', '#494d55', '#3a3d44'], haar: 'bruin', snor: false, huid: 'midden', das: 'strik', dasC: '#3a3d44', kin: 38, ...P });

export const matroos = maak({ bouw: 'breed', dracht: 'hemd', over: 'niets', hemd: 'marine', broek: 'wit', dek: 'matroos', snor: 'baard', haar: 'rood', huid: 'rood', das: 'geen', extra: (q, T) => p([[-62, -T + 4], [-30, -T - 10], [q, -T + 92], [-34, -T + 70], [-78, -T + 60]], '#f1e8d2', 5) + p([[62, -T + 4], [30, -T - 10], [q, -T + 92], [34, -T + 70], [78, -T + 60]], '#a89f8a', 5) + line([[-70, -T + 48], [-30, -T + 58], [q, -T + 80], [30, -T + 58], [70, -T + 48]], 4, '#2f5fc4') + p([[q - 12, -T + 78], [q + 12, -T + 78], [q + 26, -T + 136], [q, -T + 120], [q - 24, -T + 140]], K.rood, 4) });
// Monteur uit de werkplaats (Erie). sleutel: true = moersleutel in de rechterhand; met: 'stok'
export const monteur = ({ sleutel = false, ...P } = {}) => man({ bouw: 'gewoon', dracht: 'hemd', over: 'tuinbroek', vest: ['#5a7398', '#2c3c58'], broek: ['#5a7398', '#2c3c58'], hoed: 'haar', haar: 'blond', snor: false, huid: 'licht', sjaal: 'rood', kin: 34, hoofdExtra: (q) => f([[-48 + q * 0.5, -66], [-28 + q, -58], [-34 + q, -44], [-46 + q * 0.5, -50]], '#4a3a44', 0.75) + f([[26 + q, -152], [48 + q, -148], [40 + q, -140]], '#4a3a44', 0.75), ...(sleutel ? { handR: 'greep', vastR: g(moersleutel(), { r: 172 }) } : {}), ...P });
const stofbril = (q) => line([[-66, -150], [66, -150]], 13) + line([[-66, -150], [66, -150]], 6, '#7a5538') + [-1, 1].map((s) => p(veelhoek(s * 27 + q, -154, 22, 8, 0.5), '#8fb7c4', 6) + line([[s * 27 + q - 8, -152], [s * 27 + q + 2, -164]], 4, '#e8fbff')).join('');
// Machinist. kant: 'groen' of 'rood'
export const machinist = ({ kant = 'rood', ...P } = {}) => man({ bouw: 'breed', dracht: 'hemd', over: 'tuinbroek', vest: kant === 'rood' ? ['#6e4a54', '#38222a'] : ['#4d6a5c', '#22362d'], broek: kant === 'rood' ? ['#6e4a54', '#38222a'] : ['#4d6a5c', '#22362d'], hoed: 'pet', hoedkleur: ['#6a6f7e', '#363a47', '#2a2d38'], haar: kant === 'rood' ? 'grijs' : 'bruin', snor: kant === 'rood' ? 'hang' : 'borstel', huid: 'rood', sjaal: kant, hoofdExtra: stofbril, ...P });
// Conducteur: lange uniformjas, zwaait met pet = hoed los
export const conducteur = ({ hoed = true, kant = 'rood', ...P } = {}) => man({ bouw: 'smal', dracht: 'uniform', jas: ['#3f4a72', '#1f2542'], broek: 'zwart', hoed: hoed ? 'pet' : 'haar', hoedkleur: ['#3f4a72', '#1f2542', '#7a2f35'], haar: 'bruin', snor: 'krul', huid: 'licht', kin: 32, sjaal: kant, ...P });
export const pet = ({ kleur = ['#3f4a72', '#1f2542', '#7a2f35'] } = {}) => p([[-70, 0], [-88, -48], [-34, -76], [38, -76], [88, -48], [70, 0]], kleur[0], 6) + f([[26, -73], [37, -73], [83, -47], [67, -3], [32, -3]], kleur[1]) + p([[-68, -24], [68, -24], [67, 2], [-67, 2]], kleur[2], 4) + p([[-62, 0], [62, 0], [56, 22], [-56, 22]], '#14111c', 5);
export const stationschef = maak({ bouw: 'dik', dracht: 'uniform', jas: ['#3f5f58', '#1f332f'], broek: 'zwart', hoed: 'pet', hoedkleur: ['#a83440', '#5a1624', '#22304c'], haar: 'grijs', snor: 'bak', huid: 'rood' });
export const telegrafist = maak({ bouw: 'smal', dracht: 'hemd', over: 'vest', vest: 'petrol', broek: 'bruin', dek: 'kepi', hoedkleur: ['#2f6470', '#15353f', '#e0a93c'], haar: 'blond', snor: false, huid: 'licht', sproeten: true, kin: 32 });
export const bode = maak({ bouw: 'smal', dracht: 'kort', jas: 'rood', vest: 'zwart', broek: 'zwart', dek: 'kepi', hoedkleur: ['#a83440', '#5a1624', '#22304c'], haar: 'bruin', snor: false, huid: 'donker', kin: 32 });
export const sterrenkundige = maak({ bouw: 'smal', jas: ['#3a4478', '#1b2044'], vest: 'paars', broek: 'zwart', dek: 'kalot', haar: 'grijs', snor: 'baard', huid: 'licht', bril: true, lengte: 0.72, extra: (q, T) => [[-70, 0.55], [-58, 0.22], [66, 0.4], [-74, 0.36], [72, 0.12]].map(([x, k]) => f([[0, -13], [3, -3], [12, 0], [3, 3], [0, 13], [-3, 3], [-12, 0], [-3, -3]].map(([a, b]) => [x + a, -T * k + b]), '#ffd24a')).join('') });
// Detective: lange cape-jas, bolhoed. glas: true = vergrootglas
export const detective = ({ glas = false, i = 0, ...P } = {}) => man({ bouw: ['gewoon', 'dik', 'smal'][i % 3], jas: [['#8a7a58', '#4c4230'], ['#6f6a70', '#3a363e'], ['#7a5a48', '#402c22']][i % 3], vest: 'zwart', broek: 'grijs', hoed: 'bol', snor: ['hang', 'streep', 'borstel'][i % 3], haar: ['zwart', 'bruin', 'rood'][i % 3], huid: ['licht', 'rood', 'midden'][i % 3], lengte: 0.6, extra: (q, T) => { const w = BOUW[['gewoon', 'dik', 'smal'][i % 3]].SW, c = [['#8a7a58', '#4c4230'], ['#6f6a70', '#3a363e'], ['#7a5a48', '#402c22']][i % 3]; return p([[-44, -T + 2], [-w - 2, -T + 34], [-w - 14, -T + 150], [-40, -T + 142], [-24 + q, -T + 60]], c[0], 5) + p([[44, -T + 2], [w + 2, -T + 34], [w + 14, -T + 150], [44, -T + 142], [30 + q, -T + 60]], c[1], 5); }, ...(glas ? { r: [120, -600], handR: 'greep', vastR: vergrootglas() } : {}), ...P });
// Klerk achter een bureau (operapodium), i 0..3
export const klerk = (i = 0, P = {}) => man({ bouw: ['smal', 'gewoon', 'dik', 'smal'][i % 4], dracht: 'hemd', over: 'vest', vest: ['bordeaux', 'grijs', 'roest', 'petrol'][i % 4], broek: 'zwart', hoed: ['scheiding', 'kaal', 'haar', 'haar'][i % 4], haar: ['zwart', 'grijs', 'rood', 'bruin'][i % 4], snor: [false, 'bak', 'borstel', 'krul'][i % 4], bril: i % 2 === 1, huid: ['licht', 'rood', 'midden', 'donker'][i % 4], ...P });
// Advocaten van de Erie, i 0..5, met nummer op de borst voor de repetitie (nummer: true of een getal)
const nummerbord = (n) => (q, T) => g(p([[-30, -32], [30, -32], [30, 32], [-30, 32]], '#f4ead2', 5) + text(String(n), 0, 20, 52, { fill: '#a02032', sw: 0 }) + ell(0, -26, 4, 4, K.goud, 2), { x: -58 + q * 0.6, y: -T * 0.52, r: -5 });
export const erieAdvocaat = (i = 0, { nummer, ...P } = {}) => man({ bouw: ['gewoon', 'dik', 'smal', 'gewoon', 'breed', 'smal'][i % 6], jas: [['#74304a', '#3a1426'], ['#5a2a3a', '#2f131d'], ['#8a3a46', '#481a22'], ['#4d2a44', '#281424'], ['#6a3038', '#35141a'], ['#7a3f5a', '#40202f']][i % 6], vest: ['grijs', 'linnen', 'zwart', 'oker', 'grijs', 'linnen'][i % 6], broek: ['zwart', 'grijs'][i % 2], hoed: ['haar', 'kaal', 'scheiding', 'haar', 'kaal', 'haar'][i % 6], haar: ['bruin', 'grijs', 'zwart', 'blond', 'rood', 'grijs'][i % 6], snor: ['bak', 'borstel', false, 'streep', 'baard', 'hang'][i % 6], bril: i % 3 === 2, huid: ['licht', 'rood', 'midden', 'licht', 'rood', 'donker'][i % 6], extra: nummer == null || nummer === false ? undefined : nummerbord(nummer === true ? i + 1 : nummer), ...P });
// Bestuursleden: twee rijen heren. kant 'groen' (Ramsey) of 'rood' (Erie) = rozet op de revers. i 0..6
const rozet = (kl) => (q, T) => p([[-64, -T * 0.66], [-54, -T * 0.66], [-48, -T * 0.52], [-60, -T * 0.56], [-72, -T * 0.52]], DOEK[kl][1], 4) + p(veelhoek(-60, -T * 0.68, 17, 9), DOEK[kl][0], 4) + ell(-60, -T * 0.68, 6, 6, '#f4ead2');
export const bestuurslid = (kant = 'groen', i = 0, P = {}) => { const k = i + (kant === 'rood' ? 3 : 0); return man({ bouw: ['dik', 'smal', 'gewoon', 'breed', 'dik', 'gewoon', 'smal'][k % 7], jas: (kant === 'groen' ? ['petrol', 'zwart', ['#4d6a58', '#263a2f'], 'bruin', 'grijs', 'blauw', 'zwart'] : ['bordeaux', 'zwart', 'paars', 'bruin', 'roest', 'zwart', 'paars'])[i % 7], vest: ['linnen', 'grijs', 'oker', 'linnen', 'roest', 'grijs', 'linnen'][k % 7], broek: ['grijs', 'zwart', 'bruin'][k % 3], hoed: ['haar', 'kaal', 'haar', 'scheiding', 'kaal', 'haar', 'haar'][k % 7], haar: ['grijs', 'zwart', 'bruin', 'grijs', 'rood', 'grijs', 'blond'][k % 7], snor: ['bak', 'baard', 'borstel', 'hang', 'krul', false, 'streep'][k % 7], bril: k % 4 === 1, huid: ['rood', 'licht', 'midden', 'licht', 'rood', 'donker', 'licht'][k % 7], ketting: k % 3 === 0, extra: rozet(kant), ...P }); };
// Vrienden van Ramsey die aandelen tekenen en de boeken verstoppen, i 0..2
export const vriend = (i = 0, P = {}) => man({ ...[{ bouw: 'dik', jas: ['#4d6a58', '#263a2f'], vest: 'oker', hoed: 'bol', haar: 'grijs', snor: 'borstel', huid: 'rood' }, { bouw: 'smal', jas: 'blauw', vest: 'linnen', hoed: 'haar', haar: 'rood', snor: 'streep', huid: 'licht', bril: true, kin: 32 }, { bouw: 'gewoon', jas: 'bruin', vest: 'petrol', hoed: 'slap', haar: 'zwart', snor: 'baard', huid: 'donker' }][i % 3], broek: 'grijs', ...P });
// Net poppetje: de ideale, onpartijdige beheerder met sleutelbos (hoofdstuk 7)
export const beheerder = ({ sleutels = true, ...P } = {}) => man({ bouw: 'klein', jas: ['#d9dde6', '#8f96a8'], vest: 'wit', broek: ['#b8bfcd', '#767e92'], hoed: 'scheiding', haar: 'bruin', snor: false, huid: 'licht', das: 'strik', dasC: '#8a93a8', kop: { mond: 1 }, ...(sleutels ? { r: [104, -330], handR: 'greep', vastR: g(sleutelbos(), { s: 0.7 }) } : {}), ...P });
// Dorpsbestuurder met ambtsketen, i 0..2 (hoofdstuk 4)
export const dorpsbestuurder = (i = 0, P = {}) => man({ ...[{ bouw: 'dik', jas: 'zwart', vest: 'roest', hoed: 'hoog', haar: 'grijs', snor: 'bak', huid: 'rood' }, { bouw: 'smal', jas: 'petrol', vest: 'linnen', hoed: 'bol', haar: 'bruin', snor: 'hang', huid: 'licht' }, { bouw: 'gewoon', jas: 'oker', vest: 'zwart', hoed: 'slap', haar: 'blond', snor: 'baard', huid: 'midden' }][i % 3], extra: (q, T) => { const l = [[-56, -T + 22], [-44 + q, -T * 0.66], [q, -T * 0.5], [44 + q, -T * 0.66], [56, -T + 22]]; return line(l, 13) + line(l, 7, K.goud) + p(veelhoek(q, -T * 0.46, 22, 8, 0.5), K.goud, 5); }, ...P });
// Gehuurde zwaargewichten uit New York: geen nek, geen jas, soms geen sokken. i 0..5. los: [schoeisel] kan ook zelf gezet worden
export const zwaargewicht = (i = 0, P = {}) => man({ bouw: ['kast', 'breed', 'kast', 'dik', 'kast', 'breed'][i % 6], ...(i % 6 === 1 || i % 6 === 5 ? { nek: 4 } : {}), dracht: i % 3 === 2 ? 'kort' : 'hemd', over: ['bretels', 'vest', 'bretels', 'niets', 'vest', 'bretels'][i % 6], hemd: [['#c9bfa6', '#83795f'], ['#b8a0a0', '#745c60'], KL.hemd, ['#a7b0b8', '#626b76'], ['#c9bfa6', '#83795f'], ['#c4a27a', '#7d5e3c']][i % 6], streep: i % 6 === 3 ? ['#5a3444', '#3a1c2a'] : i % 6 === 5 ? ['#7a3a30', '#4a1e1a'] : undefined, jas: ['#5a5260', '#2e2834'], vest: ['roest', 'zwart', 'bruin', 'zwart', 'grijs', 'bordeaux'][i % 6], broek: ['bruin', 'grijs', 'zwart', 'linnen', 'blauw', 'bruin'][i % 6], das: 'geen', hoed: i % 2 ? 'kaal' : 'haar', dek: [undefined, 'geblutst', undefined, 'geblutst', undefined, undefined][i % 6], haar: ['zwart', 'rood', 'bruin', 'zwart', 'blond', 'grijs'][i % 6], snor: [false, 'hang', 'baard', 'borstel', false, 'bak'][i % 6], huid: ['rood', 'licht', 'midden', 'donker', 'licht', 'rood'][i % 6], pleister: i % 3 === 0, schoeisel: ['laars', 'bloot', 'laars', undefined, 'laars', 'bloot'][i % 6], eenPijp: i % 6 === 3, kop: { brow: 0.8, lid: 0.3, mond: -0.6, ...(P.kop ?? {}) }, ...P, ...(P.kop ? { kop: { brow: 0.8, lid: 0.3, mond: -0.6, ...P.kop } } : {}) });
// Militie: alleen als silhouet bedoeld. soort: 'trom' of 'geweer'. Zet schaduw op false voor kleur
const trom = (q, T) => line([[-50, -T + 10], [70, -90]], 12) + line([[-50, -T + 10], [70, -90]], 6, '#f1e8d2') + g(p([[-62, -96], [62, -96], [56, 26], [-56, 26]], K.rood, 6) + f([[18, -93], [59, -93], [53, 23], [22, 23]], K.roodS) + p([[-66, -108], [66, -108], [66, -88], [-66, -88]], '#f1e8d2', 5) + p([[-62, 16], [62, 16], [60, 34], [-60, 34]], '#f1e8d2', 5) + [-40, -8, 24].map((x) => line([[x, -86], [x + 16, 14], [x + 32, -86]], 3.5, '#f1e8d2')).join(''), { x: 104, r: 5 });
export const militie = (i = 0, { soort = 'trom', slag = 0, schaduw = '#15101f', ...P } = {}) => man({ bouw: ['gewoon', 'smal'][i % 2], dracht: 'uniform', jas: 'marine', broek: ['#6f86a8', '#3c4b66'], dek: 'kepi', haar: ['bruin', 'zwart'][i % 2], snor: ['hang', false, 'borstel'][i % 3], huid: 'licht', schaduw, ...(soort === 'trom' ? { extra: trom, l: [44, -596 - slag * 60], r: [176, -590 - (1 - slag) * 60], handL: 'greep', handR: 'greep', vastL: g(p([[-5, 20], [5, 20], [4, -86], [-4, -86]], K.hout, 4), { r: 130 }), vastR: g(p([[-5, 20], [5, 20], [4, -86], [-4, -86]], K.hout, 4), { r: -130 }) } : { r: [104, -560], handR: 'greep', vastR: geweer() }), ...P });

// Jongen die met het circus meerent (hoofdstuk 3) en de schim met de hoge hoed die aan een touw trekt
export const jongen = maak({ bouw: 'klein', dracht: 'hemd', over: 'bretels', vest: 'roest', broek: 'blauw', hoed: 'haar', haar: 'rood', snor: false, huid: 'licht', sproeten: true, kin: 34 });
export const rijkeSchim = ({ schaduw = '#0f0d1a', ...P } = {}) => man({ bouw: 'breed', jas: 'zwart', vest: 'zwart', broek: 'zwart', hoed: 'hoog', snor: 'bak', haar: 'grijs', lengte: 0.5, schaduw, ...P });

// Sopraan die om de klerken heen moet zingen. open 0..1 = mond
export function zangeres({ zing = 1, t = 0, ...P } = {}) {
  const B = { H: 420, T: 320, SW: 112, aw: 27, l1: 144, l2: 112, pw: 15, hs: 0.9, hx: 34, bw: 28, nek: 34 }, c = ['#d8a63c', '#8a5f1c'], hv = HUID.licht;
  const lijf = (d) => { const q = d * 15, T = 320, t2 = [[-30, -T + 6], [30, -T + 6], [92, -T + 24], [108, -T + 70], [78, -T * 0.34], [96, 14], [-96, 14], [-78, -T * 0.34], [-108, -T + 70], [-92, -T + 24]]; return f(t2, c[0]) + f([[30 + q, -T + 20], [92, -T + 24], [108, -T + 70], [78, -T * 0.34], [96, 14], [32 + q, 14]], c[1]) + p([[-28, -T - 40], [28, -T - 40], [40, -T + 4], [84, -T + 26], [56 + q, -T + 96], [q, -T + 112], [-54 + q, -T + 96], [-84, -T + 26], [-40, -T + 4]], hv[0], 5) + f([[8, -T - 37], [26, -T - 37], [38, -T + 5], [80, -T + 27], [54 + q, -T + 93], [14 + q, -T + 106]], hv[1]) + [-3, -2, -1, 0, 1, 2, 3].map((i) => ell(i * 13 + q * 0.4, -T + 26 - Math.abs(i) * 5, 7, 7, '#f4ead2', 3)).join('') + line([[q, -T + 114], [q, 10]], 4) + o(t2, 6); };
  const rok = (S, Q, y) => { const v = [[-70, y - 8], [70, y - 8], [150, y + 120], [214, -70], [206, -6], [-206, -6], [-214, -70], [-150, y + 120]]; return f(v, c[0]) + f([[20, y - 8], [70, y - 8], [150, y + 120], [214, -70], [206, -6], [70, -6]], c[1]) + [-1, 0, 1].map((i) => line([[i * 34, y + 6], [i * 104, -20]], 4, c[1])).join('') + p([[-212, -76], [-120, -52], [0, -78], [120, -52], [212, -76], [206, -6], [-206, -6]], '#b3263a', 5) + o(v, 6); };
  const kop = ({ draai = 0, ...e }) => { const q = draai * 15, h = ['#7a3524', '#421810']; return p([[-62, -60], [-92, -120], [-84, -200], [-40, -244], [44, -244], [88, -200], [94, -120], [62, -60]], h[0], 6) + f([[30, -240], [44, -240], [84, -199], [90, -120], [62, -66]], h[1]) + p(veelhoek(0, -256, 42, 9), h[0], 6) + bijrolHoofd({ draai, huid: 'licht', haar: 'rood', hoed: 'kaal', snor: false, kin: 24, w: 58, ...e, open: 0, mond: 0, blink: zing > 0.4 ? 1 : e.blink }) + p([[-62, -118], [-60, -182], [-20, -204], [24, -204], [60, -182], [62, -118], [42, -164], [4, -178], [-40, -164]], h[0], 5) + p([[-18 + q, -26 - zing * 6], [2 + q, -32 - zing * 8], [22 + q, -26 - zing * 6], [18 + q, -12 + zing * 14], [2 + q, -6 + zing * 18], [-14 + q, -12 + zing * 14]], '#a02032', 4) + f([[-9 + q, -24], [13 + q, -24], [10 + q, -14 + zing * 12], [-6 + q, -14 + zing * 12]], '#2a0c10') + p([[-40, -206], [-22, -248], [0, -218], [22, -252], [40, -206]], K.goud, 5); };
  return mens({ ...B, broek: KL.zwart, schoen: ['#2b2430', '#15111a'], mouw: HUID.licht, mouwR: ['#c89a7a', '#a87356'], huid: HUID.licht, lijf, kop, benen: rok }, { l: [-190, -560 - Math.sin(t * 2) * 20], r: [196, -600 + Math.sin(t * 2) * 20], handL: 'open', handR: 'open', buigL: -0.6, buigR: 0.6, ...P });
}

// ---------- Maten en benoemde houdingen ----------
const maatVan = (B) => ({ aw: 28, l1: 152, l2: 118, hs: 0.95, nek: 26, ...B, arm: (B.l1 ?? 152) + (B.l2 ?? 118) + GREEP * (B.hs ?? 0.95), sx: B.SW - (B.aw ?? 28) * 0.86, sy: -B.H - B.T + (B.aw ?? 28) * 0.95 + (B.sz ?? 16) });
const RA_M = { H: 520, T: 380, SW: 112, aw: 27, l1: 172, l2: 132, pw: 17, hs: 0.95, hx: 36, bw: 29, nek: 32, broek: ['#6b6f7c', '#3a3d4b'], schoen: ['#2b2430', '#15111a'], huid: ['#e2ae8a', '#a0654b'] };
const FI_M = { H: 226, T: 392, SW: 206, aw: 46, l1: 158, l2: 122, pw: 26, hs: 1.22, hx: 72, bw: 46, nek: 34, sz: 22, broek: ['#f1e8d2', '#a89f8a'], schoen: ['#2b2430', '#15111a'], huid: ['#f6efe0', '#b9b0a0'] };
const GO_M = { H: 320, T: 262, SW: 84, aw: 23, l1: 122, l2: 94, pw: 14, hs: 0.8, hx: 28, bw: 23, nek: 34, broek: ['#2c2a3c', '#14131d'], schoen: ['#221d29', '#0f0c13'], huid: ['#d9b095', '#8f6250'] };
const VA_M = { H: 410, T: 384, SW: 186, aw: 46, l1: 156, l2: 112, pw: 36, hs: 1.62, hx: 56, bw: 44, nek: 24, sz: 14, broek: ['#6b5138', '#38281b'], schoen: ['#33261f', '#1a120f'], huid: ['#c98d66', '#84503a'] };
// Per figuur: H heup, T romp, SW schouderbreedte, arm = armbereik, sx en sy = schouder (staand)
export const MAAT = Object.fromEntries(Object.entries({ ramsey: RA_M, fisk: FI_M, gould: GO_M, valkenburg: VA_M, barnard: BARN, peckham: PECK, shearman: SHEA, hoffman: HOFF, sheriff: SHER, jongeAdvocaat: JONG, rochester: ROCH, ...BOUW }).map(([k, v]) => [k, maatVan(v)]));
// Benoemde houdingen voor staande figuren. wie: naam uit MAAT (bijrollen: hun bouw). k 0..1 = hoe ver de beweging is, t = tijd. Geeft P terug: fig({ ...pose('schouders', 'valkenburg', { k }) })
export function pose(naam, wie = 'gewoon', { k = 1, t = 0, zij = 1 } = {}) {
  const M = typeof wie === 'string' ? MAAT[wie] : wie, a = M.arm, s = M.sx, y = M.sy, L = (x, h) => [-s - x * a, y + h * a], R = (x, h) => [s + x * a, y + h * a];
  const mix2 = (p0, p1) => [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k)], rL = L(0.06, 0.96), rR = R(0.06, 0.96), m = (l, r, o2 = {}) => ({ l: mix2(rL, l), r: mix2(rR, r), ...o2 });
  const een = (pt, o2 = {}) => (zij > 0 ? { r: mix2(rR, pt), handR: o2.hand, vastR: o2.vast, buigR: o2.buig } : { l: mix2(rL, [-pt[0], pt[1]]), handL: o2.hand, vastL: o2.vast, buigL: o2.buig == null ? undefined : -o2.buig });
  const P = {
    schouders: () => m(L(0.46, 0.3), R(0.46, 0.3), { handL: 'open', handR: 'open', buigL: lerp(0.4, -1, k), buigR: lerp(-0.4, 1, k), ky: 14 * k, kop: { brow: -0.6 * k, liftL: k, liftR: k, mond: -0.8 } }),
    armenWijd: () => m(L(0.78, -0.12), R(0.78, -0.12), { handL: 'open', handR: 'open' }),
    juich: () => m(L(0.28, -0.88), R(0.28, -0.88), { handL: 'greep', handR: 'greep', kop: { open: 0.8 * k, mond: 1 } }),
    stem: () => een(R(0.12, -0.96), { hand: 'plat' }),
    zwaai: () => m(L(0.42 + Math.sin(t * 11) * 0.16, -0.84), R(0.42 + Math.sin(t * 11 + 1.2) * 0.16, -0.84), { handL: 'open', handR: 'open', kop: { open: 1, wide: 1, brow: -1 } }),
    hart: () => een([-s * 0.42, y + a * 0.36], { hand: 'plat', buig: -1 }),
    wijs: () => een(R(0.8, 0.02), { hand: 'wijs' }),
    kruis: () => m([s * 0.42, y + a * 0.6], [-s * 0.42, y + a * 0.5]),
    klop: () => een(R(0.5, 0.02 + Math.max(0, Math.sin(t * 18)) * 0.06), { hand: 'greep' }),
    duimen: () => m([-s * 0.62, y + a * 0.42], [s * 0.7, y + a * 0.42], { handL: 'greep', handR: 'greep', buigL: 1, buigR: -1, hrL: 40, hrR: -40 }),
    opstropen: () => m([-s - a * 0.02 + Math.sin(t * 5) * 9, y + a * 0.46], [s * -0.5 + Math.sin(t * 5) * 14, y + a * 0.52], { handL: 'greep', handR: 'greep', kop: { brow: 0.7 } }),
    roep: () => m([-s * 0.62, y - a * 0.36], [s * 0.62, y - a * 0.36], { handL: 'plat', handR: 'plat', hrL: 20, hrR: -20, voorL: true, voorR: true, kop: { open: 0.6 + 0.4 * Math.abs(Math.sin(t * 9)), brow: 1 } }),
    vuist: () => een(R(0.3, -0.66 + Math.sin(t * 13) * 0.07), { hand: 'greep' }),
    zij: () => m(L(0.02, 0.56), R(0.02, 0.56), { handL: 'greep', handR: 'greep', buigL: 1, buigR: -1 }),
    dirigeer: () => m(L(0.4, -0.3 + Math.sin(t * 6) * 0.3), R(0.4, -0.3 + Math.sin(t * 6 + 0.4) * 0.3), { handL: 'open', handR: 'greep', vastR: stokje }),
    stok: () => een(R(0.24, -0.5), { hand: 'greep', vast: g(stok(), { r: 24 }) }),
  }[naam];
  if (!P) throw new Error(`Onbekende houding ${naam}`);
  const uit = P(); for (const q of Object.keys(uit)) if (uit[q] === undefined) delete uit[q];
  return uit;
}
const stokje = g(p([[-4, 14], [4, 14], [2, -110], [-2, -110]], '#f4ead2', 4), { r: 30 });
// Plek van de kin en de hoek van het hoofd, om iets op het hoofd te zetten
const kinplek = (S, P) => { const d = P.draai ?? 0, zit = P.houding === 'zit' || P.houding === 'zijzit', hy = -(zit ? (P.zitH ?? S.H * 0.66) + 30 : S.H) - (P.adem ?? 0) * 3, l = P.leun ?? 0, a = (l * Math.PI) / 180, x = d * 8, y = -S.T - S.nek; return { x: x * Math.cos(a) - y * Math.sin(a) + (P.kx ?? 0) + d * 4, y: hy + x * Math.sin(a) + y * Math.cos(a) + (P.ky ?? 0), r: l * 0.6 + (P.kr ?? 0) }; };
export const hogeHoed = ({ kleur = ['#2f2b3c', '#14111c', '#7a2f35'] } = {}) => { const w = 66, [c, cs, b] = kleur; return p([[-w - 2, 0], [-w - 12, -168], [w + 12, -168], [w + 2, 0]], c) + f([[w * 0.3, -165], [w + 9, -165], [w, -3], [w * 0.4, -3]], cs) + p([[-w - 4, -36], [w + 4, -36], [w + 3, 0], [-w - 3, 0]], b, 4) + p([[-w - 40, -12], [-w - 4, -3], [w + 4, -3], [w + 40, -12], [w + 22, 14], [-w - 22, 14]], c) + f([[w * 0.35, 0], [w + 4, 0], [w + 34, -8], [w + 20, 11], [w * 0.4, 11]], cs); };

// ---------- Ramsey, Fisk, Gould en Van Valkenburg met de extra houdingen (uiterlijk onveranderd uit spoor-personages.mjs) ----------
const RJ = { H: 520, SW: 112, m: 96, jas: ['#2f6148', '#14322a'], lengte: 0.43 }, GJ = { H: 320, SW: 84, m: 75, jas: ['#34324a', '#15141f'], lengte: 0.4 };
export const ramseyX = ({ hoed = false, rol = false, ...P } = {}) => { const s = speel({ ...RA_M, pand: jasPand(RJ), rand: [84, -196] }, P, (Q) => ramsey({ rol, ...Q })); return hoed ? s + g(hogeHoed(), { ...(({ x, y, r }) => { const a = (r * Math.PI) / 180; return { x: x + Math.sin(a) * 186, y: y - Math.cos(a) * 186, r }; })(kinplek(RA_M, P)), s: 0.96 }) : s; };
export const fiskX = ({ steek = false, handschoenen = true, ...P } = {}) => speel({ ...FI_M, huid: ['#efb594', '#b56a54'] }, P, (Q) => fisk({ steek, handschoenen, ...Q }));
export const gouldX = (P = {}) => speel({ ...GO_M, pand: jasPand(GJ) }, P, gould);
export const valkenburgX = ({ pet: pt = true, ...P } = {}) => speel(VA_M, P, (Q) => valkenburg({ pet: pt, ...Q }));

// Fisk keert zijn broekzakken om (hoofdstuk 4). k 0..1
export const fiskZakken = ({ k = 1, ...P } = {}) => fisk({ l: [-215, -200 + 30 * (1 - k)], r: [215, -200 + 30 * (1 - k)], handL: 'greep', handR: 'greep', handschoenen: false, kop: { blij: 0.2, mond: 0, liftL: 1, brow: -0.6 }, ...P, tussen: [-1, 1].map((s) => p([[s * 126, -206], [s * 176, -236], [s * lerp(170, 236, k), lerp(-200, -170, k)], [s * lerp(160, 214, k), lerp(-190, -112, k)], [s * lerp(140, 172, k), lerp(-190, -120, k)]], s < 0 ? '#f8f1de' : '#b9ad92', 5) + line([[s * 160, -212], [s * lerp(160, 198, k), lerp(-200, -136, k)]], 4, '#8f8672')).join('') + (P.tussen ?? '') });
// Fisk onderaan de trap: ligt op zijn rug, voeten nog tegen de treden omhoog, glimlacht. Oorsprong midden onder; ongeveer 860 lang, 520 hoog. Hoofd rechts (dir 1) of links (-1)
export const fiskGevallen = ({ dir = 1, k = 1, ...P } = {}) => g(fisk({ l: [-330, -640], r: [186, -836], handL: 'open', handR: 'open', kr: -dir * 14, kop: { blij: 1, mond: 1, ...(P.kop ?? {}) }, ...P }), { x: -dir * 420, y: -262, r: dir * 84 * k });
// Fisk belooft: hand op het hart, kaarten steken uit de andere mouw (hoofdstuk 21). kaarten 0..1
export const fiskHart = ({ kaarten = 1, ...P } = {}) => { const l = P.l ?? [-246, -330]; return fisk({ r: [-36, -452], handR: 'plat', buigR: -1, l, handL: 'plat', kop: { blij: 0.9, brow: -0.8 }, ...P, tussen: (P.tussen ?? '') + (kaarten ? g(speelkaarten({ n: 4, waaier: 0.7 }), { x: l[0] - 8, y: l[1] - 24, s: 0.95 * kaarten, r: -38 }) : '') }); };
// Fisk in badjas met epauletten (hoofdstuk 15)
const BJ = ['#a5344a', '#591627'];
const fepaulet = (z) => { const c = z < 0 ? K.goud : K.goudS; return g(Array.from({ length: 8 }, (_, i) => p([[z * (-34 + i * 15) - 6, 0], [z * (-34 + i * 15) + 8, 0], [z * (-34 + i * 15) + 7 + z * 3, 50 + (i % 2) * 6 - Math.abs(i - 4) * 2], [z * (-34 + i * 15) - 5 + z * 3, 50 + (i % 2) * 6 - Math.abs(i - 4) * 2]], i % 2 ? K.goudS : K.goud, 3.5)).join('') + p([[z * -64, -30], [z * -30, -44], [z * 44, -34], [z * 86, -8], [z * 88, 10], [z * -46, 12]], c, 6) + f([[z * -40, -30], [z * 38, -22], [z * 66, -4], [z * -34, -8]], z < 0 ? '#ffd97a' : '#b57f2c'), { y: -26 }); };
const badjasLijf = (d) => { const q = d * 30, t = [[-62, -400], [62, -400], [150, -380], [214, -300], [252, -190], [250, -96], [240, 14], [-240, 14], [-250, -96], [-252, -190], [-214, -300], [-150, -380]], h = ['#efb594', '#b56a54']; return f(t, BJ[0]) + f([[62, -400], [150, -380], [214, -300], [252, -190], [250, -96], [240, 14], [96 + q, 14], [116 + q, -160], [88 + q, -300], [40 + q, -400]], BJ[1]) + [-190, -130, 150].map((x) => line([[x * 0.8, -330], [x, 8]], 6, x < 0 ? '#7f2136' : '#3b0d1a')).join('') + p([[-50, -430], [50, -430], [64, -380], [q, -236], [-64, -380]], h[1], 5) + f([[-44, -420], [-4 + q * 0.5, -420], [-4 + q * 0.6, -262], [-58, -380]], h[0]) + p([[-74, -426], [-46, -420], [6 + q, -226], [-18 + q, -110], [-84, -300], [-112, -384]], '#f1e8d2', 5) + p([[74, -426], [46, -420], [6 + q, -226], [16 + q, -110], [92, -300], [112, -384]], '#a89f8a', 5) + p([[-250, -118], [0, -92], [250, -118], [246, -62], [0, -40], [-246, -62]], K.goud, 5) + f([[40 + q, -95], [247, -115], [243, -64], [40 + q, -46]], K.goudS) + p([[-24 + q, -96], [24 + q, -96], [28 + q, -36], [-28 + q, -36]], K.goud, 5) + p([[-20 + q, -38], [4 + q, -38], [-14 + q, 52], [-44 + q, 46]], K.goud, 5) + p([[4 + q, -38], [24 + q, -38], [48 + q, 40], [20 + q, 50]], K.goudS, 5) + openRand(t, 6); };
const badjasPand = (d, zw, y) => { const z = zw * 14, v = [[-240, y - 4], [240, y - 4], [256 + z, -58], [24 + z, -52], [6, y + 60], [-6, y + 60], [-24 + z, -52], [-256 + z, -58]]; return f(v, BJ[0]) + f([[80, y - 4], [240, y - 4], [256 + z, -58], [60 + z, -54]], BJ[1]) + o(v) + line([[-190, y], [-204 + z, -60]], 6, '#7f2136') + f([[-237, y - 10], [80, y - 10], [80, y + 6], [-237, y + 6]], BJ[0]) + f([[80, y - 10], [237, y - 10], [237, y + 6], [80, y + 6]], BJ[1]); };
export const fiskBadjas = (P = {}) => speel({ ...FI_M, broek: ['#efb594', '#b56a54'], schoen: ['#2c63d6', '#16357f'], huid: ['#efb594', '#b56a54'], bw: 30, mouw: BJ, mouwR: ['#8c2a3e', '#4a1220'], manchet: WIT, ml: 26, epaulet: fepaulet, lijf: badjasLijf, pand: badjasPand, kop: fiskHoofd }, P);

// ---------- Ramseys mannen en Erie-mannen ----------
const WERK = {
  ramsey: [{ bouw: 'gewoon', over: 'vest', vest: 'blauw', broek: 'bruin', haar: 'bruin', snor: 'hang', huid: 'midden' }, { bouw: 'breed', over: 'bretels', vest: 'roest', broek: 'zwart', haar: 'zwart', snor: false, huid: 'licht' }, { bouw: 'smal', over: 'vest', vest: 'bruin', broek: 'blauw', haar: 'grijs', snor: 'borstel', huid: 'donker' }, { bouw: 'gewoon', over: 'tuinbroek', vest: ['#4d6a5c', '#22362d'], broek: ['#4d6a5c', '#22362d'], haar: 'rood', snor: 'baard', huid: 'rood' }, { bouw: 'dik', over: 'bretels', vest: 'zwart', broek: 'grijs', haar: 'blond', snor: 'krul', huid: 'rood' }, { bouw: 'smal', over: 'bretels', vest: 'petrol', broek: 'bruin', haar: 'zwart', snor: false, huid: 'midden', sproeten: true }, { bouw: 'breed', over: 'vest', vest: 'grijs', broek: 'blauw', haar: 'grijs', snor: 'bak', huid: 'licht' }],
  erie: [{ bouw: 'breed', dracht: 'kort', jas: 'zwart', vest: 'grijs', broek: 'grijs', haar: 'zwart', snor: false, huid: 'rood' }, { bouw: 'gewoon', dracht: 'hemd', over: 'bretels', vest: 'zwart', broek: 'bruin', haar: 'rood', snor: 'borstel', huid: 'midden' }, { bouw: 'smal', dracht: 'kort', jas: 'bruin', vest: 'linnen', broek: 'zwart', haar: 'blond', snor: false, huid: 'licht', sproeten: true }, { bouw: 'gewoon', dracht: 'hemd', over: 'tuinbroek', vest: ['#5a7398', '#2c3c58'], broek: ['#5a7398', '#2c3c58'], haar: 'bruin', snor: 'baard', huid: 'donker' }, { bouw: 'dik', dracht: 'kort', jas: 'paars', vest: 'oker', broek: 'zwart', haar: 'grijs', snor: 'bak', huid: 'rood' }, { bouw: 'breed', dracht: 'hemd', over: 'bretels', vest: 'roest', broek: 'grijs', haar: 'bruin', snor: 'hang', huid: 'midden' }, { bouw: 'smal', dracht: 'kort', jas: 'grijs', vest: 'roest', broek: 'bruin', haar: 'zwart', snor: 'streep', huid: 'donker' }],
};
const PETTEN = [['#33496b', '#18243c', '#22304c'], ['#3f5f4c', '#1d3328', '#22382c'], ['#5a4a3c', '#30261d', '#3a2d22'], ['#4d5160', '#282b37', '#30333f']];
const werkSpec = (kant, i) => ({ dracht: 'hemd', ...(kant === 'erie' ? { hoed: 'haar', sjaal: 'rood' } : { hoed: 'pet', sjaal: 'groen', hoedkleur: PETTEN[((i * 7) % 11) % 4], schoeisel: 'laars' }), ...WERK[kant][i % 7] });
// Eén man, i varieert vanzelf (7 soorten). stok: true = stok in de rechterhand
const werkman = (kant, i, { stok: st = false, ...P } = {}) => { const a = werkSpec(kant, i), M = MAAT[a.bouw], d = P.draai ?? 0; return man({ ...a, ...(st && !P.r && ['sta', undefined].includes(P.houding) ? { r: [M.sx + M.arm * 0.34, M.sy + M.arm * 0.7], handR: 'greep' } : {}), ...(st ? { vastR: g(stok(), { r: st === true ? 14 : st, y: 0 }) } : {}), ...P }); };
export const ramseyMan = (i = 0, P = {}) => werkman('ramsey', i, P);
export const erieMan = (i = 0, P = {}) => werkman('erie', i, P);
// Afgelegde weg per hele cyclus, maal schaal, bij H = 430. x = x0 + STAPPEN[houding] * s * (H / 430) * fase
export const STAPPEN = { loop: 380, ren: 761, duw: 233, trek: 193, sluip: 293 };

// ---------- Figuren voor in de verte en silhouetten: zelfde maat als de gewone (1000 hoog), ongeveer 12 vlakken per man ----------
// houding: sta | loop | ren | duw | trek | sluip | klim | spring | juich | sla (stok omhoog) | roep. dir: 1 rechts, -1 links. kleur: één kleur = silhouet (halsdoek blijft gekleurd tenzij doek: false). rand: lichtrand
export function verreMan(kant = 'ramsey', i = 0, { houding = 'sta', fase = 0, dir = 1, kleur, doek = true, rand, stok: st = false, t = 0 } = {}) {
  const a = WERK[kant][i % 7], M = MAAT[a.bouw], H = M.H, T = M.T, w = M.SW * 0.92, k = H / 430, Q = STAND[houding] ? STAND[houding]({ H }, fase, k) : houding === 'sla' ? { zak: 26 * k, voeten: [{ x: 112 * k, y: 0, r: 0 }, { x: -122 * k, y: 0, r: 26 }], leun: 12 } : houding === 'juich' ? { zak: 10 * k, voeten: [{ x: -58, y: 0, r: 0 }, { x: 58, y: 0, r: 0 }], leun: 0 } : { zak: 0, voeten: [{ x: -36, y: 0, r: 0 }, { x: 36, y: 0, r: 0 }], leun: houding === 'roep' ? 9 : 0 };
  const zc = kleur, C = (c) => zc ?? c, hy = -H + Q.zak, le = (Q.leun * dir * Math.PI) / 180, R = (x, y) => [x * Math.cos(le) - y * Math.sin(le), hy + x * Math.sin(le) + y * Math.cos(le)], sw = zc ? 0 : 5;
  const lijn = (pt, b, c) => (sw ? line(pt, b + sw * 2) : '') + line(pt, b, c), bl = (pt, c) => (sw ? p(pt, c, sw) : f(pt, c));
  const br = KL[Array.isArray(a.broek) ? 'blauw' : a.broek], jas = a.dracht === 'kort' ? KL[a.jas] : KL.hemd, hd = HUID[a.huid], bw = a.bouw === 'smal' ? 44 : a.bouw === 'gewoon' ? 50 : 64;
  const poot = (v, ver) => { const [ex, ey] = enkel(v.x * dir, v.y - 30, v.r, dir), sx = (ver ? 1 : -1) * dir * (STAND[houding] ? 12 : bw * 0.52), l = (H - 33) * 0.503, D = Math.min(Math.hypot(ex - sx, ey - hy), l * 2 - 0.5), an = Math.atan2(ey - hy, ex - sx), c = STAND[houding] || houding === 'sla' ? Math.acos(clamp(D / (2 * l), -1, 1)) : 0, kn = [sx + Math.cos(an - dir * c) * l, hy + Math.sin(an - dir * c) * l], ra = ((v.r * dir) * Math.PI) / 180, F = (x, y) => [ex + x * dir * Math.cos(ra) - y * Math.sin(ra), ey + x * dir * Math.sin(ra) + y * Math.cos(ra)]; return bl([F(-22, 2), F(16, 2), F(54, 18), F(58, 30), F(-24, 30)], C('#241a16')) + lijn([[sx, hy], kn, [ex, ey]], bw, C(ver ? br[1] : br[0])); };
  const sh = [R(-w * 0.72, -T + 44), R(w * 0.72, -T + 44)], z = M.arm / 302, c = Math.cos(fase * Math.PI * 2), aw = M.aw * 1.5;
  const ver = dir > 0 ? 1 : 0, na = 1 - ver, hand = (n) => { const [x, y] = sh[n], u = n ? 1 : -1, v = n ? c : -c; switch (houding) {
    case 'ren': case 'spring': return [[x + dir * (-70 + v * 60) * z, y + (92 - Math.abs(v) * 30) * z], [x + dir * (30 + v * 104) * z, y + (120 - Math.max(0, v) * 80) * z]];
    case 'loop': return [[x + dir * (-14 + v * 40), y + 136 * z], [x + dir * (6 + v * 104) * z, y + 262 * z]];
    case 'duw': return [[x + dir * 96 * z, y + 78 * z], [x + dir * 226 * z, y + (n ? 6 : 30)]];
    case 'trek': return [[x + dir * 116 * z, y + 100 * z], [x + dir * 236 * z, y + 80 * z]];
    case 'sluip': return [[x + dir * 40, y + 110 * z], [x + dir * 140 * z, y + 40 * z]];
    case 'klim': return [[x + dir * 96 * z, y + 30], [x + dir * 176 * z, y - 90 * z]];
    case 'juich': return [[x + u * 82 * z, y - 90 * z], [x + u * 60 * z, y - 236 * z + Math.sin(t * 10 + i) * 14]];
    case 'sla': { const q = Math.sin(t * 12 + i * 2); return n === na ? [[x - dir * 74 * z, y - 74 * z], [x - dir * (4 - q * 60) * z, y - (200 - Math.max(0, q) * 50) * z]] : [[x + dir * 60 * z, y + 96 * z], [x + dir * 170 * z, y + 30 * z]]; }
    case 'roep': return [[x + u * 78 * z, y + 74 * z], [u * 70, y - 96 * z]];
    default: return [[x + u * 22, y + 136 * z], [x + u * 18, y + 262 * z]]; } };
  const arm2 = (n, ver) => { const [e, h] = hand(n); return (st && !ver ? g(st === true ? (zc ? line([[0, 40], [2, -230]], 20, zc) : stok(230)) : st, { x: h[0], y: h[1], r: houding === 'sla' ? dir * (18 + Math.sin(t * 12 + i * 2) * 42) : 14 * dir }) : '') + lijn([sh[n], e, h], aw * 0.86, C(ver ? jas[1] : jas[0])) + ell(h[0], h[1], 21, 21, C(ver ? hd[1] : hd[0]), sw ? 4 : 0); };
  const boven = ['juich', 'sla', 'roep'].includes(houding), kop0 = R(0, -T - Math.max(4, M.nek)), kr = Q.leun * 0.6 * dir;
  const romp = [R(-42, -T), R(42, -T), R(w - 8, -T + 24), R(w, -T + 70), R(w * 0.82 + (M.buik ?? 0), -T * 0.25), R(w * 0.8, 24), R(-w * 0.8, 24), R(-w * 0.82 - (M.buik ?? 0), -T * 0.25), R(-w, -T + 70), R(-w + 8, -T + 24)];
  const hoofd = kant === 'ramsey'
    ? bl([[-58, -150], [58, -150], [56, -40], [34, 2], [-34, 2], [-56, -40]], C(hd[0])) + bl([[-66, -152], [-88, -200], [-34, -226], [38, -226], [88, -200], [66, -152]], C(PETTEN[((i * 7) % 11) % 4][0])) + bl([[-60 + dir * 16, -154], [60 + dir * 16, -154], [54 + dir * 20, -130], [-54 + dir * 20, -130]], C('#14111c'))
    : bl([[-58, -170], [58, -170], [56, -40], [34, 2], [-34, 2], [-56, -40]], C(hd[0])) + bl([[-66, -112], [-70, -180], [-44, -220], [50, -218], [70, -180], [66, -112], [50, -158], [-50, -158]], C(HAAR2[a.haar]));
  const nk = bl([R(-30, -T - M.nek - 14), R(30, -T - M.nek - 14), R(36, -T + 14), R(-36, -T + 14)], C(hd[1])), gz = zc ? '' : [-1, 1].map((z) => f([[z * 25 + dir * 12 - 13, -118], [z * 25 + dir * 12 + 13, -118], [z * 25 + dir * 12 + 11, -102], [z * 25 + dir * 12 - 11, -102]], '#f6efdf') + f([[z * 25 + dir * 17 - 5, -118], [z * 25 + dir * 17 + 5, -118], [z * 25 + dir * 17 + 5, -102], [z * 25 + dir * 17 - 5, -102]], INK)).join('') + f([[dir * 14 - 4, -104], [dir * 26, -66], [dir * 14 - 8, -58]], hd[1]) + (a.snor === 'baard' || a.snor === 'bak' ? f([[-55, -78], [-24, -54], [30, -54], [55, -78], [54, -30], [32, 14], [-32, 14], [-54, -30]], HAAR2[a.haar]) + line([[dir * 10 - 12, -32], [dir * 10 + 12, -32]], 6) : (a.snor ? f([[dir * 10 - 32, -34], [dir * 10 - 22, -54], [dir * 10 + 22, -54], [dir * 10 + 32, -34]], HAAR2[a.haar]) : '') + line([[dir * 10 - 16, -22], [dir * 10 + 16, -22]], 6));
  const dk = DOEK[kant === 'ramsey' ? 'groen' : 'rood'], hals2 = nk + (doek ? g(bl([[-50, -14], [50, -14], [56, 16], [20, 46], [24, 100], [-22, 104], [-20, 46], [-56, 16]], zc ? (doek === true ? dk[1] : doek) : dk[0]), { x: R(0, -T)[0], y: R(0, -T)[1], r: Q.leun * dir }) : '');
  const licht = rand ? line([R(-dir * -(w - 10), -T + 24), R(dir * w, -T + 70), R(dir * w * 0.84, -T * 0.25)], 8, rand) + g(line(kant === 'ramsey' ? [[dir * 38, -226], [dir * 86, -200], [dir * 66, -154], [dir * 58, -40]] : [[dir * 50, -218], [dir * 70, -180], [dir * 64, -112], [dir * 56, -40]], 8, rand), { x: kop0[0], y: kop0[1], r: kr }) : '';
  return arm2(ver, true) + poot(Q.voeten[1], true) + poot(Q.voeten[0], false) + bl(romp, C(a.dracht === 'kort' || a.over === 'bretels' ? jas[0] : KL[Array.isArray(a.vest) ? 'blauw' : a.vest][0])) + (zc ? '' : f([R(26, -T + 4), R(w - 10, -T + 26), R(w - 4, -T + 70), R(w * 0.8 + (M.buik ?? 0), -T * 0.25), R(w * 0.78, 20), R(30, 20)], INK, 0.4)) + hals2 + (boven ? '' : arm2(na, false)) + g(hoofd + gz, { x: kop0[0], y: kop0[1], r: kr }) + (boven ? arm2(na, false) : '') + licht;
}
const HAAR2 = { bruin: '#5a3a26', zwart: '#2c2430', grijs: '#b9b4ac', rood: '#b5642a', blond: '#d9ad5a' };

// ---------- Groepen ----------
// Rij of blok mannen. kant 'ramsey' | 'erie'; n per rij; rijen; houding zoals hierboven; afstand = afgelegde weg in beeldpunten (dan glijden de voeten nooit): g(groep({ afstand: v * t, .. }), { x: v * t })
// detail: 'vol' (tot ongeveer 15 man), 'ver' (tientallen, kleur) of een kleur zoals '#1a1024' (silhouet). los(i): extra P voor man i. stok: kans 0..1 op een stok
export function groep({ kant = 'ramsey', n = 6, rijen = 1, houding = 'sta', dir = 1, afstand = 0, t = 0, x0 = 0, stap = 150, y = 0, s = 0.4, diep = 46, zaad = 0, detail = 'vol', stok: ks = kant === 'erie' ? 0.6 : 0, los = () => ({}), rand, doek, spreiding = 1 } = {}) {
  const uit = [];
  for (let r = rijen - 1; r >= 0; r--) for (let j = 0; j < n; j++) {
    const i = zaad + r * n + j, h = (v) => { const q = Math.sin(i * 91.7 + v * 37.3) * 43758.5453; return q - Math.floor(q); }, spec = WERK[kant][(i * 3 + r) % 7], H = MAAT[spec.bouw].H, S = s * (1 - r * 0.06) * (0.96 + h(1) * 0.08), st = h(2) < ks;
    const x = x0 + j * stap + (r % 2) * stap * 0.5 + (h(3) - 0.5) * stap * 0.3 * spreiding, Y = y - r * diep + (h(4) - 0.5) * 12 * spreiding, basis = STAPPEN[houding] ? afstand / (STAPPEN[houding] * S * (H / 430)) + h(5) : 0, wieg = Math.sin(t * (1.6 + h(6)) + i * 2), idx = (i * 3 + r) % 7;
    const { fase, ...L } = los(i, j, r) ?? {};
    if (detail !== 'vol') uit.push(g(verreMan(kant, idx, { houding, dir, fase: fase ?? basis, stok: st, t: t + h(7) * 6, kleur: detail === 'ver' ? undefined : detail, rand, doek, ...L }), { x, y: Y, s: S }));
    else {
      const M = MAAT[spec.bouw], extra = houding === 'juich' ? pose('juich', M) : houding === 'roep' ? (i % 2 ? { ...pose('vuist', M, { t: t + h(7) * 3, zij: h(9) > 0.5 ? 1 : -1 }), kop: { brow: 1, open: 0.5 + 0.5 * Math.abs(Math.sin(t * 8 + i)) } } : pose('roep', M, { t: t + h(7) * 3 })) : houding === 'sla' ? { ...pose('stok', M, { zij: 1 }), kop: { brow: 1, open: 0.6 } } : {}, los2 = ['sta', 'juich', 'roep', 'sla'].includes(houding);
      uit.push(g(werkman(kant, idx, { houding: los2 ? 'sta' : houding, draai: los2 ? dir * (0.15 + h(8) * 0.3) : dir * 0.8, fase: fase ?? basis, adem: wieg, stok: houding === 'sla' ? false : ['duw', 'trek', 'klim', 'roep'].includes(houding) ? false : st, ...extra, ...L, kop: { look: dir * 0.4, blink: Math.sin(t * 1.3 + i * 5) > 0.985 ? 1 : 0, ...(extra.kop ?? {}), ...(L.kop ?? {}) } }), { x, y: Y, s: S }));
    }
  }
  return uit.join('');
}
// Rij ogen onder petten in het donker (hoofdstuk 11) of blote hoofden (tunnel, hoofdstuk 13). look -1..1, y = kin. s 1 = hoofd 220 hoog
export const ogenrij = ({ n = 8, x0 = 0, stap = 170, y = 0, s = 0.7, t = 0, kant = 'ramsey', look = 0, kleur = '#0b0d1c', wit = '#f4e9b8', doek = false, open = 1 } = {}) => Array.from({ length: n }, (_, i) => {
  const kn = Math.sin(t * 1.1 + i * 2.7) > 0.97 ? 0.1 : 1, h = (Math.sin(i * 12.9) + 1) / 2, dk = DOEK[kant === 'ramsey' ? 'groen' : 'rood'][1];
  return g(f([[-150, 190], [-140, 66], [-40, 30], [40, 30], [140, 66], [150, 190]], kleur) + f([[-60, -170], [60, -170], [62, -90], [40, 34], [-40, 34], [-62, -90]], kleur) + (kant === 'ramsey' ? f([[-66, -150], [-90, -200], [-34, -228], [38, -228], [90, -200], [66, -150], [58, -128], [-58, -128]], kleur) + line([[-88, -202], [-34, -228], [38, -228]], 5, '#3b4f86') : f([[-66, -110], [-72, -184], [-44, -222], [50, -220], [72, -184], [66, -110]], kleur) + line([[-70, -186], [-44, -222], [48, -220]], 5, '#6a3f4c')) + (doek ? f([[-50, 20], [50, 20], [56, 50], [0, 84], [-56, 50]], dk) : '') +
    [-1, 1].map((z) => { const o2 = 17 * kn * open; return f([[z * 28 - 19, -108 - o2 / 2], [z * 28 + 19, -108 - o2 / 2], [z * 28 + 15, -108 + o2 / 2], [z * 28 - 15, -108 + o2 / 2]], wit) + (kn > 0.5 ? f([[z * 28 - 6 + look * 10, -108 - o2 / 2], [z * 28 + 6 + look * 10, -108 - o2 / 2], [z * 28 + 6 + look * 10, -108 + o2 / 2], [z * 28 - 6 + look * 10, -108 + o2 / 2]], kleur) : ''); }).join(''), { x: x0 + i * stap, y: y + h * 34, s });
}).join('');

// ---------- Na het gevecht: verband om één vinger, en verband om alles ----------
const W = ['#f4ead2', '#b3a88c'];
const zwachtel = (x0, y0, x1, y1, b, n = 3) => Array.from({ length: n }, (_, i) => { const k = (i + 0.5) / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k); return p([[x - b, y - 9], [x + b, y - 13], [x + b, y + 9], [x - b, y + 13]], i % 2 ? '#e4d8bb' : W[0], 3.5); }).join('');
export const vingerMan = (P = {}) => ramseyMan(0, { r: [150, -760], handR: 'greep', vastR: p([[-15, 6], [15, 6], [18, -58], [0, -76], [-18, -58]], W[0], 5) + line([[-16, -14], [16, -22]], 4) + line([[-17, -34], [17, -42]], 4) + p([[0, 2], [-30, -12], [-26, 14]], W[0], 4) + p([[0, 2], [30, -12], [26, 14]], W[0], 4), kop: { brow: -1, mond: -1, look: 0.7, lookY: 0.2 }, ...P });
export const verbandMan = (P = {}) => man({ ...werkSpec('ramsey', 1), hoed: 'kaal', snor: false, extra: (q, T) => zwachtel(0, -T * 0.72, 0, -10, 128, 6), l: [40, -560], handL: 'plat', mouwKleur: W, kop: { lid: 0.4, mond: 0.6 }, tussen: '', ...P, hoofdExtra: (q) => p([[-70, -138], [-72, -182], [-58, -216], [-26, -234], [28, -234], [60, -216], [74, -182], [72, -138]], W[0], 6) + f([[30, -231], [59, -214], [71, -182], [69, -141], [36, -141]], W[1]) + line([[-72, -166], [73, -178]], 4) + line([[-66, -196], [70, -190]], 4) + line([[-40, -224], [58, -214]], 4) + zwachtel(q * 0.4, -46, q * 0.4, 6, 62, 2) });

// ---------- Portretjes en volmachten ----------
let volgnr = 0;
// Borstbeeld in een ovale lijst, 150 x 190, midden. soort: dame | dominee | burgemeester | ramsey | heer | weduwe. knip 0..1 = ogen dicht
export function portret(soort = 'dame', { lijst = true, kop = {}, achter = '#c9b98f' } = {}) {
  const id = `ptr${++volgnr}`, e = { snor: false, ...kop }, H = (o2) => bijrolHoofd({ ...o2, ...e });
  const lijf = (c, extra = '') => p([[-150, 210], [-136, 70], [-46, 34], [46, 34], [136, 70], [150, 210]], c[0], 6) + f([[24, 36], [46, 36], [133, 72], [147, 208], [30, 208]], c[1]) + extra;
  const D = {
    dame: () => lijf(KL.paars, p([[-50, 20], [50, 20], [64, 74], [0, 100], [-64, 74]], W[0], 5) + p(veelhoek(0, 72, 16, 8), K.goud, 4)) + p([[-66, -30], [-84, -120], [-74, -190], [-30, -214], [30, -214], [74, -190], [84, -120], [66, -30]], '#d9d5cf', 5) + p(veelhoek(0, -228, 34, 9), '#d9d5cf', 5) + H({ huid: 'licht', haar: 'grijs', hoed: 'kaal', kin: 26, w: 56, bril: true, mond: 0.6, brow: -0.5 }) + p([[-60, -120], [-58, -184], [-16, -206], [16, -206], [58, -184], [60, -120], [42, -160], [0, -182], [-42, -160]], '#d9d5cf', 5) + f([[18, -203], [56, -182], [58, -126], [44, -162], [8, -181]], '#9b98a0') + [-1, 1].map((s) => ell(s * 72, -76, 7, 10, K.goud, 3)).join(''),
    weduwe: () => lijf(KL.zwart, p([[-40, 20], [40, 20], [30, 70], [-30, 70]], '#191722', 5)) + H({ huid: 'licht', haar: 'zwart', hoed: 'kap', hoedkleur: ['#2f2b3c', '#14111c', '#5f4468'], kin: 26, w: 56, brow: -0.8, mond: -0.4 }),
    dominee: () => lijf(KL.zwart, p([[-44, 14], [44, 14], [48, 50], [-48, 50]], W[0], 5) + p([[-22, 46], [-4, 46], [-2, 112], [-30, 112]], W[0], 4) + p([[22, 46], [4, 46], [2, 112], [30, 112]], W[1], 4)) + H({ huid: 'licht', haar: 'grijs', hoed: 'haar', kin: 32, w: 58, brow: -0.6, lookY: 0 }),
    burgemeester: () => lijf(KL.petrol, p([[-34, 20], [34, 20], [22, 90], [-22, 90]], W[0], 5) + line([[-92, 60], [-40, 128], [0, 142], [40, 128], [92, 60]], 15) + line([[-92, 60], [-40, 128], [0, 142], [40, 128], [92, 60]], 8, K.goud)) + bijrolHoofd({ huid: 'rood', haar: 'grijs', hoed: 'hoog', snor: 'bak', kin: 48, w: 66, ...kop }),
    heer: () => lijf(KL.bruin, p([[-34, 20], [34, 20], [20, 90], [-20, 90]], W[0], 5)) + bijrolHoofd({ huid: 'midden', haar: 'bruin', hoed: 'bol', snor: 'hang', kin: 40, w: 62, ...kop }),
    ramsey: () => lijf(['#2f6148', '#14322a'], p([[-34, 20], [34, 20], [18, 96], [-18, 96]], '#251f30', 5)) + ramseyHoofd({ grijs: 0.8, trek: 1, ...kop }),
  }[soort];
  const hoog = soort === 'burgemeester' || soort === 'heer', s = hoog ? 0.4 : 0.47, ov = `rx="70" ry="90"`;
  return (lijst ? `<ellipse cx="0" cy="0" rx="78" ry="98" fill="${K.goud}" stroke="${INK}" stroke-width="5"/>` : '') + `<clipPath id="${id}"><ellipse cx="0" cy="0" ${ov}/></clipPath><ellipse cx="0" cy="0" ${ov} fill="${achter}"/><g clip-path="url(#${id})">${g(D(), { y: hoog ? 56 : 46, s })}</g><ellipse cx="0" cy="0" ${ov} fill="none" stroke="${INK}" stroke-width="4"/>`;
}
// Volmachtbriefje, 210 x 270, midden (greep onderaan op (0, 110)). hand 0..1: het portret steekt een handje op
export const volmacht = ({ soort = 'dame', hand = 0, kop } = {}) => { const mw = { dame: KL.paars, weduwe: KL.zwart, dominee: KL.zwart, burgemeester: KL.petrol, heer: KL.bruin, ramsey: ['#2f6148', '#14322a'] }[soort]; return p([[-105, -135], [105, -135], [105, 135], [-105, 135]], K.papier, 6) + `<rect x="-94" y="-124" width="188" height="248" fill="none" stroke="${K.goud}" stroke-width="5"/>` + g(portret(soort, { kop }), { y: -22, s: 0.92 }) + (hand > 0.02 ? arm({ l1: 62, l2: 48, aw: 13, pw: 9, hs: 0.62, mouw: mw, huid: HUID.licht, manchet: WIT, ml: 7 }, 1, [44, 36], [lerp(66, 92, hand), lerp(60, -92, hand)], { hand: 'plat', buig: 0.5 }) : '') + text('PROXY', 0, 112, 30, { fill: '#5a3a1c', sw: 0, ls: 2 }); };
// Rij handen die tegelijk omhoog gaan (hoofdstuk 22). k 0..1; y = onderkant van het beeldvlak
export const stemhanden = ({ n = 12, k = 1, x0 = 80, stap = 160, y = 0, s = 1, t = 0 } = {}) => Array.from({ length: n }, (_, i) => { const kl = [KL.zwart, KL.grijs, KL.bruin, KL.blauw, KL.bordeaux][(i * 3) % 5], hd = [HUID.licht, HUID.rood, HUID.midden, HUID.donker][(i * 5) % 4], u = clamp(k * 1.25 - ((i * 7) % 5) * 0.05); return g(arm({ l1: 190, l2: 150, aw: 38, pw: 24, hs: 1.3, mouw: kl, huid: hd, manchet: WIT, ml: 18 }, i % 2 ? 1 : -1, [0, 150], [i % 2 ? 22 : -22, lerp(130, -216 - ((i * 13) % 40), backUit(u)) + Math.sin(t * 2 + i) * 3], { hand: 'plat', buig: i % 2 ? 0.25 : -0.25 }), { x: x0 + i * stap, y, s }); }).join('');
const backUit = (k) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;

// ---------- Kartonnen figuur op een stokje, houten poppetje op de kaart ----------
// karton: witte uitgesneden rand om een figuur, met stok naar beneden. hoogte: figuurhoogte
export const karton = (fig, { stokL = 260, rand = 30 } = {}) => { const wit = silhouet(fig, '#efe2bd').replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${+v + rand}"`); return p([[-13, -90], [13, -90], [13, stokL], [-13, stokL]], K.hout, 5) + f([[3, -88], [10, -88], [10, stokL - 3], [3, stokL - 3]], K.houtS) + silhouet(fig, INK).replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${+v + rand + 11}"`) + wit + fig; };
// Houten Ramsey op de kaart, 170 hoog. fase: hupje, koffer, tenen (sluipt terug), blik -1..1
export const pion = ({ fase = 0, met = true, tenen = false, blik = 0 } = {}) => { const h = Math.abs(Math.sin(fase * Math.PI)), y = -h * (tenen ? 8 : 26), r = Math.sin(fase * Math.PI * 2) * (tenen ? 5 : 12); return f([[-44, 6], [44, 6], [30, 16], [-30, 16]], INK, 0.3) + g((met ? g(koffer(), { x: 58, y: -58 - (tenen ? 10 : 0), s: 0.42, r: r * 0.8 }) : '') + p([[-34, 0], [34, 0], [38, -14], [22, -92], [-22, -92], [-38, -14]], '#2f6148', 6) + f([[8, -90], [20, -90], [35, -14], [32, -3], [14, -3]], '#14322a') + line([[-34, -14], [34, -14]], 3.5, '#14322a') + p([[-9, -90], [9, -90], [4, -52], [-4, -52]], '#251f30', 4) + p(veelhoek(0, -122, 35, 12, 0.5), '#e0b07c', 6) + f([[8, -154], [24, -146], [33, -130], [33, -114], [22, -98], [6, -92], [16, -120]], '#a5713f') + p([[-37, -122], [-34, -150], [-10, -164], [16, -162], [36, -146], [37, -122], [24, -142], [-22, -142]], '#c3c0be', 5) + [-1, 1].map((s) => `<circle cx="${s * 13 + blik * 5}" cy="-122" r="10" fill="#f4ead2" stroke="${K.goud}" stroke-width="4"/>` + ell(s * 13 + blik * 9, -122, 4, 4, INK)).join('') + line([[-8 + blik * 4, -102], [8 + blik * 4, -102]], 4), { y, r }); };

// ---------- Aan de ontbijttafel ----------
// Brede rug van achteren (hoofdstuk 19), oorsprong op de zitting, 620 hoog. i 0..5, hap 0..1 = elleboog en hoofd bewegen
export function zwareRug(i = 0, { hap = 0, kr = 0 } = {}) {
  const h = [['#c9bfa6', '#83795f'], ['#b8a0a0', '#745c60'], ['#5a5260', '#2e2834'], ['#a7b0b8', '#626b76'], ['#e2d5b4', '#97875f'], ['#c4a27a', '#7d5e3c']][i % 6], hd = [HUID.rood, HUID.licht, HUID.midden, HUID.donker][i % 4], hr = [HAAR2.zwart, HAAR2.rood, HAAR2.bruin, '#1d1722', HAAR2.blond, HAAR2.grijs][i % 6], b = i % 2 ? 176 : 206, t = [[-60, -400], [60, -400], [b - 26, -372], [b, -300], [b - 50, 0], [-b + 50, 0], [-b, -300], [-b + 26, -372]], up = hap * 34;
  const mouw = (s) => ledemaat([s * (b - 44), -318], 48, [s * (b + 52), -190 - up * 0.6], 41, [s * (b - 44), -128 - up], 31, s < 0 ? h[0] : midden(h[0], h[1]), h[1]);
  const br = i % 3 === 0 ? [-1, 1].map((s) => p([[s * 104 - 11, -388], [s * 104 + 11, -388], [-s * 6 + 13, -190], [-s * 6 - 13, -190]], '#7a3a30', 4)).join('') + p([[-12, -196], [12, -196], [12, 0], [-12, 0]], '#7a3a30', 4) : i % 3 === 1 ? p([[-b * 0.66, -388], [b * 0.66, -388], [b * 0.62, 0], [-b * 0.62, 0]], ['#3a3747', '#4f3a2c'][i % 2], 5) + f([[24, -385], [b * 0.64, -385], [b * 0.6, -3], [24, -3]], INK, 0.4) + p([[-46, -120], [46, -120], [42, -96], [-42, -96]], ['#565266', '#6b503c'][i % 2], 4) : line([[0, -392], [4, 0]], 5, h[1]);
  const ho = i % 6 === 1 || i % 6 === 3, kop = p([[-74, -150], ...(ho ? [[-70, -172], [70, -172]] : [[-64, -212], [-30, -232], [34, -232], [66, -212]]), [76, -150], [66, -30], [-64, -30]], hr, 6) + f([...(ho ? [[24, -169], [68, -169]] : [[24, -229], [33, -229], [63, -210]]), [73, -150], [63, -33], [18, -33]], INK, 0.42) + [-1, 1].map((s) => p([[s * 70, -126], [s * 94, -132], [s * 90, -88], [s * 68, -78]], hd[s < 0 ? 0 : 1], 5)).join('') + p([[-70, -46], [70, -46], [80, 6], [-80, 6]], hd[0], 5) + f([[24, -43], [68, -43], [77, 3], [24, 3]], hd[1]) + line([[-60, -20], [56, -20]], 4, hd[1]);
  return mouw(-1) + mouw(1) + f(t, h[0]) + f([[34, -400], [60, -400], [b - 26, -372], [b, -300], [b - 50, 0], [40, 0]], h[1]) + br + o(t, 6) + g(kop, { y: -392 + hap * 12, r: kr }) + (ho ? g(HOOFDDEKSEL.geblutst(70, DEKKLEUR.geblutst), { y: -392 + hap * 12, r: kr }) : '');
}
// Benen onder tafel van voren (hoofdstuk 19), 330 hoog, oorsprong op de grond. soort: laars | schoen | bloot | eenpijp. wiebel: tijd
export const tafelbenen = (i = 0, { soort = ['laars', 'bloot', 'laars', 'schoen', 'eenpijp', 'bloot'][i % 6], wiebel = 0 } = {}) => { const bk = [KL.bruin, KL.grijs, KL.zwart, KL.linnen, KL.blauw, KL.roest][i % 6], S = { H: 330, hx: 54, bw: 38, broek: bk, schoen: ['#3a2a20', '#1a120f'], huid: [HUID.rood, HUID.licht, HUID.midden, HUID.donker][i % 4], schoeisel: soort === 'laars' ? 'laars' : soort === 'bloot' ? 'bloot' : undefined, eenPijp: soort === 'eenpijp' }; return g(staBenen(S, {}, -330), { sx: 1 + Math.sin(wiebel * 3 + i) * 0.03 }); };

// ---------- Stille beelden van het slot ----------
// Barnards toga aan een haak, oorsprong op de haak, 760 hoog
export const togaAanHaak = () => line([[0, -26], [0, 6], [14, 16], [6, 28]], 15) + line([[0, -26], [0, 6], [14, 16], [6, 28]], 7, K.goud) + (() => { const [c, cs] = BA.jas, [r, rs] = BA.voer, t = [[-26, 20], [30, 20], [92, 66], [126, 170], [150, 420], [168, 742], [-160, 750], [-142, 420], [-120, 170], [-88, 66]]; return f(t, c) + f([[14, 20], [30, 20], [92, 66], [126, 170], [150, 420], [168, 742], [60, 745], [44, 380]], cs) + p([[-26, 22], [2, 60], [-6, 380], [-22, 748], [-74, 749], [-48, 380], [-50, 90]], r, 5) + p([[30, 22], [4, 60], [12, 380], [4, 747], [52, 746], [42, 380], [52, 90]], rs, 5) + [-104, -88].map((x) => line([[x, 180], [x - 26, 742]], 4, cs)).join('') + o(t, 7) + p([[-88, 70], [-124, 176], [-150, 430], [-86, 440], [-74, 250]], c, 6) + p([[-154, 416], [-82, 426], [-84, 450], [-156, 440]], r, 5) + p([[92, 70], [130, 176], [160, 430], [94, 440], [80, 250]], cs, 6) + p([[164, 416], [90, 426], [92, 450], [166, 440]], rs, 5); })();
// Het admiraalsuniform over een stoelleuning, met de steek op de zitting. Oorsprong op de grond, 620 hoog
export const uniformOpStoel = () => { const [c, cs] = ['#2c63d6', '#16357f'], h = '#6b4326', hs = '#3a2214'; return [-1, 1].map((s) => p([[s * 118, -300], [s * 142, -300], [s * 150, 0], [s * 126, 0]], s < 0 ? h : hs, 6)).join('') + [-1, 1].map((s) => p([[s * 104, -600], [s * 130, -600], [s * 126, -290], [s * 100, -290]], s < 0 ? h : hs, 6)).join('') + p([[-150, -604], [150, -604], [142, -566], [-142, -566]], h, 6) +
  p([[-160, -586], [-60, -622], [60, -622], [160, -586], [196, -430], [170, -250], [-170, -250], [-196, -430]], c, 7) + f([[40, -619], [60, -619], [157, -584], [192, -430], [167, -253], [60, -253]], cs) + line([[0, -618], [4, -254]], 5) + [-540, -470, -400, -330].map((y, i) => ell(-52, y, 11, 11, K.goud, 4) + ell(56, y, 11, 11, K.goudS, 4) + line([[-38, y], [42, y]], 5, i % 2 ? K.goudS : K.goud)).join('') + p([[-54, -624], [-6, -580], [-14, -548], [-66, -590]], K.goud, 5) + p([[54, -624], [8, -580], [14, -548], [66, -590]], K.goudS, 5) +
  [-1, 1].map((s) => p([[s * 150, -580], [s * 196, -540], [s * 218, -330], [s * 160, -322], [s * 140, -470]], s < 0 ? c : cs, 6) + p([[s * 222, -346], [s * 156, -338], [s * 158, -310], [s * 224, -318]], s < 0 ? K.goud : K.goudS, 5) + g(fepaulet(s), { x: s * 142, y: -556, r: s * 26, s: 0.92 })).join('') +
  p([[-168, -262], [168, -262], [180, -222], [-180, -222]], h, 7) + f([[50, -259], [165, -259], [176, -225], [56, -225]], hs) + g(p([[-176, 0], [-132, -68], [-52, -116], [0, -146], [52, -116], [132, -68], [176, 0], [96, -18], [0, -24], [-96, -18]], '#22305e', 7) + f([[40, -110], [52, -112], [130, -65], [166, -8], [96, -21], [20, -24]], '#101836') + line([[-168, -5], [-94, -24], [0, -31], [94, -24], [168, -5]], 9, K.goud) + p([[-26, -138], [0, -150], [26, -138], [18, -52], [0, -40], [-18, -52]], K.goud, 5), { x: -6, y: -262, s: 0.8, r: -5 }); };
