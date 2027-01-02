// Personages voor de video over de Westies. Alles is eigen ontwerp: er is bewust geen gelijkenis gezocht met foto's van echte mensen.
// Techniek (gewrichten, handen, benen) uit spoor-figuur.mjs. Oorsprong: op de grond, midden tussen de voeten; omhoog is negatief.
// Basis voor iedereen: figuur({ bouw, dracht, kleuren, kop-opties, ...houding }). De vaste personages zijn instellingen daarvan.
import { p, f, o, line, ell, g, lerp, clamp, prog, text, silhouet, INK } from './teken.mjs';
import { mens, arm, hand, ledemaat, ogen, brauwen, mondje, GREEP, STAP, aanTafel } from './spoor-figuur.mjs';
import { KW, zonnebril, snij, veelhoek } from './westies-voorwerpen.mjs';
export { aanTafel, silhouet, STAP };

export const HUID = { licht: ['#efc3a2', '#b27a5e'], roze: ['#eeb298', '#a8604f'], midden: ['#d9a077', '#8f583d'], donker: ['#8f5f45', '#52301f'], olijf: ['#cfa070', '#805435'] };
export const HAAR = { lichtblond: ['#f0d48c', '#b08a42', '#fff0bd'], blond: ['#d9ad5a', '#8f6a2c', '#f2d08a'], rood: ['#c65a2a', '#742a14', '#ee8a4e'], bruin: ['#6b452d', '#38221a', '#92664a'], zwart: ['#332a3c', '#15101c', '#574a66'], grijs: ['#b9b6b8', '#75727e', '#dcdad8'], pruik: [KW.pruik, KW.pruikS, KW.pruikL] };
export const STOF = {
  spijker: ['#4f78a8', '#28456e', '#86aacf'], wijn: ['#8d2f42', '#4c1428', '#c05a66'], grijs: ['#7b8296', '#454b5e', '#a5acbc'], zwart: ['#37323f', '#18141f', '#5e566a'], camel: ['#c49a5e', '#7c5a30', '#e2c088'],
  marine: ['#36476c', '#1a2440', '#5c70a0'], groen: ['#4f7a5c', '#284636', '#7fa888'], mosterd: ['#cf9a34', '#835916', '#efc566'], petrol: ['#2f6e7a', '#153b46', '#5c9ca6'], roest: ['#b0583a', '#642a1e', '#d98660'], creme: ['#eadfc4', '#a89a7a', '#fffaf0'], roze: ['#cf7f8e', '#844452', '#eeb0b8'], bruin: ['#74503a', '#3f281e', '#9c745a'], paars: ['#6b4f80', '#38264a', '#9478aa'], wit: ['#f2ecdd', '#aba593', '#ffffff'],
};
const kl = (c) => (Array.isArray(c) ? c : STOF[c] ?? STOF.grijs);

