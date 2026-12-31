// Personages voor de video over de spoorwegoorlog van 1869. Alles is eigen ontwerp.
// Silhouetten: Ramsey = lange rechte pilaar; Fisk = ton met epauletten; Gould = klein met een baard als een schep; Van Valkenburg = vierkant blok met schoppen van handen.
import { p, f, o, line, ell, g, lerp, clamp, silhouet, INK } from './teken.mjs';
export { aanTafel } from './spoor-figuur.mjs';
import { mens, arm, hand, ledemaat, ogen, brauwen, mondje, open as openRand, GREEP, STAP } from './spoor-figuur.mjs';
import { K, papierrol, veelhoek, pindas, aandeel } from './spoor-voorwerpen.mjs';
export { STAP };

// ---------- Hoeden: oorsprong is de kin, w is de halve hoofdbreedte, y de hoogte van de hoedrand ----------
const HOED = {
  bol: (w, y, [c, cs, b]) => p([[-w - 4, y], [-w - 6, y - 44], [-w * 0.6, y - 84], [w * 0.6, y - 84], [w + 6, y - 44], [w + 4, y]], c) + f([[w * 0.3, y - 82], [w * 0.58, y - 82], [w + 3, y - 44], [w + 1, y - 3], [w * 0.4, y - 3]], cs) + p([[-w - 5, y - 22], [w + 5, y - 22], [w + 5, y], [-w - 5, y]], b, 4) + p([[-w - 34, y - 14], [-w - 6, y - 2], [w + 6, y - 2], [w + 34, y - 14], [w + 16, y + 14], [-w - 16, y + 14]], c) + f([[w * 0.35, y + 1], [w + 6, y + 1], [w + 28, y - 9], [w + 14, y + 11], [w * 0.4, y + 11]], cs),
  hoog: (w, y, [c, cs, b]) => p([[-w - 2, y], [-w - 12, y - 168], [w + 12, y - 168], [w + 2, y]], c) + f([[w * 0.3, y - 165], [w + 9, y - 165], [w, y - 3], [w * 0.4, y - 3]], cs) + p([[-w - 4, y - 36], [w + 4, y - 36], [w + 3, y], [-w - 3, y]], b, 4) + p([[-w - 40, y - 12], [-w - 4, y - 3], [w + 4, y - 3], [w + 40, y - 12], [w + 22, y + 14], [-w - 22, y + 14]], c) + f([[w * 0.35, y], [w + 4, y], [w + 34, y - 8], [w + 20, y + 11], [w * 0.4, y + 11]], cs),
  stro: (w, y, [c, cs, b]) => p([[-w + 2, y], [-w - 1, y - 62], [w + 1, y - 62], [w - 2, y]], c) + f([[w * 0.35, y - 59], [w - 1, y - 59], [w - 4, y - 3], [w * 0.4, y - 3]], cs) + p([[-w, y - 30], [w, y - 30], [w - 1, y - 2], [-w + 1, y - 2]], b, 4) + p([[-w - 46, y - 8], [w + 46, y - 8], [w + 34, y + 12], [-w - 34, y + 12]], c) + f([[w * 0.35, y - 5], [w + 40, y - 5], [w + 32, y + 9], [w * 0.4, y + 9]], cs) + [y - 50, y - 40].map((q) => line([[-w + 6, q], [w * 0.2, q]], 2.5, cs)).join(''),
  pet: (w, y, [c, cs, b]) => p([[-w - 8, y - 6], [-w - 26, y - 54], [-w * 0.5, y - 82], [w * 0.6, y - 82], [w + 26, y - 54], [w + 8, y - 6]], c) + f([[w * 0.4, y - 79], [w * 0.58, y - 79], [w + 21, y - 53], [w + 5, y - 9], [w * 0.5, y - 9]], cs) + p([[-w - 6, y - 30], [w + 6, y - 30], [w + 5, y - 2], [-w - 5, y - 2]], b, 4) + p([[-w - 2, y - 4], [w + 2, y - 4], [w - 6, y + 20], [-w + 6, y + 20]], '#14111c', 5) + p([[-14, y - 28], [0, y - 38], [14, y - 28], [8, y - 8], [-8, y - 8]], K.goud, 3),
  slap: (w, y, [c, cs, b]) => p([[-w + 2, y], [-w + 10, y - 66], [-w * 0.4, y - 82], [0, y - 66], [w * 0.4, y - 82], [w - 10, y - 66], [w - 2, y]], c) + f([[w * 0.25, y - 70], [w * 0.4, y - 79], [w - 13, y - 64], [w - 5, y - 3], [w * 0.4, y - 3]], cs) + p([[-w, y - 24], [w, y - 24], [w, y - 2], [-w, y - 2]], b, 4) + p([[-w - 56, y + 14], [-w - 10, y - 8], [w + 10, y - 8], [w + 56, y + 14], [w + 10, y + 12], [0, y + 18], [-w - 10, y + 12]], c) + f([[w * 0.35, y - 5], [w + 10, y - 5], [w + 46, y + 11], [w + 8, y + 9], [w * 0.4, y + 13]], cs),
  kap: (w, y, [c, cs, b]) => p([[-w - 16, y + 118], [-w - 26, y + 20], [-w * 0.8, y - 58], [w * 0.8, y - 58], [w + 26, y + 20], [w + 16, y + 118], [w - 2, y + 96], [w - 4, y + 12], [w * 0.5, y - 14], [-w * 0.5, y - 14], [-w + 4, y + 12], [-w + 2, y + 96]], c) + f([[w * 0.45, y - 55], [w * 0.78, y - 55], [w + 22, y + 20], [w + 13, y + 110], [w + 1, y + 92], [w - 1, y + 10], [w * 0.55, y - 17]], cs) + line([[-w * 0.6, y - 34], [w * 0.6, y - 34]], 6, b),
};
const HOEDKLEUR = { bol: ['#3a3444', '#1a1622', '#7a2f35'], hoog: ['#2f2b3c', '#14111c', '#7a2f35'], stro: ['#ecc865', '#a87a2c', K.rood], pet: ['#33496b', '#18243c', '#22304c'], slap: ['#7a5a38', '#43301f', '#33241a'], kap: ['#d9cdb2', '#9a8c70', K.rood] };

