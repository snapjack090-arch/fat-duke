// Titels, ondertiteling en regiehulpjes voor de video over de Westies (1920x1080), in de stijl van de testshort.
// De algemene regiehulpjes komen uit vrain-titels.mjs; de hoofdstuktitel is van deze video: een geel straatnaambord dat om zijn paal draait.
import { f, p, g, rect, line, ell, text, lerp, prog, easeOut, easeIn, INK } from './teken.mjs';
export { knip, stukken, ondertitel, plaats, stoot, teller, knipper, knippert, camera, schok, sleutels, schrijfhand, veeg } from './vrain-titels.mjs';

// Hoofdstuktitel: de paal schiet omhoog, het bord zwaait eromheen open, trilt na en draait weer dicht. Standaard van t0 tot t0 + 2.4. Zonder geluid.
export function hoofdstuktitel(t, nr, titel, { t0 = 0, duur = 2.4, y = 430 } = {}) {
  const u = t - t0; if (u < 0 || u >= duur) return '';
  const op = Math.min(1, u * 6, (duur - u) * 6), paal = easeOut(prog(u, 0, 0.26)), weg = easeIn(prog(u, duur - 0.34, duur));
  const maat = Math.min(150, 2300 / titel.length), b = Math.max(330, titel.length * maat * 0.245 + 84), h = maat * 0.5 + 44, px = 960 - b - 30;
  // draaihoek van het bord: van de zijkant (breedte 0) naar plat, met een kleine doorslag
  const dr = prog(u, 0.2, 0.52), naz = u > 0.5 ? Math.exp(-(u - 0.5) * 6) * Math.sin((u - 0.5) * 24) * 0.05 : 0, br = Math.max(0.001, easeOut(dr) * (1 - naz) * (1 - weg));
  const sign = f([[14, -h + 14], [b * 2 + 14, -h + 14], [b * 2 + 14, h + 14], [14, h + 14]], '#05040a', 0.5) + p([[0, -h], [b * 2, -h], [b * 2, h], [0, h]], '#f2bd36', 9) + f([[b * 1.5, -h + 5], [b * 2 - 5, -h + 5], [b * 2 - 5, h - 5], [b * 1.34, h - 5]], '#c98a1e') + `<rect x="17" y="${(-h + 17).toFixed(1)}" width="${(b * 2 - 34).toFixed(1)}" height="${(h * 2 - 34).toFixed(1)}" fill="none" stroke="#1b1422" stroke-width="6"/>` + text(titel, b, maat * 0.37, maat, { fill: '#1b1422', sw: 0, ls: 4 });
  const klein = g(f([[10, -38], [134, -38], [134, 58], [10, 58]], '#05040a', 0.5) + p([[0, -48], [122, -48], [122, 48], [0, 48]], '#2f5d4c', 8) + f([[86, -44], [118, -44], [118, 44], [72, 44]], '#1b3c36') + `<rect x="11" y="-37" width="100" height="74" fill="none" stroke="#f4ead2" stroke-width="4"/>` + text(String(nr), 61, 26, 70, { sw: 0 }), { x: px + 8, y: y - h - 66, sx: Math.max(0.001, easeOut(prog(u, 0.3, 0.6)) * (1 - weg)) });
  const top = y - h - 150, pv = lerp(1300, top, paal) + weg * 900;
  return rect(-200, -200, 2320, 1480, '#05040a', 0.5 * op) + p([[px - 13, pv], [px + 13, pv], [px + 13, 1300], [px - 13, 1300]], '#5b6a66', 8) + f([[px + 2, pv + 5], [px + 9, pv + 5], [px + 9, 1300], [px + 2, 1300]], '#2b3835') + p([[px - 20, pv], [px - 12, pv - 20], [px + 12, pv - 20], [px + 20, pv]], '#5b6a66', 7) +
    (br > 0.01 ? g(sign, { x: px + 8, y, sx: br }) : '') + (u > 0.3 && weg < 0.95 ? klein : '') + (br > 0.01 ? [-h * 0.6, h * 0.6].map((q) => p([[px - 22, y + q - 10], [px + 24, y + q - 10], [px + 24, y + q + 10], [px - 22, y + q + 10]], '#8d97aa', 6)).join('') : '');
}
// Klein bovenschrift voor een plaats of datum (APRIL 25, 1985), met een gele wegstreep eronder
export function plaatsbord(t, tekst, t0, t1, { x = 960, y = 150, maat = 92 } = {}) {
  if (t < t0 || t > t1) return ''; const k = easeOut(prog(t, t0, t0 + 0.3)), op = Math.min(1, (t1 - t) * 5), w = tekst.length * maat * 0.24 * k;
  return g(text(tekst, 0, 0, maat, { ls: 4, op: k }) + line([[-w, 40], [w, 40]], 17) + [-1, 0, 1].map((i) => line([[w * (i * 0.68) - w * 0.26, 40], [w * (i * 0.68) + w * 0.26, 40]], 7, '#ffd24a')).join(''), { x, y, op });
}
