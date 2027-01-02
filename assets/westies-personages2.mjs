// Personages deel 2 voor de video over de Westies: varianten, bijrollen, zithoudingen, schimmen, papieren poppetjes en nahoofden.
// Eigen ontwerpen; er is bewust geen gelijkenis gezocht met foto's van echte mensen of met de tv-serie.
// Oorsprong van elk figuur: op de grond, midden tussen de voeten; omhoog is negatief. Uitleg: bron/ontwerp-gids-personages2.md
import { p, f, o, line, ell, g, lerp, clamp, text, silhouet, INK } from './teken.mjs';
import { ledemaat } from './spoor-figuur.mjs';
import { KW, zonnebril, veelhoek, snij, blok } from './westies-voorwerpen.mjs';
import { figuur, met, maat, kl, dun, BOUW, KAPSEL, HAAR, HUID, STOF, FEATHERSTONE, COONAN, KELLY, SHANNON, SISSY, BOKUN, EDNA, HOGAN, SPILLANE, featherstone, coonan, kelly, shannon, sissy, bokun, buurt, aanTafel } from './westies-personages.mjs';

const mix = (a, b, k) => Object.fromEntries(Object.keys({ ...a, ...b }).map((q) => [q, lerp(a[q] ?? b[q], b[q] ?? a[q], k)]));
// Reeks varianten als functie (i, P). De basis van nummer i staat in functie.basis[i]
const reeks = (lijst, extra = {}) => Object.assign((i = 0, P = {}) => figuur({ ...extra, ...lijst[((i % lijst.length) + lijst.length) % lijst.length], ...P }), { basis: lijst.map((q) => ({ ...extra, ...q })) });
const GEVANG = ['#8fa0ad', '#54636f', '#bccad2'], LEGER = ['#7b8552', '#474e30', '#a3ab77'];

// ==================== Losse dingen die aan een figuur vastzitten ====================
// Handtas van Sissy. Greep op (0,0): hang hem met vastL/vastR, of zet hem neer met g(tas(), { x, y: y - 132 }). open 0..1; inhoud: svg met (0,0) op de rand van de opening
export const tas = ({ open = 0, inhoud = '' } = {}) => line([[-46, 46], [-30, -2], [30, -2], [46, 46]], 15) + line([[-46, 46], [-30, -2], [30, -2], [46, 46]], 7, KW.wijnL ?? '#c05a66') +
  (open > 0.05 ? p([[-72, 44], [-62, 44 - 22 * open], [62, 44 - 22 * open], [72, 44]], '#2a0f18', 6) + g(inhoud, { y: 44 }) : '') + p([[-72, 42], [72, 42], [84, 132], [-84, 132]], STOF.wijn[0], 7) + f([[24, 45], [69, 45], [80, 129], [30, 129]], STOF.wijn[1]) + (open > 0.05 ? '' : p([[-72, 42], [72, 42], [56, 80], [-56, 80]], STOF.wijn[2], 5)) + p([[-13, 70], [13, 70], [13, 92], [-13, 92]], KW.goud, 5);
// Telefoonhoorn van de bezoekkamer; greep op (0,0), staat rechtop. zij: 1 = aan het oor rechts in beeld
export const hoorn = ({ zij = 1, snoer = true } = {}) => g((snoer ? line([[-20, 66], [6, 92], [-6, 122], [14, 150], [0, 190]], 5, '#3a3848') : '') + p([[-34, -78], [-8, -84], [14, -60], [18, 0], [12, 58], [-10, 80], [-36, 72], [-38, 46], [-16, 40], [-10, 0], [-14, -44], [-36, -50]], '#3b3744', 6) + f([[0, -66], [11, -56], [14, 0], [9, 54], [-4, 68], [2, 0]], '#1d1a26'), { sx: zij });
// Prijskaartje aan een mouw (h7). Hangt aan de greep via vastR; dx, dy: van de greep naar de manchet
export const prijskaartje = ({ dx = 16, dy = -46, r = 0 } = {}) => line([[dx, dy], [dx + 14, dy + 26]], 3) + g(p([[0, -6], [16, 6], [16, 52], [-16, 52], [-16, 6]], '#f4ead2', 4.5) + ell(0, 8, 3.5, 3.5, INK) + line([[-8, 26], [8, 26]], 3.5, '#b8434e') + line([[-8, 37], [5, 37]], 3.5, '#8d7a62'), { x: dx + 14, y: dy + 28, r: -8 + r });
// Papieren boodschappentas met sinaasappels; greep op (0,0)
export const boodschappentas = ({ vol = true } = {}) => (vol ? [[-30, 6], [2, -4], [32, 8]].map(([x, y]) => ell(x, y, 21, 21, '#ef8a2c', 5) + ell(x - 6, y - 7, 5, 4, '#ffc07a')).join('') + p([[-50, 14], [-44, -38], [-32, -34], [-34, 14]], '#5f9a58', 4) : '') + p([[-58, 12], [58, 12], [64, 150], [-64, 150]], '#c49a5e', 6) + f([[18, 15], [55, 15], [61, 147], [24, 147]], '#8a6636') + line([[-58, 12], [-46, 22], [-34, 12], [-20, 22], [-6, 12], [8, 22], [22, 12], [36, 22], [48, 12], [58, 20]], 4, '#8a6636');
// Touw om een lijf: a en b zijn de halve breedte boven en onder
const touw = (y0, y1, a, b, n = 4) => Array.from({ length: n }, (_, i) => { const k = (i + 0.5) / n, y = lerp(y0, y1, k), w = lerp(a, b, k); return line([[-w, y - 5], [0, y + 5], [w, y - 3]], 15) + line([[-w, y - 5], [0, y + 5], [w, y - 3]], 8, '#d9b878'); }).join('');
// Opgezette kraag voor een staand of zittend figuur: bedekt de kaak (h22). Teken hem direct na het figuur, in dezelfde groep
export const kraagOp = (wie, P = {}) => { const m = maat(wie, P), q = { ...(wie.basis ?? wie), ...P }, K = kl(q.jas), y = m.kin, x = m.x; return p([[x - 84, y + 52], [x - 96, y - 44], [x - 62, y - 56], [x - 6, y + 62], [x - 34, y + 84]], K[2], 6) + p([[x + 84, y + 52], [x + 96, y - 44], [x + 62, y - 56], [x + 6, y + 62], [x + 34, y + 84]], K[0], 6) + f([[x + 62, y - 50], [x + 92, y - 42], [x + 80, y + 48], [x + 56, y + 62]], K[1]); };
export const metKraag = (wie) => Object.assign((P = {}) => wie(P) + kraagOp(wie, P), { basis: wie.basis });

// ==================== Houdingen: geven een stuk P terug, op maat van het personage ====================
// Gebruik: kelly({ ...H.bel(kelly, { zij: 1 }), kop: {...} }). Geef bij zitten dezelfde zithouding mee als tweede argument
export const H = {
  // Aan de telefoon achter het glas. De andere hand ligt op de richel: geef l of r zelf mee
  bel: (wie, P = {}, zij = 1) => { const m = maat(wie, P), pos = [m.x + zij * (m.oorX + 20), m.kin - 58 * m.ks]; return zij > 0 ? { r: pos, handR: 'greep', vastR: hoorn({ zij }), voorR: true } : { l: pos, handL: 'greep', vastL: hoorn({ zij }), voorL: true }; },
  // Denkbeeldige hoed opzetten: k 0 = handen laag, 1 = aan de rand
  hoed: (wie, P = {}, k = 1) => { const m = maat(wie, P), y = lerp(m.heup - 120, m.oog - 44, k), w = lerp(150, m.oorX + 30, k); return { l: [m.x - w, y], r: [m.x + w, y], handL: 'greep', handR: 'greep', voorL: k > 0.5, voorR: k > 0.5 }; },
  // Snor in de lucht tekenen: k 0..1 van links naar rechts
  snor: (wie, P = {}, k = 0.5) => { const m = maat(wie, P); return { r: [m.x + lerp(28, 74, k), m.neus + 22 - Math.sin(k * Math.PI) * 10], handR: 'schrijf', voorR: true }; },
  // Zonnebril aanwijzen: twee handen naast de ogen
  bril: (wie, P = {}) => { const m = maat(wie, P); return { l: [m.x - m.oorX - 24, m.oog + 8], r: [m.x + m.oorX + 24, m.oog + 8], handL: 'greep', handR: 'greep', voorL: true, voorR: true }; },
  // Fluisteren naar rechts (zij 1) of links
  fluister: (wie, P = {}, zij = 1) => { const q = { draai: zij * 0.6, leun: zij * 7 }, m = maat(wie, { ...P, ...q }), pos = [m.x + zij * (m.oorX - 6), m.mond - 4]; return { ...q, ...(zij > 0 ? { r: pos, handR: 'plat', hrR: 52, voorR: true } : { l: pos, handL: 'plat', hrL: -52, voorL: true }) }; },
  // Glas heffen: k 0..1
  proost: (wie, P = {}, k = 1, glas = '') => { const m = maat(wie, P); return { r: [m.x + m.schouderX + 62, lerp(m.heup - 60, m.kin + 6, k)], handR: 'greep', vastR: glas, voorR: true }; },
  // Hand op de mond, geschrokken of hoestend (Billy verslikt zich)
  hoest: (wie, P = {}) => { const m = maat(wie, P); return { r: [m.x + 26, m.mond + 12], handR: 'greep', voorR: true, leun: 5 }; },
  // Armen over elkaar
  over: (wie, P = {}) => { const m = maat(wie, P); return { l: [m.x + 58, m.schouder + 150], r: [m.x - 52, m.schouder + 128], handL: 'plat', handR: 'plat' }; },
  // Onderarmen op tafel: y = het tafelblad in figuureenheden, (blad - Y) / s. b: halve afstand tussen de handen
  tafel: (wie, P = {}, y = -330, b = 46) => { const m = maat(wie, P), x = (P.draai ?? 0) * 40; return { l: [x - b, y - 10], r: [x + b, y - 10], handL: 'plat', handR: 'plat', hrL: -38, hrR: 38 }; },
  // Typen of schrijven aan een blad op hoogte y (figuureenheden)
  typ: (t = 0, y = -330, b = 62) => ({ l: [-b, y + Math.max(0, Math.sin(t * 17)) * -12], r: [b, y + Math.max(0, Math.sin(t * 17 + 2)) * -12], handL: 'plat', handR: 'plat' }),
  schrijf: (x = 60, y = -330, t = 0) => ({ r: [x + Math.sin(t * 9) * 9, y + Math.cos(t * 13) * 3], l: [-70, y + 8], handR: 'schrijf', handL: 'plat' }),
  // Kin op de hand aan een tafel (blad op y)
  kinhand: (wie, P = {}) => { const m = maat(wie, P); return { r: [m.x + 44, m.kin + 26], handR: 'greep', voorR: false, kr: 5 }; },
};