// ---------- Haar: [achter het hoofd, over het hoofd]. w = halve hoofdbreedte; de kin ligt op y 0, de ogen op -108, de kruin op -205 ----------
const KAPSEL = {
  // Featherstone: veerkrachtig jongenshaar met een lok over het voorhoofd
  veer: (w, c, s, l) => [p([[-w - 8, -60], [-w - 16, -150], [0, -214], [w + 16, -150], [w + 8, -60], [w - 10, -44], [-w + 10, -44]], s, 6),
    p([[-w - 9, -78], [-w - 19, -128], [-w - 12, -190], [-w + 16, -232], [-14, -250], [24, -240], [w - 4, -226], [w + 17, -182], [w + 17, -122], [w + 8, -78], [w - 3, -118], [w - 10, -152], [36, -172], [20, -198], [8, -160], [-10, -150], [-16, -178], [-34, -146], [-w + 9, -136], [-w + 2, -108]], c) + f([[30, -235], [w - 6, -222], [w + 13, -180], [w + 13, -122], [w + 7, -90], [w, -120], [w - 6, -156], [40, -175], [26, -200]], s) + line([[-14, -246], [-26, -206], [-16, -178]], 4.5, s) + line([[-w + 12, -222], [-w - 2, -176], [-w + 2, -128]], 4.5, s) + f([[-w + 20, -222], [-26, -240], [-34, -214], [-w + 10, -190]], l)],
  kort: (w, c, s, l) => ['', p([[-w - 5, -104], [-w - 11, -168], [-w + 6, -212], [-20, -228], [w - 14, -220], [w + 9, -178], [w + 5, -104], [w - 7, -148], [w - 16, -168], [-10, -172], [-w + 12, -162]], c) + f([[16, -224], [w - 15, -217], [w + 5, -177], [w + 3, -120], [w - 5, -150], [w - 14, -172], [10, -176]], s) + f([[-w + 12, -204], [-18, -221], [-10, -206], [-w + 6, -184]], l)],
  // Kevin Kelly: strak achterover, hoge V in het voorhoofd
  achterover: (w, c, s, l) => [p([[-w - 8, -110], [-w + 4, -40], [w - 4, -40], [w + 8, -110]], s, 6), p([[-w - 4, -96], [-w - 9, -160], [-w + 4, -206], [-22, -226], [24, -226], [w - 4, -206], [w + 9, -160], [w + 4, -96], [w - 6, -134], [w - 16, -176], [18, -196], [0, -178], [-18, -196], [-w + 16, -176], [-w + 6, -134]], c) + f([[16, -222], [24, -222], [w - 7, -203], [w + 5, -160], [w + 2, -116], [w - 5, -140], [w - 13, -179], [19, -200], [8, -190]], s) + [-36, -14].map((x) => line([[x, -198], [x * 0.7, -220]], 4, s)).join('') + line([[-w + 10, -198], [-26, -216]], 6, l)],
  kaal: (w, c, s) => ['', [-1, 1].map((q) => p([[q * (w - 8), -152], [q * (w + 9), -146], [q * (w + 12), -108], [q * (w + 2), -76], [q * (w - 3), -112]], q < 0 ? c : s, 5)).join('')],
  // Sissy: grote donkere krullen
  krullen: (w, c, s, l) => [p([[-w - 30, 20], [-w - 52, -24], [-w - 40, -60], [-w - 58, -102], [-w - 38, -140], [-w - 42, -184], [-w, -218], [-26, -250], [14, -244], [48, -248], [w + 14, -210], [w + 42, -184], [w + 40, -138], [w + 58, -100], [w + 42, -58], [w + 52, -18], [w + 24, 24], [w - 12, 34], [w - 24, -30], [-w + 24, -30], [-w + 12, 34]], s, 6) + f([[-w - 30, 14], [-w - 46, -24], [-w - 34, -60], [-w - 51, -102], [-w - 31, -140], [-w - 35, -182], [-w, -210], [-20, -230], [-20, -40], [-w + 21, -30], [-w + 11, 29]], c),
    p([[-w - 8, -70], [-w - 22, -110], [-w - 10, -140], [-w - 20, -178], [-w + 8, -218], [-30, -240], [0, -228], [30, -242], [w - 8, -220], [w + 18, -182], [w + 8, -142], [w + 22, -108], [w + 8, -72], [w - 8, -104], [w - 2, -132], [w - 26, -152], [w - 40, -138], [10, -166], [-6, -148], [-26, -168], [-w + 22, -144], [-w + 6, -148], [-w + 6, -112]], c) + f([[32, -237], [w - 10, -217], [w + 13, -181], [w + 4, -142], [w + 17, -108], [w + 7, -82], [w - 4, -106], [w + 2, -134], [w - 22, -157], [34, -178]], s) + [[-w + 4, -190], [-34, -214], [-w - 6, -126]].map(([x, y]) => line([[x - 12, y + 8], [x - 4, y - 8], [x + 12, y - 4]], 6, l)).join('')],
  // Edna: strak helmkapsel tot de kaak
  bob: (w, c, s, l) => [p([[-w - 18, -18], [-w - 22, -130], [0, -226], [w + 22, -130], [w + 18, -18], [w - 16, -10], [w - 24, -40], [-w + 24, -40], [-w + 16, -10]], s, 6), p([[-w - 19, -14], [-w - 24, -128], [-w - 6, -198], [-30, -234], [34, -234], [w + 6, -198], [w + 24, -128], [w + 19, -14], [w - 3, -24], [w - 4, -116], [w - 20, -164], [-34, -174], [-w + 6, -118], [-w + 4, -24]], c) + f([[18, -230], [33, -230], [w + 2, -196], [w + 19, -128], [w + 15, -20], [w + 1, -28], [w, -118], [w - 17, -168], [6, -174]], s) + f([[-w + 2, -190], [-28, -222], [-14, -222], [-44, -178], [-w - 8, -140]], l)],
  // Permanent uit de jaren tachtig
  golf: (w, c, s, l) => [p([[-w - 24, -26], [-w - 38, -80], [-w - 24, -180], [0, -236], [w + 24, -180], [w + 38, -80], [w + 24, -26], [w - 16, -16], [w - 24, -44], [-w + 24, -44], [-w + 16, -16]], s, 6), p([[-w - 24, -30], [-w - 36, -62], [-w - 22, -96], [-w - 34, -138], [-w - 10, -196], [-w + 18, -236], [-10, -244], [36, -248], [w - 2, -222], [w + 28, -186], [w + 30, -134], [w + 22, -96], [w + 36, -60], [w + 24, -30], [w, -46], [w - 2, -112], [w - 12, -150], [22, -162], [-14, -186], [-30, -152], [-w + 6, -126], [-w, -46]], c) + f([[30, -242], [w - 4, -218], [w + 24, -184], [w + 25, -134], [w + 17, -96], [w + 30, -60], [w + 21, -36], [w + 4, -50], [w + 2, -114], [w - 9, -155], [26, -168], [36, -204]], s) + line([[-w - 14, -140], [-w + 4, -180], [-30, -208]], 6, l) + line([[-w - 16, -62], [-w - 8, -92]], 5, l)],
  // Lang achter, kort voor
  mat: (w, c, s, l) => [p([[-w - 16, 26], [-w - 22, -60], [-w - 6, -150], [w + 6, -150], [w + 22, -60], [w + 16, 26], [w - 16, 36], [w - 26, -30], [-w + 26, -30], [-w + 16, 36]], s, 6), KAPSEL.kort(w, c, s, l)[1]],
  staart: (w, c, s, l) => [p([[w - 24, -200], [w + 40, -214], [w + 64, -160], [w + 50, -60], [w + 28, -92], [w + 20, -150]], s, 5), p([[-w - 6, -94], [-w - 10, -168], [-w + 8, -214], [0, -228], [w - 8, -214], [w + 10, -168], [w + 6, -94], [w - 8, -142], [20, -182], [-20, -182], [-w + 8, -142]], c) + f([[16, -224], [w - 10, -211], [w + 6, -167], [w + 3, -110], [w - 6, -146], [22, -186]], s) + line([[-w + 10, -196], [-12, -216]], 5, l)],
  // De pruik: te vol, te netjes, tot in de nek. Zelfde vorm als pruik() in westies-voorwerpen
  pruik: (w, c, s, l) => [p([[-w - 32, 22], [-w - 40, -70], [-w - 20, -190], [w + 20, -190], [w + 40, -70], [w + 32, 22], [w + 6, 8], [w - 14, 34], [w - 30, -30], [-w + 30, -30], [-w + 14, 34], [-w - 6, 8]], s, 6),
    p([[-w - 32, 18], [-w - 42, -62], [-w - 34, -142], [-w - 6, -202], [-22, -240], [30, -240], [w + 10, -200], [w + 34, -140], [w + 42, -60], [w + 32, 18], [w + 14, -6], [w + 2, 12], [w - 4, -56], [w - 2, -116], [w - 24, -148], [14, -136], [-4, -156], [-30, -130], [-w + 12, -142], [-w + 2, -108], [-w + 2, -52], [-w - 4, 12], [-w - 16, -6]], c) + f([[28, -235], [w + 7, -198], [w + 30, -139], [w + 37, -60], [w + 29, 8], [w + 14, -14], [w + 4, 0], [w, -56], [w + 2, -118], [w - 20, -153], [22, -142], [34, -190]], s) + line([[-20, -234], [-36, -186], [-30, -136]], 5, s) + line([[-w - 6, -190], [-w - 22, -120], [-w - 18, -30]], 5, s) + f([[-w + 6, -200], [-24, -226], [-32, -202], [-w, -168]], l)],
};
// ---------- Hoeden: w = halve hoofdbreedte, rand op y ----------
const HOOFDDEKSEL = {
  // Slappe vilten hoed (vermomming)
  vilt: (w, y, [c, s, b]) => p([[-w - 8, y], [-w - 2, y - 74], [-w * 0.5, y - 96], [0, y - 82], [w * 0.5, y - 96], [w + 2, y - 74], [w + 8, y]], c) + f([[w * 0.25, y - 86], [w * 0.5, y - 92], [w - 2, y - 72], [w + 4, y - 3], [w * 0.4, y - 3]], s) + p([[-w - 9, y - 28], [w + 9, y - 28], [w + 10, y], [-w - 10, y]], b, 4) + p([[-w - 56, y + 2], [-w - 8, y - 8], [w + 8, y - 8], [w + 56, y + 2], [w + 26, y + 20], [-w - 26, y + 20]], c) + f([[w * 0.35, y - 5], [w + 8, y - 5], [w + 46, y + 3], [w + 24, y + 16], [w * 0.4, y + 16]], s) + line([[-w + 10, y - 66], [-w + 6, y - 36]], 5, '#6f6482'),
  // Platte pet (Shannon)
  pet: (w, y, [c, s]) => p([[-w - 12, y + 2], [-w - 24, y - 34], [-w * 0.6, y - 72], [w * 0.5, y - 76], [w + 22, y - 44], [w + 12, y + 2]], c) + f([[w * 0.3, y - 73], [w * 0.48, y - 73], [w + 17, y - 43], [w + 8, y - 1], [w * 0.4, y - 1]], s) + line([[-w * 0.5, y - 66], [-w * 0.3, y - 8]], 4, s) + p([[-w - 14, y - 2], [0, y - 12], [w + 14, y - 2], [w + 4, y + 18], [0, y + 8], [-w - 4, y + 18]], s, 6),
  // Honkbalpet zonder opdruk
  klep: (w, y, [c, s]) => p([[-w - 5, y], [-w - 6, y - 46], [-w * 0.5, y - 82], [w * 0.5, y - 82], [w + 6, y - 46], [w + 5, y]], c) + f([[w * 0.35, y - 79], [w * 0.48, y - 79], [w + 2, y - 45], [w + 1, y - 3], [w * 0.45, y - 3]], s) + line([[0, y - 82], [0, y - 6]], 4, s) + p([[-w + 2, y - 4], [w - 2, y - 4], [w + 8, y + 18], [-w - 8, y + 18]], s, 6),
  gleuf: (w, y, [c, s, b]) => HOOFDDEKSEL.vilt(w, y, [c, s, b]),
  helm: (w, y, [c, s]) => p([[-w - 10, y], [-w - 8, y - 50], [-w * 0.5, y - 90], [w * 0.5, y - 90], [w + 8, y - 50], [w + 10, y]], c) + f([[w * 0.3, y - 87], [w * 0.48, y - 87], [w + 4, y - 49], [w + 6, y - 3], [w * 0.45, y - 3]], s) + p([[-9, y - 96], [9, y - 96], [9, y - 20], [-9, y - 20]], c, 4) + p([[-w - 26, y - 6], [w + 26, y - 6], [w + 14, y + 12], [-w - 14, y + 12]], c, 6),
  // Postbode
  post: (w, y, [c, s, b]) => p([[-w - 6, y - 4], [-w - 24, y - 54], [-w * 0.5, y - 80], [w * 0.6, y - 80], [w + 24, y - 54], [w + 6, y - 4]], c) + f([[w * 0.4, y - 77], [w * 0.58, y - 77], [w + 18, y - 53], [w + 3, y - 7], [w * 0.5, y - 7]], s) + p([[-w - 5, y - 28], [w + 5, y - 28], [w + 4, y], [-w - 4, y]], b, 4) + p([[-w - 2, y - 2], [w + 2, y - 2], [w - 6, y + 20], [-w + 6, y + 20]], '#14111c', 5),
};
const HOEDKLEUR = { vilt: [KW.hoed, KW.hoedS, '#1d1526'], pet: ['#6f6a5c', '#3c3930'], klep: ['#35618a', '#1c3552'], gleuf: ['#6b6878', '#3a3848', '#221d2b'], helm: ['#f0b32e', '#9c6614'], post: ['#3f5f8a', '#203452', '#182640'] };

// Opengesperde ogen (wide boven 0,5): ronder wit, kleine pupil
const groot = (x, y, { look = 0, lookY = 0.4, wide = 1 }, s) => [-1, 1].map((z) => { const h = 14 + 8 * wide, c = z * x; return p([[c - 20, y - h * 0.35], [c - 11, y - h], [c + 11, y - h], [c + 20, y - h * 0.35], [c + 15, y + h * 0.62], [c - 15, y + h * 0.62]], z < 0 ? '#fbf5e6' : '#ddd2be', 4.5) + ell(c + look * 8, y - h * 0.2 + (lookY - 0.4) * 10, 6, 6.5, INK) + line([[c - 12, y + h * 0.62 + 7], [c + 12, y + h * 0.62 + 7]], 3, s); }).join('');

