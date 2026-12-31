// Voorwerpen voor de video over Vrain-Lucas. Elk voorwerp staat rond zijn eigen oorsprong (0,0); plaats het met g(..., {x, y, s, r}).
import { p, f, o, line, ell, rect, g, text, lerp, clamp, INK } from './teken.mjs';

export const PAPIER = '#efe0b8', PAPIER_S = '#b89c68', KRAS = '#4a3626', GOUD = '#e0ae3c', GOUD_S = '#8a6320', ROOD = '#c23a32', ROOD_S = '#741827', BLAUW = '#2f5aa0', WIT = '#f4ead2';
const rnd = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

// Krabbels: hoekige golflijn, nooit leesbaar
export function krabbel(x, y, b, zaad = 0, kleur = KRAS, sw = 4) {
  const l = [];
  for (let k = 0, q = 0; q < b; k++, q += 7 + rnd(zaad * 31 + k) * 9) l.push([x + q, y + (k % 2 ? -1 : 1) * (2 + rnd(zaad * 17 + k) * 7)]);
  return line(l, sw, kleur);
}

// Brief, 170 x 220, oorsprong in het midden. naam: label onderaan. vol: 0..1 hoeveel er al geschreven staat
export function brief({ naam = '', zaad = 1, vol = 1, zegel = false, gloed = false, sw = 5 } = {}) {
  const v = [[-85, -106], [-40, -110], [30, -106], [86, -110], [82, -20], [86, 60], [84, 108], [-20, 112], [-86, 108], [-82, 30]];
  const n = naam ? 5 : 7;
  let s = f(v, gloed ? '#fff3c4' : PAPIER) + f([[86, -110], [82, -20], [86, 60], [84, 108], [20, 111], [58, 40], [60, -108]], gloed ? '#f0cf7a' : '#d3ba84') + f([[84, 108], [84, 74], [48, 110]], PAPIER_S);
  for (let i = 0; i < n; i++) {
    const k = clamp(vol * n - i), b = (i === 0 ? 70 : i === n - 1 ? 76 : 128) * k;
    if (b > 4) s += krabbel(-64, -80 + i * 24, b, zaad * 7 + i);
  }
  s += o(v, sw);
  if (naam) s += p([[-76, 44], [76, 44], [76, 88], [-76, 88]], '#5a2030', 4) + text(naam, 0, 79, Math.min(34, 270 / naam.length + 4), { sw: 0, ls: 1 });
  if (zegel) s += p([[40, 40], [62, 34], [76, 48], [72, 68], [52, 76], [36, 62]], ROOD, 4) + f([[56, 40], [70, 50], [68, 64], [52, 70]], ROOD_S);
  return s;
}
// Opgevouwen brief, 150 x 96, met lakzegel. Oorsprong in het midden
export const briefDicht = ({ sw = 5 } = {}) => {
  const v = [[-75, -46], [75, -50], [77, 46], [-74, 49]];
  return f(v, PAPIER) + f([[-74, 49], [0, -2], [77, 46]], '#d3ba84') + line([[-75, -46], [0, 6], [75, -50]], 4) + o(v, sw) + p([[-16, -10], [4, -18], [18, -4], [14, 16], [-6, 20], [-19, 8]], ROOD, 4) + f([[4, -14], [15, -3], [12, 13], [-3, 17]], ROOD_S);
};

// Prijskaartje aan een touwtje. Oorsprong: het ophangpunt boven aan het touw. zwaai in graden
export function prijskaartje({ tekst = '5 FR.', zwaai = 0, touw = 46 } = {}) {
  const regels = tekst.split('\n'), b = Math.max(62, Math.max(...regels.map((q) => q.length)) * 12.5), h = 64 + (regels.length - 1) * 46;
  return g(line([[0, 0], [-7, touw * 0.5], [0, touw + 12]], 4, '#d9c391') +
    p([[-24, touw], [24, touw], [b, touw + 24], [b, touw + 24 + h], [-b, touw + 24 + h], [-b, touw + 24]], '#f4e2a8', 5) + f([[b - 16, touw + 18], [b, touw + 24], [b, touw + 24 + h], [-b, touw + 24 + h], [-b + 4, touw + 12 + h], [b - 16, touw + 12 + h]], '#c2a050') +
    o([[-24, touw], [24, touw], [b, touw + 24], [b, touw + 24 + h], [-b, touw + 24 + h], [-b, touw + 24]], 5) + ell(0, touw + 14, 7, 7, INK) + regels.map((q, i) => text(q, 0, touw + 73 + i * 46, 44, { fill: '#a8242c', stroke: '#a8242c', sw: 0 })).join(''), { r: zwaai });
}