// ==================== Varianten van de hoofdrollen ====================
// Jimmy als tiener: kleiner, warrige kuif, rechte neus nog heel (h3, h4)
export const COONANJONG = { ...COONAN, bouw: 'bokserjong', dracht: 'trui', jas: 'wijn', onder: 'creme', broek: 'bruin', kapsel: 'kuif', w: 63, kin: 44, neusknik: false, neus: 1, sproeten: true, brow: 0.8, mond: -0.4 };
export const coonanJong = met(COONANJONG);
export const coonanDak = met({ ...COONANJONG, dracht: 'windjack', jas: 'marine', streep: STOF.marine, onder: 'wijn' });
// In de cel. breed 0..1: van tiener naar de stier die vrijkomt (h4 scène 10); verder breed 1 (h12)
export const coonanCel = Object.assign(({ breed = 1, ...P } = {}) => figuur({ ...COONAN, bouw: mix(BOUW.bokserjong, BOUW.bokser, breed), dracht: 'overhemd', jas: GEVANG, broek: ['#6f8290', '#3f4d59', '#93a5b1'], w: lerp(64, 68, breed), kin: lerp(46, 54, breed), ...P }), { basis: { ...COONAN, dracht: 'overhemd', jas: GEVANG } });
// Geleend pak, te korte mouwen; kaartje: het prijskaartje hangt nog aan zijn mouw (rechts in beeld). kaartR: het schommelt (graden)
export const coonanPak = Object.assign(({ kaartje = true, kaartR = 0, ...P } = {}) => figuur({ ...COONAN, dracht: 'pak', jas: 'grijs', das: 'mosterd', onder: 'wit', broek: 'grijs', pand: 0.17, mouwlang: 32, vastR: kaartje ? prijskaartje({ dx: 30, dy: -62, r: kaartR }) : '', ...P }), { basis: { ...COONAN, dracht: 'pak' } });
// Oud, in 2025: gekrompen, grijs, leesbril, nog steeds die nek en neus
export const COONANOUD = { ...COONAN, bouw: 'oud', dracht: 'overhemd', jas: ['#b9ab86', '#75694a', '#dcd0ae'], broek: ['#8f8362', '#57502f', '#b0a480'], haar: 'grijs', kapsel: 'sliert', w: 66, kin: 46, bril: true, lijnen: true, stoppels: true, brow: -0.1, mond: -0.5, lid: 0.3 };
export const coonanOud = met(COONANOUD);

// Mickey als jongste van negen (h5). Zittend aan tafel: featherstoneKind({ benen: false })
export const FEATHERSTONEKIND = { ...FEATHERSTONE, bouw: 'kind', dracht: 'tshirt', jas: 'petrol', onder: 'creme', strepen: true, broek: 'bruin', w: 62, kin: 40, rond: 1, neus: 0.45, oog: [18, 27], wallen: false, tatoeage: '', brow: -0.6 };
export const featherstoneKind = met(FEATHERSTONEKIND);
// Magazijnbediende in Vietnam: groen werktenue, petje, nog zonder wallen en zonder tatoeage
export const featherstoneJong = met({ ...FEATHERSTONE, dracht: 'overhemd', jas: LEGER, broek: LEGER, kapsel: 'kort', hoed: 'leger', w: 55, kin: 29, wallen: false, tatoeage: '', schoen: ['#2b2530', '#15111a'], brow: -0.3 });
// Ziekenhuis, 1971 (h5): lichte pyjama, geen karikatuur
export const featherstoneZiek = met({ ...FEATHERSTONE, dracht: 'overhemd', jas: ['#b8ccd0', '#74898f', '#dce8ea'], broek: ['#a9bfc4', '#6a8087', '#cddcdf'], tatoeage: '', brow: -0.5 });
// Cel en bezoekkamer (h15, h16): mouwen opgerold, tatoeage zichtbaar
export const featherstoneCel = met({ ...FEATHERSTONE, dracht: 'overhemd', jas: GEVANG, broek: ['#6f8290', '#3f4d59', '#93a5b1'], mouwop: true });
// Verhoor (h14, h19): hemdsmouwen, jas uit
export const featherstoneVerhoor = met({ ...FEATHERSTONE, dracht: 'overhemd', jas: 'creme', mouwop: true, brow: -0.5 });
// Verdachte in een te ruim geleend pak (h6, h7, h10, h16)
export const featherstonePak = met({ ...FEATHERSTONE, bouw: { ...BOUW.smal, SW: 120, aw: 33, pw: 24, hs: 0.86, sz: 26, ml: 10, hx: 36 }, dracht: 'pak', jas: 'bruin', das: 'petrol', onder: 'creme', broek: 'bruin', pand: 0.26, tatoeage: '' });
// Getuigenstoel (h20, h21): net overhemd met das. mouwK 0..1: hij rolt zijn mouwen recht over de tatoeage
export const featherstoneGetuige = met({ ...FEATHERSTONE, dracht: 'hemd', jas: 'wit', das: 'marine', broek: 'grijs', mouwop: true });
// Nieuw leven (h25): lange mouwen midden in de zomer. Alleen van achteren
export const featherstoneNieuw = Object.assign((P = {}) => figuur({ ...FEATHERSTONE, dracht: 'overhemd', jas: ['#8fb0c9', '#56738c', '#bcd4e6'], broek: 'camel', tatoeage: '', ...P, rug: true }), { basis: FEATHERSTONE });
export const sissyNieuw = Object.assign((P = {}) => figuur({ ...SISSY, dracht: 'tshirt', jas: 'roze', onder: 'creme', broek: 'wit', ...P, rug: true }), { basis: SISSY });
// Sissy achter het loket van het museum: vest met naamspeld
export const sissyLoket = met({ ...SISSY, dracht: 'vest', jas: 'marine', onder: 'creme', broek: 'marine' });

// Billy in de rechtszaal (h20, h21)
export const bokunPak = met({ ...BOKUN, dracht: 'pak', jas: 'wijn', das: 'grijs', onder: 'creme', broek: 'wijn', pand: 0.2, brow: -0.5 });
export const ednaPak = met({ ...EDNA, dracht: 'pak', jas: 'camel', onder: 'wit', das: false, broek: 'camel', pand: 0.16 });
// Kelly en Shannon voor het politiebureau (h22): regenjas met de kraag op
export const kellyJas = metKraag(met({ ...KELLY, dracht: 'regenjas', jas: 'zwart', onder: 'wit' }));
export const shannonJas = metKraag(met({ ...SHANNON, dracht: 'regenjas', jas: 'bruin', onder: 'zwart' }));