// ---------- Hoofd ----------
// vorm: w (halve breedte), kin (halve kinbreedte), rond (extra zachte hoek in de kaak), lang (kaak langer)
// kapsel, haar, hoed, hoedkleur, bril, zonnebril 0..1 (schuift van boven op zijn plek), pruik (true: kapsel wordt de pruik), pruikR (graden scheef)
// snor: 'potlood' (met snorK 0..1 getekend) | 'borstel' | 'hang'; wijnvlek 0..1; wallen (moede ogen); stoppels; oorbellen; rug (achterkant)
// gezicht: look, lookY, blink, wide, knijp, lid, brow, liftL/R, mond, open
export function hoofd({ draai = 0, mond = 0, open = 0, huid = 'licht', haar = 'bruin', kapsel = 'kort', w = 62, kin = 38, lang = 0, rond = 0, hoed, hoedkleur, bril = false, zonnebril: zb = 0, pruik = false, pruikR = 0, snor = false, snorK = 1, wijnvlek = 0, wallen = false, stoppels = false, oorbellen = false, sproeten = false, lippen = false, rug = false, oog = [17, 18], neus = 1, lijnen = false, ...e } = {}) {
  const q = draai * 15, [v, s] = HUID[huid], [h, hs, hl] = HAAR[pruik ? 'pruik' : haar], j = open * 8 + lang, naam = pruik ? 'pruik' : kapsel, [achter, voor] = KAPSEL[naam](w, h, hs, hl);
  const HD = hoed ? HOOFDDEKSEL[hoed](w + (naam === 'pruik' ? 10 : 4), -150, hoedkleur ? kl(hoedkleur) : HOEDKLEUR[hoed]) : '';
  const face = rond ? [[-w, -186], [w, -186], [w + 4, -96], [w - 1 + q * 0.2, -44 + j], [w - 18 + q * 0.3, -12 + j], [kin * 0.7 + q * 0.5, 8 + j], [-kin * 0.7 + q * 0.5, 8 + j], [-w + 18 + q * 0.3, -12 + j], [-w + 1 + q * 0.2, -44 + j], [-w - 4, -96]] : [[-w, -186], [w, -186], [w + 3, -100], [w - 5 + q * 0.2, -38 + j], [kin + q * 0.5, 5 + j], [-kin + q * 0.5, 5 + j], [-w + 5 + q * 0.2, -38 + j], [-w - 3, -100]];
  if (naam === 'kaal') face.splice(0, 2, [-w, -176], [-w + 7, -208], [-24, -228], [22, -228], [w - 7, -208], [w, -176]);
  const oor = (z) => (Math.abs(draai) > 0.5 && z === Math.sign(draai) ? '' : p([[z * w - q * 0.6, -122], [z * (w + 19) - q * 0.8, -128], [z * (w + 15) - q * 0.8, -86], [z * w - q * 0.6, -74]], z < 0 ? v : s, 5) + (oorbellen ? p([[0, -14], [12, 4], [0, 22], [-12, 4]].map(([x, y]) => [z * (w + 9) - q * 0.8 + x, -58 + y]), KW.goud, 4) : ''));
  if (rug) { // achterhoofd: haar over de hele schedel, geen gezicht
    const sch = [[-w - 4, -96], [-w - 9, -166], [-w + 6, -212], [-20, -228], [20, -228], [w - 6, -212], [w + 9, -166], [w + 4, -96], [w - 12, -36], [-w + 12, -36]];
    return oor(-1) + oor(1) + p([[-38, -44], [38, -44], [40, 14], [-40, 14]], s, 5) + (['krullen', 'golf', 'pruik', 'bob', 'mat'].includes(naam) ? achter : '') + p(sch, h) + f([[16, -224], [w - 7, -209], [w + 5, -165], [w + 1, -98], [w - 14, -39], [14, -39], [30, -120]], hs) + [-30, 0].map((x) => line([[x, -206], [x * 1.1, -60]], 4, hs)).join('') + HD;
  }
  const S = {
    potlood: () => { const a = [[-31, -35], [-16, -42], [-3, -44]], b = [[6, -44], [19, -42], [34, -35]], deel = (L, k) => { const n = k * (L.length - 1), i = Math.floor(n), r = L.slice(0, i + 1); if (i < L.length - 1) r.push([lerp(L[i][0], L[i + 1][0], n - i), lerp(L[i][1], L[i + 1][1], n - i)]); return r; }; return (snorK > 0.02 ? line(deel(a, clamp(snorK * 2)), 7, '#2b1a16') : '') + (snorK > 0.52 ? line(deel(b, clamp(snorK * 2 - 1)), 7, '#2b1a16') : ''); },
    borstel: () => p([[-35, -32], [-27, -52], [2, -56], [30, -52], [38, -32], [20, -27], [0, -32], [-18, -27]], HAAR[haar][0], 5) + f([[8, -52], [29, -49], [35, -33], [20, -30], [6, -34]], HAAR[haar][1]),
    hang: () => p([[2, -55], [33, -52], [46, -30], [44, 0], [33, 0], [30, -24], [0, -35], [-28, -24], [-31, 0], [-42, 0], [-44, -30], [-30, -52]], HAAR[haar][0], 5) + f([[8, -52], [31, -49], [43, -29], [42, -3], [36, -3], [32, -28], [8, -36]], HAAR[haar][1]),
  };
  const bedekt = zb > 0.9;
  const schaduw = [...(naam === 'kaal' ? [[16 + q, -227], [22, -227], [w - 7, -208], [w, -176]] : [[22 + q, -186], [w, -186]]), [w + 3, -100], ...(rond ? [[w - 1 + q * 0.2, -44 + j], [w - 18 + q * 0.3, -12 + j], [kin * 0.7 + q * 0.5, 8 + j]] : [[w - 5 + q * 0.2, -38 + j], [kin + q * 0.5, 5 + j]]), [8 + q, 5 + j], [34 + q, -40], [34 + q, -104]];
  const wv = wijnvlek > 0.01 ? f([[-w + 3, -84], [-w + 15, -92], [-28, -84], [-22, -66], [-30, -48], [-44, -40], [-w + 7, -50]], '#b0405a', wijnvlek) + f([[-w + 12, -40], [-w + 20, -42], [-w + 18, -32]], '#b0405a', wijnvlek) : '';
  const bl = haar.endsWith('blond'), BR = brauwen(29, -133, 20, hoed ? 9 : 11, bl ? HAAR[haar][1] : HAAR[haar][0], e, bl ? '#6e5322' : HAAR[haar][1]);
  const gez = g((bedekt ? '' : (e.wide ?? 0) > 0.5 && !(e.blink > 0.5) ? groot(28, -106, e, s) : ogen(28, -108, oog[0], oog[1], { ...e, ...(wallen ? { lid: Math.max(e.lid ?? 0, 0.34) } : {}) }, { huid: s, schuin: 1, sw: 6.5 })) + (wallen && !bedekt ? [-1, 1].map((z) => line([[z * 28 - 13, -90], [z * 28, -86], [z * 28 + 12, -90]], 3.5, s)).join('') : '') + (naam === 'veer' ? '' : BR) +
    (sproeten ? [[-36, -80], [-26, -72], [-44, -70], [36, -80], [46, -72]].map(([x, y]) => ell(x, y, 3, 3, s)).join('') : '') + (stoppels ? f([[-44, -30 + j], [-28, -44], [32, -44], [46, -30 + j], [30, 2 + j], [-30, 2 + j]], s, 0.45) : '') +
    f([[2, -106], [13, -98], [22 * neus + 2, -64], [0, -55]], s) + line([[3, -96], [-11 * neus, -64], [-4, -55], [10, -55], [22 * neus + 2, -64]], 5) +
    (lippen && open < 0.15 ? p([[-19, -21 + j * 0.4 - mond * 3], [-5, -28 + j * 0.4], [1, -25 + j * 0.4], [7, -28 + j * 0.4], [21, -21 + j * 0.4 - mond * 3], [8, -13 + j * 0.4], [-6, -13 + j * 0.4]], '#b8434e', 4) : mondje(1, -19 + j * 0.3, 20, { mond, open })) + (S[snor] ? S[snor]() : '') + line([[-9, -3 + j], [11, -3 + j]], 3.5, s) +
    (lijnen ? [-1, 1].map((z) => line([[z * 26, -60], [z * 34, -34]], 3.5, s)).join('') : '') +
    (bril ? [-1, 1].map((z) => (bril === 'half' ? line([[z * 29 - 20, -96], [z * 29 - 15, -80], [z * 29 + 15, -80], [z * 29 + 20, -96]], 4.5, '#d9b25a') + line([[z * 29 - 20, -96], [z * 29 + 20, -96]], 4.5, '#d9b25a') : `<polygon points="${[[-23, -17], [23, -17], [25, 6], [14, 18], [-14, 18], [-25, 6]].map(([x, y]) => `${z * 29 + x},${-106 + y}`).join(' ')}" fill="#dff1f2" fill-opacity="0.16" stroke="#3c2a22" stroke-width="5" stroke-linejoin="round"/>`)).join('') + line([[-6, -104], [6, -104]], 4.5, bril === 'half' ? '#d9b25a' : '#3c2a22') : ''), { x: q });
  const ZB = zb > 0 ? g(zonnebril(), { x: q * 1.1, y: lerp(-230, -106, zb), s: 0.72, op: zb < 0.15 ? zb / 0.15 : 1 }) + (bedekt && Math.abs(q) < 99 ? [-1, 1].map((z) => line([[z * 64 + q * 1.1, -122], [z * (w + 3) - q * 0.3, -116]], 6)).join('') : '') : '';
  return g(achter, { r: pruik ? pruikR : 0 }) + oor(-1) + oor(1) + f(face, v) + wv + f(schaduw, s) + (hoed ? f([[-w, -186], [w, -186], [w + 2, -128], [-w - 2, -124]], s, 0.85) : '') + o(face, 6) + (zb ? gez + ZB : gez) + g(voor, { r: pruik ? pruikR : 0 }) + (naam === 'veer' ? g(BR, { x: q }) : '') + HD;
}