// ---------- Joseph Ramsey ----------
const RA = { jas: '#2f6148', jasS: '#14322a', rev: '#3f7a5b', huid: ['#e2ae8a', '#a0654b'], haar: ['#3a2a26', '#1c1314'], grijs: ['#b9b6b4', '#76737a'] };
const kleurmix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), clamp(k))).toString(16).padStart(2, '0')).join('');
// grijs 0..1: 0 = alleen grijze slapen, 1 = helemaal grijs. trek 0..1: die ene opgetrokken wenkbrauw
export function ramseyHoofd({ draai = 0, grijs = 0, trek = 0, mond = 0, open = 0, bril = true, ...e } = {}) {
  const q = draai * 15, [v, vs] = RA.huid, h = kleurmix(RA.haar[0], RA.grijs[0], grijs), hs = kleurmix(RA.haar[1], RA.grijs[1], grijs), j = open * 7;
  const face = [[-60, -196], [60, -196], [64, -110], [60 + q * 0.2, -40 + j], [34 + q * 0.5, 4 + j], [-34 + q * 0.5, 4 + j], [-60 + q * 0.2, -40 + j], [-64, -110]];
  const oor = (s) => p([[s * 61 - q * 0.6, -128], [s * 82 - q * 0.8, -134], [s * 78 - q * 0.8, -90], [s * 60 - q * 0.6, -78]], s < 0 ? v : vs, 5);
  const E = { brow: 0.1, ...e, liftR: (e.liftR ?? 0) + trek * 1.7 };
  return oor(-1) + oor(1) + f(face, v) + f([[20 + q, -196], [60, -196], [64, -110], [60 + q * 0.2, -40 + j], [34 + q * 0.5, 4 + j], [6 + q, 4 + j], [32 + q, -44], [34 + q, -108]], vs) +
    // grijze slapen en korte bakkebaarden
    [-1, 1].map((s) => p([[s * 63, -186], [s * 42, -176], [s * 48, -140], [s * 46, -84], [s * 60, -62], [s * 65, -110]], s < 0 ? RA.grijs[0] : RA.grijs[1], 4)).join('') +
    g(ogen(28, -112, 17, 17, E, { huid: vs, schuin: 1, sw: 6 }) + brauwen(29, -140, 19, 11, kleurmix('#2a1d1a', '#8f8c8c', grijs), E, kleurmix('#150d0d', '#5f5c62', grijs)) +
      f([[2, -112], [13, -104], [22 + q * 0.4, -58], [2, -50]], vs) + line([[4, -98], [-6, -60], [0, -50], [18 + q * 0.3, -50], [23 + q * 0.4, -58]], 5) +
      (bril ? [-1, 1].map((s) => `<polygon points="${[[-21, -14], [21, -14], [23, 0], [16, 15], [-16, 15], [-23, 0]].map(([x, y]) => `${s * 28 + x},${-109 + y}`).join(' ')}" fill="#dff1f2" fill-opacity="0.16" stroke="#d9b25a" stroke-width="4.5" stroke-linejoin="round"/>`).join('') + line([[-7, -112], [0, -116], [7, -112]], 4.5, '#d9b25a') + line([[-51, -110], [-62 - q * 0.6, -114]], 4, '#d9b25a') + line([[51, -110], [62 - q * 0.6, -114]], 4, '#d9b25a') : '') +
      mondje(1, -24 + j * 0.4, 20, { mond, open }) + line([[-12, -8 + j], [12, -8 + j]], 3.5, vs), { x: q }) + o(face, 6) +
    // strakke scheiding
    p([[-66, -150], [-70, -204], [-52, -232], [-20, -240], [44, -234], [68, -206], [66, -150], [56, -176], [30, -184], [-26, -200], [-42, -180], [-56, -172]], h) + f([[40, -232], [66, -205], [63, -156], [55, -179], [30, -187], [6, -192], [20, -214]], hs) + line([[-28, -234], [-26, -202]], 4) + f([[-14, -230], [26, -226], [10, -214], [-12, -216]], kleurmix('#6a4a40', '#e6e4e0', grijs));
}
const ramseyLijf = (d) => {
  const q = d * 15, t = [[-40, -386], [40, -386], [104, -364], [114, -318], [100, -120], [98, 14], [-98, 14], [-100, -120], [-114, -318], [-104, -364]];
  return f(t, RA.jas) + f([[34 + q, -386], [40, -386], [104, -364], [114, -318], [100, -120], [98, 14], [34 + q, 14]], RA.jasS) +
    p([[-26 + q, -366], [28 + q, -366], [36 + q, -160], [26 + q, 14], [-24 + q, 14], [-34 + q, -160]], '#c7a35a', 5) + f([[8 + q, -366], [28 + q, -366], [36 + q, -160], [26 + q, 12], [8 + q, 12]], '#80622c') + [-196, -146, -96, -46].map((y) => ell(q + 1, y, 6, 6, '#f1e3bd', 3)).join('') +
    p([[-26, -424], [26, -424], [30, -372], [q, -340], [-30, -372]], RA.huid[1], 5) + p([[-34, -412], [-6 + q, -388], [-4 + q, -352], [-38, -372]], '#f1e8d2', 5) + p([[34, -412], [8 + q, -388], [6 + q, -352], [38, -372]], '#b9ad92', 5) +
    p([[-14 + q, -382], [16 + q, -382], [20 + q, -352], [30 + q, -290], [2 + q, -268], [-26 + q, -290], [-18 + q, -352]], '#251f30', 5) +
    p([[-42, -384], [-30, -382], [-18 + q, -190], [-72, -304], [-54, -316]], RA.rev, 5) + p([[42, -384], [32, -382], [22 + q, -190], [74, -304], [56, -316]], '#1f4a38', 5) + openRand(t, 5) + line([[-18 + q, -190], [-26 + q, 12]], 5) + line([[22 + q, -190], [28 + q, 12]], 5) +
    line([[4 + q, -120], [22 + q, -104], [40 + q, -128]], 4, K.goud);
};
const ramseyPand = (d, zw, y) => { const z = zw * 20, v = [[-94, y - 6], [94, y - 6], [118 + z, y + 226], [26 + z, y + 232], [6, y + 70], [-6, y + 70], [-26 + z, y + 232], [-118 + z, y + 226]]; return f(v, RA.jas) + f([[34, y - 6], [94, y - 6], [118 + z, y + 226], [26 + z, y + 232], [6, y + 70]], RA.jasS) + o(v) + f([[-91, y - 12], [34, y - 12], [34, y + 5], [-91, y + 5]], RA.jas) + f([[34, y - 12], [91, y - 12], [91, y + 5], [34, y + 5]], RA.jasS); };
const RAMSEY = { H: 520, T: 380, SW: 112, aw: 27, l1: 172, l2: 132, pw: 17, hs: 0.95, hx: 36, bw: 29, nek: 32, broek: ['#6b6f7c', '#3a3d4b'], schoen: ['#2b2430', '#15111a'], mouw: [RA.jas, RA.jasS], mouwR: ['#255040', '#102a23'], huid: RA.huid, manchet: ['#f1e8d2', '#a3987e'], ml: 14, lijf: ramseyLijf, pand: ramseyPand, kop: ramseyHoofd };
// Hoogte 1170. rol: de rol papier onder de arm (links in beeld). Met rol en zonder eigen l houdt hij hem vast
export function ramsey({ rol = true, ...P } = {}) {
  if (!rol) return mens(RAMSEY, P);
  const zit = P.houding === 'zit' || P.houding === 'zijzit', hipY = -(zit ? (P.zitH ?? 343) + 30 : 520) - (P.adem ?? 0) * 3;
  return mens(RAMSEY, { l: [-70, hipY - 92], handL: 'greep', buigL: 1, ...P, tussen: g(papierrol(), { x: -124, y: hipY - 158, r: -64 + (P.rolR ?? 0) }) + (P.tussen ?? '') });
}