// ==================== Bijrollen ====================
// Paul Castellano: breed, zwaar, vol grijs haar, dikke wenkbrauwen, donker pak. servet: servet in de kraag
export const CASTELLANO = { bouw: { ...BOUW.groot, H: 420, T: 372, SW: 150, nek: -2, nekW: 1.3, buik: 24 }, dracht: 'pak', jas: 'zwart', onder: 'wit', das: 'zwart', broek: 'zwart', pand: 0.24, huid: 'olijf', haar: 'grijs', kapsel: 'vol', w: 70, kin: 52, rond: 1, lijnen: true, neus: 1.1, lid: 0.35, mond: -0.3 };
export const castellano = Object.assign(({ servet = false, ...P } = {}) => { const m = maat(CASTELLANO, P), y = m.kin + 8, x = m.x; return figuur({ ...CASTELLANO, ...P, tussen: (P.tussen ?? '') + (servet ? p([[x - 46, y], [x + 46, y], [x + 78, y + 112], [x + 8, y + 156], [x - 66, y + 118]], '#f4ead2', 6) + f([[x + 14, y + 3], [x + 43, y + 3], [x + 73, y + 110], [x + 12, y + 148]], '#b9ad90') + line([[x - 22, y + 20], [x - 34, y + 100]], 4, '#b9ad90') : '') }); }, { basis: CASTELLANO });
// Een Gambino-man (h18): camel jas over coltrui, gladde zwarte haren
export const gambinoman = met({ bouw: 'groot', dracht: 'regenjas', jas: 'camel', onder: 'zwart', broek: 'zwart', huid: 'olijf', haar: 'zwart', kapsel: 'achterover', w: 63, kin: 44, neus: 1.1, stoppels: true, lid: 0.3 });
// Rechter Alvin Schlesinger: lang en recht, zijscheiding, ronde bril
export const schlesinger = met({ bouw: { ...BOUW.lang, SW: 116 }, dracht: 'toga', jas: 'zwart', onder: 'wit', huid: 'midden', haar: 'grijs', kapsel: 'scheiding', w: 55, kin: 27, lang: 6, bril: true, lijnen: true, brow: -0.5 });
// De aanklager van het vonnis, die later terugkomt (h16, h17, h19): blauwgrijs pak, rode das
export const AANKLAGER = { bouw: { ...BOUW.gewoon, H: 450, T: 338, SW: 112 }, dracht: 'pak', jas: ['#5d7590', '#34475d', '#87a0b8'], das: 'wijn', onder: 'wit', broek: ['#5d7590', '#34475d', '#87a0b8'], pand: 0.17, huid: 'licht', haar: 'bruin', kapsel: 'scheiding', w: 59, kin: 36, neus: 0.95 };
export const aanklager = met(AANKLAGER);
// Federale aanklagers bij de fotowand (h20): 0 vrouw, 1 man met bretels, 2 jonge man
export const federaal = reeks([
  { bouw: 'vrouw', dracht: 'pak', jas: 'wijn', onder: 'creme', das: false, broek: 'wijn', pand: 0.14, huid: 'donker', haar: 'zwart', kapsel: 'afro', w: 54, kin: 27, lippen: true, oorbellen: true },
  { bouw: 'dik', dracht: 'hemd', jas: 'wit', bretels: true, onder: 'wijn', das: 'petrol', broek: 'grijs', huid: 'roze', haar: 'rood', kapsel: 'kaal', snor: 'borstel', w: 64, kin: 44 },
  { bouw: 'lang', dracht: 'hemd', jas: ['#a9c0d6', '#64809a', '#d3e2ef'], das: 'mosterd', broek: 'marine', huid: 'olijf', haar: 'zwart', kapsel: 'scheiding', bril: true, w: 57, kin: 31 },
]);
// James McElroy, de uitvoerder: reus, blonde stekels, trainingsjack
export const mcelroy = met({ bouw: { ...BOUW.groot, H: 474, T: 388, SW: 172, aw: 42, nek: 0, nekW: 1.6 }, dracht: 'windjack', jas: 'petrol', streep: ['#f2ecdd', '#aba593'], onder: 'wit', broek: 'petrol', huid: 'licht', haar: 'blond', kapsel: 'borstel', w: 62, kin: 50, neus: 1.2, oog: [14, 14], brow: 0.9 });
// De rechercheur: hemdsmouwen, losse das, bretels, hangsnor, heel tevreden
export const rechercheur = met({ bouw: { ...BOUW.gewoon, SW: 128, T: 348, buik: 16 }, dracht: 'hemd', jas: 'wit', bretels: true, onder: 'bruin', das: 'mosterd', broek: 'bruin', huid: 'midden', haar: 'bruin', kapsel: 'kort', snor: 'hang', w: 64, kin: 42, neus: 1.15, lid: 0.2 });
// Buiten draagt hij een regenjas en hoed
export const rechercheurBuiten = met({ bouw: { ...BOUW.gewoon, SW: 128, T: 348 }, dracht: 'regenjas', jas: 'mosterd', onder: 'wit', broek: 'bruin', huid: 'midden', haar: 'bruin', kapsel: 'kort', snor: 'hang', hoed: 'gleuf', hoedkleur: ['#74503a', '#3f281e', '#24150f'], w: 64, kin: 42, neus: 1.15 });
// De politietekenaar: paardenstaart, ribtrui, potlood. Meestal van achteren (over de schouder)
export const tekenaar = met({ bouw: 'vrouw', dracht: 'coltrui', jas: 'roest', broek: 'spijker', huid: 'midden', haar: 'bruin', kapsel: 'staart', w: 54, kin: 27, neus: 0.8 });
// Vakbondsbaas: kaal met slierten, buik, bretels, korte das
export const vakbondsbaas = met({ bouw: { ...BOUW.dik, H: 350, T: 356, SW: 138, buik: 46, nek: 2, nekW: 1.3 }, dracht: 'hemd', jas: ['#d9c07a', '#94783a', '#f0dfa8'], bretels: true, onder: 'zwart', das: 'groen', broek: 'grijs', huid: 'roze', haar: 'zwart', kapsel: 'sliert', w: 70, kin: 52, rond: 1, neus: 1.3, mond: 0.5 });
// Coonans vader, boekhouder: gedeukte hoed, arm in een doek. Geen verwondingen in beeld. doek: false voor ervoor
export const COONANVADER = { bouw: { ...BOUW.smal, H: 410, T: 322, SW: 102 }, dracht: 'pak', jas: 'camel', onder: 'wit', das: 'bruin', broek: 'camel', pand: 0.17, huid: 'roze', haar: 'rood', kapsel: 'kaal', hoed: 'deuk', bril: true, w: 57, kin: 31, brow: -0.9, mond: -0.7, lid: 0.3 };
export const coonanVader = Object.assign(({ doek = true, ...P } = {}) => { const m = maat(COONANVADER, P), y = m.schouder; return figuur({ ...COONANVADER, leun: 3, ...(doek ? { l: [38, y + 152], handL: 'rust' } : {}), ...P }) + (doek ? line([[-104, y + 130], [-36, y - 40]], 20) + line([[-104, y + 130], [-36, y - 40]], 11, '#f2ecdd') + line([[6, y + 136], [30, y - 44]], 20) + line([[6, y + 136], [30, y - 44]], 11, '#c9bfa6') + p([[-142, y + 92], [-96, y + 132], [6, y + 128], [20, y + 148], [8, y + 188], [-108, y + 190], [-150, y + 150]], '#f2ecdd', 6) + f([[-146, y + 146], [-106, y + 166], [13, y + 160], [6, y + 184], [-107, y + 186]], '#b9ad90') : ''); }, { basis: COONANVADER });
// John Bokun (h11): familie van Billy, dus dezelfde ronde kin, maar geen wijnvlek, lang haar en een groen jack
export const johnBokun = met({ ...BOKUN, bouw: { ...BOUW.gewoon, SW: 120 }, jas: 'groen', streep: ['#7fa888', '#3f6049'], kapsel: 'mat', wijnvlek: 0, w: 65 });
const agentBasis = { bouw: 'gewoon', dracht: 'overhemd', jas: 'petrol', ruit: true, broek: 'camel', huid: 'donker', haar: 'zwart', kapsel: 'kort', snor: 'borstel', w: 61, kin: 40 };
// Agent buiten dienst met boodschappentas (h11). tas: false zodra hij hem laat vallen
export const agentBurger = Object.assign(({ tas: metTas = true, ...P } = {}) => figuur({ ...agentBasis, ...(metTas ? { handR: 'greep', vastR: boodschappentas() } : {}), ...P }), { basis: agentBasis });
// Michael Holly: ALTIJD van achteren. Rustige werkman, donkerblauwe jas. rug kan niet uit
const HOLLY = { bouw: { ...BOUW.gewoon, H: 444, T: 342, SW: 120 }, dracht: 'overhemd', jas: 'marine', broek: 'grijs', huid: 'licht', haar: 'bruin', kapsel: 'kort', w: 62, kin: 40 };
export const holly = Object.assign((P = {}) => figuur({ ...HOLLY, ...P, rug: true }), { basis: HOLLY });
// Medewerkster achter de balie (h10): gewone kleren, leesbril, opgestoken haar
export const baliemedewerkster = met({ bouw: 'vrouw', dracht: 'vest', jas: 'groen', onder: 'creme', broek: 'bruin', huid: 'midden', haar: 'bruin', kapsel: 'rol', w: 56, kin: 31, rond: 1, bril: true, lippen: true, neus: 0.8, liftR: 0.6 });
// Oude geldschieter (h6), bedoeld als schim
export const geldschieter = met({ bouw: { ...BOUW.dik, H: 340, sz: 24 }, dracht: 'pak', jas: 'grijs', das: 'wijn', onder: 'wit', broek: 'grijs', haar: 'grijs', kapsel: 'kaal', bril: true, w: 64, kin: 44, rond: 1 });