// Woordenboek, dicht 200 x 260. Oorsprong: midden onder van het dichte boek.
// open 0..1: het kaft klapt naar links open; op 1 ligt er een dubbele pagina van 400 breed (van -300 tot 100). De bladzijden zijn leeg.
export function woordenboek({ open = 0, titel = 'FRENCH', kaft = '#2f4f8a', kaftS = '#182a50', oud = '', plaat = '' } = {}) {
  const c = Math.cos(open * Math.PI), h = 260;
  const blad = f([[-88, -248], [90, -248], [90, -12], [-88, -12]], WIT) + f([[-88, -248], [-52, -248], [-60, -12], [-88, -12]], '#c9b88e');
  const kaftVoor = (q) => { const X = (x) => -100 + (x + 100) * q; return p([[X(-100), 0], [X(-100), -h], [X(100), -h - (1 - Math.abs(q)) * 26], [X(100), -(1 - Math.abs(q)) * 26]], q > 0 ? kaft : kaftS, 6); };
  let s = p([[-100, 0], [-100, -h], [104, -h], [112, -h + 12], [112, 10], [-90, 10]], kaftS, 6) + p([[-94, -4], [-94, -h + 6], [100, -h + 6], [104, -h + 14], [104, 2], [-88, 2]], '#d8c59a', 4) +
    [0, 1, 2].map((i) => line([[95 + i * 4, -h + 10], [95 + i * 4, 0]], 2, '#8c7748')).join('') + blad;
  if (c > 0) {
    s += kaftVoor(c);
    if (c > 0.6) s += g(f([[-100, 0], [-100, -h], [-74, -h], [-74, 0]], kaftS) + f([[-60, -238], [86, -238], [86, -230], [-60, -230]], GOUD) + f([[-60, -30], [86, -30], [86, -22], [-60, -22]], GOUD) +
      (plaat || (text(titel, 13, -128, Math.min(58, 330 / titel.length), { fill: '#ffd24a', sw: 7, ls: 1 }) + f([[13, -112], [26, -98], [13, -84], [0, -98]], GOUD))) + oud + o([[-100, 0], [-100, -h], [100, -h], [100, 0]], 6), { x: -100 * (1 - c), sx: c });
  } else {
    s += kaftVoor(c) + g(f([[-90, -250], [88, -250], [88, -10], [-90, -10]], '#e6d9b8') + f([[-90, -250], [-60, -250], [-54, -10], [-90, -10]], '#b9a678') + o([[-90, -250], [88, -250], [88, -10], [-90, -10]], 4), { x: -100 * (1 - c), sx: c, y: (1 + c) * -14 }) + line([[-100, 4], [-100, -h]], 7);
  }
  return s;
}
// Gewoon boek, staand met de rug naar ons toe. Oorsprong: midden onder
export const boekrug = (i = 0, b = 34, h = 150) => {
  const [a, d] = [['#8d2f34', '#4d141d'], ['#3a5a4a', '#1b3029'], ['#b5803a', '#6b421f'], ['#3c4a78', '#1c2546'], ['#6a3d66', '#351b36'], ['#a89568', '#65573a']][i % 6];
  return p([[-b / 2, 0], [-b / 2, -h], [b / 2, -h], [b / 2, 0]], a, 4) + f([[b * 0.1, -2], [b * 0.1, -h + 2], [b / 2 - 2, -h + 2], [b / 2 - 2, -2]], d) + f([[-b / 2 + 2, -h * 0.82], [b / 2 - 2, -h * 0.82], [b / 2 - 2, -h * 0.76], [-b / 2 + 2, -h * 0.76]], GOUD) + (i % 2 ? f([[-b / 2 + 2, -h * 0.24], [b / 2 - 2, -h * 0.24], [b / 2 - 2, -h * 0.19], [-b / 2 + 2, -h * 0.19]], GOUD) : '');
};