// ---------- Kleding ----------
const BOUW = {
  gewoon: { H: 430, T: 340, SW: 114 }, smal: { H: 450, T: 322, SW: 98, aw: 25, pw: 16 }, lang: { H: 490, T: 350, SW: 112, l1: 160, l2: 126 }, breed: { H: 380, T: 352, SW: 158, aw: 41, l1: 150, l2: 116, pw: 25, hs: 1.16, bw: 40, hx: 48 }, groot: { H: 460, T: 376, SW: 156, aw: 38, l1: 168, l2: 130, pw: 23, hs: 1.14, bw: 38, hx: 48 },
  dik: { H: 360, T: 360, SW: 142, aw: 34, hx: 52, bw: 38 }, vrouw: { H: 440, T: 306, SW: 88, aw: 21, l1: 142, l2: 110, pw: 14, hs: 0.84, bw: 27, hx: 34 }, klein: { H: 360, T: 300, SW: 92, aw: 25, l1: 136, l2: 104, pw: 16, hs: 0.9, bw: 27, hx: 32 }, kind: { H: 240, T: 206, SW: 74, aw: 21, l1: 98, l2: 74, pw: 13, hs: 0.74, bw: 22, hx: 25 }, peuter: { H: 165, T: 168, SW: 64, aw: 18, l1: 80, l2: 60, pw: 12, hs: 0.64, bw: 20, hx: 22 },
};
const KRAAG = (T, q, c, s, z = 1) => p([[-36, -T - 6], [-24, -T - 15], [q, -T + 36], [-28 + q, -T + 58 * z], [-50, -T + 14]], c, 5) + p([[36, -T - 6], [24, -T - 15], [q, -T + 36], [28 + q, -T + 58 * z], [50, -T + 14]], s, 5);
// Lijf per dracht. K: [kleur, schaduw, licht]; K2: wat eronder zit; x: extra opties
const DRACHT = {
  spijker: (T, w, m, q, K, K2) => p([[-32, -T + 6], [32, -T + 6], [26 + q, -T * 0.3], [22 + q, 12], [-22 + q, 12], [-26 + q, -T * 0.3]], K2[0], 5) + f([[8 + q, -T + 9], [29, -T + 9], [23 + q, -T * 0.3], [19 + q, 9], [8 + q, 9]], K2[1]) + line([[-26 + q, -T * 0.62], [-22 + q, -14]], 6) + line([[27 + q, -T * 0.62], [22 + q, -14]], 6) +
    [-1, 1].map((z) => { const c = z < 0 ? K[0] : K[1], l = z < 0 ? K[2] : K[0], x = z * (w * 0.52) + q * 0.4; return p([[x - 24, -T * 0.64], [x + 24, -T * 0.64], [x + 24, -T * 0.55], [x, -T * 0.5], [x - 24, -T * 0.55]], c, 4) + ell(x, -T * 0.545, 4, 4, KW.goud) + line([[x - 21, -T * 0.52], [x - 17, -T * 0.16]], 3.5, l) + line([[x + 21, -T * 0.52], [x + 13, -T * 0.16]], 3.5, l) + line([[z * (w - 16), -T + 56], [z * 48 + q * 0.5, -T * 0.66]], 3.5, l); }).join('') + line([[-m + 4, -16], [-24 + q, -16]], 4) + line([[24 + q, -16], [m - 2, -16]], 4) + [-0.44, -0.3, -0.16].map((k) => ell(-33 + q, T * k, 4, 4, KW.goud)).join('') +
    p([[-40, -T - 8], [-28, -T - 16], [-16 + q, -T * 0.66], [-58 + q * 0.5, -T * 0.72], [-64, -T + 26]], K[0], 5) + p([[40, -T - 8], [28, -T - 16], [18 + q, -T * 0.66], [60 + q * 0.5, -T * 0.72], [64, -T + 26]], K[1], 5) + line([[-54, -T + 32], [-50 + q * 0.5, -T * 0.735]], 3, K[2]),
  windjack: (T, w, m, q, K, K2, x) => f([[-w + 6, -T + 92], [w - 6, -T + 92], [m + 10, -T * 0.55], [-m - 10, -T * 0.55]], x.streep?.[0] ?? '#e6d3ac') + f([[24 + q, -T + 92], [w - 6, -T + 92], [m + 10, -T * 0.55], [26 + q, -T * 0.55]], x.streep?.[1] ?? '#a48c64') + p([[-28, -T], [28, -T], [q + 2, -T + 64]], K2[0], 5) + line([[q, -T + 60], [q + 2, 12]], 7) + line([[q, -T + 66], [q + 2, 10]], 2.5, '#d9dfe8') +
    p([[-48, -T - 22], [-30, -T - 30], [-6 + q, -T + 46], [-30 + q, -T + 58], [-58, -T + 16]], K[2], 5) + p([[48, -T - 22], [30, -T - 30], [6 + q, -T + 46], [32 + q, -T + 58], [58, -T + 16]], K[0], 5) + p([[-m - 8, -18], [m + 8, -18], [m + 4, 16], [-m - 4, 16]], K[1], 5) + Array.from({ length: 9 }, (_, i) => line([[-m + 6 + (i * (2 * m - 12)) / 8, -12], [-m + 6 + (i * (2 * m - 12)) / 8, 10]], 3, K[0])).join('') + line([[-m * 0.72, -62], [-m * 0.5, -98]], 5, K[1]) + line([[m * 0.72, -62], [m * 0.5, -98]], 5),
  leer: (T, w, m, q, K, K2) => p([[-30, -T + 4], [30, -T + 4], [20 + q, -T * 0.34], [-14 + q, -T * 0.34]], K2[0], 5) + f([[8 + q, -T + 6], [27, -T + 6], [18 + q, -T * 0.36], [8 + q, -T * 0.36]], K2[1]) + line([[10 + q, -T * 0.36], [-6 + q, 12]], 7) + line([[10 + q, -T * 0.36], [-6 + q, 10]], 2.5, '#d9dfe8') + p([[-44, -T - 10], [-28, -T - 18], [-4 + q, -T * 0.34], [-66 + q * 0.5, -T * 0.66], [-50, -T * 0.72], [-74, -T * 0.8]], K[0], 5) + p([[44, -T - 10], [28, -T - 18], [18 + q, -T * 0.34], [74 + q * 0.5, -T * 0.6], [56, -T * 0.68], [80, -T * 0.78]], K[1], 5) + line([[-w + 14, -T + 70], [-m + 4, -T * 0.4]], 6, K[2]) + line([[-m * 0.8, -T * 0.3], [-m * 0.45, -T * 0.26]], 4, '#d9dfe8') + line([[m * 0.45, -T * 0.26], [m * 0.8, -T * 0.3]], 4, '#8d97aa') + p([[-m - 5, -18], [m + 5, -18], [m + 5, 12], [-m - 5, 12]], K[1], 5) + p([[-12 + q, -20], [16 + q, -20], [16 + q, 12], [-12 + q, 12]], '#8d97aa', 4),
  pak: (T, w, m, q, K, K2, x) => { const z = x.vest ? 42 : 30, D = kl(x.das ?? 'wijn'), Ve = x.vest ? (x.vest === true ? [K[2], K[0]] : kl(x.vest)) : null; return p([[-34, -T + 4], [34, -T + 4], [z + q, -T * 0.34], [-z + q, -T * 0.34]], K2[0], 5) + f([[8 + q, -T + 6], [31, -T + 6], [z - 3 + q, -T * 0.36], [8 + q, -T * 0.36]], K2[1]) + (Ve ? p([[-36 + q, -T * 0.72], [q, -T * 0.5], [38 + q, -T * 0.72], [36 + q, 12], [-34 + q, 12]], Ve[0], 5) + f([[6 + q, -T * 0.51], [35 + q, -T * 0.69], [33 + q, 9], [6 + q, 9]], Ve[1]) + [-0.4, -0.27, -0.14].map((k) => ell(q, T * k, 5, 5, KW.goud, 3)).join('') : '') +
    (x.das === false ? '' : p([[-11 + q, -T + 24], [13 + q, -T + 24], [9 + q, -T + 46], [22 + q, Ve ? -T * 0.56 : -T * 0.36], [q, Ve ? -T * 0.5 : -T * 0.26], [-20 + q, Ve ? -T * 0.56 : -T * 0.36], [-7 + q, -T + 46]], D[0], 4) + f([[4 + q, -T + 27], [10 + q, -T + 27], [7 + q, -T + 46], [18 + q, Ve ? -T * 0.56 : -T * 0.36], [4 + q, Ve ? -T * 0.52 : -T * 0.29]], D[1])) + KRAAG(T, q, K2[0], K2[1], 0.8) +
    p([[-44, -T - 2], [-36, -T - 4], [(Ve ? -34 : -18) + q, -T * 0.32], [-w * 0.72, -T * 0.68], [-w * 0.52, -T * 0.74], [-w * 0.74, -T * 0.8]], K[2], 5) + p([[44, -T - 2], [36, -T - 4], [(Ve ? 36 : 20) + q, -T * 0.32], [w * 0.74, -T * 0.68], [w * 0.54, -T * 0.74], [w * 0.76, -T * 0.8]], K[0], 5) + line([[(Ve ? -34 : -18) + q, -T * 0.32], [-28 + q, 12]], 5) + line([[(Ve ? 36 : 20) + q, -T * 0.32], [30 + q, 12]], 5) +
    (x.pochet ? p([[w * 0.4, -T * 0.58], [w * 0.47, -T * 0.66], [w * 0.54, -T * 0.6], [w * 0.62, -T * 0.66], [w * 0.68, -T * 0.57]], '#f4ead2', 4) + line([[w * 0.38, -T * 0.57], [w * 0.7, -T * 0.56]], 5) : ''); },
  coltrui: (T, w, m, q, K) => p([[-42, -T - 44], [42, -T - 44], [50, -T + 10], [q, -T + 30], [-50, -T + 10]], K[2], 6) + f([[12 + q, -T - 41], [39, -T - 41], [46, -T + 8], [10 + q, -T + 25]], K[0]) + line([[-42, -T - 18], [q, -T - 4], [44, -T - 18]], 4, K[1]) + [-0.62, -0.36, -0.1, 0.16, 0.42].map((k) => line([[m * k * 1.3 + q * 0.4, -T * 0.74], [m * k * 1.1 + q * 0.3, -T * 0.1]], 3.5, k > 0.1 ? '#33384a' : K[1])).join('') + p([[-m - 4, -20], [m + 4, -20], [m + 2, 14], [-m - 2, 14]], K[1], 5),
  overhemd: (T, w, m, q, K, K2, x) => p([[-26, -T], [28, -T], [q + 2, -T + 74]], x.huid[1], 5) + line([[q, -T + 66], [q + 2, 12]], 4.5) + [0.68, 0.5, 0.32, 0.14].map((k) => ell(q + 9, -T * k, 4, 4, INK)).join('') + KRAAG(T, q, K[2], K[0]) + (x.ruit ? [-0.72, -0.36, 0.36, 0.72].map((k) => line([[w * k, -T * 0.82], [m * k, 8]], 4, k < 0 ? K[1] : '#1a1422')).join('') + [0.66, 0.44, 0.22].map((k) => line([[-m * 0.98 - 4, -T * k], [m * 0.98 + 4, -T * k]], 4, K[1])).join('') : p([[w * 0.28, -T * 0.66], [w * 0.68, -T * 0.66], [w * 0.66, -T * 0.48], [w * 0.47, -T * 0.43], [w * 0.28, -T * 0.48]], K[0], 4)) + (x.bretels ? [-1, 1].map((z) => p([[z * 52, -T + 10], [z * 64, -T + 12], [z * 50 + q * 0.3, 10], [z * 38 + q * 0.3, 10]], KW.rood, 4)).join('') : ''),
  tshirt: (T, w, m, q, K, K2, x) => p([[-34, -T - 6], [34, -T - 6], [30, -T + 20], [q, -T + 34], [-30, -T + 20]], x.huid[1], 5) + line([[-40, -T], [-30 + q * 0.4, -T + 28], [q, -T + 42], [32 + q * 0.4, -T + 28], [40, -T]], 7, K[2]) + (x.strepen ? [0.7, 0.54, 0.38, 0.22].map((k) => f([[-m * 1.16 * (0.84 + k * 0.28), -T * k], [m * 1.16 * (0.84 + k * 0.28), -T * k], [m * 1.13 * (0.84 + k * 0.26), -T * k + T * 0.07], [-m * 1.13 * (0.84 + k * 0.26), -T * k + T * 0.07]], K2[0]) + f([[28 + q, -T * k], [m * 1.16 * (0.84 + k * 0.28), -T * k], [m * 1.13 * (0.84 + k * 0.26), -T * k + T * 0.07], [28 + q, -T * k + T * 0.07]], K2[1])).join('') : ''),
  trui: (T, w, m, q, K, K2) => KRAAG(T, q, K2[0], K2[1], 0.7) + line([[-46, -T + 10], [q, -T + 66], [46, -T + 10]], 8, K[2]) + line([[-46, -T + 18], [q, -T + 75], [46, -T + 18]], 3.5) + [0.5, 0.4].map((k) => line([[-m - 4, -T * k], [q, -T * k + 12], [m + 4, -T * k]], 7, K2[0])).join('') + p([[-m - 4, -16], [m + 4, -16], [m + 2, 14], [-m - 2, 14]], K[1], 5),
  regenjas: (T, w, m, q, K, K2) => p([[-30, -T], [30, -T], [q, -T + 74]], K2[0], 5) + line([[12 + q, -T * 0.66], [14 + q, 12]], 5) + [0.56, 0.36].map((k) => [-16, 34].map((x) => ell(x + q, -T * k, 6, 6, K[1], 3)).join('')).join('') + p([[-52, -T - 10], [-30, -T - 20], [q, -T * 0.68], [-54, -T * 0.66], [-72, -T * 0.82]], K[2], 5) + p([[52, -T - 10], [30, -T - 20], [q + 12, -T * 0.68], [62, -T * 0.66], [74, -T * 0.82]], K[0], 5) + p([[-m - 5, -T * 0.25], [m + 5, -T * 0.25], [m + 5, -T * 0.25 + 30], [-m - 5, -T * 0.25 + 30]], K[1], 5) + p([[-12 + q, -T * 0.25 - 5], [24 + q, -T * 0.25 - 5], [24 + q, -T * 0.25 + 35], [-12 + q, -T * 0.25 + 35]], KW.goud, 4),
  toga: (T, w, m, q, K, K2) => p([[-22, -T], [22, -T], [18 + q, -T * 0.66], [-14 + q, -T * 0.66]], K2[0], 5) + [-0.6, -0.25, 0.3, 0.62].map((k) => line([[w * k * 0.9, -T * 0.72], [m * k * 1.1, 10]], 4, k < 0 ? K[2] : '#0d0a13')).join('') + KRAAG(T, q, K[2], K[1], 1.1),
};
// Jurk of blouse met rok: eigen model
const jurkLijf = (T, w, m, q, K, K2, x) => p([[-26, -T - 6], [26, -T - 6], [30, -T + 14], [q, -T + 52], [-30, -T + 14]], x.huid[1], 5) + (x.schort ? p([[-38, -T + 10], [-28, -T + 10], [-34 + q, -T * 0.6], [36 + q, -T * 0.6], [30, -T + 10], [40, -T + 10], [m * 0.86, 12], [-m * 0.86, 12]], '#eadfc4', 5) + f([[14 + q, -T * 0.6 + 3], [35 + q, -T * 0.6 + 3], [m * 0.8, 9], [16 + q, 9]], '#a89a7a') : p([[-34, -T - 4], [-22, -T - 10], [q, -T + 46], [-22 + q, -T + 58], [-46, -T + 20]], K[2], 5) + p([[34, -T - 4], [22, -T - 10], [q, -T + 46], [24 + q, -T + 58], [46, -T + 20]], K[0], 5) + [0.62, 0.44, 0.26].map((k) => ell(q, -T * k, 4.5, 4.5, K[2], 3)).join('')) + (x.bloem ? [[-0.5, 0.7], [-0.3, 0.42], [-0.62, 0.3], [0.5, 0.66], [0.42, 0.36]].map(([a, b]) => f([[0, -8], [7, 0], [0, 8], [-7, 0]].map(([X, Y]) => [X + w * a, Y - T * b]), K2[0])).join('') : '') + p([[-m - 1, -16], [m + 1, -16], [m + 3, 6], [-m - 3, 6]], K[1], 5);

