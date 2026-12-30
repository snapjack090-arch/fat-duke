// Ondertitels, hoofdstuktitels en kleine regiehulpjes voor liggend beeld (1920x1080), in de stijl van de testshort.
import { f, p, g, rect, line, ell, text, lerp, clamp, prog, smooth, easeOut, easeIn, backOut, INK } from './teken.mjs';
import { GOUD, GOUD_S } from './vrain-voorwerpen.mjs';

// ---------- Ondertitels ----------
const ZWAK = new Set(['a', 'an', 'the', 'of', 'to', 'in', 'and', 'or', 'for', 'with', 'by', 'from', 'at', 'on', "he'd", 'he', 'his', 'she', 'was', 'were', 'that', 'is', 'as', 'my', 'about', 'no', "it's", 'had', 'one', 'two', 'this', 'their', "i'd", 'because', 'after', 'but', 'denis', 'michel', 'blaise', 'prosper', 'robert', 'isaac', 'mary', 'julius', 'old', 'royal', 'twenty-seven', 'eighteen', 'hundred', 'you', 'supposedly', "cleopatra's", 'customer', 'very', "labourer's"]);
// Knipt een regel in korte stukken: altijd na een zin, liefst na een komma, nooit na een lidwoord
export function knip(tekst, max = 36) {
  return tekst.split(/(?<=[.?!])\s+/).flatMap((zin) => {
    const w = zin.split(/\s+/), n = w.length, beste = Array(n + 1).fill(Infinity), van = Array(n + 1).fill(0);
    const doel = zin.length / Math.ceil(zin.length / max);
    beste[0] = 0;
    for (let j = 1; j <= n; j++) for (let i = 0; i < j; i++) {
      const L = w.slice(i, j).join(' ').length;
      if (L > max + 6 && j - i > 1) continue;
      const laatste = w[j - 1].toLowerCase(), k = beste[i] + ((L - doel) / 5) ** 2 + (L > max ? 12 : 0) + (j < n ? (/[,:;]$/.test(laatste) ? -14 : ZWAK.has(laatste) ? 30 : 0) + 6 : 0);
      if (k < beste[j]) { beste[j] = k; van[j] = i; }
    }
    const uit = [];
    for (let j = n; j > 0; j = van[j]) uit.unshift(w.slice(van[j], j).join(' '));
    return uit;
  });
}
const bewaard = new WeakMap();
// Alle stukken met tijden: [{ a, b, tekst }]. De tijd is verdeeld naar aantal tekens, met wat extra bij leestekens
export function stukken(regels, max = 36) {
  if (bewaard.has(regels)) return bewaard.get(regels);
  const uit = regels.flatMap((r, i) => {
    const d = knip(r.tekst, max), gew = d.map((s) => s.length + (/[.?!]$/.test(s) ? 5 : /[,:;]$/.test(s) ? 3 : 0));
    if (d.length) gew[d.length - 1] = d[d.length - 1].length;
    const som = gew.reduce((a, b) => a + b, 0), eind = r.start + r.duur; let t = r.start;
    return d.map((s, k) => {
      const a = t; t += (gew[k] / som) * r.duur;
      const laatste = k === d.length - 1, volgende = regels[i + 1]?.start ?? Infinity;
      return { a, b: laatste ? Math.min(eind + 0.25, volgende) : t, tekst: s.toUpperCase() };
    });
  });
  bewaard.set(regels, uit);
  return uit;
}
// t: tijd in het hoofdstuk; regels: hoofdstukken[n].regels uit tijdplan.json. Teken dit als allerlaatste laag
export function ondertitel(t, regels, { x = 960, y = 992, maat = 64, max = 36 } = {}) {
  const c = stukken(regels, max).find((q) => t >= q.a && t < q.b);
  if (!c) return '';
  return text(c.tekst, x, y, maat * lerp(0.9, 1, easeOut(prog(t, c.a, c.a + 0.1))), { sw: 15, ls: 1 });
}