// Appel, straal ongeveer 44, oorsprong in het midden. lint: blauw-wit-rood. hap 0..1
export function appel({ lint = false, hap = 0 } = {}) {
  const v = [[-10, -34], [-30, -42], [-46, -22], [-46, 10], [-28, 38], [-6, 42], [6, 38], [28, 38], [46, 10], [46, -22], [30, -42], [10, -34]];
  let s = line([[0, -32], [4, -56]], 7, '#5a3a20') + p([[4, -50], [22, -68], [44, -62], [26, -46]], '#5f9a4a', 4) + f(v, '#cf3535') + f([[30, -42], [46, -22], [46, 10], [28, 38], [6, 38], [-6, 42], [-20, 40], [16, 14], [22, -20]], '#7c1524') + f([[-34, -22], [-24, -30], [-22, -12], [-32, -4]], '#f39a86') + o(v, 6);
  if (hap > 0) {
    const rand = [[30, -42], [38, -30], [28, -24], [18, -13], [28, -3], [19, 9], [30, 15], [43, 17], [28, 38]], w = [...v.slice(0, 7), ...rand.slice().reverse(), v[11]];
    s = line([[0, -32], [4, -56]], 7, '#5a3a20') + p([[4, -50], [22, -68], [44, -62], [26, -46]], '#5f9a4a', 4) + f(w, '#cf3535') + f([[43, 17], [28, 38], [6, 38], [-6, 42], [-20, 40], [6, 24]], '#7c1524') + f([[-34, -22], [-24, -30], [-22, -12], [-32, -4]], '#f39a86') +
      p([[38, -30], [28, -24], [18, -13], [28, -3], [19, 9], [30, 15], [43, 17], [22, 25], [5, 12], [14, -2], [5, -15], [18, -31]], '#f6e7bd', 4) + o(w, 6);
  }
  if (lint) {
    const band = (y0, y1, c) => f([[-45, y0], [0, y0 + 9], [45, y0], [45, y1], [0, y1 + 9], [-45, y1]], c);
    s += band(-12, -4, BLAUW) + band(-4, 4, WIT) + band(4, 12, ROOD) + line([[-46, -12], [0, -3], [46, -12]], 4) + line([[-46, 12], [0, 21], [46, 12]], 4) +
      [[-1, BLAUW], [1, ROOD]].map(([k, c]) => p([[k * 4, 4], [k * 32, -14], [k * 34, 16]], c, 4) + p([[k * 4, 8], [k * 22, 46], [k * 8, 42], [k * 2, 20]], c, 4)).join('') + p([[-9, -4], [9, -4], [9, 14], [-9, 14]], WIT, 4);
  }
  return s;
}
// Los lint, zoals het op de vloer valt. Oorsprong in het midden
export const lint = (golf = 0) => [[-10, BLAUW], [0, WIT], [10, ROOD]].map(([y, c]) => line([-70, -35, 0, 35, 70].map((x, i) => [x, y + Math.sin(i * 1.6 + golf) * 12]), 10, c)).join('');