const rand = (t, lang) => (lang ? line(t.slice(1, 6), 6) + line([...t.slice(6), t[0]], 6) : line([...t.slice(1), t[0]], 6));
// ---------- De basisfiguur ----------
// bouw: gewoon | smal | lang | breed | groot | dik | vrouw | klein | kind | peuter
// dracht: spijker | windjack | leer | pak | coltrui | overhemd | tshirt | trui | regenjas | toga | jurk (met schort, bloem)
// jas (kleur van STOF of [kleur, schaduw, licht]), onder (kleur van wat eronder zit), broek, schoen, mouwop (mouwen opgerold), tatoeage (tekst op de rechteronderarm van de figuur, in beeld links)
// kop-opties mogen los of in kop: {}. Extra voor pak: vest, das, pochet. rug: true = van achteren
const KOPSLEUTELS = ['huid', 'haar', 'kapsel', 'w', 'kin', 'lang', 'rond', 'hoed', 'hoedkleur', 'bril', 'zonnebril', 'pruik', 'pruikR', 'snor', 'snorK', 'wijnvlek', 'wallen', 'stoppels', 'oorbellen', 'sproeten', 'lippen', 'oog', 'neus', 'lijnen', 'brow', 'mond'];
export function figuur({ bouw = 'gewoon', dracht = 'overhemd', jas = 'groen', onder = 'wit', broek = 'marine', schoen = ['#33261f', '#1a120f'], mouwop = false, tatoeage = '', rug = false, schort, bloem, vest, das, pochet, bretels, ruit, strepen, streep, ks, ...P } = {}) {
  const B = { aw: 29, l1: 152, l2: 118, pw: 18, hs: 0.97, hx: 35, bw: 30, ...BOUW[bouw] }, w = B.SW, T = B.T, K = kl(jas), K2 = kl(onder), bk = kl(broek), k0 = {};
  for (const s of KOPSLEUTELS) if (s in P) { k0[s] = P[s]; delete P[s]; }
  const hv = HUID[k0.huid ?? 'licht'], jurk = dracht === 'jurk', kort = dracht === 'tshirt' || mouwop, dik = bouw === 'dik' ? 30 : 0, x = { huid: hv, schort, bloem, vest, das, pochet, bretels, ruit, strepen, streep };
  const m = jurk ? w * 0.66 : bouw === 'vrouw' ? w * 0.84 : w * 0.8 + dik, lang = dracht === 'pak' || dracht === 'regenjas' || dracht === 'toga';
  const lijf = (d) => {
    const q = d * 15, t = [[-36, -T], [36, -T], [w - 12, -T + 24], [w, -T + 72], [m, -T * 0.32], [m + 4, 12], [-m - 4, 12], [-m, -T * 0.32], [-w, -T + 72], [-w + 12, -T + 24]];
    const nek = p([[-28, -T - 36], [28, -T - 36], [34, -T + 6], [q * 0.5, -T + 30], [-34, -T + 6]], hv[1], 5), basis = f(t, K[0]) + f([[28 + q, -T], [36, -T], [w - 12, -T + 24], [w, -T + 72], [m, -T * 0.32], [m + 4, 12], [32 + q, 12]], K[1]);
    if (rug) return nek + basis + line([[q, -T + 20], [q, 6]], 4, K[1]) + (lang ? '' : line([[-m, -18], [m, -18]], 4)) + rand(t, lang) + (dracht === 'spijker' ? line([[-w + 12, -T + 80], [w - 12, -T + 80]], 4, K[2]) : '') + p([[-44, -T - 12], [44, -T - 12], [52, -T + 12], [-52, -T + 12]], K[0], 5);
    return basis + (dracht === 'coltrui' ? '' : nek) + (jurk ? jurkLijf : DRACHT[dracht])(T, w, m, q, K, K2, x) + rand(t, lang);
  };
  const L = B.H * { pak: 0.3, regenjas: 0.62, toga: 0.86 }[dracht], split = dracht === 'pak' ? 0.34 : 0.12;
  const pand = lang ? (d, zw, y) => { const z = zw * 16, v = [[-m, y - 4], [m, y - 4], [m + 22 + z, y + L], [14 + z, y + L + 4], [4, y + L * split], [-4, y + L * split], [-14 + z, y + L + 4], [-m - 22 + z, y + L]]; return f(v, K[0]) + f([[30, y - 4], [m, y - 4], [m + 22 + z, y + L], [14 + z, y + L + 4], [4, y + L * split]], K[1]) + o(v) + f([[-m + 1, y - 10], [30, y - 10], [30, y + 4], [-m + 1, y + 4]], K[0]) + f([[30, y - 10], [m - 1, y - 10], [m - 1, y + 4], [30, y + 4]], K[1]); } : undefined;
  const rok = (S, Q, y) => {
    const a = m * 0.98, h = B.H * 0.34, z = Q.houding === 'loop' ? Math.sin((Q.fase ?? 0) * Math.PI * 2) * 22 : 0, v = [[-a, y - 6], [a, y - 6], [a + 42 + z, -h * 0.9], [-a - 42 + z, -h * 0.9]];
    const been = (s) => ledemaat([s * 24 + z * s * 0.4, -h], 17, [s * 24 + z * s * 0.6, -h * 0.5], 15, [s * 25 + z * s * 0.8, -20], 11, s < 0 ? hv[0] : hv[1], hv[1], { open: false }) + p([[-14, -24], [12, -24], [22, -8], [30, 0], [-16, 0]].map(([X, Y]) => [s * (24 + X) + z * s * 0.8, Y]), kl(Array.isArray(schoen) ? 'zwart' : schoen)[0], 5);
    return been(-1) + been(1) + f(v, K[0]) + f([[18, y - 6], [a, y - 6], [a + 42 + z, -h * 0.9], [34 + z, -h * 0.9]], K[1]) + line([[-a * 0.4, y + 30], [-a * 0.7 + z, -h]], 4, K[1]) + (bloem ? [[-0.6, 0.35], [-0.2, 0.6], [-0.9, 0.75], [0.4, 0.4], [0.8, 0.7]].map(([b, c]) => f([[0, -8], [7, 0], [0, 8], [-7, 0]].map(([X, Y]) => [X + a * b * (1 + c * 0.4) + z * c, Y + lerp(y, -h, c)]), K2[0])).join('') : '') + (schort ? p([[-a * 0.84, y - 6], [a * 0.84, y - 6], [a * 0.9 + z, lerp(y, -h, 0.8)], [-a * 0.9 + z, lerp(y, -h, 0.8)]], '#eadfc4', 5) + f([[16, y - 4], [a * 0.8, y - 4], [a * 0.85 + z, lerp(y, -h, 0.79)], [24 + z, lerp(y, -h, 0.79)]], '#a89a7a') : '') + o(v);
  };
  const S = { ...B, nek: 24, broek: bk, schoen, mouw: [K[0], K[1]], mouwR: [meng(K[0], K[1], 0.45), K[1]], huid: hv, ml: 13, lijf, pand, manchet: kort ? undefined : dracht === 'pak' ? ['#f2ecdd', '#aba593'] : ['windjack', 'leer', 'coltrui', 'trui'].includes(dracht) ? [K[1], K[1]] : dracht === 'overhemd' ? [K[2], K[1]] : [K[0], K[1]],
    ...(kort ? { onderarm: hv, rol: [K[0], K[1]] } : {}), ...(jurk ? { benen: P.houding === 'zit' || P.houding === 'zijzit' ? undefined : rok } : {}), ks: ks ?? { kind: 0.94, peuter: 0.9, klein: 0.94 }[bouw] ?? 1,
    kop: (k) => hoofd({ ...k0, ...k, rug }) };
  if (jurk && !S.benen) { S.broek = K; S.pand = true; }
  return mens(S, P) + (tatoeage && kort ? inkt(S, P, tatoeage) : '');
}
const meng = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
// Tekst op de onderarm links in beeld (zijn rechterarm). Zelfde rekenwerk als mens() en arm(), voor staande en zittende houdingen
function inkt(S, P, tekst) {
  const zit = P.houding === 'zit' || P.houding === 'zijzit', d = P.draai ?? 0, hipY = -(zit ? (P.zitH ?? S.H * 0.66) + 30 : S.H) - (P.adem ?? 0) * 3, a0 = ((P.leun ?? 0) * Math.PI) / 180, x0 = -(S.SW - S.aw * 0.86) + d * 6, y0 = -S.T + S.aw * 0.95 + 16;
  if (P.houding === 'loop') return '';
  const sx = x0 * Math.cos(a0) - y0 * Math.sin(a0), sy = hipY + x0 * Math.sin(a0) + y0 * Math.cos(a0), RU = (S.l1 + S.l2 + GREEP * S.hs) * 0.985, [tx, ty] = P.l ?? (zit ? [-S.hx - S.bw * 0.9 + d * 60, hipY - 4] : [-S.SW - 8, sy + RU]);
  const L1 = S.l1, L2 = S.l2 + GREEP * S.hs, dx = tx - sx, dy = ty - sy, q = Math.hypot(dx, dy) || 1, D = clamp(q, Math.abs(L1 - L2) + 12, L1 + L2 - 0.5), ux = dx / q, uy = dy / q, a = (L1 * L1 + D * D - L2 * L2) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), b = P.buigL ?? clamp(((uy * 0.55 + ux) / 1.14) * 3.2, -1, 1);
  const ex = sx + ux * a - uy * h * b, ey = sy + uy * a + ux * h * b, hx = sx + ux * D, hy = sy + uy * D; let r = (Math.atan2(hy - ey, hx - ex) * 180) / Math.PI; if (r > 90 || r < -90) r += 180;
  return g(text(tekst, 0, 9, 25, { fill: '#27406b', sw: 0, ls: 1 }), { x: lerp(ex, hx, 0.44), y: lerp(ey, hy, 0.44), r });
}