// ---------- Jim Fisk ----------
const FI = { jas: '#2c63d6', jasS: '#16357f', huid: ['#efb594', '#b56a54'], haar: ['#b5642a', '#6d3413'] };
// De krulsnor beweegt mee: blij 0..1 (standaard 0.6)
export function fiskHoofd({ draai = 0, mond = 1, open = 0, blij = 0.6, steek = false, ...e } = {}) {
  const q = draai * 18, [v, vs] = FI.huid, [h, hs] = FI.haar, j = open * 10;
  const face = [[-70, -186], [70, -186], [86, -118], [98, -56], [72 + q * 0.3, 2 + j], [30 + q * 0.4, 20 + j], [-30 + q * 0.4, 20 + j], [-72 + q * 0.3, 2 + j], [-98, -56], [-86, -118]];
  const oor = (s) => p([[s * 84 - q * 0.6, -122], [s * 106 - q * 0.8, -128], [s * 104 - q * 0.8, -84], [s * 92 - q * 0.6, -74]], s < 0 ? v : vs, 5);
  const sn = -blij * 14, k = (s) => [[0, -46], [s * 24, -58], [s * 58, -50], [s * 92, -44 + sn * 0.5], [s * 118, -58 + sn], [s * 124, -84 + sn], [s * 110, -94 + sn], [s * 104, -78 + sn], [s * 94, -82 + sn], [s * 100, -108 + sn], [s * 126, -112 + sn], [s * 146, -86 + sn], [s * 136, -44 + sn], [s * 104, -22 + sn * 0.6], [s * 58, -24], [s * 20, -28], [0, -36]];
  return oor(-1) + oor(1) + f(face, v) + f([[34 + q, -186], [70, -186], [86, -118], [98, -56], [72 + q * 0.3, 2 + j], [30 + q * 0.4, 20 + j], [8 + q, 20 + j], [50 + q, -14], [48 + q, -110]], vs) + f([[-70, -186], [70, -186], [76, -162], [-76, -158]], vs, 0.7) +
    g(f([[-78, -74], [-52, -84], [-34, -66], [-50, -48], [-76, -52]], '#e08066', 0.75) + f([[52, -80], [74, -72], [72, -52], [50, -50]], '#93463a', 0.8) +
      ogen(34, -116, 19, 19, { knijp: blij * 0.25, ...e }, { huid: vs, schuin: 0 }) + brauwen(35, -146, 22, 12, h, { brow: -0.3, ...e }, hs) + f([[2, -112], [18, -96], [26, -70], [0, -56]], vs) + line([[-18, -70], [-8, -58], [10, -56], [26, -70]], 5) +
      // lach onder de snor
      (open > 0.15 ? p([[-36, -20], [36, -20], [24, 0 + open * 12], [-24, 0 + open * 12]], '#2a0c10', 4) + f([[-31, -18], [31, -18], [28, -11], [-28, -11]], '#f6efdf') : p([[-34, -20], [34, -20], [18, -6 + mond * 4], [-18, -6 + mond * 4]], '#f6efdf', 4)) + line([[-22, 10 + j], [22, 10 + j]], 4, vs) +
      p([...k(1), ...k(-1).reverse()], h, 5) + f([[6, -40], [24, -52], [58, -44], [92, -38 + sn * 0.5], [118, -50 + sn], [134, -70 + sn], [132, -46 + sn], [103, -25 + sn * 0.6], [58, -27], [22, -31]], hs) + f([[-10, -46], [-26, -54], [-60, -45], [-92, -39 + sn * 0.5], [-60, -38], [-26, -44]], '#d98a48'), { x: q }) + o(face, 6) +
    (steek ? [-1, 1].map((s) => f([[s * 86, -122], [s * 88, -170], [s * 64, -190], [s * 60, -168], [s * 74, -140]], s < 0 ? h : hs) + line([[s * 86, -122], [s * 89, -172]], 5) + line([[s * 86, -122], [s * 74, -140], [s * 60, -168]], 4)).join('') + g(p([[-176, -146], [-132, -214], [-52, -262], [0, -292], [52, -262], [132, -214], [176, -146], [96, -186], [0, -202], [-96, -186]], '#22305e', 7) + f([[40, -256], [52, -258], [130, -211], [166, -156], [96, -190], [20, -201]], '#101836') + line([[-168, -152], [-94, -192], [0, -208], [94, -192], [168, -152]], 9, K.goud) + p([[-26, -284], [0, -296], [26, -284], [18, -214], [0, -204], [-18, -214]], K.goud, 5) + f([[0, -292], [22, -282], [15, -216], [0, -208]], K.goudS) + p(veelhoek(0, -258, 13, 8), K.rood, 4), { y: 34, s: 1 })
      : p([[-84, -122], [-86, -170], [-66, -208], [-30, -224], [-4, -210], [4, -210], [30, -224], [66, -208], [86, -170], [84, -122], [70, -150], [56, -176], [4, -194], [-4, -194], [-56, -176], [-70, -150]], h) + f([[30, -221], [64, -206], [83, -169], [82, -132], [71, -153], [58, -179], [20, -191]], hs) + f([[-60, -196], [-32, -212], [-12, -202], [-40, -190]], '#d98a48'));
}
const fiskLijf = (d, P) => {
  const q = d * 30, w = 1, t = [[-62, -400], [62, -400], [150, -380], [214, -300], [256, -190], [258, -96], [220, 14], [142, 66], [-142, 66], [-220, 14], [-258, -96], [-256, -190], [-214, -300], [-150, -380]];
  const knopen = [[-62, -318], [-78, -248], [-84, -174], [-78, -100]];
  return f(t, FI.jas) + f([[62, -400], [150, -380], [214, -300], [256, -190], [258, -96], [220, 14], [142, 66], [50 + q, 66], [104 + q, -20], [116 + q, -160], [88 + q, -300], [40 + q, -400]], FI.jasS) +
    line([[q - 4, -352], [q + 6, -200], [q, -34]], 5) + line([[-44 + q, -350], [-104 + q, -290], [-112 + q, -160], [-90 + q, -36]], 5, FI.jasS) +
    knopen.map(([x, y], i) => ell(x + q * 0.8, y, 11, 11, K.goud, 4) + ell(-x + q * 0.8, y, 11, 11, K.goudS, 4) + line([[x + 14 + q * 0.8, y], [-x - 14 + q * 0.8, y]], 5, i % 2 ? K.goudS : K.goud)).join('') +
    // medailles
    [0, 1, 2].map((i) => g(p([[-11, 0], [11, 0], [8, 30], [-8, 30]], [K.rood, '#f1e8d2', '#3f7a56'][i], 3.5) + p(veelhoek(0, 42, 15, 8), K.goud, 4), { x: 104 + (i % 2) * 34 + q * 0.4, y: -318 + i * 32 - (i % 2) * 28, r: 6 })).join('') +
    // riem met grote gesp
    f([[-243, -36], [-220, 14], [-214, 22], [214, 22], [220, 14], [243, -36], [120, -14], [-120, -14]], '#f1e8d2') + f([[70 + q, -18], [120, -14], [243, -36], [220, 14], [214, 22], [90 + q, 22]], '#a89f8a') + line([[-243, -36], [-120, -14], [120, -14], [243, -36]], 5) + line([[-214, 22], [214, 22]], 5) + p([[-36 + q, -26], [36 + q, -26], [40 + q, 30], [-40 + q, 30]], K.goud, 6) + f([[6 + q, -23], [33 + q, -23], [36 + q, 27], [6 + q, 27]], K.goudS) + o(t, 7) +
    // hoge gouden kraag
    p([[-46, -436], [46, -436], [54, -398], [-54, -398]], FI.huid[1], 5) + p([[-70, -430], [-14 + q * 0.5, -390], [-6 + q * 0.5, -350], [-60, -380]], K.goud, 5) + p([[70, -430], [18 + q * 0.5, -390], [6 + q * 0.5, -350], [60, -380]], K.goudS, 5);
};
const epaulet = (zij, s = 1) => { const c = zij < 0 ? K.goud : K.goudS, x = zij; return g(Array.from({ length: 8 }, (_, i) => p([[x * (-34 + i * 15) - 6, 0], [x * (-34 + i * 15) + 8, 0], [x * (-34 + i * 15) + 7 + x * 3, 50 + (i % 2) * 6 - Math.abs(i - 4) * 2], [x * (-34 + i * 15) - 5 + x * 3, 50 + (i % 2) * 6 - Math.abs(i - 4) * 2]], i % 2 ? K.goudS : K.goud, 3.5)).join('') + p([[x * -64, -30], [x * -30, -44], [x * 44, -34], [x * 86, -8], [x * 88, 10], [x * -46, 12]], c, 6) + f([[x * -40, -30], [x * 38, -22], [x * 66, -4], [x * -34, -8]], zij < 0 ? '#ffd97a' : '#b57f2c'), { y: -26, s }); };
const FISK = { H: 226, T: 392, SW: 206, aw: 46, l1: 158, l2: 122, pw: 26, hs: 1.22, hx: 72, bw: 46, nek: 34, sz: 22, broek: ['#f1e8d2', '#a89f8a'], schoen: ['#2b2430', '#15111a'], mouw: [FI.jas, FI.jasS], mouwR: ['#2350b0', '#122a68'], huid: ['#f6efe0', '#b9b0a0'], manchet: [K.goud, K.goudS], ml: 26, epaulet: (z) => epaulet(z), lijf: fiskLijf, kop: fiskHoofd };
// Hoogte 850 (met steek 910), breedte 520. steek: admiraalshoed. handschoenen: false = blote handen
export function fisk({ steek = false, handschoenen = true, ...P } = {}) {
  return mens({ ...FISK, ...(handschoenen ? {} : { huid: FI.huid }), kop: (k) => fiskHoofd({ steek, ...k }) }, P);
}