// Stempel. Oorsprong: midden van de knop (de greep); de zool zit op y = 112
export function stempel({ tekst = 'OBJECTION' } = {}) {
  return p([[-14, 10], [14, 10], [20, 66], [-20, 66]], '#6b421f', 5) + f([[2, 12], [12, 12], [18, 64], [4, 64]], '#3a2212') + p([[-26, -22], [-12, -36], [12, -36], [26, -22], [26, 8], [14, 20], [-14, 20], [-26, 8]], '#a5713f', 5) + f([[6, -34], [12, -34], [24, -21], [24, 7], [13, 18], [2, 18]], '#5f3b20') +
    p([[-92, 62], [92, 62], [100, 104], [-100, 104]], '#8a5530', 6) + f([[30, 64], [90, 64], [98, 102], [36, 102]], '#4d2d18') + p([[-100, 102], [100, 102], [100, 114], [-100, 114]], ROOD_S, 4) + text(tekst, 0, 97, 34, { sw: 5, ls: 2 });
}
// Afdruk op papier of in beeld. Oorsprong in het midden, ongeveer 420 x 110
export const afdruk = ({ tekst = 'OBJECTION', r = -8, kleur = '#d8303a' } = {}) => {
  const b = tekst.length * 25 + 26;
  const rand = (d, sw) => `<polygon points="${-b + d},${-56 + d} ${b - d},${-56 + d} ${b - d},${56 - d} ${-b + d},${56 - d}" fill="none" stroke="${kleur}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return g(`<polygon points="${-b},-56 ${b},-56 ${b},56 ${-b},56" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>` + rand(0, 10) + rand(13, 4) + text(tekst, 0, 31, 84, { fill: kleur, sw: 12, ls: 3 }), { r });
};

// Ganzenveer. Oorsprong: het grijppunt; de punt zit op (0, 52), de veer loopt naar (0, -210)
export function ganzenveer({ inkt = true } = {}) {
  const v = [[-4, -30], [-30, -70], [-34, -130], [-18, -190], [10, -226], [24, -190], [28, -140], [18, -126], [27, -100], [14, -86], [18, -62], [4, -30]];
  return p([[-4, -30], [4, -30], [3, 34], [0, 52], [-3, 34]], '#e6d6b0', 4) + (inkt ? f([[-3, 32], [3, 32], [0, 54]], INK) : '') + f(v, '#f3ecdc') + f([[0, -30], [6, -216], [10, -226], [24, -190], [28, -140], [18, -126], [27, -100], [14, -86], [18, -62], [4, -30]], '#a9a3a0') + o(v, 5) + line([[0, -30], [6, -205]], 4, '#6b6262') + line([[-30, -92], [-14, -78]], 4) + line([[-32, -128], [-20, -118]], 4);
}
// Inktpot, oorsprong midden onder
export const inktpot = () => p([[-34, 0], [-40, -34], [-22, -52], [22, -52], [40, -34], [34, 0]], '#2f3f63', 5) + f([[8, -50], [22, -50], [38, -34], [32, -3], [14, -3]], '#141c33') + f([[-30, -30], [-20, -42], [-16, -40], [-24, -12], [-28, -12]], '#7f95c4') + p([[-20, -52], [20, -52], [24, -68], [-24, -68]], '#4a5f8c', 5) + ell(0, -67, 17, 4, INK);
// Kaars op een blaker, oorsprong midden onder. t laat de vlam flakkeren
export function kaars(t = 0, { h = 90, aan = true } = {}) {
  const z = Math.sin(t * 7.3) * 5 + Math.sin(t * 12.1) * 3, q = 1 + Math.sin(t * 9.7) * 0.1;
  return p([[-52, 0], [-60, -16], [60, -16], [52, 0]], GOUD, 5) + f([[14, -14], [57, -14], [50, -2], [14, -2]], GOUD_S) + p([[-20, -16], [-20, -h], [-8, -h - 8], [20, -h + 4], [20, -16]], '#f0e2c0', 5) + f([[5, -18], [5, -h - 2], [18, -h + 5], [18, -18]], '#b59f74') + p([[-22, -h + 6], [-12, -h + 6], [-13, -h + 34], [-20, -h + 30]], '#f0e2c0', 3) + line([[0, -h], [1, -h - 14]], 5) +
    (aan ? g(f([[-15, 0], [-19, -20], [z, -66], [17, -20], [13, 0], [0, 8]], '#f0932e') + f([[-8, 2], [-10, -14], [z * 0.6, -40], [9, -14], [7, 2]], '#ffe38a'), { x: 1, y: -h - 10, sy: q }) : '');
}

// Vergrootglas met doorzichtige lens. Oorsprong: het midden van de greep; het midden van de lens zit op (0, -140), straal 66
export function vergrootglas({ achterlens = '' } = {}) {
  const r = Array.from({ length: 12 }, (_, i) => [Math.cos((i * Math.PI) / 6) * 66, -140 + Math.sin((i * Math.PI) / 6) * 66]);
  const pt = r.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
  return p([[-11, 46], [11, 46], [9, -72], [-9, -72]], '#8a5530', 5) + f([[2, 44], [9, 44], [7, -70], [2, -70]], '#4d2d18') + f(r, '#cfe6ea', 0.35) + achterlens + f([[-52, -160], [-26, -190], [-12, -194], [-46, -124]], '#ffffff', 0.5) +
    `<polygon points="${pt}" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/><polygon points="${pt}" fill="none" stroke="${GOUD}" stroke-width="10" stroke-linejoin="round"/>`;
}
// Medaille aan een lint. Oorsprong: midden boven, waar het lint begint; de schijf (straal 40) zit op y = 96. schijf: true geeft alleen de schijf. los: opgevouwen lint, plat op tafel
export function medaille({ los = false, schijf = false } = {}) {
  const c = Array.from({ length: 10 }, (_, i) => [Math.cos((i * Math.PI) / 5 + 0.31) * 42, 96 + Math.sin((i * Math.PI) / 5 + 0.31) * 42]);
  const band = schijf ? '' : los ? p([[-10, 58], [-60, 44], [-84, 70], [-50, 80], [-20, 72]], BLAUW, 5) + p([[10, 58], [54, 36], [88, 52], [60, 74], [18, 72]], '#1c3766', 5) : p([[-34, 0], [-12, 0], [10, 56], [-8, 62]], BLAUW, 5) + p([[34, 0], [12, 0], [-10, 56], [8, 62]], '#1c3766', 5);
  return band + f(c, GOUD) + f([c[0], c[1], c[2], c[3], [-4, 116], [22, 92], c[9]], GOUD_S) + o(c, 6) + f([[0, 70], [8, 88], [27, 89], [12, 101], [17, 119], [0, 109], [-17, 119], [-12, 101], [-27, 89], [-8, 88]], '#fff0b0') + (los ? '' : p([[-9, 50], [9, 50], [9, 60], [-9, 60]], GOUD, 4));
}

// Krijtbord, oorsprong in het midden. regels: teksten; k: 0..1 hoeveel er al staat (per teken)
export function krijtbord({ regels = ['27,000', '/ 8 YEARS', '= 9 A DAY'], k = 1, b = 640, h = 420, poten = true, maat = 100 } = {}) {
  const B = b / 2, H = h / 2;
  let over = Math.round(regels.join('').length * k), s = '';
  regels.forEach((q, i) => { const n = Math.min(q.length, over); over -= n; if (n > 0) s += text(q.slice(0, n), 0, (i - (regels.length - 1) / 2) * maat * 1.2 + maat * 0.38, maat, { sw: 0, ls: 4, fill: i === regels.length - 1 ? '#ffd24a' : '#f1efe4' }); });
  return (poten ? p([[-B + 40, H], [-B + 76, H], [-B + 26, H + 250], [-B - 8, H + 250]], '#6b421f', 6) + p([[B - 40, H], [B - 76, H], [B - 26, H + 250], [B + 8, H + 250]], '#4a2a16', 6) : '') +
    p([[-B - 26, -H - 26], [B + 26, -H - 26], [B + 26, H + 26], [-B - 26, H + 26]], '#8a5530', 7) + p([[-B, -H], [B, -H], [B, H], [-B, H]], '#23423a', 6) + f([[B * 0.5, -H + 3], [B - 3, -H + 3], [B - 3, H - 3], [B * 0.1, H - 3]], '#16302a') + s + p([[-B * 0.4, H + 12], [B * 0.4, H + 12], [B * 0.4, H + 28], [-B * 0.4, H + 28]], '#a5713f', 5) + p([[-40, H + 2], [4, H + 2], [4, H + 14], [-40, H + 14]], '#f1efe4', 3);
}

// Hamer van de rechter. Oorsprong: de greep; de kop zit op (0, -120)
export const hamer = () => p([[-9, 40], [9, 40], [8, -90], [-8, -90]], '#8a5530', 5) + p([[-62, -154], [62, -154], [62, -92], [-62, -92]], '#a5713f', 6) + f([[-60, -122], [60, -122], [60, -94], [-60, -94]], '#5f3b20') + p([[-46, -156], [-34, -156], [-34, -90], [-46, -90]], GOUD, 4) + p([[46, -156], [34, -156], [34, -90], [46, -90]], GOUD, 4);

// Reiskoffer, 230 x 150. Oorsprong: het handvat midden boven
export const koffer = ({ label = 'MARSEILLE' } = {}) => {
  const v = [[-115, 26], [115, 26], [115, 172], [-115, 172]];
  return line([[-34, 28], [-30, 0], [30, 0], [34, 28]], 16) + line([[-34, 28], [-30, 0], [30, 0], [34, 28]], 7, '#a5713f') + p(v, '#a0623a', 6) + f([[40, 28], [113, 28], [113, 170], [10, 170]], '#623619') +
    [-84, 72].map((x) => p([[x, 26], [x + 18, 26], [x + 18, 172], [x, 172]], '#4a2a16', 4) + p([[x - 2, 56], [x + 20, 56], [x + 20, 74], [x - 2, 74]], GOUD, 3)).join('') + g(p([[-78, -26], [78, -26], [78, 26], [-78, 26]], WIT, 4) + text(label, 0, 15, 36, { fill: '#a8242c', sw: 0, ls: 1 }), { x: 0, y: 116, r: -5 }) + o(v, 6);
};

// Stapel papier. Oorsprong: midden onder. h: hoogte, b: breedte. Hangt alleen van zaad af, dus groeit rustig mee als h stijgt
export function stapel(h = 200, { b = 180, zaad = 1, labels = [] } = {}) {
  const v = 17; let s = '', y = 0;
  const n = Math.max(0, Math.round(h / v));
  for (let i = 0; i < n; i++, y -= v) {
    const dx = (rnd(zaad * 53 + i) - 0.5) * 26, w = b / 2 - rnd(zaad * 19 + i) * 14, k = rnd(zaad * 7 + i);
    const kl = k < 0.2 ? '#d9c391' : k < 0.32 ? '#c9a878' : PAPIER;
    s += f([[dx - w, y], [dx - w + 2, y - v], [dx + w, y - v], [dx + w - 2, y]], kl) + f([[dx + w * 0.35, y], [dx + w * 0.42, y - v], [dx + w, y - v], [dx + w - 2, y]], '#a98e5c') + line([[dx - w, y], [dx - w + 2, y - v], [dx + w, y - v], [dx + w - 2, y]], 3.5) + (k > 0.75 ? line([[dx - w + 6, y - v / 2], [dx + w - 6, y - v / 2]], 2, '#8c7748') : '');
    if (i % 9 === 5) s += p([[dx - 30, y - 1], [dx - 4, y - 1], [dx - 4, y + 32], [dx - 17, y + 24], [dx - 30, y + 32]], i % 2 ? ROOD : BLAUW, 3);
  }
  if (n) s += p([[-b / 2 + 8, y], [-b / 2 + 34, y - 20], [b / 2 + 16, y - 20], [b / 2 - 8, y]], '#f8ecca', 5) + krabbel(-b / 2 + 40, y - 11, b * 0.55, zaad, KRAS, 3) + line([[-b / 2 - 6, 0], [b / 2, 0]], 5);
  labels.forEach((q, i) => { s += g(p([[-62, -19], [62, -19], [62, 19], [-62, 19]], '#5a2030', 4) + text(q, 0, 12, Math.min(32, 200 / q.length + 4), { sw: 0 }), { x: (i % 2 ? 1 : -1) * 6, y: -h * (0.3 + 0.32 * i), r: i % 2 ? 4 : -4 }); });
  return s;
}

// Hangbord voor de zolderdeur. Oorsprong: het ophangpunt
export const bordje = ({ regels = ['COMPLAINTS', 'WELCOME'], b = 250 } = {}) => line([[-b * 0.35, 56], [0, 0], [b * 0.35, 56]], 5, '#d9c391') + p([[-b / 2, 50], [b / 2, 50], [b / 2, 70 + regels.length * 58], [-b / 2, 70 + regels.length * 58]], '#a5713f', 6) + f([[b * 0.2, 53], [b / 2 - 3, 53], [b / 2 - 3, 67 + regels.length * 58], [b * 0.06, 67 + regels.length * 58]], '#7a4f2a') + ell(0, 0, 7, 7, INK) + regels.map((q, i) => text(q, 0, 108 + i * 56, 48, { sw: 7, ls: 1 })).join('');

// Pamflet voor de tenniswedstrijd, 130 x 170, oorsprong in het midden
export const pamflet = ({ kleur = '#efe0b8', zaad = 3 } = {}) => p([[-65, -85], [65, -85], [65, 85], [-65, 85]], kleur, 5) + f([[-44, -66], [44, -66], [44, -46], [-44, -46]], ROOD_S) + f([[24, -83], [63, -83], [63, 83], [42, 83]], '#b89c68', 0.6) + [0, 1, 2, 3, 4].map((i) => krabbel(-46, -24 + i * 22, i === 4 ? 50 : 90, zaad + i)).join('');

// Grafiek in een lijst, 420 x 300, oorsprong in het midden. punten in 0..1 (y omhoog); k: 0..1 hoever de lijn getekend is
export function grafiek({ titel = '', punten = [[0, 0.95], [0.2, 0.8], [0.35, 0.86], [0.6, 0.4], [0.8, 0.3], [1, 0]], k = 1, kleur = '#d8303a', b = 420, h = 300 } = {}) {
  const X = (x) => -b / 2 + 34 + x * (b - 68), Y = (y) => h / 2 - 34 - y * (h - 100), l = [];
  const n = (punten.length - 1) * k;
  punten.forEach((q, i) => { if (i <= n) l.push([X(q[0]), Y(q[1])]); else if (i - 1 < n) { const z = n - i + 1, a = punten[i - 1]; l.push([X(lerp(a[0], q[0], z)), Y(lerp(a[1], q[1], z))]); } });
  return p([[-b / 2 - 18, -h / 2 - 18], [b / 2 + 18, -h / 2 - 18], [b / 2 + 18, h / 2 + 18], [-b / 2 - 18, h / 2 + 18]], GOUD, 6) + f([[b / 2, -h / 2 - 15], [b / 2 + 15, -h / 2 - 15], [b / 2 + 15, h / 2 + 15], [-b / 2 - 15, h / 2 + 15], [-b / 2, h / 2], [b / 2, h / 2]], GOUD_S) + p([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]], PAPIER, 5) +
    [0.25, 0.5, 0.75].map((y) => line([[X(0), Y(y)], [X(1), Y(y)]], 2, '#c2a974')).join('') + line([[X(0), Y(1.05)], [X(0), Y(0)], [X(1), Y(0)]], 6) + (l.length > 1 ? line(l, 17) + line(l, 10, kleur) : '') + (titel ? text(titel, 0, -h / 2 + 50, 46, { sw: 8, ls: 1 }) : '');
}

// ---------- Toegevoegd voor hoofdstuk 3 ----------
// Liggend bundeltje brieven met een blauw-wit-rood lint, 180 x 74. Oorsprong: midden onder. gloed: verlicht papier
export function bundel({ gloed = false, strik = true } = {}) {
  let s = '';
  for (let i = 0; i < 4; i++) { const d = [0, 7, -5, 3][i], y = -i * 17; s += p([[d - 88, y], [d - 86, y - 17], [d + 86, y - 17], [d + 88, y]], gloed ? '#fff3c4' : PAPIER, 4) + f([[d + 34, y - 2], [d + 38, y - 15], [d + 84, y - 15], [d + 85, y - 2]], gloed ? '#f0cf7a' : '#a98e5c'); }
  if (!strik) return s;
  return s + [[-13, BLAUW], [-4, WIT], [5, ROOD]].map(([x, c]) => rect(x, -68, 9, 68, c)).join('') + o([[-13, 0], [-13, -69], [14, -69], [14, 0]], 4) +
    p([[0, -70], [-46, -102], [-54, -70]], BLAUW, 4) + p([[0, -70], [46, -102], [54, -70]], ROOD, 4) + p([[-11, -84], [11, -84], [11, -62], [-11, -62]], WIT, 4);
}
// Passer, oorsprong in het scharnier; de punten zitten op y = 150
export const passer = (open = 14) => [-1, 1].map((k) => g(p([[-8, 0], [8, 0], [4, 120], [0, 150], [-4, 120]], k < 0 ? GOUD : GOUD_S, 4), { r: -k * open })).join('') + p([[-7, -34], [7, -34], [9, -10], [-9, -10]], GOUD, 4) + ell(0, 0, 14, 14, GOUD, 4) + ell(0, 0, 5, 5, INK);