// ---------- Vaste personages ----------
const met = (basis) => (P = {}) => figuur({ ...basis, ...P });
// Mickey Featherstone: smal, lichtblond, jongensachtig, vermoeide ogen, spijkerjas. mouwop: true laat de tatoeage MICKEY zien (zijn rechterarm, in beeld links)
export const FEATHERSTONE = { bouw: 'smal', dracht: 'spijker', jas: 'spijker', onder: 'creme', broek: 'zwart', schoen: ['#8a6a4a', '#4f3826'], huid: 'licht', haar: 'lichtblond', kapsel: 'veer', w: 56, kin: 27, wallen: true, oog: [17, 20], neus: 0.8, tatoeage: 'MICKEY' };
export const featherstone = met(FEATHERSTONE);
// Zelfde man met de pruik, hoed en bril: alleen voor zijn schaduw (h1, h24). Nooit zelf zo in beeld
export const featherstoneSchaduw = (P = {}) => figuur({ ...FEATHERSTONE, pruik: true, hoed: 'vilt', zonnebril: 1, ...P });
// Billy Bokun: zachte ronde kin, wijnvlek op de wang (in beeld links), wijnrood windjack
export const BOKUN = { bouw: 'gewoon', dracht: 'windjack', jas: 'wijn', onder: 'creme', broek: 'bruin', huid: 'roze', haar: 'bruin', kapsel: 'kort', w: 66, kin: 46, rond: 1, wijnvlek: 1, neus: 1.1 };
export const bokun = met(BOKUN);
// Vermomd: ander silhouet. Losse delen kunnen uit: hoed: undefined, zonnebril: 0, snor: false
export const bokunVermomd = (P = {}) => figuur({ ...BOKUN, pruik: true, hoed: 'vilt', zonnebril: 1, snor: 'potlood', wijnvlek: 0, ...P });
// Kenneth Shannon: groot, platte pet, donkere trui met leren jas; sleutels in de hand met vastR: sleutels()
export const SHANNON = { bouw: 'groot', dracht: 'leer', jas: 'bruin', onder: 'zwart', broek: 'marine', huid: 'midden', haar: 'zwart', kapsel: 'kort', hoed: 'pet', w: 68, kin: 50, stoppels: true, neus: 1.25 };
export const shannon = met(SHANNON);
export const sleutels = () => line([[0, 6], [0, 22]], 5, '#8d97aa') + `<circle cx="0" cy="32" r="12" fill="none" stroke="#e0a93c" stroke-width="5"/>` + g(p([[-5, 0], [5, 0], [5, 34], [12, 34], [12, 42], [-5, 42]], '#d9dfe8', 3.5), { x: -4, y: 42, r: 14 }) + g(p([[-5, 0], [5, 0], [5, 30], [-5, 30]], '#a8b1c0', 3.5), { x: 6, y: 42, r: -16 });
// Eerste versies voor latere hoofdstukken, uit dezelfde basis
export const COONAN = { bouw: 'breed', dracht: 'coltrui', jas: 'grijs', broek: 'zwart', huid: 'roze', haar: 'rood', kapsel: 'kort', w: 68, kin: 52, neus: 1.3 };
export const coonan = met(COONAN);
export const SISSY = { bouw: 'vrouw', dracht: 'jurk', jas: 'petrol', onder: 'creme', huid: 'licht', haar: 'zwart', kapsel: 'krullen', w: 54, kin: 25, oorbellen: true, lippen: true, oog: [19, 22], neus: 0.7 };
export const sissy = met(SISSY);
export const KELLY = { bouw: 'lang', dracht: 'leer', jas: 'zwart', onder: 'wit', broek: 'spijker', huid: 'licht', haar: 'bruin', kapsel: 'achterover', w: 58, kin: 34, lang: 6 };
export const kelly = met(KELLY);
export const EDNA = { bouw: 'vrouw', dracht: 'regenjas', jas: 'camel', onder: 'wijn', broek: 'zwart', huid: 'licht', haar: 'blond', kapsel: 'bob', w: 54, kin: 27, lippen: true, neus: 0.8 };
export const edna = met(EDNA);
export const SPILLANE = { bouw: 'lang', dracht: 'pak', jas: 'marine', vest: true, das: 'wijn', pochet: true, broek: 'marine', huid: 'licht', haar: 'grijs', kapsel: 'achterover', w: 61, kin: 40, lijnen: true };
export const spillane = met(SPILLANE);
export const HOGAN = { bouw: 'klein', dracht: 'regenjas', jas: 'groen', onder: 'wit', broek: 'bruin', huid: 'roze', haar: 'bruin', kapsel: 'kaal', w: 58, kin: 30, sproeten: true };
export const hogan = met(HOGAN);
export const KNAPP = { bouw: 'dik', dracht: 'toga', jas: 'zwart', onder: 'wit', huid: 'licht', haar: 'grijs', kapsel: 'kaal', w: 62, kin: 36, bril: 'half', lijnen: true };
export const knapp = met(KNAPP);