// Klanten van de geldschieters in de rij (h8), 0..3; houding: pet of tas in de hand
export const klant = reeks([
  { bouw: 'gewoon', dracht: 'overhemd', jas: 'roest', broek: 'bruin', huid: 'licht', haar: 'bruin', kapsel: 'scheiding', stoppels: true, w: 60, kin: 36, brow: -0.9, mond: -0.6 },
  { bouw: 'vrouw', dracht: 'vest', jas: 'paars', onder: 'creme', broek: 'zwart', huid: 'midden', haar: 'zwart', kapsel: 'steil', w: 55, kin: 29, brow: -0.7, mond: -0.5 },
  { bouw: 'klein', dracht: 'trui', jas: 'mosterd', onder: 'wit', broek: 'grijs', huid: 'donker', haar: 'grijs', kapsel: 'kaal', w: 60, kin: 38, brow: -0.8, mond: -0.5 },
  { bouw: 'dik', dracht: 'windjack', jas: 'spijker', streep: STOF.spijker, onder: 'wit', broek: 'zwart', huid: 'roze', haar: 'blond', kapsel: 'mat', w: 66, kin: 46, brow: -0.6, mond: -0.4 },
]);
// De klant aan de boom (h8): onderhemd en onderbroek, handen achter de rug. Teken de boom eerst en touwAanBoom() erna. Geen verwondingen
const KLANTBOOM = { ...klant.basis[0], dracht: 'singlet', jas: 'wit', broek: HUID.licht.concat(HUID.licht[0]), schoen: ['#37323f', '#18141f'], kop: { lookY: 0.6 } };
export const klantBoom = Object.assign((P = {}) => figuur({ ...KLANTBOOM, l: [-70, -470], r: [70, -470], armAchterL: true, armAchterR: true, ...P, tussen: p([[-97, -448], [97, -448], [90, -300], [8, -300], [0, -356], [-8, -300], [-90, -300]], '#dfe6ee', 6) + f([[30, -442], [93, -442], [87, -304], [12, -304], [4, -356]], '#93a2b6') + [-70, -40, -12, 20, 50, 76].map((x) => line([[x, -434], [x * 0.94, -316]], 3.5, '#6d86a8')).join('') + line([[-97, -440], [97, -440]], 6, '#6d86a8') + (P.tussen ?? '') }), { basis: KLANTBOOM });
export const touwAanBoom = ({ b = 150 } = {}) => touw(-700, -540, b, b, 3) + touw(-250, -190, b * 0.8, b * 0.8, 2);
// Vastgebonden man in de achterkamer (h3): zit op een stoel, vooral beledigd. zitH 250
export const gijzelaar = Object.assign((P = {}) => { const Q = { bouw: 'gewoon', dracht: 'pak', jas: 'groen', das: 'mosterd', onder: 'wit', broek: 'groen', pand: 0.17, huid: 'roze', haar: 'bruin', kapsel: 'kort', w: 62, kin: 38, liftL: 0.8, mond: -0.6, houding: 'zit', zitH: 250, l: [-96, -330], r: [96, -330], armAchterL: true, armAchterR: true, ...P }; return figuur(Q) + touw(-530, -350, 104, 100, 3) + touw(-130, -90, 74, 74, 1); }, { basis: { bouw: 'gewoon' } });
// Nette mannen van Spillane, jaren zestig (h3, h4): jas en hoed, 0..3. Ook gasten in de bar
export const sixties = reeks([
  { bouw: 'gewoon', dracht: 'regenjas', jas: 'grijs', hoed: 'gleuf', haar: 'bruin', huid: 'licht', w: 60, kin: 38 },
  { bouw: 'groot', dracht: 'pak', jas: 'bruin', das: 'groen', hoed: 'gleuf', hoedkleur: ['#74503a', '#3f281e', '#24150f'], broek: 'bruin', haar: 'zwart', huid: 'midden', w: 66, kin: 48, stoppels: true },
  { bouw: 'klein', dracht: 'overhemd', jas: 'creme', bretels: true, broek: 'grijs', hoed: 'pet', haar: 'rood', huid: 'roze', w: 60, kin: 36, snor: 'borstel' },
  { bouw: 'lang', dracht: 'trui', jas: 'petrol', onder: 'wit', broek: 'zwart', haar: 'blond', kapsel: 'scheiding', huid: 'licht', w: 58, kin: 32 },
], { onder: 'wit', kapsel: 'kort', broek: 'zwart' });
// Barman: wit hemd, schort via tussen, theedoek in de hand mag
export const barman = met({ bouw: 'gewoon', dracht: 'hemd', jas: 'wit', das: 'zwart', bretels: true, onder: 'zwart', broek: 'zwart', huid: 'licht', haar: 'grijs', kapsel: 'kaal', snor: 'hang', w: 63, kin: 42 });
// Veger in de lege bar (h22). De bezem zit in zijn handen; x: -1..1 slag
export const veger = Object.assign(({ slag = 0, ...P } = {}) => { const X = slag * 46; return figuur({ ...barman.basis, leun: 5, kop: { lookY: 1, ...(P.kop ?? {}) }, l: [44 + X * 0.4, -610], r: [88 + X * 0.7, -500], handL: 'greep', handR: 'greep', ...P, tussen: g(p([[-7, 0], [7, 0], [7, 640], [-7, 640]], '#a8703c', 5) + p([[-52, 636], [52, 636], [70, 716], [-70, 716]], '#d9b25a', 6) + [-36, -12, 12, 36].map((x) => line([[x, 648], [x * 1.25, 708]], 4, '#8a6636')).join(''), { x: 18 + X * 0.2, y: -706, r: -(8 + slag * 5) }) }); }, { basis: barman.basis });

// Oude dame met hondje (h8). hond: true tekent hondje en riem mee, rechts van haar; HX verschuift hem. Loop allebei met dezelfde fase
export const DAMETJE = { bouw: 'oma', dracht: 'regenjas', jas: 'paars', onder: 'roze', broek: HUID.licht.concat(HUID.licht[0]), huid: 'licht', haar: 'grijs', kapsel: 'rol', hoed: 'dame', hoedkleur: ['#cf7f8e', '#844452', '#4c1428'], w: 58, kin: 32, rond: 1, bril: true, lippen: true, neus: 0.9 };
export function hondje({ fase = 0, loop = false, kijk = 0, staart = 0, blaf = 0, zit = 0 } = {}) {
  const c = '#f2ecdd', s = '#b3a78c', poot = (x, q, k) => { const z = loop ? Math.sin((fase * 2 + q) * Math.PI * 2) * 15 : 0; return p([[x - 8, -42], [x + 8, -42], [x + 7 + z, 0], [x - 9 + z, 0]], k, 4.5); };
  return g(line([[-50, -66], [-72, -92 - Math.sin(staart) * 6], [-66 + Math.sin(staart) * 14, -112]], 15) + line([[-50, -66], [-72, -92 - Math.sin(staart) * 6], [-66 + Math.sin(staart) * 14, -112]], 7, c) + poot(-34, 0.5, s) + poot(36, 0, s) + p([[-58, -74], [-40, -88], [34, -86], [52, -70], [48, -36], [30, -28], [-44, -28], [-58, -40]], c, 6) + f([[-56, -46], [47, -48], [46, -37], [29, -31], [-43, -31], [-55, -41]], s) + poot(-46, 0, c) + poot(28, 0.5, c) +
    p([[28, -92], [52, -98], [60, -76], [36, -66]], KW.rood, 5) + g(p([[-26, 4], [-32, -28], [-16, -46], [14, -46], [30, -30], [56, -20 + 3 * blaf], [58, -4], [34, blaf > 0.3 ? 0 : 8], [0, 14]], c, 6) + (blaf > 0.3 ? p([[28, 2], [50, 4], [46, 16], [24, 14]], '#2a0c10', 4) : line([[36, 2], [54, -2]], 4)) + ell(56, -16, 6, 5, INK) + ell(20, -24, 4.5, 5, INK) + p([[-28, -30], [-14, -48], [-2, -40], [-12, -6], [-26, -6]], '#a8703c', 5), { x: 50, y: -96 - blaf * 5, r: kijk * -16 - blaf * 12 }), { r: zit * -12 });
}
export const dametje = Object.assign(({ hond = true, HX = 250, hondP = {}, ...P } = {}) => { const r = P.r ?? [132, -356]; return figuur({ ...DAMETJE, leun: 5, ...P, r, handR: 'greep' }) + (hond ? line([[r[0] + 8, r[1]], [lerp(r[0], HX + 44, 0.45), lerp(r[1], -80, 0.45) + 46], [HX + 44, -80]], 7) + line([[r[0] + 8, r[1]], [lerp(r[0], HX + 44, 0.45), lerp(r[1], -80, 0.45) + 46], [HX + 44, -80]], 3, KW.rood) + g(hondje({ loop: P.houding === 'loop', fase: P.fase ?? 0, ...hondP }), { x: HX }) : ''); }, { basis: DAMETJE });

