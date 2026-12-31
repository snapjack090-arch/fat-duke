// Titels, ondertiteling en regiehulpjes voor de video over de spoorwegoorlog (1920x1080), in de stijl van de testshort.
// De algemene regiehulpjes komen uit vrain-titels.mjs; de hoofdstuktitel is van deze video.
import { f, p, g, rect, line, ell, text, lerp, prog, easeOut, easeIn, INK } from './teken.mjs';
import { K, blok, veelhoek } from './spoor-voorwerpen.mjs';
export { knip, stukken, ondertitel, plaats, stoot, teller, knipper, knippert, camera, schok, sleutels, schrijfhand, veeg } from './vrain-titels.mjs';

// Hoofdstuktitel als wagon die op een rail binnenrijdt, stopt en weer wegrijdt. De stem mag eronder al beginnen. Loopt standaard van t0 tot t0 + 2.4
export function hoofdstuktitel(t, nr, titel, { t0 = 0, duur = 2.4, y = 470 } = {}) {
  const u = t - t0;
  if (u < 0 || u >= duur) return '';
  const inn = easeOut(prog(u, 0, 0.42)), weg = easeIn(prog(u, duur - 0.36, duur)), naveer = Math.exp(-Math.max(0, u - 0.4) * 9) * Math.sin(Math.max(0, u - 0.4) * 30) * 16;
  const maat = Math.min(150, 2700 / titel.length), b = Math.max(420, titel.length * maat * 0.26 + 130), dx = lerp(-1700 - b, 0, inn) + weg * (1700 + b) + naveer, rol = dx * 1.05, op = Math.min(1, u * 6, (duur - u) * 6);
  const wiel = (x) => ell(x, 158, 50, 50, INK) + ell(x, 158, 43, 43, '#b3303a') + ell(x, 158, 33, 33, '#2a1420') + Array.from({ length: 8 }, (_, i) => { const a = ((rol + i * 45) * Math.PI) / 180; return line([[x, 158], [x + Math.cos(a) * 36, 158 + Math.sin(a) * 36]], 7, '#d8444a'); }).join('') + ell(x, 158, 10, 10, K.goud, 4);
  return rect(-200, -200, 2320, 1480, '#05040a', 0.5 * op) + g(line([[-2000, 212], [2000, 212]], 18) + line([[-2000, 209], [2000, 209]], 8, '#c7cdd6') +
    g([-b + 90, -b + 200, b - 200, b - 90].map(wiel).join('') + blok(-b + 20, 108, b * 2 - 40, 30, '#1c1220', 7) + p([[-b, -108], [b, -108], [b, 112], [-b, 112]], K.groen, 9) + f([[b * 0.3, -104], [b - 5, -104], [b - 5, 107], [b * 0.12, 107]], K.groenS) + f([[-b + 5, 74], [b * 0.14, 74], [b * 0.12, 107], [-b + 5, 107]], K.groenS) +
      `<rect x="${-b + 20}" y="-88" width="${b * 2 - 40}" height="180" fill="none" stroke="${K.goud}" stroke-width="6"/>` + p([[-b - 34, -108], [b + 34, -108], [b - 4, -146], [-b + 4, -146]], '#5e3222', 8) +
      // nummer in de koplamp
      g(p([[-98, -106], [-72, -152], [72, -152], [98, -106], [72, -72], [-72, -72]], INK, 6) + p(veelhoek(0, -120, 58, 12, 0.5), K.goud, 7) + p(veelhoek(0, -120, 42, 12, 0.5), '#fff0b8', 4) + text(String(nr), 0, -98, 58, { fill: '#14101c', sw: 0 }), { y: -26 }) +
      text(titel, 0, 58, maat, { fill: '#ffd24a', sw: 22, ls: 5 }), { x: dx }), { x: 960, y, op });
}
// Klein bovenschrift voor een locatie of dag (SEPTEMBER 6, 1869), met spoorstreep eronder
export function plaatsbord(t, tekst, t0, t1, { x = 960, y = 150, maat = 92 } = {}) {
  if (t < t0 || t > t1) return ''; const k = easeOut(prog(t, t0, t0 + 0.3)), op = Math.min(1, (t1 - t) * 5), w = tekst.length * maat * 0.25 * k;
  return g(text(tekst, 0, 0, maat, { ls: 4, op: k }) + line([[-w, 40], [w, 40]], 16) + line([[-w, 40], [w, 40]], 6, '#ffd24a'), { x, y, op });
}