// ---------- Jay Gould ----------
const GO = { jas: '#34324a', jasS: '#15141f', huid: ['#d9b095', '#8f6250'], baard: ['#2a2230', '#110d16'] };
export function gouldHoofd({ draai = 0, mond = 0, ...e } = {}) {
  const q = draai * 14, [v, vs] = GO.huid, [b, bs] = GO.baard;
  const face = [[-54, -178], [-34, -204], [34, -204], [54, -178], [58, -100], [44, -30], [-44, -30], [-58, -100]];
  const baard = [[-60, -122], [-50, -92], [-30 + q, -74], [q, -80], [30 + q, -74], [50, -92], [60, -122], [70, -44], [58 + q * 0.4, 40], [26 + q * 0.6, 84], [-26 + q * 0.6, 84], [-58 + q * 0.4, 40], [-70, -44]];
  return [-1, 1].map((s) => p([[s * 56 - q * 0.6, -130], [s * 76 - q * 0.8, -136], [s * 72 - q * 0.8, -96], [s * 57 - q * 0.6, -86]], s < 0 ? v : vs, 5)).join('') + f(face, v) + f([[16 + q, -204], [34, -204], [54, -178], [58, -100], [50, -60], [20 + q, -60], [28 + q, -110]], vs) + o(face, 6) +
    // haar: hoog voorhoofd met inhammen
    p([[-60, -112], [-68, -160], [-54, -200], [-26, -218], [26, -218], [54, -200], [68, -160], [60, -112], [50, -150], [44, -176], [20, -188], [0, -178], [-20, -188], [-44, -176], [-50, -150]], b, 5) + f([[22, -215], [52, -198], [65, -160], [60, -124], [52, -152], [46, -179], [18, -191]], bs) +
    p(baard, b, 6) + f([[24 + q, -76], [30 + q, -74], [50, -92], [58, -112], [67, -44], [56 + q * 0.4, 38], [25 + q * 0.6, 81], [2 + q * 0.6, 81], [32 + q, 10]], bs) + line([[-30 + q * 0.6, 10], [-18 + q * 0.6, 56]], 4, '#4d4058') + line([[-46, -40], [-38 + q * 0.4, 14]], 4, '#4d4058') +
    g(f([[-46, -106], [-12, -106], [-16, -88], [-42, -88]], vs, 0.85) + f([[46, -106], [14, -106], [18, -88], [42, -88]], '#6b4238', 0.85) + ogen(28, -114, 16, 14, { lid: 0.25, ...e }, { huid: vs, schuin: 4, sw: 6 }) + brauwen(28, -138, 19, 13, b, { brow: 0.7, ...e }, bs) +
      f([[2, -112], [13, -104], [20, -78], [2, -72]], vs) + line([[4, -100], [-5, -78], [2, -72], [20, -78]], 4.5) + line([[-16, -50 - mond * 3], [0, -48 + mond * 2], [16, -50 - mond * 3]], 5, '#8f6250'), { x: q });
}
const gouldLijf = (d) => { const q = d * 12, t = [[-34, -272], [34, -272], [76, -248], [84, -206], [70, -80], [78, 12], [-78, 12], [-70, -80], [-84, -206], [-76, -248]]; return f(t, GO.jas) + f([[14 + q, -272], [34, -272], [76, -248], [84, -206], [70, -80], [78, 12], [24 + q, 12]], GO.jasS) + p([[-24, -302], [24, -302], [28, -258], [q, -224], [-28, -258]], '#f1e8d2', 5) + f([[4 + q, -300], [22, -300], [25, -258], [4 + q, -232]], '#a89f8a') + p([[-30, -272], [-12 + q, -150], [-52, -216]], '#46435f', 5) + p([[30, -272], [14 + q, -150], [54, -216]], '#232133', 5) + openRand(t, 5) + line([[q, -150], [q + 2, 10]], 5) + [-120, -76, -32].map((y) => ell(q - 14, y, 5.5, 5.5, '#77748f', 3)).join(''); };
const gouldPand = (d, zw, y) => { const z = zw * 14, v = [[-75, y - 4], [75, y - 4], [92 + z, y + 128], [16 + z, y + 132], [2, y + 40], [-2, y + 40], [-16 + z, y + 132], [-92 + z, y + 128]]; return f(v, GO.jas) + f([[24, y - 4], [75, y - 4], [92 + z, y + 128], [16 + z, y + 132], [2, y + 40]], GO.jasS) + o(v) + f([[-72, y - 10], [24, y - 10], [24, y + 5], [-72, y + 5]], GO.jas) + f([[24, y - 10], [72, y - 10], [72, y + 5], [24, y + 5]], GO.jasS); };
const GOULD = { H: 320, T: 262, SW: 84, aw: 23, l1: 122, l2: 94, pw: 14, hs: 0.8, hx: 28, bw: 23, nek: 34, ks: 0.98, broek: ['#2c2a3c', '#14131d'], schoen: ['#221d29', '#0f0c13'], mouw: [GO.jas, GO.jasS], mouwR: ['#28263a', '#12111a'], huid: GO.huid, manchet: ['#f1e8d2', '#a89f8a'], ml: 10, lijf: gouldLijf, pand: gouldPand, kop: gouldHoofd };
// Hoogte 830
export const gould = (P = {}) => mens(GOULD, P);