// Museumbezoekers 1982 (h9), 0..5, en schoolkinderen 0..5 (rugzak bij rug: true, anders twee bandjes)
export const bezoeker = reeks([
  { bouw: 'dik', dracht: 'tshirt', jas: 'mosterd', broek: 'creme', huid: 'roze', haar: 'bruin', hoed: 'klep', w: 66, kin: 46, mond: 0.8 },
  { bouw: 'vrouw', dracht: 'jurk', jas: 'roze', onder: 'creme', bloem: true, huid: 'licht', haar: 'blond', kapsel: 'golf', lippen: true, w: 55, kin: 29, mond: 0.6 },
  { bouw: 'lang', dracht: 'windjack', jas: 'groen', streep: ['#efc566', '#8a5a1c'], onder: 'wit', broek: 'spijker', huid: 'donker', haar: 'zwart', kapsel: 'afro', w: 58, kin: 34, mond: 0.5 },
  { bouw: 'oma', dracht: 'vest', jas: 'petrol', onder: 'creme', broek: 'bruin', huid: 'licht', haar: 'grijs', kapsel: 'golf', bril: true, w: 57, kin: 32, mond: 0.4 },
  { bouw: 'gewoon', dracht: 'overhemd', jas: 'creme', ruit: true, broek: 'bruin', huid: 'olijf', haar: 'zwart', kapsel: 'scheiding', snor: 'borstel', w: 61, kin: 40, mond: 0.5 },
  { bouw: 'klein', dracht: 'hemd', jas: 'wit', das: 'marine', broek: 'marine', huid: 'roze', haar: 'grijs', kapsel: 'kaal', hoed: 'leger', hoedkleur: 'marine', w: 60, kin: 38, mond: 0.6 }, // oud-marineman
]);
export const LEERLING = [
  { jas: 'wijn', onder: 'creme', strepen: true, broek: 'spijker', huid: 'licht', haar: 'blond', kapsel: 'kort' }, { jas: 'petrol', broek: 'bruin', huid: 'donker', haar: 'zwart', kapsel: 'afro' },
  { jas: 'mosterd', broek: 'marine', huid: 'olijf', haar: 'zwart', kapsel: 'staart' }, { jas: 'groen', onder: 'wit', strepen: true, broek: 'grijs', huid: 'roze', haar: 'rood', kapsel: 'kuif', sproeten: true },
  { jas: 'paars', broek: 'spijker', huid: 'midden', haar: 'bruin', kapsel: 'steil' }, { jas: 'roest', broek: 'zwart', huid: 'licht', haar: 'bruin', kapsel: 'kort', bril: true },
].map((q) => ({ bouw: 'kind', dracht: 'tshirt', w: 64, kin: 43, rond: 1, neus: 0.45, oog: [18, 26], brow: -0.6, mond: 0.8, ...q }));
export const leerling = Object.assign((i = 0, P = {}) => { const q = LEERLING[((i % 6) + 6) % 6], C = [KW.rood, '#4f78a8', '#cf9a34', '#4f7a5c', '#6b4f80', '#b0583a'][(i * 5 + 2) % 6], y = -240 - 206, d = (P.draai ?? 0) * 8, rz = P.rug ? p([[-46 + d, y + 34], [46 + d, y + 34], [54 + d, y + 172], [-54 + d, y + 172]], C, 6) + p([[-38 + d, y + 104], [38 + d, y + 104], [38 + d, y + 156], [-38 + d, y + 156]], C, 5) + line([[-28 + d, y + 118], [28 + d, y + 118]], 4) : [-1, 1].map((z) => p([[z * 34 + d, y + 8], [z * 47 + d, y + 12], [z * 46 + d, y + 124], [z * 33 + d, y + 124]], C, 4)).join(''); return figuur({ ...q, ...P, tussen: rz + (P.tussen ?? '') }); }, { basis: LEERLING });

// Gezin Featherstone rond de keukentafel (h5): 0..7 broers en zussen van groot naar klein, 8 moeder, 9 vader. De jongste is featherstoneKind
const kindje = { w: 64, kin: 43, rond: 1, neus: 0.5, oog: [18, 25] };
export const gezin = reeks([
  { bouw: 'tiener', dracht: 'overhemd', jas: 'marine', haar: 'blond', kapsel: 'kuif', w: 60, kin: 36 }, { bouw: 'tiener', dracht: 'jurk', jas: 'wijn', onder: 'creme', haar: 'rood', kapsel: 'steil', w: 56, kin: 30 },
  { bouw: 'tiener', dracht: 'trui', jas: 'mosterd', onder: 'wit', haar: 'bruin', kapsel: 'scheiding', bril: true, w: 60, kin: 36 }, { bouw: 'kind', dracht: 'tshirt', jas: 'groen', onder: 'creme', strepen: true, haar: 'rood', kapsel: 'kort', sproeten: true, ...kindje },
  { bouw: 'kind', dracht: 'jurk', jas: 'paars', onder: 'creme', haar: 'blond', kapsel: 'staart', ...kindje }, { bouw: 'kind', dracht: 'overhemd', jas: 'roest', haar: 'lichtblond', kapsel: 'scheiding', ...kindje },
  { bouw: 'kind', dracht: 'trui', jas: 'petrol', onder: 'wit', haar: 'bruin', kapsel: 'kuif', ...kindje }, { bouw: 'kind', dracht: 'jurk', jas: 'roze', onder: 'wit', haar: 'rood', kapsel: 'krullen', sproeten: true, ...kindje, w: 58, kin: 36 },
  { bouw: 'vrouw', dracht: 'jurk', jas: 'petrol', onder: 'creme', schort: true, haar: 'blond', kapsel: 'rol', w: 55, kin: 30, brow: -0.4 }, { bouw: 'gewoon', dracht: 'overhemd', jas: 'grijs', bretels: true, broek: 'bruin', haar: 'rood', kapsel: 'kort', w: 62, kin: 42 },
], { huid: 'licht', onder: 'wit', broek: 'bruin', brow: -0.5, mond: 0.3 });

// Rechtszaal: stenograaf, griffier of zaalwacht, advocaat, arts, en vier andere verdachten (h20)
export const stenograaf = met({ bouw: 'vrouw', dracht: 'pak', jas: 'paars', onder: 'creme', das: false, broek: 'paars', pand: 0.14, huid: 'midden', haar: 'zwart', kapsel: 'bob', bril: 'half', w: 54, kin: 28, lippen: true, liftL: 0.5, liftR: 0.5 });
export const zaalwacht = met({ bouw: 'groot', dracht: 'hemd', jas: ['#8fa6bd', '#536a82', '#b9cbdc'], das: 'zwart', broek: 'marine', huid: 'donker', haar: 'zwart', kapsel: 'kort', w: 65, kin: 48 });
export const advocaat = met({ bouw: 'lang', dracht: 'pak', jas: 'zwart', vest: true, das: 'mosterd', onder: 'wit', broek: 'zwart', pand: 0.17, huid: 'licht', haar: 'grijs', kapsel: 'mat', w: 60, kin: 34, neus: 1.25, brow: 0.5 });
export const arts = met({ bouw: 'vrouw', dracht: 'regenjas', jas: 'wit', onder: 'petrol', broek: 'marine', huid: 'donker', haar: 'grijs', kapsel: 'rol', bril: true, w: 55, kin: 29, lippen: true });
export const verdachte = reeks([
  { bouw: 'gewoon', dracht: 'pak', jas: 'petrol', das: 'creme', broek: 'petrol', huid: 'licht', haar: 'bruin', kapsel: 'mat', snor: 'hang', w: 62, kin: 40 }, { bouw: 'dik', dracht: 'trui', jas: 'wijn', onder: 'wit', broek: 'zwart', huid: 'roze', haar: 'rood', kapsel: 'kaal', w: 66, kin: 46 },
  { bouw: 'lang', dracht: 'pak', jas: 'camel', das: 'bruin', broek: 'camel', huid: 'licht', haar: 'grijs', kapsel: 'scheiding', w: 58, kin: 32 }, { bouw: 'klein', dracht: 'leer', jas: 'bruin', onder: 'creme', broek: 'spijker', huid: 'midden', haar: 'zwart', kapsel: 'krullen', w: 58, kin: 34, stoppels: true },
], { onder: 'wit', pand: 0.17, brow: -0.2, mond: -0.5 });