// ---------- Bijrollen ----------
// Twee ooggetuigen van 1985 (rechtszaal en h14)
export const getuige = (i = 0, P = {}) => figuur({ ...[
  { bouw: 'dik', dracht: 'overhemd', jas: 'mosterd', ruit: true, broek: 'bruin', huid: 'midden', haar: 'grijs', kapsel: 'kaal', snor: 'borstel', bril: true, w: 66, kin: 46 },
  { bouw: 'vrouw', dracht: 'jurk', jas: 'paars', onder: 'roze', bloem: true, huid: 'donker', haar: 'zwart', kapsel: 'golf', w: 55, kin: 28, lippen: true, oorbellen: true },
][i % 2], ...P });
// Man die het bordje CLINTON plakt: keurig gemeentemannetje uit 1959
export const plakker = met({ bouw: 'klein', dracht: 'pak', jas: 'camel', vest: false, das: 'petrol', broek: 'bruin', huid: 'roze', haar: 'bruin', kapsel: 'kort', hoed: 'gleuf', hoedkleur: ['#a8844e', '#604626', '#3f281e'], bril: true, w: 58, kin: 30 });
// Vrouw bij de was (1959)
export const wasvrouw = met({ bouw: 'vrouw', dracht: 'jurk', jas: 'petrol', onder: 'creme', schort: true, huid: 'licht', haar: 'rood', kapsel: 'golf', w: 55, kin: 29, neus: 0.9, brow: -0.3, mond: 0.5 });
// Kinderen 0..3 en een postbode
export const kind = (i = 0, P = {}) => figuur({ ...[
  { bouw: 'kind', dracht: 'tshirt', jas: 'wit', onder: 'wijn', strepen: true, broek: 'spijker', huid: 'licht', haar: 'rood', kapsel: 'kort', sproeten: true },
  { bouw: 'kind', dracht: 'jurk', jas: 'mosterd', onder: 'creme', huid: 'midden', haar: 'bruin', kapsel: 'staart' },
  { bouw: 'peuter', dracht: 'tshirt', jas: 'groen', broek: 'bruin', huid: 'roze', haar: 'blond', kapsel: 'kort' },
  { bouw: 'kind', dracht: 'overhemd', jas: 'petrol', broek: 'grijs', huid: 'donker', haar: 'zwart', kapsel: 'kort', hoed: 'klep', hoedkleur: 'wijn' },
][i % 4], w: 65, kin: 44, rond: 1, neus: 0.45, oog: [18, 27], brow: -0.6, mond: 0.8, ...P });
export const postbode = met({ bouw: 'lang', dracht: 'overhemd', jas: ['#7d9cc0', '#46668c', '#a8c2dc'], broek: 'marine', huid: 'donker', haar: 'zwart', kapsel: 'kort', hoed: 'post', snor: 'borstel', w: 60, kin: 36 });
// Buurtbewoners 0..5: voorbijgangers in kleding van rond 1985 (tijd: 1959 maakt er hoeden en jurken van)
const BUURT = [
  { bouw: 'gewoon', dracht: 'windjack', jas: 'petrol', streep: ['#e0a93c', '#8a5a1c'], broek: 'spijker', haar: 'bruin', kapsel: 'mat', snor: 'hang', huid: 'licht' },
  { bouw: 'vrouw', dracht: 'regenjas', jas: 'roest', onder: 'creme', broek: 'zwart', haar: 'blond', kapsel: 'golf', lippen: true, huid: 'roze', w: 54, kin: 28 },
  { bouw: 'groot', dracht: 'overhemd', jas: 'roest', ruit: true, broek: 'marine', haar: 'zwart', kapsel: 'kort', huid: 'donker', hoed: 'klep' },
  { bouw: 'lang', dracht: 'pak', jas: 'grijs', das: 'mosterd', haar: 'grijs', kapsel: 'kort', huid: 'licht', bril: true, kin: 32 },
  { bouw: 'vrouw', dracht: 'jurk', jas: 'wijn', onder: 'roze', bloem: true, haar: 'grijs', kapsel: 'golf', bril: true, huid: 'midden', w: 55, kin: 30 },
  { bouw: 'dik', dracht: 'trui', jas: 'groen', onder: 'creme', broek: 'bruin', haar: 'rood', kapsel: 'kaal', huid: 'roze', kin: 46 },
];
export const buurt = (i = 0, P = {}) => figuur({ ...BUURT[((i % 6) + 6) % 6], ...P });

// ---------- Losse arm van buiten beeld: kort en gebogen ----------
// lijn: dikte van de contour; gebruik 0.6 als de arm op s 1.8 of groter staat
// wie: bokun | featherstone | getuige0 | getuige1 | plakker | kaart (roodgestreepte mouw die het potlood houdt) | pak. De greep komt op (0,0); van: hoek waar de arm vandaan komt (0 rechts, 90 onder, 180 links, 270 boven)
const MOUW = { bokun: ['wijn', 'roze', 32], featherstone: ['spijker', 'licht', 28], getuige0: ['mosterd', 'midden', 34], getuige1: ['paars', 'donker', 24], plakker: ['camel', 'roze', 27], kaart: ['petrol', 'midden', 30], pak: ['marine', 'licht', 31], shannon: ['bruin', 'midden', 38], coonan: ['grijs', 'roze', 40] };
export function losseArm({ lijn = 1, wie = 'bokun', van = 60, hand: soort = 'greep', vast = '', knik = 1, hr = 0, duim = 1 } = {}) {
  const [c, h, aw] = MOUW[wie], K = kl(c), S = { l1: 1100, l2: 122, aw: aw * 1.15, pw: aw * 0.66, hs: aw / 29, mouw: [K[0], K[1]], huid: HUID[h], manchet: ['pak', 'plakker'].includes(wie) ? ['#f2ecdd', '#aba593'] : [K[1], K[1]], ml: 15 }, a = (van * Math.PI) / 180, l2 = S.l2 + GREEP * S.hs, e = a - knik * 0.5, b = a + knik * 0.18, ex = Math.cos(e) * l2, ey = Math.sin(e) * l2, sx = ex + Math.cos(b) * S.l1, sy = ey + Math.sin(b) * S.l1;
  return dun(arm(S, Math.cos(a) >= 0 ? 1 : -1, [sx, sy], [0, 0], { hand: soort, vast, hr, duim, buig: (ex - sx) * (0 - sy) - (ey - sy) * (0 - sx) > 0 ? -1 : 1 }), lijn);
}

// Maakt lijnen dunner van iets dat groot getekend wordt (zodat ze bij de rest van het beeld passen)
export const dun = (svg, k = 0.6) => svg.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${(v * k).toFixed(2)}"`);