// ---------- Titels ----------
// Hoofdstuktitel als band over het beeld. De stem mag eronder al beginnen. Duurt standaard van t0 tot t0 + 2.4
export function hoofdstuktitel(t, nr, titel, { t0 = 0, duur = 2.4, y = 470, kleur = '#8d2430', kleurS = '#4a1020' } = {}) {
  const u = t - t0;
  if (u < 0 || u >= duur) return '';
  const inn = easeOut(prog(u, 0, 0.28)), weg = easeIn(prog(u, duur - 0.28, duur)), dx = lerp(-2300, 0, inn) + weg * 2300, k = backOut(prog(u, 0.16, 0.42));
  const maat = Math.min(170, 2900 / titel.length), b = Math.min(860, titel.length * maat * 0.27 + 140);
  const waaier = [-3, -2, -1, 0, 1, 2, 3].map((i) => { const a = (-90 + i * 20) * (Math.PI / 180), c = a - 0.07, d = a + 0.07; return f([[0, 0], [Math.cos(c) * 170, Math.sin(c) * 170], [Math.cos(d) * 170, Math.sin(d) * 170]], i % 2 ? GOUD_S : GOUD); }).join('');
  return rect(-200, -200, 2320, 1480, '#05040a', 0.45 * inn * (1 - weg)) + g(
    p([[-1300, -118], [1300, -150], [1300, 118], [-1300, 150]], kleur, 9) + f([[240, -134], [1300, -147], [1300, 114], [140, 130]], kleurS) + line([[-1300, -92], [1300, -124]], 6, GOUD) + line([[-1300, 122], [1300, 90]], 6, GOUD_S) +
      g(g(waaier, { y: -128 }) + p([[-74, -128], [-52, -176], [52, -176], [74, -128], [52, -84], [-52, -84]], '#14101c', 7) + p([[-60, -129], [-44, -166], [44, -166], [60, -129], [44, -94], [-44, -94]], GOUD, 4) + text(String(nr), 0, -106, 62, { fill: '#14101c', sw: 0 }) + text(titel, 0, 74, maat, { fill: '#ffd24a', sw: 22, ls: 5 }) + [-1, 1].map((s) => p([[s * b, -8], [s * (b + 26), 18], [s * b, 44], [s * (b - 26), 18]], GOUD, 5)).join(''), { s: k }),
    { x: 960 + dx, y });
}
// Plaats of jaartal bovenin beeld, zoals KENTUCKY, 1876
export const plaats = (t, tekst, t0, t1, { x = 960, y = 170, maat = 110 } = {}) => (t < t0 || t > t1 ? '' : text(tekst, x, y, maat, { op: smooth(prog(t, t0, t0 + 0.25)) * (1 - smooth(prog(t, t1 - 0.2, t1))), ls: 4 }));
// Klap in beeld: groot naar gewoon, geel. Voor +3 YEARS, SPECIAL OFFER, 27,000
export const stoot = (t, tekst, t0, t1, { x = 960, y = 260, maat = 150, r = -3, fill = '#ffd24a' } = {}) => (t < t0 || t >= t1 ? '' : text(tekst, x, y, maat * lerp(1.7, 1, easeOut(prog(t, t0, t0 + 0.14))), { fill, r, sw: maat * 0.16, ls: 2 }));
// De kleine vraag uit scène 18 en 25. In beide scènes precies zo gebruiken
export const vraag = (t, t0, t1, { x = 960, y = 190, maat = 58 } = {}) => (t < t0 || t >= t1 ? '' : text('WHERE ARE YOU GETTING THESE?', x, y, maat, { sw: 11, ls: 3, op: smooth(prog(t, t0, t0 + 0.12)) }));
// Oplopend getal met komma's
export const teller = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------- Regie ----------
// Knipperen op vaste momenten: 1 als de ogen dicht zijn
export const knipper = (t, ...m) => (m.some((x) => t >= x && t < x + 0.13) ? 1 : 0);
// Vanzelf knipperen, elke 2,4 tot 4,4 seconden; zaad per personage anders
export function knippert(t, zaad = 0) {
  const vak = 3.4, i = Math.floor(t / vak), v = Math.sin((i + 1) * 91.3 + zaad * 37.7) * 43758.5, m = i * vak + 0.3 + (v - Math.floor(v)) * 2.6;
  return t >= m && t < m + 0.13 ? 1 : 0;
}
// Camera: zoom z om beeldpunt (cx, cy), dat daarna op (naarX, naarY) in beeld staat
export const camera = (inner, { z = 1, cx = 960, cy = 540, naarX = cx, naarY = cy, dx = 0, dy = 0, r = 0 } = {}) => g(g(inner, { x: -cx, y: -cy }), { x: naarX + dx, y: naarY + dy, s: z, r });
// Trillen van het beeld na een klap: geeft [dx, dy]
export const schok = (t, t0, a = 24) => (t < t0 || t > t0 + 0.6 ? [0, 0] : [Math.sin((t - t0) * 95) * a * (1 - (t - t0) / 0.6) ** 2, Math.cos((t - t0) * 80) * a * (1 - (t - t0) / 0.6) ** 2]);
// Sleutelbeelden: lijst van [tijd, waarde of lijst, soort]. De beweging NAAR een sleutel duurt tot die tijd; soort: 'zacht', 'snel', 'veer', 'vast'
export function sleutels(t, lijst) {
  if (t <= lijst[0][0]) return lijst[0][1];
  for (let i = 1; i < lijst.length; i++) if (t < lijst[i][0]) {
    const [a, v] = lijst[i - 1], [b, w, soort = 'zacht'] = lijst[i], k0 = prog(t, a, b), k = soort === 'vast' ? 0 : soort === 'snel' ? easeOut(k0) : soort === 'veer' ? backOut(k0) : smooth(k0);
    return Array.isArray(v) ? v.map((q, j) => lerp(q, w[j], k)) : lerp(v, w, k);
  }
  return lijst[lijst.length - 1][1];
}
// Kleine schrijfbeweging voor de hand met de veer: tel op bij de handpositie. aan 0..1
export const schrijfhand = (t, aan = 1) => [(((t * 0.55) % 1) * 46 - 23 + Math.sin(t * 23) * 5) * aan, (Math.sin(t * 31) * 4 - 3) * aan];
// Overgang: zwarte schuine baan veegt over beeld rond t0 (0,2 s ervoor en erna)
export const veeg = (t, t0) => { const k = prog(t, t0 - 0.2, t0 + 0.2); return k <= 0 || k >= 1 ? '' : g(f([[-1500, -100], [1500, -100], [1100, 1180], [-1900, 1180]], INK) + line([[1500, -100], [1100, 1180]], 22, GOUD) + line([[-1500, -100], [-1900, 1180]], 22, GOUD), { x: lerp(-1700, 4000, k) }); };
export { rect, clamp, ell };