// De hoek van nu (h25): voorbijgangers 0..3 en een fietser
export const nu = reeks([
  { bouw: 'vrouw', dracht: 'tshirt', jas: 'zwart', broek: 'grijs', huid: 'donker', haar: 'zwart', kapsel: 'staart', w: 54, kin: 28 }, { bouw: 'lang', dracht: 'overhemd', jas: 'wit', broek: 'marine', huid: 'olijf', haar: 'zwart', kapsel: 'kuif', w: 58, kin: 34, stoppels: true, bril: true },
  { bouw: 'gewoon', dracht: 'windjack', jas: 'groen', streep: STOF.groen, onder: 'creme', broek: 'zwart', huid: 'roze', haar: 'rood', hoed: 'muts', kapsel: 'kort', w: 62, kin: 40 }, { bouw: 'vrouw', dracht: 'regenjas', jas: 'creme', onder: 'zwart', broek: 'zwart', huid: 'licht', haar: 'bruin', kapsel: 'steil', w: 54, kin: 27 },
]);
// Fietser naar rechts; oorsprong midden onder de wielen, 700 breed. fase: omwentelingen van de trappers; wiel draait 2,4 keer zo snel. Naar links: g(..., { sx: -1 })
export function fietser(i = 0, { fase = 0, ...P } = {}) {
  const c = ['#b8434e', '#2f6e7a', '#cf9a34', '#37323f'][i % 4], a = fase * Math.PI * 2, K = [-10, -118], Z = [-88, -430], ST = [146, -500], wiel = (x) => ell(x, -122, 118, 118, 'none').replace('/>', ` stroke="${INK}" stroke-width="15"/>`) + ell(x, -122, 110, 110, 'none').replace('/>', ' stroke="#8d97aa" stroke-width="4"/>') + [0, 1, 2, 3, 4].map((n) => { const q = a * 2.4 + (n * Math.PI) / 5; return line([[x - Math.cos(q) * 108, -122 - Math.sin(q) * 108], [x + Math.cos(q) * 108, -122 + Math.sin(q) * 108]], 2.5, '#8d97aa'); }).join('') + ell(x, -122, 12, 12, INK);
  const Q = { ...nu.basis[i % 4], hoed: 'fiets', hoedkleur: [c, { '#b8434e': '#642a1e', '#2f6e7a': '#153b46', '#cf9a34': '#835916' }[c] ?? '#18141f', INK], ...(nu.basis[i % 4].kapsel === 'kuif' ? { kapsel: 'kort' } : {}), ...P }, B = { ...BOUW.gewoon, ...BOUW[Q.bouw] }, bk = kl(Q.broek), heup = [-84, -470], L = 196;
  const been = (q, k) => { const v = [K[0] + Math.cos(q) * 46, K[1] + Math.sin(q) * 46 - 26], dx = v[0] - heup[0], dy = v[1] - heup[1], d = Math.min(Math.hypot(dx, dy), L * 2 - 1), b = Math.atan2(dy, dx) - Math.acos(d / (2 * L)); return p([[v[0] - 20, v[1] - 8], [v[0] + 16, v[1] - 8], [v[0] + 50, v[1] + 14], [v[0] + 52, v[1] + 26], [v[0] - 24, v[1] + 26]], k ? '#f2ecdd' : '#8d97aa', 5) + ledemaat(heup, 32, [heup[0] + Math.cos(b) * L, heup[1] + Math.sin(b) * L], 25, v, 17, k ? bk[0] : bk[1], bk[1]); };
  const buis = (l) => line(l, 20) + line(l, 10, c), H0 = -(B.H ?? 430);
  return been(a + Math.PI, 0) + wiel(-226) + wiel(226) + buis([[-226, -122], K, [-70, -360], [-226, -122]]) + buis([K, [140, -372], [-70, -360]]) + buis([[226, -122], [134, -400], ST]) + line([ST, [204, -508]], 15) + p([[-142, -438], [-40, -438], [-46, -418], [-130, -412]], '#33261f', 5) + ell(...K, 22, 22, '#5e566a', 5) + been(a, 1) +
    g(figuur({ ...Q, benen: false, leun: 30, draai: 0.8, l: [236, H0 - 34], r: [266, H0 - 38], handL: 'greep', handR: 'greep', armAchterR: true, buigR: -0.5, kr: -20, kop: { look: 0.8, ...(P.kop ?? {}) } }), { x: heup[0], y: heup[1] - H0 });
}

// ==================== Schimmen en de jury ====================
// Maakt van elk figuur een donkere schim met een smalle lichtrand linksboven. rand: false = zonder rand
export const schim = (svg, { kleur = '#120c1e', rand = '#4a3a68', dx = -6, dy = -5 } = {}) => (rand ? g(silhouet(svg, rand), { x: dx, y: dy }) : '') + silhouet(svg, kleur);
// Een schim aan tafel: uit 0..1 laat hem doven (alleen de rand verdwijnt en hij zakt weg in het donker)
const meng2 = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
export const dovend = (svg, uit = 0, { kleur = '#120c1e', rand = '#8a5f4a', donker = '#1a1230' } = {}) => (uit >= 1 ? '' : schim(svg, { kleur: meng2(kleur, donker, uit), rand: meng2(rand, donker, uit) }));
// Twaalf juryleden in twee rijen achter een bank; (0,0) midden onder aan de bank, ongeveer 1560 breed en 760 hoog. knik: (i) => 0..1; look -1..1
// kleuren: true = gewone figuren in plaats van schimmen. kleur2: kleur van de achterste rij (iets lichter, zodat de rijen los van elkaar blijven)
const JURY = [0, 3, 1, 5, 2, 4, 1, 0, 4, 2, 5, 3].map((i, n) => (n % 3 === 1 ? bezoeker.basis[i] : n % 3 === 2 ? klant.basis[i % 4] : federaal.basis[i % 3]));
export function jury({ knik = () => 0, look = 0, kleur = '#150e22', kleur2 = '#241a38', rand = '#5c4a80', bank = true, kleuren = false, t = 0 } = {}) {
  const lid = (n, x, kinY) => { const k = knik(n), B = { ...JURY[n], hoed: undefined }, s = 0.72, q = figuur({ ...B, benen: false, ky: k * 16, adem: Math.sin(t * 1.8 + n), draai: look * 0.5, kop: { look, lookY: k } }), hup = ((n * 37) % 5) * 9 - 18; return g(kleuren ? q : schim(q, { kleur: n < 6 ? kleur2 : kleur, rand }), { x, y: kinY + hup - maat(B).kin * s, s }); };
  const bord = (y, h) => p([[-790, y], [790, y], [790, y + h], [-790, y + h]], kleuren ? '#5c3a2a' : '#1f1630', 6) + line([[-784, y + 13], [784, y + 13]], 6, kleuren ? '#8a5a3c' : rand);
  return [0, 1, 2, 3, 4, 5].map((n) => lid(n, -590 + n * 240, -530)).join('') + (bank ? bord(-356, 170) : '') + [6, 7, 8, 9, 10, 11].map((n) => lid(n, -648 + (n - 6) * 254, -325)).join('') + (bank ? bord(-196, 196) : '');
}

// ==================== Papieren poppetjes voor het bordspel (h23) ====================
// poppetje(kelly) enz.: uitgeknipt figuur met witte papierrand op een gevouwen voetje. Hoogte ongeveer 330. Oorsprong midden onder aan het voetje.
// pose: sta | juich | sip | wijs; naam op het voetje; plat 0..1: valt om
const POP = { kelly: [KELLY, 'KELLY'], bokun: [BOKUN, 'BOKUN'], featherstone: [FEATHERSTONE, 'MICKEY'], shannon: [SHANNON, 'SHANNON'] };
export function poppetje(wie = 'kelly', { pose = 'sta', naam = true, kop = {}, r = 0, plat = 0 } = {}) {
  const [B, N] = POP[wie], m = maat(B, { ks: 1.5 }), sy = m.schouder, v = { sta: {}, juich: { l: [-190, sy - 190], r: [190, sy - 190], handL: 'open', handR: 'open' }, sip: { l: [-128, m.heup + 20], r: [128, m.heup + 20], ky: 24, leun: 3 }, wijs: { r: [250, sy + 20], handR: 'wijs' } }[pose], gez = { sta: {}, juich: { mond: 1, open: 0.7, brow: -0.5 }, sip: { mond: -1, brow: -1, lookY: 1 }, wijs: {} }[pose];
  const q = figuur({ ...B, tatoeage: '', ks: 1.5, ...v, kop: { ...gez, ...kop } }), dik = (c, e) => silhouet(q, c).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+w + e}"`);
  return g(ell(6, 2, 92, 13, INK).replace('/>', ' fill-opacity="0.3"/>') + g(dik(INK, 58) + dik('#f7f0dc', 42) + q, { y: -26, s: 0.27 }) + p([[-78, -34], [78, -34], [90, 0], [-90, 0]], '#e9dcb8', 5) + f([[-78, -34], [78, -34], [80, -27], [-80, -27]], '#c9b98c') + (naam ? text(N, 0, -6, 23, { fill: '#33261f', sw: 0 }) : ''), { r, sy: 1 - plat * 0.85 });
}