// ---------- Van Valkenburg ----------
const VA = { hemd: '#e6d8b6', hemdS: '#9c8a64', vest: '#4d5f73', vestS: '#252f3f', huid: ['#c98d66', '#84503a'] };
export function valkenburgHoofd({ draai = 0, mond = -0.3, open = 0, pet = true, ...e } = {}) {
  const q = draai * 16, [v, vs] = VA.huid, j = open * 8;
  const face = [[-78, -178], [78, -178], [84, -100], [92 + q * 0.2, -40], [80 + q * 0.4, 2 + j], [40 + q * 0.5, 18 + j], [-40 + q * 0.5, 18 + j], [-80 + q * 0.4, 2 + j], [-92 + q * 0.2, -40], [-84, -100]];
  return [-1, 1].map((s) => p([[s * 82 - q * 0.6, -120], [s * 104 - q * 0.8, -126], [s * 100 - q * 0.8, -78], [s * 86 - q * 0.6, -66]], s < 0 ? v : vs, 5)).join('') + f(face, v) + f([[32 + q, -178], [78, -178], [84, -100], [92 + q * 0.2, -40], [80 + q * 0.4, 2 + j], [40 + q * 0.5, 18 + j], [10 + q, 18 + j], [48 + q, -20], [44 + q, -104]], vs) + f([[-78, -178], [78, -178], [82, -132], [-82, -128]], vs, 0.85) +
    f([[-90, -58], [-60 + q, -46], [-26 + q, -52], [28 + q, -52], [60 + q, -46], [90, -58], [92 + q * 0.2, -40], [80 + q * 0.4, 2 + j], [40 + q * 0.5, 18 + j], [-40 + q * 0.5, 18 + j], [-80 + q * 0.4, 2 + j], [-92 + q * 0.2, -40]], '#5b3a30', 0.5) +
    g(ogen(36, -106, 20, 15, { ...e }, { huid: vs, schuin: 3 }) + brauwen(37, -130, 26, 15, '#33221c', { brow: 0.5, ...e }, '#1a100e') + f([[2, -106], [20, -96], [32, -58], [0, -46]], vs) + line([[-22, -58], [-12, -46], [16, -46], [32, -58]], 5.5) + mondje(2, -22 + j * 0.3, 28, { mond, open }) + line([[-14, 0 + j], [18, 0 + j]], 4, '#43261f'), { x: q }) + o(face, 7) +
    [-1, 1].map((s) => f([[s * 79, -176], [s * 64, -170], [s * 68, -112], [s * 82, -96]], '#33221c')).join('') + (pet ? HOED.pet(82, -154, ['#2c3d5e', '#141d33', '#1b2742']) : p([[-84, -120], [-86, -186], [-50, -214], [50, -214], [86, -186], [84, -120], [70, -164], [-70, -164]], '#33221c'));
}
const valkLijf = (d) => {
  const q = d * 20, t = [[-60, -388], [60, -388], [168, -364], [186, -300], [122, -90], [112, 14], [-112, 14], [-122, -90], [-186, -300], [-168, -364]];
  return f(t, VA.hemd) + f([[60, -388], [168, -364], [186, -300], [122, -90], [112, 14], [60, 14]], VA.hemdS) + p([[-52, -388], [-122, -366], [-134, -230], [-108, -80], [-106, 14], [-8 + q, 14], [-8 + q, -210]], VA.vest, 5) + p([[52, -388], [122, -366], [134, -230], [108, -80], [106, 14], [-8 + q, 14], [-8 + q, -210]], VA.vestS, 5) + f([[-100, -360], [-74, -370], [-60, 11], [-100, 11], [-104, -80], [-126, -230]], '#677d95') + [-170, -118, -66, -14].map((y) => ell(q - 24, y, 7, 7, '#c7cdd6', 3)).join('') +
    p([[-48, -416], [48, -416], [58, -376], [q, -330], [-58, -376]], VA.huid[1], 5) + p([[-64, -392], [-42, -402], [-2 + q, -330], [-34 + q, -300], [-60, -350]], VA.hemd, 5) + p([[64, -392], [42, -402], [2 + q, -330], [30 + q, -300], [60, -350]], VA.hemdS, 5) + o(t, 6) + line([[-8 + q, -200], [-34, -120], [-92, -112]], 5, K.goud);
};
const VALK = { H: 410, T: 384, SW: 186, aw: 46, l1: 156, l2: 112, pw: 36, hs: 1.62, hx: 56, bw: 44, nek: 24, sz: 14, broek: ['#6b5138', '#38281b'], schoen: ['#33261f', '#1a120f'], mouw: [VA.hemd, VA.hemdS], mouwR: ['#bdac84', '#7d6c4a'], onderarm: VA.huid, rol: [VA.hemd, VA.hemdS], huid: VA.huid, lijf: valkLijf, kop: valkenburgHoofd };
// Hoogte 1040
export const valkenburg = ({ pet = true, ...P } = {}) => mens({ ...VALK, kop: (k) => valkenburgHoofd({ pet, ...k }) }, P);

