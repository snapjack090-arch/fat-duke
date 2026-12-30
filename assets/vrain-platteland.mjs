// Het platteland bij Châteaudun, voor de jeugd van Vrain-Lucas (hoofdstuk 2): korenveld in avondlicht, vader met zeis, een gans.
import { p, f, o, line, ell, rect, g } from './teken.mjs';
import { grad, zon } from './decors.mjs';

export const DEFS_LAND = grad('vLand', [[0, '#5f8f9c'], [0.36, '#e9b86a'], [0.5, '#ffe0a0'], [1, '#ffe0a0']]);
const rnd = (i) => { const v = Math.sin(i * 73.1 + 5.3) * 43758.5453; return v - Math.floor(v); };
// Rij hoekige korenaren; y is de voet
const koren = (y, n, h, c, cs, t, zaad) => Array.from({ length: n }, (_, i) => {
  const x = -260 + (i * 2440) / n + rnd(zaad + i) * 22, k = h * (0.8 + rnd(zaad * 3 + i) * 0.4), z = Math.sin(t * 1.6 + x * 0.006) * 14 + 8;
  return line([[x, y], [x + z * 0.5, y - k * 0.6], [x + z, y - k]], 6, cs) + p([[x + z - 9, y - k], [x + z - 6, y - k - 34], [x + z + 4, y - k - 56], [x + z + 12, y - k - 30], [x + z + 9, y - k]], i % 3 ? c : cs, 3);
}).join('');
// vader: svg van een figuur (oorsprong voeten), staat halverwege het veld. Lagen: achter, voor (koren dat voor de voeten langs loopt)
export function decorLand({ t = 0, vader = '' } = {}) {
  const wolk = (x, y, s) => g(p([[-150, 0], [-120, -30], [-60, -36], [-30, -62], [50, -60], [80, -30], [140, -26], [170, 0]], '#f6e3b8', 0) + f([[-150, 0], [170, 0], [140, 14], [-110, 14]], '#d9a273'), { x: x + t * 6, y, s });
  const boerderij = p([[-150, 0], [-150, -90], [150, -90], [150, 0]], '#e6d3a8', 6) + f([[60, -88], [147, -88], [147, -3], [60, -3]], '#a5835a') + p([[-176, -86], [-120, -180], [130, -180], [176, -86]], '#8d4a34', 6) + f([[60, -178], [128, -178], [170, -89], [84, -89]], '#542a24') + p([[70, -176], [70, -224], [106, -224], [106, -176]], '#8d4a34', 5) + rect(-60, -62, 40, 62, '#4a2a1c') + rect(-118, -62, 32, 30, '#4a2a1c') + rect(14, -62, 32, 30, '#4a2a1c');
  const populier = (x, y, s) => g(p([[0, 0], [-6, -40], [-30, -90], [-24, -230], [0, -290], [24, -230], [30, -90], [6, -40]], '#3f6330', 5) + f([[0, -286], [22, -230], [28, -90], [6, -44], [4, -120]], '#22402a'), { x, y, s });
  return {
    achter: rect(-400, -300, 2720, 1700, 'url(#vLand)') + zon(420, 470, 92, '#fff3c8', '#ffe9b0', t * 1.5) + wolk(900, 190, 1.1) + wolk(1560, 280, 0.8) + wolk(260, 220, 0.7) +
      f([[-400, 560], [300, 520], [900, 556], [1500, 510], [2320, 556], [2320, 700], [-400, 700]], '#7c8f56') + populier(1170, 560, 0.75) + populier(1240, 556, 0.9) + populier(1690, 556, 0.8) + g(boerderij, { x: 1460, y: 566, s: 0.95 }) +
      f([[-400, 600], [2320, 570], [2320, 1400], [-400, 1400]], '#d9a544') + line([[-400, 600], [2320, 570]], 6) + f([[-400, 760], [2320, 720], [2320, 1400], [-400, 1400]], '#c08a34') + koren(720, 90, 70, '#eec266', '#a87428', t, 3) + vader + koren(850, 70, 100, '#e8b650', '#94621f', t, 9) + f([[-400, 850], [2320, 850], [2320, 1400], [-400, 1400]], '#94621f') +
      p([[-400, 890], [2320, 880], [2320, 1400], [-400, 1400]], '#8a6a3c', 6) + f([[-400, 990], [2320, 975], [2320, 1400], [-400, 1400]], '#6d5030'),
    voor: koren(1190, 34, 190, '#7a4f1c', '#4a2f14', t, 21),
  };
}
// Zeis voor vader. Oorsprong: de bovenste greep
export const zeis = () => line([[-20, -90], [30, 330]], 15) + line([[-20, -90], [30, 330]], 8, '#8a5530') + p([[30, 326], [-60, 300], [-190, 340], [-60, 330], [28, 344]], '#c9ccd0', 5);
// Gans, ongeveer 330 hoog, kijkt naar links. Oorsprong: tussen de poten. gak 0..1: bek open en nek omhoog; vleugel 0..1: vleugel slaat uit
export function gans({ gak = 0, vleugel = 0, kijk = 0, blink = 0 } = {}) {
  const nx = -96 - gak * 6 + kijk * 14, ny = -262 - gak * 34;
  const nek = [[-86, -120], [nx - 20, ny + 26], [nx - 14, ny - 6], [nx + 22, ny - 8], [nx + 26, ny + 34], [-20, -150]];
  return [-1, 1].map((s) => line([[s * 22 + 8, -60], [s * 22 + 6, -10]], 14) + line([[s * 22 + 8, -60], [s * 22 + 6, -10]], 7, '#e08a2e') + p([[s * 22 - 30, 0], [s * 22 + 4, -16], [s * 22 + 20, 0]], '#e08a2e', 5)).join('') +
    p([[-100, -110], [-70, -160], [40, -168], [110, -140], [178, -176], [150, -96], [84, -52], [-40, -50]], '#f3ecdc', 6) + f([[-60, -58], [84, -54], [146, -96], [172, -168], [110, -110], [20, -84]], '#b3aba4') +
    f(nek, '#f3ecdc') + f([[nx + 8, ny - 6], [nx + 22, ny - 8], [nx + 26, ny + 34], [-20, -150], [-44, -134]], '#b3aba4') + line([[-86, -120], [nx - 20, ny + 26]], 6) + line([[nx + 26, ny + 34], [-20, -150]], 6) +
    p([[nx - 34, ny - 34], [nx - 12, ny - 56], [nx + 20, ny - 50], [nx + 32, ny - 22], [nx + 22, ny + 4], [nx - 24, ny + 2]], '#f3ecdc', 6) +
    p([[nx - 32, ny - 32], [nx - 82, ny - 18 - gak * 14], [nx - 28, ny - 14]], '#e08a2e', 5) + p([[nx - 28, ny - 13], [nx - 74, ny - 12 + gak * 20], [nx - 24, ny + 1]], '#a85a1c', 5) + (blink ? line([[nx - 14, ny - 28], [nx + 2, ny - 28]], 5) : ell(nx - 6, ny - 30, 6, 6, '#0b0910')) + (gak ? line([[nx - 20, ny - 48], [nx + 6, ny - 38]], 6) : '') +
    g(p([[-46, -14], [20, -34], [92, -20], [130, 10], [84, 14], [100, 30], [44, 26], [40, 40], [-20, 22]], '#fbf6ea', 6) + f([[92, -20], [128, 10], [84, 14], [98, 29], [44, 26], [40, 38], [-16, 21], [30, 8]], '#b3aba4'), { x: 0, y: -124, r: -62 * vleugel, s: 1 + vleugel * 0.25 });
}