// ==================== Nahoofden ====================
// (0,0) is de onderkant van de kin; ogen op y -353, kruin ongeveer -770, hoofd ongeveer 400 breed. De schouders lopen door tot y 360.
// wie: coonan | featherstone | sissy | bokun | kelly. Gezicht als bij de gewone figuren: look, lookY, blink, wide, lid, knijp, brow, liftL/R, mond, open, kauw, draai (-1..1), kr (graden)
// Vermomming (voor bokun en featherstone): pruik, pruikR, bril 0..1, snorK 0..1, hoed, wijnvlek 0..1. duister 0..1: harde schaduw van boven. kleding: false = alleen hoofd en hals
const NA = {
  coonan: { B: COONAN, iris: '#8fb0c4', kleding: 'col', jas: 'grijs', oogH: 34, hals: 168, neus: 1.2 },
  coonanCel: { B: COONAN, iris: '#8fb0c4', kleding: 'hemd', jas: GEVANG, oogH: 34, hals: 168, neus: 1.2 },
  featherstone: { B: FEATHERSTONE, iris: '#5f92b8', kleding: 'hemd', jas: 'spijker', oogH: 48, hals: 100, neus: 0.85 },
  featherstoneCel: { B: FEATHERSTONE, iris: '#5f92b8', kleding: 'hemd', jas: GEVANG, oogH: 48, hals: 100, neus: 0.85 },
  featherstonePak: { B: FEATHERSTONE, iris: '#5f92b8', kleding: 'pak', jas: 'bruin', das: 'petrol', oogH: 48, hals: 100, neus: 0.85 },
  featherstoneGetuige: { B: FEATHERSTONE, iris: '#5f92b8', kleding: 'hemd', jas: 'wit', das: 'marine', oogH: 48, hals: 100, neus: 0.85 },
  sissy: { B: SISSY, iris: '#6b4322', kleding: 'hemd', jas: 'petrol', oogH: 62, hals: 78, neus: 0.68 },
  bokun: { B: BOKUN, iris: '#6b4a2c', kleding: 'hemd', jas: 'wijn', oogH: 46, hals: 108, neus: 1.05 },
  kelly: { B: KELLY, iris: '#7f9150', kleding: 'leer', jas: 'zwart', oogH: 44, hals: 92, neus: 1.1 },
  castellano: { B: CASTELLANO, iris: '#4a3422', kleding: 'pak', jas: 'zwart', das: 'zwart', oogH: 40, hals: 150, neus: 1.1 },
};
const G = 3.27;
export function nahoofd(wie = 'coonan', { draai = 0, look = 0, lookY = 0, blink = 0, wide = 0, knijp, lid, brow, liftL, liftR, mond, open = 0, kauw = 0, kr = 0, ky = 0, pruik = false, pruikR = 0, bril = 0, snorK = 0, hoed = false, wijnvlek, duister = 0, kleding = true } = {}) {
  const N = NA[wie], B = N.B, W = B.w * G, [v, s] = HUID[B.huid], s2 = meng2(s, '#3a1420', 0.35), [h, hs, hl] = HAAR[pruik ? 'pruik' : B.haar], K = kl(N.jas), q = draai * 36, E = { lid: 0, brow: 0, liftL: 0, liftR: 0, mond: 0, knijp: 0, ...Object.fromEntries(['lid', 'brow', 'liftL', 'liftR', 'mond', 'knijp'].filter((k) => B[k] !== undefined).map((k) => [k, B[k]])) };
  for (const [k, w] of Object.entries({ lid, brow, liftL, liftR, mond, knijp })) if (w !== undefined) E[k] = w;
  const j = open * 30 + (B.lang ?? 0) * G + Math.abs(kauw) * 16, kin = B.kin * G, kaalkop = ['kaal', 'sliert'].includes(B.kapsel);
  const onder = B.rond ? [[W + q * 0.1, -150 + j], [W - 46 + q * 0.3, -48 + j], [kin * 0.62 + q * 0.5, 16 + j], [-kin * 0.62 + q * 0.5, 16 + j], [-W + 46 + q * 0.3, -48 + j], [-W + q * 0.1, -150 + j]] : [[W - 14 + q * 0.2, -126 + j], [kin + q * 0.5, 16 + j], [-kin + q * 0.5, 16 + j], [-W + 14 + q * 0.2, -126 + j]];
  const kruin = B.kapsel === 'veer' && !pruik ? -690 : -608, top = kruin < -608 ? [[-W, -608], [-W + 46, kruin], [W - 46, kruin], [W, -608]] : [[-W, -608], [W, -608]], face = [...top, [W + 12, -330], ...onder, [-W - 12, -330]], klein = (svg) => g(dun(svg, 0.5), { s: G });
  const [achter, voor] = KAPSEL[B.kapsel](B.w, h, hs, hl);
  const hw = N.hals; let u = '';
  // hals en kleding
  const nek = p([[-hw, -70], [hw, -70], [hw + 22, 130], [0, 210], [-hw - 22, 130]], s, 9) + f([[-hw + 6, 22 + j], [hw - 6, 22 + j], [hw + 10, 84 + j * 0.5], [0, 112 + j * 0.5], [-hw - 10, 84 + j * 0.5]], s2);
  const romp = p([[-500, 370], [-452, 200], [-176, 104], [176, 104], [452, 200], [500, 370]], K[0], 9) + f([[130, 112], [174, 108], [448, 204], [494, 370], [116, 370]], K[1]);
  const kraag = (a, b) => p([[-hw - 62, 66], [-hw - 12, 40], [-6, 236], [-76, 300], [-hw - 104, 150]], a, 9) + p([[hw + 62, 66], [hw + 12, 40], [6, 236], [76, 300], [hw + 104, 150]], b, 9);
  const das = N.das ? p([[-34, 226], [36, 226], [26, 276], [54, 370], [-52, 370], [-24, 276]], kl(N.das)[0], 8) + f([[10, 230], [32, 230], [22, 276], [49, 368], [8, 368]], kl(N.das)[1]) : line([[0, 236], [4, 370]], 7);
  if (!kleding) u += nek;
  else if (N.kleding === 'col') u += nek + romp + [-360, -270, 240, 330].map((x) => line([[x, 190], [x * 1.04, 370]], 5, x < 0 ? K[1] : '#33384a')).join('') + p([[-hw - 34, 26], [hw + 34, 26], [hw + 58, 176], [0, 232], [-hw - 58, 176]], K[2], 9) + f([[40, 30], [hw + 30, 30], [hw + 52, 172], [30, 218]], K[0]) + [-0.72, -0.36, 0, 0.36, 0.72].map((k) => line([[k * (hw + 30), 44], [k * (hw + 54), 186 + (1 - Math.abs(k)) * 26]], 5, k > 0.2 ? K[1] : K[0])).join('');
  else if (N.kleding === 'hemd') u += romp + nek + das + kraag(K[2], K[0]);
  else u += romp + p([[-hw - 20, 90], [hw + 20, 90], [60, 370], [-60, 370]], N.kleding === 'leer' ? STOF.roest[0] : STOF.wit[0], 7) + f([[24, 96], [hw + 14, 96], [56, 370], [24, 370]], N.kleding === 'leer' ? STOF.roest[1] : STOF.wit[1]) + nek + (N.kleding === 'pak' ? das + g(kraag(STOF.wit[0], STOF.wit[1]), { s: 0.94 }) : line([[-hw - 20, 130], [0, 206], [hw + 20, 130]], 11, STOF.roest[2])) + p([[-hw - 70, 74], [-hw - 30, 62], [-44, 370], [-200, 370], [-330, 250], [-262, 236], [-322, 176]], K[2], 9) + p([[hw + 70, 74], [hw + 30, 62], [52, 370], [210, 370], [340, 250], [270, 236], [330, 176]], K[0], 9);
  // haar achter, oren, gezicht
  const PW = W / 202;
  u = (pruik ? g(p([[-250, -520], [250, -520], [318, -300], [300, 40], [236, 0], [200, 74], [140, -40], [-140, -40], [-200, 74], [-236, 0], [-300, 40], [-318, -300]], hs, 9), { sx: PW, r: pruikR }) : ['krullen', 'veer', 'glad', 'mat'].includes(B.kapsel) ? '' : klein(achter)) + u;
  if (!pruik && ['krullen', 'veer', 'glad', 'mat'].includes(B.kapsel)) u = B.kapsel === 'krullen' ? u.replace(nek, '') && klein(achter) + u : klein(achter) + u;
  const oor = (z) => (Math.abs(draai) > 0.6 && z === Math.sign(draai) ? '' : g(p([[z * (W - 4), -394], [z * (W + 52), -414], [z * (W + 64), -350], [z * (W + 42), -258], [z * (W - 4), -240]], z < 0 ? v : s, 9) + line([[z * (W + 14), -376], [z * (W + 40), -380], [z * (W + 30), -308]], 6, z < 0 ? s : s2), { x: -q * 0.5 }));
  u += (B.kapsel === 'krullen' && !pruik ? '' : oor(-1) + oor(1)) + f(face, v) + f([[74 + q, kruin], ...top.slice(top.length / 2), [W + 12, -330], ...onder.slice(0, B.rond ? 3 : 2), [24 + q, 16 + j], [112 + q, -130], [108 + q, -350]], s);
  const wv = (wijnvlek ?? B.wijnvlek ?? 0);
  if (wv > 0.01) u += f([[-W - 2, -318], [-W + 36, -336], [-112 + q * 0.5, -306], [-92 + q * 0.5, -248], [-118 + q * 0.5, -196], [-160, -166], [-W + 6, -196]], '#b0405a', wv);
  if (B.stoppels) u += f([[-150, -90 + j], [-90, -140], [100, -140], [150, -90 + j], [96, 8 + j], [-96, 8 + j]], s, 0.4);
  // ogen: wit, iris, zwaar lid, wimpers, wallen
  const oh = N.oogH * (1 + wide * 0.85) * (1 - E.knijp * 0.5) * (1 - blink), lx = look * 21, pr = wide > 0.5 ? 8 : 11;
  const oog = (z) => {
    const x = z * 92, t = -350 - N.oogH * 0.55 * (1 + wide * 1.1) + blink * N.oogH * 0.5, sk = z < 0 ? s : s2, lidY = t + oh * E.lid * 0.75, iy = clamp(t + oh * (0.48 + lookY * 0.28), lidY + 4, t + oh);
    if (blink > 0.6) return line([[x - 56, -346], [x, -333], [x + 58, -346]], 11) + (B.wimpers ? line([[x + z * 50, -344], [x + z * 74, -332]], 8) : '');
    const iris = (r, c) => { const l = snij(snij(veelhoek(x + lx, iy, r, 18), Math.max(t, lidY)), t + oh - 1, -1); return l.length > 2 ? f(l, c) : ''; };
    return f([[x - 55, t + 8], [x - 30, t - 4], [x + 34, t - 4], [x + 57, t + 8], [x + 40, t + oh], [x - 36, t + oh]], z < 0 ? '#f6efdf' : '#cdbfae') + iris(Math.min(25, 12 + oh * 0.28), N.iris) + iris(pr, INK) + (oh > 24 && iy - 10 > lidY ? ell(x + lx - 9, iy - 9, 5.5, 5.5, '#fff8e6') : '') +
      (E.lid > 0.05 ? f([[x - 57, t + 6], [x - 30, t - 7], [x + 35, t - 7], [x + 59, t + 6], [x + 53, lidY], [x - 51, lidY]], z < 0 ? v : s) + line([[x - 54, lidY], [x + 56, lidY]], 10) + line([[x - 50, t + 3], [x - 28, t - 7], [x + 34, t - 7], [x + 54, t + 3]], 5, sk) : line([[x - 60, t + 12], [x - 32, t - 4], [x + 36, t - 4], [x + 62, t + 12]], 12) + line([[x - 42, t - 24], [x + 42, t - 24]], 5, sk)) +
      line([[x - 36, t + oh + 1], [x + 40, t + oh + 1]], 5, sk) + (B.wimpers ? line([[x + z * 56, t + 10], [x + z * 84, t - 14]], 9) + line([[x + z * 42, t + 2], [x + z * 64, t - 26]], 8) + line([[x + z * 46, t + oh - 4], [x + z * 62, t + oh + 10]], 5) : '') +
      (B.wallen ? line([[x - 40, t + oh + 20], [x, t + oh + 32], [x + 38, t + oh + 20]], 7, sk) + line([[x - 24, t + oh + 42], [x + 20, t + oh + 42]], 5, sk) : '');
  };
  const wenk = (z) => { const x = z * 94, li = (z < 0 ? E.liftL : E.liftR) * 32 + wide * 24, i = -430 + E.brow * 24 - li * 0.5, b = -444 - E.brow * 14 - li, c = B.haar.endsWith('blond') ? (z < 0 ? hs : '#6e5322') : z < 0 ? h : hs, d = B.lippen ? 0.72 : 1; return p([[x - z * 60, i - 13 * d], [x + z * 10, (i + b) / 2 - 22 * d], [x + z * 66, b + 6], [x + z * 10, (i + b) / 2 + 8 * d], [x - z * 58, i + 13 * d]], c, 5); };
  const wenken = g(wenk(-1) + wenk(1), { x: q }), n = N.neus;
  const neus = B.neusknik ? f([[8, -350], [50, -330], [32, -276], [76 * n, -208], [4, -174]], s) + line([[12, -322], [-30, -276], [-10, -246], [-44 * n, -206], [-16, -174], [38, -174], [78 * n, -204]], 10) + line([[-26, -276], [34, -290]], 6, s2) : f([[8, -350], [36, -330], [72 * n, -214], [4, -178]], s) + line([[10, -312], [-30 * n, -212], [-10, -180], [34 * n, -180], [74 * n, -208]], 9);
  const M = E.mond, kx = kauw * 24, my = j * 0.45, mw = B.lippen ? 52 : 68 - Math.abs(kauw) * 12;
  const mondS = open > 0.12 ? p([[-mw * 0.9 + kx, -84 + my], [mw + kx, -84 + my], [mw * 0.72 + kx, -62 + my + open * 58], [-mw * 0.62 + kx, -62 + my + open * 58]], '#2a0c10', 9) + f([[-mw * 0.76 + kx, -79 + my], [mw * 0.86 + kx, -79 + my], [mw * 0.78 + kx, -66 + my], [-mw * 0.68 + kx, -66 + my]], '#f2ecdd')
    : B.lippen ? p([[-mw + kx, -72 + my - M * 10], [-15 + kx, -94 + my], [3 + kx, -86 + my], [20 + kx, -94 + my], [mw + 6 + kx, -72 + my - M * 10], [26 + kx, -44 + my], [-20 + kx, -44 + my]], '#b8434e', 8) + line([[-mw + 6 + kx, -71 + my - M * 9], [-20 + kx, -68 + my + M * 3], [26 + kx, -68 + my + M * 3], [mw + kx, -71 + my - M * 9]], 6)
      : f([[-mw + 16 + kx, -72 + my], [-14 + kx, -88 + my], [4 + kx, -80 + my], [22 + kx, -88 + my], [mw - 6 + kx, -72 + my], [30 + kx, -48 + my], [-22 + kx, -48 + my]], meng2(s, '#c4504f', 0.3)) + line([[-mw + kx, -72 + my - M * 17], [-34 + kx, -70 + my + M * 5], [40 + kx, -70 + my + M * 5], [mw + 8 + kx, -72 + my - M * 17]], 10) + (M > 0.6 ? line([[-mw - 12 + kx, -104 + my - M * 8], [-mw - 20 + kx, -78 + my - M * 12]], 6, s) + line([[mw + 20 + kx, -104 + my - M * 8], [mw + 28 + kx, -78 + my - M * 12]], 6, s2) : '');
  const rimpel = B.lijnen ? line([[-70, -170], [-100, -96]], 7, s) + line([[86, -170], [116, -96]], 7, s2) : '';
  u += g((bril > 0.95 ? '' : oog(-1) + oog(1)) + neus + mondS + rimpel + line([[-22, -4 + j], [28, -4 + j]], 6, s) + (kauw ? line([[-W + 46 - kauw * 16, -160], [-W + 28 - kauw * 22, -116], [-W + 52 - kauw * 14, -74]], 7, s) : ''), { x: q });
  if (snorK > 0.01) { const deel = (a, b, k) => Array.from({ length: 6 }, (_, i) => { const e = (i / 5) * k; return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - Math.sin(e * Math.PI * 0.8) * 13]; }); u += g(line(deel([-84, -112], [-6, -140], clamp(snorK * 2)), 14, '#2b1a16') + (snorK > 0.5 ? line(deel([92, -112], [22, -140], clamp(snorK * 2 - 1)), 14, '#2b1a16') : ''), { x: q }); }
  u += o(face, 10);
  if (duister > 0.01) { const y = lerp(-600, -250, duister); u += f([[-W + 2, -604], [W - 2, -604], [W + 9, Math.min(y, -330)], [W + 7, y], [-W - 7, y + 18], [-W - 9, Math.min(y, -330)]], '#1a1024', 0.9); }
  const wenkLaat = B.kapsel === 'veer' || pruik;
  if (!wenkLaat && bril < 0.9) u += wenken;
  if (pruik) u += g(p([[-300, 36], [-326, -210], [-300, -430], [-214, -612], [-70, -716], [104, -716], [232, -606], [306, -430], [328, -206], [300, 36], [252, -30], [212, 40], [196, -190], [202, -380], [132, -470], [60, -430], [0, -496], [-90, -412], [-156, -456], [-204, -360], [-198, -180], [-214, 40], [-252, -30]], h, 10) + f([[96, -708], [102, -710], [226, -602], [298, -428], [318, -206], [296, 10], [254, -44], [216, 10], [204, -190], [210, -388], [146, -480], [72, -446], [130, -600]], hs) + [[[-64, -704], [-150, -560], [-130, -470]], [[-240, -560], [-290, -340], [-276, -90]], [[30, -706], [70, -570], [50, -470]]].map((l) => line(l, 7, hs)).join('') + f([[-196, -600], [-84, -690], [-106, -612], [-236, -488]], hl), { sx: PW, r: pruikR });
  else u += klein(voor);
  if (wenkLaat && bril < 0.9 && !duister) u += wenken;
  if (B.oorbellen) u += [-1, 1].map((z) => g(line([[0, -40], [0, 0]], 7, KW.goud) + p([[0, -4], [40, 52], [0, 112], [-40, 52]], KW.goud, 9) + f([[4, 4], [34, 52], [4, 102]], KW.goudS), { x: z * (W + 34) - q * 0.5, y: -226, r: z * -2 - draai * 4 })).join('');
  if (bril > 0.01) u += g(dun(zonnebril(), 0.55), { x: q, y: lerp(-760, -350, bril), s: 2.3 * PW, op: clamp(bril * 6) });
  if (hoed) u += g(p([[-236, -520], [-214, -760], [-120, -826], [0, -780], [120, -826], [214, -760], [236, -520]], KW.hoed, 10) + f([[60, -796], [120, -820], [207, -754], [226, -526], [96, -526]], KW.hoedS) + p([[-240, -610], [240, -610], [246, -520], [-246, -520]], '#1d1526', 8) + p([[-400, -516], [-240, -548], [240, -548], [400, -516], [300, -462], [-300, -462]], KW.hoed, 10) + f([[90, -540], [240, -540], [376, -514], [294, -470], [110, -470]], KW.hoedS) + line([[-176, -740], [-190, -650]], 9, '#6f6482'), { sx: PW });
  // alleen het hoofd kantelt niet los van de schouders: kr draait het hele beeld licht
  return g(u, { y: ky, r: kr });
}
export { aanTafel, maat };