// ---------- Basisfiguur voor bijrollen ----------
const HUIDEN = { licht: ['#e8bb98', '#a87356'], midden: ['#d29a6c', '#8a5237'], donker: ['#8a5a40', '#4d2d20'], rood: ['#e6a07e', '#a35a44'] };
const HAREN = { bruin: ['#5a3a26', '#2f1c12'], zwart: ['#2c2430', '#130f17'], grijs: ['#b9b4ac', '#77727a'], rood: ['#b5642a', '#6d3413'], blond: ['#d9ad5a', '#8f6a2c'] };
// kin: halve kaakbreedte; snor: false, 'borstel', 'hang', 'krul', 'streep', 'bak' (bakkebaarden), 'baard'
export function bijrolHoofd({ draai = 0, mond = 0, open = 0, huid = 'midden', haar = 'bruin', hoed = 'bol', hoedkleur, snor = 'borstel', bril = false, sproeten = false, kin = 40, w = 64, ...e } = {}) {
  const q = draai * 15, [v, vs] = HUIDEN[huid], [h, hs] = HAREN[haar], j = open * 8, kr = HOED[hoed];
  const face = [[-w, -180], [w, -180], [w + 4, -100], [w - 6 + q * 0.2, -34 + j], [kin + q * 0.5, 4 + j], [-kin + q * 0.5, 4 + j], [-w + 6 + q * 0.2, -34 + j], [-w - 4, -100]];
  const S = {
    borstel: () => p([[-34, -34], [-26, -56], [0, -60], [28, -56], [36, -34], [18, -28], [0, -34], [-16, -28]], h, 5) + f([[6, -56], [27, -53], [33, -35], [18, -31], [4, -36]], hs),
    hang: () => p([[0, -58], [34, -54], [50, -30], [48, 4], [36, 4], [32, -24], [0, -36], [-30, -24], [-34, 4], [-46, 4], [-48, -30], [-32, -54]], h, 5) + f([[6, -54], [32, -51], [47, -29], [46, 1], [38, 1], [35, -28], [6, -38]], hs),
    krul: () => p([[0, -56], [30, -52], [56, -40], [70, -62], [80, -50], [66, -24], [36, -24], [0, -36], [-34, -24], [-64, -24], [-78, -50], [-68, -62], [-54, -40], [-28, -52]], h, 5) + f([[6, -52], [30, -48], [56, -36], [70, -56], [76, -49], [64, -27], [38, -27], [6, -38]], hs),
    streep: () => p([[-26, -40], [-6, -50], [8, -50], [28, -40], [6, -42], [-4, -42]], h, 3.5),
    bak: () => [-1, 1].map((s) => p([[s * (w + 3) - q, -140], [s * (w - 16) - q * 0.6, -130], [s * (w - 22), -56], [s * (w - 34), -20], [s * (w - 14), 4], [s * (w + 14) - q * 0.6, -50]], s < 0 ? h : hs, 5)).join(''),
    baard: () => p([[-w - 4 - q, -120], [-w + 12 - q * 0.6, -84], [-30, -58], [0, -62], [30, -58], [w - 12 - q * 0.6, -84], [w + 4 - q, -120], [w + 4 - q * 0.6, -20], [36, 34], [-32, 34], [-w - 2 - q * 0.6, -20]], h, 5) + f([[12, -58], [30, -55], [w - 13, -80], [w - 1, -104], [w, -20], [34, 31], [8, 31], [30, -10]], hs) + p([[-18, -30], [20, -30], [12, -20], [-10, -20]], '#5b2a26', 3.5),
  };
  return [-1, 1].map((s) => p([[s * w - q * 0.6, -122], [s * (w + 21) - q * 0.8, -128], [s * (w + 17) - q * 0.8, -86], [s * w - q * 0.6, -76]], s < 0 ? v : vs, 5)).join('') + f(face, v) + f([[22 + q, -180], [w, -180], [w + 4, -100], [w - 6 + q * 0.2, -34 + j], [kin + q * 0.5, 4 + j], [6 + q, 4 + j], [34 + q, -40], [34 + q, -104]], vs) + (kr ? f([[-w, -180], [w, -180], [w + 2, -136], [-w - 2, -132]], vs, 0.8) : '') + o(face, 6) +
    [-1, 1].map((s) => f([[s * (w + 1), -176], [s * (w - 14), -172], [s * (w - 11), -112], [s * (w + 4), -98]], s < 0 ? h : hs)).join('') +
    g(ogen(29, -108, 17, 18, e, { huid: vs, schuin: 1 }) + brauwen(30, -134, 20, 11, h, { ...e }, hs) + (sproeten ? [[-36, -80], [-26, -72], [-44, -70], [34, -80], [44, -72]].map(([x, y]) => ell(x, y, 3, 3, vs)).join('') : '') +
      (snor === 'baard' ? S.baard() : '') + f([[2, -106], [14, -98], [24, -64], [0, -54]], vs) + line([[-14, -64], [-6, -54], [10, -54], [24, -64]], 5) + (snor === 'baard' ? '' : mondje(1, -18 + j * 0.3, 20, { mond, open })) + (S[snor] && !['baard', 'bak'].includes(snor) ? S[snor]() : '') + (snor === 'bak' ? S.bak() : '') +
      (bril ? [-1, 1].map((s) => `<circle cx="${s * 29}" cy="-105" r="22" fill="#dff1f2" fill-opacity="0.16" stroke="#d9b25a" stroke-width="4.5"/>`).join('') + line([[-7, -106], [7, -106]], 4.5, '#d9b25a') : ''), { x: q }) +
    (kr ? kr(w, -146, hoedkleur ?? HOEDKLEUR[hoed]) : hoed === 'kaal' ? '' : p([[-w - 6, -116], [-w - 10, -178], [-w + 8, -214], [-10, -224], [w - 10, -216], [w + 8, -184], [w + 6, -116], [w - 8, -156], [20, -176], [-30, -166], [-w + 10, -150]], h) + f([[20, -220], [w - 12, -213], [w + 5, -183], [w + 3, -132], [w - 7, -159], [22, -179]], hs));
}
const BOUW = { gewoon: { H: 430, T: 340, SW: 112 }, smal: { H: 450, T: 330, SW: 92, aw: 24 }, breed: { H: 400, T: 370, SW: 160, aw: 40, l1: 162, l2: 124, pw: 24, hs: 1.2, bw: 38, hx: 48 }, dik: { H: 330, T: 360, SW: 150, aw: 34, hx: 54, bw: 38 }, klein: { H: 250, T: 230, SW: 86, aw: 24, l1: 108, l2: 82, pw: 15, hs: 0.8, bw: 24, hx: 28 } };
const KLEUREN = { grijs: ['#7a7f8c', '#454956'], bruin: ['#7a5538', '#41291b'], blauw: ['#3f5878', '#1f2e46'], zwart: ['#3a3747', '#191722'], paars: ['#5f4468', '#30203a'], oker: ['#a87c38', '#5f431d'], roest: ['#96503a', '#52261c'], linnen: ['#c9b78e', '#84744e'], petrol: ['#2f6470', '#15353f'] };
// bouw: gewoon | smal | breed | dik | klein. dracht: 'jas' | 'hemd' (hemdsmouwen met vest) | 'jurk'. sjaal: 'groen' (Ramseys mannen) of 'rood' (Erie)
export function bijrol({ bouw = 'gewoon', jas = 'bruin', vest = 'linnen', broek = 'grijs', dracht = 'jas', sjaal = '', huid = 'midden', haar = 'bruin', hoed = 'bol', hoedkleur, snor = 'borstel', bril = false, sproeten = false, kin, schort = false, ...P } = {}) {
  const B = { aw: 28, l1: 152, l2: 118, pw: 17, hs: 0.95, hx: 34, bw: 29, ...BOUW[bouw] }, w = B.SW, T = B.T, [c, cs] = KLEUREN[jas], [vc, vcs] = KLEUREN[vest], [bc, bcs] = KLEUREN[broek], hv = HUIDEN[huid], jurk = dracht === 'jurk', hemd = dracht === 'hemd', dik = bouw === 'dik' ? 34 : 0;
  const mc = hemd ? ['#e2d5b4', '#97875f'] : [c, cs];
  const lijf = (d) => {
    const q = d * 15, m = jurk ? w * 0.62 : w * 0.8 + dik, t = [[-36, -T], [36, -T], [w - 10, -T + 26], [w, -T + 74], [m, -T * 0.32], [m + 4 - (jurk ? 6 : 0), 12], [-m - 4 + (jurk ? 6 : 0), 12], [-m, -T * 0.32], [-w, -T + 74], [-w + 10, -T + 26]];
    const hals = p([[-28, -T - 34], [28, -T - 34], [34, -T + 8], [q, -T + 44], [-34, -T + 8]], hv[1], 5);
    let s = f(t, mc[0]) + f([[24 + q, -T], [36, -T], [w - 10, -T + 26], [w, -T + 74], [m, -T * 0.32], [m + 4, 12], [28 + q, 12]], mc[1]);
    if (jurk) s += p([[-36, -T - 4], [36, -T - 4], [54, -T + 40], [q, -T + 92], [-54, -T + 40]], '#e6dcc4', 5) + f([[6 + q, -T], [36, -T - 2], [51, -T + 40], [q + 6, -T + 84]], '#a3987e') + hals + o(t) + [-T * 0.56, -T * 0.38, -T * 0.2].map((y) => ell(q, y, 5, 5, '#e6dcc4', 3)).join('');
    else {
      const z = hemd ? m * 0.96 : 34;
      s += p([[-34 + q * (hemd ? 0 : 1), -T + 10], [34 + q * (hemd ? 0 : 1), -T + 10], [z + 8 + q * (hemd ? 0 : 1), -T * 0.3], [z + q * (hemd ? 0 : 1), 12], [-z + q * (hemd ? 0 : 1), 12], [-z - 8 + q * (hemd ? 0 : 1), -T * 0.3]], vc, 5) + f([[8 + q, -T + 12], [32, -T + 12], [z + 5 + q * (hemd ? 0 : 1), -T * 0.3], [z - 3 + q * (hemd ? 0 : 1), 10], [8 + q, 10]], vcs) + [0.56, 0.42, 0.28, 0.14].map((k) => ell(q, -T * k, 5.5, 5.5, INK)).join('') +
        hals + p([[-36, -T - 4], [-24, -T - 12], [q, -T + 40], [-26 + q, -T + 58]], '#efe5cb', 5) + p([[36, -T - 4], [24, -T - 12], [q, -T + 40], [26 + q, -T + 58]], '#aea285', 5) + (hemd ? '' : p([[-42, -T + 2], [-32, -T + 4], [-16 + q, -T * 0.42], [-w * 0.66, -T * 0.76], [-w * 0.48, -T * 0.8]], c, 5) + p([[42, -T + 2], [34, -T + 4], [22 + q, -T * 0.42], [w * 0.68, -T * 0.76], [w * 0.5, -T * 0.8]], cs, 5) + line([[-16 + q, -T * 0.42], [-26 + q, 10]], 5) + line([[22 + q, -T * 0.42], [28 + q, 10]], 5)) +
        (sjaal ? '' : p([[q, -T + 42], [q - 28, -T + 26], [q - 28, -T + 62], [q, -T + 48], [q + 28, -T + 62], [q + 28, -T + 26]], hemd ? '#7a2f35' : '#2a2433', 4)) + (hemd ? o(t) : openRand(t, 5));
    }
    if (sjaal) { const [a, b] = sjaal === 'groen' ? ['#3fa05c', '#1d5c38'] : ['#d43a40', '#7d1a28']; s += p([[-50, -T - 20], [50, -T - 20], [58, -T + 16], [22 + q, -T + 44], [30 + q, -T + 118], [4 + q, -T + 104], [-20 + q, -T + 120], [-20 + q, -T + 44], [-58, -T + 16]], a, 5) + f([[14 + q, -T - 17], [48, -T - 17], [55, -T + 14], [21 + q, -T + 41], [28 + q, -T + 110], [6 + q, -T + 100]], b) + line([[-54, -T + 4], [q, -T + 34], [54, -T + 4]], 4); }
    if (schort) s += p([[-m * 0.7 + q, -T * 0.5], [m * 0.7 + q, -T * 0.5], [m * 0.94, 12], [-m * 0.94, 12]], '#e6dcc4', 5) + f([[20 + q, -T * 0.5 + 3], [m * 0.66 + q, -T * 0.5 + 3], [m * 0.88, 10], [26 + q, 10]], '#a3987e');
    return s;
  };
  const m = w * 0.8 + dik, pand = jurk || hemd ? undefined : (d, zw, y) => { const z = zw * 16, L = B.H * 0.36, v = [[-m, y - 4], [m, y - 4], [m + 16 + z, y + L], [18 + z, y + L + 5], [3, y + L * 0.36], [-3, y + L * 0.36], [-18 + z, y + L + 5], [-m - 16 + z, y + L]]; return f(v, c) + f([[28, y - 4], [m, y - 4], [m + 16 + z, y + L], [18 + z, y + L + 5], [3, y + L * 0.36]], cs) + o(v) + f([[-m + 2, y - 10], [28, y - 10], [28, y + 5], [-m + 2, y + 5]], c) + f([[28, y - 10], [m - 2, y - 10], [m - 2, y + 5], [28, y + 5]], cs); };
  const rok = (S, Q, y) => { const a = w * 0.6, z = Q.houding === 'loop' ? Math.sin((Q.fase ?? 0) * Math.PI * 2) * 16 : 0, v = [[-a, y - 10], [a, y - 10], [a + 74 + z, -96], [a + 82 + z, -8], [-a - 82 + z, -8], [-a - 74 + z, -96]]; return p([[-46, -14], [-8, -14], [-8, 0], [-58, 0]], '#221d29', 4) + p([[46, -14], [8, -14], [8, 0], [58, 0]], '#221d29', 4) + f(v, c) + f([[14, y - 10], [a, y - 10], [a + 74 + z, -96], [a + 82 + z, -8], [40 + z, -8]], cs) + line([[-a * 0.4, y + 40], [-a - 6 + z, -12]], 4, cs) + o(v); };
  const S = { ...B, nek: 26, broek: [bc, bcs], schoen: ['#33261f', '#1a120f'], mouw: mc, mouwR: [kleurmix(mc[0], mc[1], 0.4), mc[1]], huid: hv, manchet: hemd ? undefined : ['#efe5cb', '#a3987e'], ml: 13, lijf, pand, ...(hemd ? { onderarm: hv, rol: mc, pw: B.pw + 3 } : {}), ...(jurk ? { benen: rok } : {}), ks: bouw === 'klein' ? 0.92 : 1, kop: (k) => bijrolHoofd({ huid, haar, hoed, hoedkleur, snor: jurk ? false : snor, bril, sproeten, kin: kin ?? (jurk ? 26 : bouw === 'breed' ? 54 : 40), ...k }) };
  return mens(S, P);
}
// Vaste bijrollen
// De secretaris bij het raam: smal, hoge boord, middenscheiding, streepsnorretje, mouwbeschermers in de sfeer van een klerk
export const secretaris = (P = {}) => bijrol({ bouw: 'smal', jas: 'grijs', vest: 'roest', broek: 'zwart', hoed: 'kaal', haar: 'zwart', snor: 'krul', kin: 28, huid: 'licht', ...P, kop: { ...(P.kop ?? {}), hoed: P.hoed ?? 'scheiding' } });
HOED.scheiding = (w, y, _) => p([[-w - 6, y + 34], [-w - 10, y - 34], [-w + 6, y - 70], [-30, y - 82], [-4, y - 68], [4, y - 68], [30, y - 82], [w - 6, y - 70], [w + 10, y - 34], [w + 6, y + 34], [w - 8, y + 2], [32, y - 24], [4, y - 40], [-4, y - 40], [-32, y - 24], [-w + 8, y + 2]], '#2c2430') + f([[28, y - 79], [w - 8, y - 67], [w + 7, y - 33], [w + 4, y + 22], [w - 7, y - 2], [34, y - 28], [10, y - 41]], '#130f17') + f([[-48, y - 62], [-28, y - 70], [-12, y - 60], [-38, y - 46]], '#5a4d66');
// Dorpelingen 0..5, allemaal anders. Geef houding mee zoals bij elk figuur
const DORP = [
  { bouw: 'breed', jas: 'roest', dracht: 'hemd', vest: 'bruin', broek: 'blauw', hoed: 'slap', snor: 'baard', haar: 'rood', huid: 'rood' },
  { dracht: 'jurk', jas: 'paars', hoed: 'kap', haar: 'bruin', huid: 'licht', schort: true },
  { bouw: 'dik', jas: 'oker', vest: 'petrol', broek: 'bruin', hoed: 'bol', snor: 'bak', haar: 'grijs', huid: 'rood' },
  { bouw: 'smal', jas: 'zwart', vest: 'grijs', hoed: 'hoog', snor: false, haar: 'grijs', huid: 'licht', bril: true, kin: 30 },
  { dracht: 'jurk', jas: 'petrol', hoed: 'haar', haar: 'zwart', huid: 'donker' },
  { dracht: 'hemd', jas: 'bruin', vest: 'blauw', broek: 'bruin', hoed: 'pet', snor: 'hang', haar: 'blond', huid: 'midden' },
];
export const dorpeling = (i = 0, P = {}) => bijrol({ ...DORP[i % DORP.length], ...P });
export const KIND = { bouw: 'klein', dracht: 'hemd', vest: 'roest', broek: 'blauw', hoed: 'pet', snor: false, haar: 'blond', huid: 'licht', sproeten: true, kin: 34 };
export const kind = (P = {}) => bijrol({ ...KIND, ...P });
// Groepen voor latere hoofdstukken: petten met groene halsdoek, en blote hoofden met rode halsdoek
export const ramseyman = (i = 0, P = {}) => bijrol({ bouw: ['gewoon', 'breed', 'smal'][i % 3], dracht: 'hemd', vest: ['blauw', 'bruin', 'grijs'][i % 3], broek: ['bruin', 'zwart', 'blauw'][i % 3], hoed: 'pet', sjaal: 'groen', snor: ['hang', false, 'borstel', 'bak'][i % 4], haar: ['bruin', 'zwart', 'grijs', 'rood'][i % 4], huid: ['midden', 'licht', 'donker', 'rood'][i % 4], ...P });
export const erieman = (i = 0, P = {}) => bijrol({ bouw: ['breed', 'gewoon', 'breed', 'smal'][i % 4], jas: ['zwart', 'bruin', 'paars', 'grijs'][i % 4], vest: 'grijs', broek: 'zwart', hoed: 'haar', sjaal: 'rood', snor: [false, 'borstel', 'baard'][i % 3], haar: ['zwart', 'rood', 'bruin', 'blond'][i % 4], huid: ['rood', 'midden', 'licht', 'donker'][i % 4], ...P });