// ---------- Bokun van heel dichtbij (kaptafel, h1 en h13) ----------
// Oorsprong: onderkant van de kin. Hoofd 430 breed, 660 hoog (met pruik 720, met hoed 800), ogen op y -350, snor op y -128, wang met wijnvlek op (135, -235) in spiegelbeeld.
// spiegel: true (standaard) = spiegelbeeld, dus de wijnvlek rechts in beeld. wijnvlek 0..1 is hoeveel er nog te zien is (schmink veegt van onder naar boven)
// pruik, pruikR (graden), pruikY (omhoog), hoed (hoedY, hoedR), bril 0..1 (schuift omlaag op zijn plek), snorK 0..1, duister 0..1: harde schaduw over de ogen, zolang het gezicht geheim is
// look, lookY, blink, brow, mond (-1..1)
export function bokunGroot({ spiegel = true, wijnvlek = 1, pruik = false, pruikR = 0, pruikY = 0, hoed = false, hoedY = 0, hoedR = 0, bril = 0, snorK = 0, duister = 0, look = 0, lookY = 0, blink = 0, brow = 0, mond = 0, kr = 0 } = {}) {
  const [v, s] = HUID.roze, K = STOF.wijn, [h, hs, hl] = HAAR.bruin, [c, cs, cl] = HAAR.pruik, kin = [[204, -150], [158, -48], [92, 16], [-92, 16], [-158, -48], [-204, -150]], face = [[-202, -600], [202, -600], [216, -330], ...kin, [-216, -330]];
  const oor = (z) => p([[z * 206, -390], [z * 262, -412], [z * 274, -350], [z * 250, -262], [z * 206, -246]], z < 0 ? v : s, 8) + line([[z * 226, -374], [z * 250, -378], [z * 240, -310]], 6, z < 0 ? s : '#7a4035');
  const vlek = [[-206, -318], [-168, -334], [-112, -306], [-92, -248], [-118, -196], [-160, -166], [-198, -196]], oh = 46 * (1 - blink), lx = look * 20;
  const oog = (z) => { const x = z * 92, t = -374 + 20 * blink; return blink > 0.6 ? line([[x - 54, -346], [x, -336], [x + 54, -346]], 9) : f([[x - 54, t + 6], [x - 30, t - 6], [x + 34, t - 6], [x + 56, t + 8], [x + 40, t + oh], [x - 36, t + oh]], z < 0 ? '#f6efdf' : '#cdbfae') + [[23, '#6b4a2c'], [11, INK]].map(([r, c]) => f(snij(snij(veelhoek(x + lx, t + 18 + lookY * 12, r, 18), t - 2), t + oh - 1, -1), c)).join('') + ell(x + lx - 9, t + 9 + lookY * 12, 5, 5, '#fff8e6') + line([[x - 58, t + 10], [x - 32, t - 6], [x + 36, t - 6], [x + 60, t + 10]], 11) + line([[x - 34, t + oh + 1], [x + 38, t + oh + 1]], 5, z < 0 ? s : '#7a4035') + line([[x - 42, t - 24], [x + 40, t - 24]], 5, z < 0 ? s : '#7a4035'); };
  const wenk = (z) => { const x = z * 94, i = -428 + brow * 20, u = -440 - brow * 12; return p([[x - z * 58, i - 12], [x + z * 10, u - 18], [x + z * 64, u + 8], [x + z * 8, u + 10], [x - z * 56, i + 12]], z < 0 ? h : hs, 5); };
  let u = p([[-104, -60], [104, -60], [128, 120], [0, 200], [-128, 120]], s, 8) + f([[-100, 20], [100, 20], [118, 70], [0, 92], [-118, 70]], '#7a4035');
  u += p([[-470, 330], [-430, 190], [-170, 96], [0, 300], [170, 96], [430, 190], [470, 330]], K[0], 9) + f([[120, 200], [170, 100], [428, 194], [464, 330], [110, 330]], K[1]) + p([[-96, 150], [0, 196], [96, 150], [60, 330], [-60, 330]], '#eadfc4', 7) + p([[-176, 70], [-120, 50], [-8, 250], [-70, 306], [-214, 150]], K[2], 9) + p([[176, 70], [120, 50], [8, 250], [70, 306], [214, 150]], K[0], 9);
  if (pruik) u += g(p([[-250, -520], [250, -520], [318, -300], [300, 40], [236, 0], [200, 74], [140, -40], [-140, -40], [-200, 74], [-236, 0], [-300, 40], [-318, -300]], cs, 9), { r: pruikR, y: -pruikY });
  u += oor(-1) + oor(1) + f(face, v) + f([[104, -600], [202, -600], [216, -330], [204, -150], [158, -48], [92, 16], [34, 16], [116, -120], [104, -350]], s);
  if (wijnvlek > 0.01) { const y = lerp(-334, -166, wijnvlek); u += f(snij(vlek, y, -1), '#b0405a'); }
  if (wijnvlek < 0.99) { const y = lerp(-334, -166, wijnvlek); const d = snij(vlek.map(([x, q]) => [x * 1.02 + 5, q * 1.02 + 4]), y); if (d.length > 2) u += f(d, '#f6c8ae', 0.75); }
  u += oog(-1) + oog(1) + (hoed && bril > 0.9 ? '' : wenk(-1) + wenk(1)) + f([[8, -350], [36, -330], [72, -214], [4, -178]], s) + line([[10, -312], [-30, -212], [-10, -180], [34, -180], [74, -208]], 9) + line([[-52, -160], [-62, -120]], 6, s) + line([[66, -160], [78, -120]], 6, '#7a4035');
  u += f([[-52, -72 - mond * 8], [-14, -88], [4, -80], [22, -88], [62, -72 - mond * 8], [30, -48], [-22, -48]], '#c4705f') + line([[-64, -72 - mond * 14], [-30, -70 + mond * 3], [36, -70 + mond * 3], [74, -72 - mond * 14]], 9) + line([[-26, -34], [34, -34]], 6, s) + line([[-20, -2], [26, -2]], 6, s);
  if (snorK > 0.01) { const deel = (a, b, k) => Array.from({ length: 6 }, (_, i) => { const q = (i / 5) * k; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(q * Math.PI * 0.8) * 13]; }); u += line(deel([-84, -112], [-6, -140], clamp(snorK * 2)), 14, '#2b1a16') + (snorK > 0.5 ? line(deel([92, -112], [22, -140], clamp(snorK * 2 - 1)), 14, '#2b1a16') : ''); }
  u += line(face, 9) + line([face[face.length - 1], face[0]], 9);
  if (duister > 0.01) { const y = lerp(-600, -250, duister); u += f([[-200, -600], [200, -600], [214, Math.min(y, -330)], [lerp(214, 209, duister), y], [-lerp(214, 209, duister), y + 18], [-214, Math.min(y, -330)]], '#1a1024', 0.93); }
  if (pruik) u += g(p([[-300, 36], [-326, -210], [-300, -430], [-214, -612], [-70, -716], [104, -716], [232, -606], [306, -430], [328, -206], [300, 36], [252, -30], [212, 40], [196, -190], [202, -380], [132, -470], [60, -430], [0, -496], [-90, -412], [-156, -456], [-204, -360], [-198, -180], [-214, 40], [-252, -30]], c, 10) + f([[96, -708], [102, -710], [226, -602], [298, -428], [318, -206], [296, 10], [254, -44], [216, 10], [204, -190], [210, -388], [146, -480], [72, -446], [130, -600]], cs) + [[[-64, -704], [-150, -560], [-130, -470]], [[-240, -560], [-290, -340], [-276, -90]], [[30, -706], [70, -570], [50, -470]], [[-236, -400], [-246, -200]], [[-270, -240], [-262, -60]]].map((l) => line(l, 7, cs)).join('') + f([[-196, -600], [-84, -690], [-106, -612], [-236, -488]], cl), { r: pruikR, y: -pruikY });
  else u += p([[-214, -380], [-232, -540], [-196, -660], [-60, -712], [130, -700], [216, -620], [234, -520], [214, -380], [196, -500], [150, -570], [-40, -590], [-170, -560], [-196, -500]], h, 10) + f([[90, -698], [128, -694], [210, -616], [226, -518], [213, -420], [200, -506], [156, -578], [60, -584]], hs) + f([[-180, -640], [-60, -696], [-40, -654], [-196, -580]], hl);
  if (bril > 0.01) u += g(dun(zonnebril(), 0.55), { y: lerp(-760, -350, bril), s: 2.3, op: clamp(bril * 6) }) + (bril > 0.98 ? [-1, 1].map((z) => line([[z * 206, -400], [z * 240, -384]], 12)).join('') : '');
  if (hoed) u += g(p([[-236, -520], [-214, -760], [-120, -826], [0, -780], [120, -826], [214, -760], [236, -520]], KW.hoed, 10) + f([[60, -796], [120, -820], [207, -754], [226, -526], [96, -526]], KW.hoedS) + p([[-240, -610], [240, -610], [246, -520], [-246, -520]], '#1d1526', 8) + p([[-400, -516], [-240, -548], [240, -548], [400, -516], [300, -462], [-300, -462]], KW.hoed, 10) + f([[90, -540], [240, -540], [376, -514], [294, -470], [110, -470]], KW.hoedS) + line([[-176, -740], [-190, -650]], 9, '#6f6482'), { y: -hoedY, r: hoedR }) + (hoedY < 20 ? f([[-202, -462], [202, -462], [208, -420], [-208, -405]], '#1a1024', 0.45) : '');
  return g(u, { sx: spiegel ? -1 : 1, r: kr });
}
