// Schimmenspel, silhouetportretten en het gebouw van de Academie, voor hoofdstuk 4 (Frankrijk tegen Newton).
import { p, f, o, line, ell, rect, g, text, silhouet, INK } from './teken.mjs';
import { zon } from './decors.mjs';
import * as P from './vrain-personages.mjs';
import { GOUD, GOUD_S, BLAUW, WIT, ROOD } from './vrain-voorwerpen.mjs';

export const SCHIM = '#1a1422', RAND = '#4a3b58';
// Silhouet waarin de binnenlijnen nog net te zien zijn, zodat armen en kleren leesbaar blijven
export const schim = (svg, kleur = SCHIM, rand = RAND) => svg.replace(/fill="#[0-9a-fA-F]+"/g, `fill="${kleur}"`).replace(/stroke="#[0-9a-fA-F]+"/g, `stroke="${rand}"`);
// Lichte spleetogen, zoals bij de academieleden. blink 0|1
export const spleet = (x, y, { look = 0, lookY = 0, blink = 0, b = 15, h = 17, breed = 1 } = {}) => (blink ? line([[x - b, y], [x + b, y]], 5, '#f4ead2') : f([[x - b, y - h * 0.5 * breed], [x + b, y - h * 0.62 * breed], [x + b * 0.85, y + h * 0.5], [x - b * 0.85, y + h * 0.5]], '#f4ead2') + rect(x + look * b * 0.55 - 5, y - 6 + lookY * 5, 10, 11, SCHIM));

// Schimmenarm met blauw-wit-rode manchet (driekleur) of witte manchet. Oorsprong: de greep.
// zij: -1 = komt van rechts, 1 = van links; hoek: graden waarmee de arm naar het lichaam toe daalt; vast: gekleurd voorwerp in de hand
export function schimArm({ zij = -1, hoek = 0, lang = 900, hand = 'greep', hr = 0, vast = '', driekleur = true } = {}) {
  const [a, b] = schim(P.andereArm({ zij, hoek, lang, hand, hr, vast: '\u0001' })).split('\u0001'), r = zij < 0 ? hoek : 180 - hoek;
  const band = (x0, x1, c, w0, w1) => p([[x0, -w0], [x1, -w1], [x1, w1], [x0, w0]], c, 4);
  return a + vast + b + g(driekleur ? band(40, 66, BLAUW, 26, 28) + band(66, 92, WIT, 28, 30) + band(92, 118, ROOD, 30, 32) + f([[42, 8], [116, 10], [116, 30], [42, 24]], INK, 0.28) : band(40, 66, '#f4ead2', 24, 26), { r });
}