// ---------- De menigte op de rug (hoofdstuk 1) ----------
// Eén toeschouwer van achteren, tot de borst. Oorsprong midden onder, ongeveer 470 hoog. rand: kleur van het licht op de randen
// de arm zit achter het lijf: hij wijst van ons af. hoed: bol | hoog | slap | pet | kap; wijs: 0..1 arm omhoog; zij: kant van de arm; kijk: -1..1 hoofd opzij; vast: svg in de hand
export function rug({ i = 0, hoed = ['bol', 'slap', 'hoog', 'pet', 'kap', 'bol'][i % 6], c = ['#33304a', '#3d2f42', '#2b2a40', '#3a3b52', '#4a3450', '#302c3c'][i % 6], cs = '#17142a', rand = '#ff9a45', b = 150, wijs = 0, zij = 1, kijk = 0, hoek = 0, handsoort = 'wijs', vast = '', kr = 0 } = {}) {
  const q = kijk * 12, huid = ['#8a5548', '#55302f'], jas = [[-44, -238], [44, -238], [b - 14, -196], [b + 8, -110], [b + 14, 30], [-b - 14, 30], [-b - 8, -110], [-b + 14, -196]], haar = ['#2b1f28', '#5a4a55', '#1d1722', '#3b2720'][i % 4];
  const rl = (pt, sw = 7) => line(pt, sw, rand);
  const H = { kr: 0 }, kop = [[-56, -170], [56, -170], [60, -90], [44, -14], [-44, -14], [-60, -90]];
  const col = [c, cs, '#6d2434'];
  let arms = '';
  if (wijs > 0) {
    const S = { l1: 150, l2: 118, aw: 34, pw: 20, hs: 1.02, mouw: [c, cs], huid: ['#c07a5a', '#7a4238'], manchet: ['#d9c9b0', '#8a7f78'], ml: 13 }, a = lerp(70, -52 + hoek, wijs) * Math.PI / 180;
    arms = arm(S, zij, [zij * (b - 40), -160], [zij * (b - 40) + zij * Math.cos(a) * 262, -160 + Math.sin(a) * 262], { hand: handsoort, vast, buig: zij * 0.35 });
  }
  return arms + p([[-34, -290], [34, -290], [40, -226], [-40, -226]], huid[1], 5) + f(jas, c) + f([[30, -238], [44, -238], [b - 14, -196], [b + 8, -110], [b + 14, 30], [40, 30]], cs) + line([[0, -226], [4, 26]], 4, cs) + o(jas, 6) + rl([[-46, -234], [-b + 12, -190], [-b - 4, -106]]) + rl([[b - 18, -192], [b + 3, -106]], 4) +
    g((hoed === 'kap' ? '' : [-1, 1].map((s) => p([[s * 58 - q, -112], [s * 78 - q, -118], [s * 74 - q, -78], [s * 57 - q, -70]], huid[s < 0 ? 0 : 1], 5)).join('')) + f(kop, haar) + f([[24, -170], [56, -170], [60, -90], [44, -14], [14, -14]], INK, 0.45) + f([[-36, -34], [36, -34], [40, -14], [-40, -14]], huid[1]) + o(kop, 6) + rl([[-54, -166], [-58, -92], [-46, -30]], 5) +
      (hoed === 'kap' ? p([[-52, 8], [-84, -52], [-88, -150], [-48, -212], [48, -212], [88, -150], [84, -52], [52, 8]], '#8d6f7c', 6) + f([[24, -209], [47, -209], [85, -149], [81, -52], [50, 5], [18, 5]], '#4f3a50') + p([[-38, -34], [-56, -92], [-44, -150], [0, -176], [44, -150], [56, -92], [38, -34]], '#a88894', 4) + f([[10, -172], [43, -149], [53, -92], [36, -37], [14, -37]], '#5f4860') + [-1, 1].map((s) => line([[s * 10, -150], [s * 22, -44]], 3.5, '#4f3a50') + line([[s * 28, -140], [s * 38, -56]], 3.5, '#4f3a50')).join('') + p([[-60, -40], [60, -40], [54, -18], [-54, -18]], K.rood, 5) + [-1, 1].map((s) => p([[0, -30], [s * 40, -52], [s * 46, -10]], K.roodS, 5) + p([[0, -26], [s * 30, 34], [s * 8, 40]], K.roodS, 5)).join('') + rl([[-48, -208], [-85, -148], [-81, -54]]) : HOED[hoed](62, -138, col) + (hoed === 'hoog' ? rl([[-70, -302], [-60, -180]], 6) : hoed === 'slap' ? rl([[-110, -126], [-62, -148], [-52, -200], [-26, -216]], 6) : hoed === 'pet' ? rl([[-66, -150], [-82, -190], [-34, -216], [30, -216]], 6) : rl([[-92, -148], [-66, -140], [-64, -180], [-38, -218], [34, -218]], 6)))
      .replace(/fill="#e0a93c"/g, 'fill="#3a2c3a"'), { x: q, y: -258, r: kr });
}
// Kind op een schouder, van achteren. Oorsprong: het zitvlak
export const rugKind = ({ wijs = 1, rand = '#ff9a45', zwaai = 0 } = {}) => [-1, 1].map((s) => p([[s * 10, -10], [s * 44, -6], [s * 52, 66], [s * 30, 70], [s * 24, 22]], '#4a3a58', 5)).join('') + arm({ l1: 78, l2: 58, aw: 19, pw: 12, hs: 0.66, mouw: ['#6d3a44', '#3a1c2a'], huid: ['#c07a5a', '#7a4238'] }, 1, [44, -122], [44 + 96 * lerp(0.3, 0.9, wijs), -122 - 96 * lerp(-1, 0.75, wijs) + zwaai], { hand: 'wijs', buig: 0.3 }) + p([[-26, -156], [26, -156], [58, -132], [52, 6], [-52, 6], [-58, -132]], '#6d3a44', 6) + f([[14, -153], [26, -153], [55, -131], [49, 3], [18, 3]], '#3a1c2a') + line([[-28, -153], [-55, -131], [-51, -10]], 6, rand) + g(p([[-42, -126], [42, -126], [46, -66], [32, -8], [-32, -8], [-46, -66]], '#b5793c', 6) + f([[14, -123], [40, -123], [43, -66], [30, -11], [8, -11]], '#5f3b22') + HOED.pet(45, -96, ['#4a4260', '#231e36', '#33304a']).replace(/fill="#e0a93c"/g, 'fill="#3a2c3a"') + line([[-50, -108], [-68, -146], [-22, -176], [26, -176]], 5, rand), { y: -150, r: 4 });
// Rij toeschouwers over de hele breedte. t laat ze wiegen; rij 0 is het dichtst bij. Oorsprong: y = onderkant
export function menigte({ t = 0, n = 7, x0 = 60, stap = 300, y = 1090, s = 1, zaad = 0, wijs = {}, rand = '#ff9a45', extra = {} } = {}) {
  return Array.from({ length: n }, (_, i) => { const z = zaad + i, d = Math.sin(t * (0.9 + (z % 3) * 0.23) + z * 1.9); return g(rug({ i: z, rand, kijk: d * 0.35, kr: d * 1.6, zij: z % 2 ? -1 : 1, wijs: wijs[i] ?? 0, ...(extra[i] ?? {}) }), { x: x0 + i * stap + Math.sin(z * 5.1) * 34, y: y + Math.sin(z * 3.7) * 26 + d * 3, s: s * (0.94 + ((z * 37) % 10) / 70) }); }).join('');
}