// ---------- Portretten. Oorsprong: de kin; de borst loopt door tot y = 330 en is breed genoeg voor een ovaal van 215 ----------
const krans = '#6b5a7c';
export const newtonBuste = (e = {}) => g(schim(P.newton({ benen: false, l: [-95, -150], r: [95, -150] })), { y: 510, s: 1.2 }) + g(spleet(-35, 0, { ...e, b: 18, h: 20 }) + spleet(35, 0, { ...e, b: 18, h: 20 }), { y: -73 });
// Robert Boyle: lange pruik, kolf met groen goedje in de hand. bel 0..1 schuift de belletjes
export function boyleBuste({ bel = 0, ...e } = {}) {
  const helft = (s) => [[s * 14, -252], [s * 66, -262], [s * 112, -224], [s * 124, -160], [s * 112, -120], [s * 134, -70], [s * 118, -20], [s * 144, 30], [s * 122, 78], [s * 140, 128], [s * 96, 170], [s * 58, 140], [s * 52, 20], [s * 62, -60], [s * 54, -190], [s * 14, -214]];
  const kolf = p([[-13, -78], [13, -78], [13, -36], [52, 34], [38, 58], [-38, 58], [-52, 34], [-13, -36]], '#cfe6dc', 6) + f([[-24, -12], [24, -12], [49, 34], [36, 55], [-36, 55], [-49, 34]], '#5fae5c') + f([[10, -12], [24, -12], [49, 34], [36, 55], [8, 55], [24, 30]], '#2f6b3f') + p([[-19, -90], [19, -90], [19, -76], [-19, -76]], '#a5713f', 4) + [0, 1, 2].map((i) => { const u = (bel + i / 3) % 1; return ell(Math.sin(u * 9 + i * 2) * 14, -90 - u * 105, 5 + u * 9, 5 + u * 9, '#8fd68a', 3); }).join('');
  return p([[-40, -10], [40, -10], [60, 110], [190, 150], [250, 360], [-250, 360], [-190, 150], [-60, 110]], SCHIM, 0) + f([[-60, -252], [-30, -276], [30, -276], [60, -252], [90, -190], [84, 120], [-84, 120], [-90, -190]], SCHIM) + line([[-52, -60], [-46, -170], [-22, -214], [0, -226], [22, -214], [46, -170], [52, -60], [28, 2], [-28, 2], [-52, -60]], 4, krans) + [-1, 1].map((s) => f(helft(s), SCHIM) + line([[s * 78, -220], [s * 92, -160], [s * 80, -110], [s * 100, -60], [s * 86, -10], [s * 108, 40], [s * 90, 90]], 5, krans)).join('') +
    p([[-26, 14], [26, 14], [40, 96], [0, 128], [-40, 96]], '#f4ead2', 5) + line([[0, 24], [0, 112]], 4, '#a99d80') + spleet(-25, -92, e) + spleet(25, -92, e) + g(schimArm({ zij: 1, hoek: 62, lang: 200, driekleur: false, vast: g(kolf, { y: 10 }) }), { x: 96, y: 150 });
}
// Blaise Pascal en profil, kijkt naar links: haakneus, lang haar, wit kraagje. kin 0..1: kin omhoog
export function pascalBuste({ kin = 0, ...e } = {}) {
  const kop = f([[30, -262], [-36, -258], [-74, -226], [-86, -176], [-84, -146], [-104, -112], [-128, -82], [-122, -68], [-98, -70], [-104, -54], [-96, -46], [-102, -36], [-92, -26], [-98, -4], [-78, 14], [-34, 10], [-20, 70], [70, 70], [70, -120]], SCHIM);
  const haar = f([[-60, -240], [-34, -270], [34, -278], [88, -244], [112, -176], [116, -90], [132, -30], [126, 40], [104, 84], [52, 92], [10, 70], [-4, 10], [10, -60], [-6, -120], [-16, -190], [-54, -206]], SCHIM) + line([[-40, -246], [22, -254], [66, -226], [86, -170], [90, -90], [106, -24], [98, 40]], 5, krans) + line([[10, -222], [44, -176], [52, -96], [70, -20], [62, 44]], 5, krans);
  return f([[-40, 60], [70, 60], [170, 120], [240, 360], [-230, 360], [-150, 130]], SCHIM) + g(kop + spleet(-58, -136, { ...e, b: 13, h: 16 }) + haar, { r: kin * 9 }) + p([[-52, 66], [96, 78], [128, 150], [30, 142], [-6, 172], [-40, 138], [-104, 134]], '#f4ead2', 6) + f([[40, 74], [94, 80], [124, 146], [32, 138]], '#a99d80');
}
// Silhouetportret in een gouden ovaal, 430 x 530, oorsprong in het midden. id: uniek per beeld. aan 0..1: verlicht
export function camee(id, buste, { naam = '', aan = 1, r = 0, achter = '', bord = 1 } = {}) {
  const ov = (rx, ry) => Array.from({ length: 20 }, (_, i) => [Math.cos((i * Math.PI) / 10) * rx, Math.sin((i * Math.PI) / 10) * ry]);
  const pt = ov(192, 242).map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
  return g(line([[-70, -258], [0, -400], [70, -258]], 7, '#2a1520') + p(ov(220, 270), GOUD, 8) + f(ov(220, 270).filter(([x, y]) => x + y * 0.6 > 20).concat([[60, -90], [-60, 120]]), GOUD_S) + `<clipPath id="cam-${id}"><polygon points="${pt}"/></clipPath><g clip-path="url(#cam-${id})">${rect(-220, -270, 440, 540, '#f2e3bb') + achter + g(buste, { y: 50, s: 0.86 })}${aan < 1 ? rect(-220, -270, 440, 540, '#1c0f1c', 0.86 * (1 - aan)) : ''}</g>` + o(ov(192, 242), 8) +
    (naam && bord > 0 ? g(p([[-168, -40], [168, -40], [188, 0], [168, 40], [-168, 40], [-188, 0]], '#5a2030', 7) + line([[-156, -28], [156, -28]], 4, GOUD) + line([[-156, 28], [156, 28]], 4, GOUD_S) + text(naam, 0, 23, 62, { sw: 8, ls: 4 }), { y: 300, s: bord }) : ''), { r });
}