// ---------- Losse arm van buiten beeld: kort en gebogen ----------
// wie: ramsey | fisk | gould | valkenburg | secretaris | erie | groen. De greep van de hand komt op (0,0). van: hoek in graden waar de arm vandaan komt (0 = rechts, 90 = onder, 180 = links, 270 = boven)
const MOUW = { ramsey: () => RAMSEY, fisk: () => FISK, gould: () => GOULD, valkenburg: () => VALK, secretaris: () => ({ l1: 150, l2: 118, aw: 26, pw: 16, hs: 0.95, mouw: KLEUREN.grijs, huid: HUIDEN.licht, manchet: ['#efe5cb', '#a3987e'], ml: 13 }), erie: () => ({ l1: 156, l2: 120, aw: 34, pw: 21, hs: 1.1, mouw: ['#7d2430', '#43101c'], huid: HUIDEN.midden, manchet: ['#efe5cb', '#a3987e'], ml: 13 }), groen: () => ({ l1: 156, l2: 120, aw: 34, pw: 21, hs: 1.1, mouw: ['#3f7a56', '#1d4434'], huid: HUIDEN.midden, manchet: ['#efe5cb', '#a3987e'], ml: 13 }) };
export function losseArm({ wie = 'ramsey', van = 60, hand = 'greep', vast = '', knik = 1, hr = 0, duim = 1 } = {}) {
  const B = MOUW[wie](), S = { ...B, epaulet: undefined, rol: wie === 'valkenburg' ? VALK.rol : undefined, aw: B.aw * 1.2, l1: 620 }, a = (van * Math.PI) / 180, l2 = S.l2 + GREEP * S.hs;
  // onderarm onder een hoek, bovenarm loopt door tot ver buiten beeld: nooit een open eind en nooit een rechte balk
  const e = a - knik * 0.5, b = a + knik * 0.18, ex = Math.cos(e) * l2, ey = Math.sin(e) * l2, sx = ex + Math.cos(b) * S.l1, sy = ey + Math.sin(b) * S.l1;
  return arm(S, Math.cos(a) >= 0 ? 1 : -1, [sx, sy], [0, 0], { hand, vast, hr, duim, buig: ((ex - sx) * (0 - sy) - (ey - sy) * (0 - sx)) > 0 ? -1 : 1 });
}
export { silhouet };