// ---------- De Academie van buiten: koepel aan de rivier, voetpad op y = 900 ----------
export function decorAcademieBuiten({ t = 0 } = {}) {
  const st = '#cbb48c', st2 = '#8f7358', st3 = '#e6d3a8', dak = '#3f5a72', dakS = '#22344a';
  const wolk = (x, y, s) => g(f([[-150, 0], [-120, -30], [-60, -36], [-30, -62], [50, -60], [80, -30], [140, -26], [170, 0]], '#fbeec8') + f([[-150, 0], [170, 0], [140, 14], [-110, 14]], '#dcb789'), { x: x + t * 9, y, s });
  const huizen = Array.from({ length: 15 }, (_, i) => { const x = -300 + i * 180, h = 150 + ((i * 67) % 90); return f([[x, 760], [x, 760 - h], [x + 30, 720 - h], [x + 140, 720 - h], [x + 172, 760 - h], [x + 172, 760]], '#7d7f95') + [0, 1, 2].map((k) => rect(x + 26 + k * 48, 790 - h, 20, 34, '#5d5f78')).join(''); }).join('');
  const raam = (x, y) => p([[x - 26, y], [x - 26, y - 92], [x, y - 116], [x + 26, y - 92], [x + 26, y]], '#2f4a60', 5) + line([[x, y - 112], [x, y]], 4, st3) + line([[x - 24, y - 56], [x + 24, y - 56]], 4, st3);
  const vleugel = (k) => { const X = (x) => 960 + k * x, v = [[X(250), 520], [X(800), 520], [X(800), 800], [X(250), 800]]; return p([[X(240), 530], [X(270), 440], [X(770), 440], [X(820), 530]], k < 0 ? dak : dakS, 7) + p(v, k < 0 ? st : st2, 7) + p([[X(240), 512], [X(820), 512], [X(820), 540], [X(240), 540]], st3, 5) + [340, 450, 560, 670, 755].map((x) => raam(X(x), 722)).join(''); };
  const zuilen = [-190, -118, 118, 190].map((x) => p([[x - 22, 800], [x - 18, 556], [x + 18, 556], [x + 22, 800]], st3, 5) + f([[x + 4, 558], [x + 17, 558], [x + 20, 798], [x + 4, 798]], st2) + p([[x - 28, 556], [x - 28, 538], [x + 28, 538], [x + 28, 556]], st3, 4)).join('');
  return rect(-400, -300, 2720, 1700, 'url(#vDag)') + zon(300, 260, 80, '#fff3cf', '#ffe9b0', t * 1.5) + wolk(620, 170, 0.9) + wolk(1500, 120, 1.1) + wolk(1230, 330, 0.7) + huizen + vleugel(-1) + vleugel(1) +
    // koepel op een trommel
    g(p([[-190, 440], [-190, 330], [190, 330], [190, 440]], st, 7) + f([[50, 333], [187, 333], [187, 437], [50, 437]], st2) + [-130, -65, 0, 65, 130].map((x) => p([[x - 16, 432], [x - 16, 366], [x, 350], [x + 16, 366], [x + 16, 432]], '#2f4a60', 4)).join('') + p([[-206, 336], [-206, 314], [206, 314], [206, 336]], st3, 5) + p([[-186, 314], [-178, 240], [-130, 160], [-60, 112], [60, 112], [130, 160], [178, 240], [186, 314]], dak, 8) + f([[40, 114], [60, 112], [130, 160], [178, 240], [184, 310], [80, 310], [86, 220]], dakS) + [-1, 1].map((s) => line([[s * 30, 114], [s * 62, 200], [s * 68, 312]], 7, GOUD)).join('') +
      p([[-40, 112], [-34, 60], [34, 60], [40, 112]], st3, 5) + p([[-44, 62], [0, 6], [44, 62]], GOUD, 5) + line([[0, 6], [0, -40]], 6) + ell(0, -40, 8, 8, GOUD, 4), { x: 960 }) +
    // portaal
    p([[710, 800], [710, 530], [1210, 530], [1210, 800]], st, 7) + f([[1050, 533], [1207, 533], [1207, 797], [1050, 797]], st2) + p([[896, 800], [896, 640], [928, 604], [992, 604], [1024, 640], [1024, 800]], '#241320', 6) + p([[904, 800], [904, 644], [956, 610], [956, 800]], '#6b4228', 5) + g(zuilen, { x: 960 }) +
    p([[690, 540], [690, 488], [1230, 488], [1230, 540]], st3, 6) + p([[680, 490], [960, 392], [1240, 490]], st, 7) + f([[960, 400], [1226, 488], [960, 488]], st2) + g(p([[0, -34], [30, 0], [0, 34], [-30, 0]], GOUD, 5), { x: 960, y: 452, s: 0.8 }) + text('ACADEMY OF SCIENCES', 960, 531, 40, { sw: 7, ls: 4 }) +
    [0, 1, 2, 3].map((i) => p([[680 - i * 34, 800 + i * 20], [1240 + i * 34, 800 + i * 20], [1240 + i * 34, 822 + i * 20], [680 - i * 34, 822 + i * 20]], i % 2 ? st : st3, 5)).join('') +
    f([[-400, 880], [2320, 880], [2320, 1400], [-400, 1400]], '#6d5a52') + rect(-400, 880, 2720, 20, '#a58a6c') + line([[-400, 880], [2320, 880]], 7) + rect(-400, 924, 2720, 480, '#3b3040') + line([[-400, 924], [2320, 924]], 6);
}
