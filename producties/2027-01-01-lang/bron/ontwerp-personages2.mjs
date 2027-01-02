// Ontwerpbladen personages deel 2 (h3 - h25): elk heel getal t is een blad. Zie ontwerp-gids-personages2.md.
import { g, rect, kader, silhouet, p, line, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import { DEFS_WEST } from '../../../assets/westies-decors.mjs';
export const FORMAAT = [1920, 1080], DUUR = 32;
const { H } = Q;
const vloer = rect(0, 0, 1920, 1080, '#5f7088') + rect(0, 985, 1920, 95, '#414e63');
const rij = (l, s = 0.8, y = 1020, m = 0) => vloer + l.map((q, i) => g(q, { x: m + ((1920 - 2 * m) / l.length) * (i + 0.5), y, s })).join('');
const dicht = (l, n = 4) => vloer + l.map(([w, P0], i) => { const m = P.maat(w, P0), b = 1920 / n, fig = typeof w === 'function' ? w(P0) : P.figuur({ ...w, ...P0 }); return `<svg x="${(i % n) * b}" y="${Math.floor(i / n) * 540}" width="${b}" height="540" viewBox="0 0 ${b} 540">${g(fig, { x: b / 2, y: -m.kin * 1.5 + 350, s: 1.5 })}</svg>`; }).join('');
const groot = (l) => rect(0, 0, 1920, 1080, '#3a3550') + l.map((svg, i) => `<svg x="${(i * 1920) / l.length}" y="0" width="${1920 / l.length}" height="1080" viewBox="0 0 ${1920 / l.length} 1080">${g(svg, { x: 960 / l.length, y: 790, s: 0.84 })}</svg>`).join('');
const tafel = (y, c = '#f2ecdd', s = '#b9ad90') => p([[60, y], [1860, y], [1920, y + 70], [0, y + 70]], c, 7) + p([[0, y + 70], [1920, y + 70], [1920, 1080], [0, 1080]], s, 7);
const BLAD = [
  // 0 hoofdrollen naast elkaar, 1 hun silhouetten
  () => rij([P.coonan(), P.featherstone(), P.sissy({ handR: 'greep', vastR: Q.tas() }), P.kelly(), P.edna(), P.spillane(), P.hogan(P.omkijken(1)), P.knapp()], 0.72),
  () => rect(0, 0, 1920, 1080, '#e8b45a') + [P.coonan(), P.featherstone(), P.sissy(), P.kelly(), P.edna(), P.spillane(), P.hogan(), P.knapp()].map((q, i) => g(silhouet(q, '#1a1024'), { x: 125 + i * 240, y: 1020, s: 0.72 })).join(''),
  // 2 gezichten dichtbij
  () => dicht([[P.coonan, {}], [P.sissy, {}], [P.kelly, { kop: { kauw: 0.9 } }], [P.edna, {}], [P.spillane, {}], [P.hogan, {}], [P.knapp, {}], [Q.mcelroy, {}]]),
  // 3 Coonan door de jaren: tiener, op het dak, cel smal en breed, pak met prijskaartje, oud
  () => rij([Q.coonanJong(), Q.coonanDak({ r: [150, -330], handR: 'greep' }), Q.coonanCel({ breed: 0.2 }), Q.coonanCel({ breed: 1, l: [-170, -880], r: [170, -880], handL: 'greep', handR: 'greep' }), Q.coonanPak(), Q.coonanOud()], 0.84),
  // 4 Featherstone door de jaren
  () => rij([Q.featherstoneKind(), Q.featherstoneJong({ l: [-20, -560], r: [110, -540], handL: 'greep', handR: 'schrijf' }), Q.featherstoneZiek({ houding: 'zit', zitH: 260, kop: { lookY: 1 } }), Q.featherstonePak(), Q.featherstoneVerhoor({ l: [40, -540], r: [190, -660], handR: 'open' }), Q.featherstoneCel(), Q.featherstoneNieuw()], 0.8),
  // 5 de mouw rolt over de tatoeage (h20)
  () => rij([0, 0.35, 0.7, 1].map((k) => Q.featherstoneGetuige({ mouwK: k, l: [60, -560], r: [20 - k * 50, -600 + k * 40], handR: 'greep', kop: { look: 0.6, lookY: 0.6 } })), 1.02, 1230),
  // 6 rechtbank en recht
  () => rij([Q.schlesinger(), Q.aanklager({ r: [130, -560], handR: 'greep' }), Q.federaal(0), Q.federaal(1), Q.federaal(2), Q.advocaat(), Q.arts(), Q.zaalwacht()], 0.72),
  // 7 maffia, vakbond, politie
  () => rij([Q.castellano({ servet: true }), Q.gambinoman(), Q.mcelroy(), Q.vakbondsbaas({ l: [-190, -560], handL: 'wijs' }), Q.rechercheur({ kop: { mond: 1 } }), Q.rechercheurBuiten(), Q.tekenaar({ l: [-40, -500], r: [96, -510], handR: 'schrijf', handL: 'plat' })], 0.76),
  // 8 h3 en h11: vader, gijzelaar, John Bokun, agent in burger, Holly (alleen de rug)
  () => rij([Q.coonanVader(), Q.gijzelaar(), Q.johnBokun(), Q.agentBurger({ r: [150, -430] }), Q.agentBurger({ tas: false, l: [-170, -620], handL: 'open', r: [170, -560], handR: 'open' }), Q.holly(), Q.holly({ houding: 'loop', draai: 0.6, fase: 0.12 })], 0.78),
  // 9 h8: rij klanten, man aan de boom, oude dame met hond
  () => rij([0, 1, 2, 3].map((i) => Q.klant(i, i % 2 ? {} : { l: [-36, -520], r: [40, -520], handL: 'greep', handR: 'greep' })), 0.9),
  () => vloer + p([[250, 0], [470, 0], [500, 1020], [210, 1020]], '#5b4334', 8) + g(Q.klantBoom({ draai: 0.3, kop: { look: 0.9, lookY: 0.3 } }) + Q.touwAanBoom({ b: 168 }), { x: 360, y: 1020, s: 0.86 }) + g(Q.dametje({ houding: 'loop', draai: 0.7, fase: 0.1 }), { x: 800, y: 1020, s: 0.9 }) + g(Q.dametje({ kop: { look: -0.9 }, hondP: { blaf: 1, kijk: 0.2 } }), { x: 1420, y: 1020, s: 0.9 }),
  // 11 museum: bezoekers; 12 schoolkinderen en loket
  () => rij([0, 1, 2, 3, 4, 5].map((i) => Q.bezoeker(i, i === 2 ? { houding: 'loop', draai: 0.7, fase: 0.1 } : {})), 0.8),
  () => rij([0, 1, 2, 3, 4, 5].map((i) => Q.leerling(i, i % 3 === 1 ? { rug: true } : i % 3 === 2 ? { houding: 'loop', draai: 0.7, fase: 0.1 * i } : {})).concat([Q.sissyLoket({ l: [-60, -560], r: [150, -520], handL: 'plat', handR: 'greep' })]), 0.84),
  // 13 het gezin aan tafel (h5)
  () => { const z = [[9, 150, 0.84], [0, 360, 0.84], [3, 540, 0.9], [1, 720, 0.84], [4, 890, 0.9], [2, 1060, 0.84], [5, 1230, 0.9], [7, 1390, 0.9], [8, 1600, 0.84]], r = z.map(([i, x, s]) => g(Q.gezin(i, { benen: false, kop: { look: x < 960 ? 0.6 : -0.6 } }), { x, y: 640 - Q.maat(Q.gezin.basis[i]).heup * s * 0.16 + (i > 2 && i < 8 ? 330 : 420), s })).join(''); return vloer + r + tafel(720, '#b98a5a', '#7c5230') + g(Q.gezin(6, { rug: true, benen: false }), { x: 420, y: 1290, s: 1.05 }) + g(Q.featherstoneKind({ rug: false, benen: false, l: [-170, -400], handL: 'open', kop: { look: -0.9, wide: 0.3 }, draai: -0.5 }), { x: 1740, y: 1140, s: 0.9 }); },
  // 14 lange tafel h7: Castellano, Featherstone, Coonan
  () => { const Z = { houding: 'zit', zitH: 260 }, s = 0.95, y = 1010, hy = (716 - y) / s, L = [[Q.castellano, 330, 0.4, 70, { servet: true, kop: { look: 0.8 } }], [Q.featherstonePak, 1170, -0.3, 46, { kop: { look: -0.8, brow: 0.6 } }], [Q.coonanPak, 1590, -0.3, 90, { kop: { look: -0.8 } }]].map(([w, x, draai, b2, e]) => [w, x, { ...Z, benen: false, draai, ...H.tafel(w, { ...Z, draai }, hy, b2), ...e }]); return vloer + L.map(([w, x, q]) => g(w(q), { x, y, s })).join('') + tafel(690) + L.map(([w, x, q]) => g(w({ ...q, servet: false, deel: 'voor', rand: (600 - y) / s }), { x, y, s })).join(''); },
  // 15 bezoekkamer: Edna en Coonan met telefoon; 16 dezelfde plek met Hogan en Featherstone
  () => bezoek(P.edna, Q.coonanCel),
  () => bezoek(P.hogan, Q.featherstoneCel, { kop: { brow: -1 } }, { kop: { wide: 0.3, brow: -0.8 } }),
  // 17 Bokun: bar, keuken, hoed- en snorgebaar, hoesten, in pak
  () => rij([P.bokun({ houding: 'zit', zitH: 300, ...H.hoest(P.bokun, { houding: 'zit', zitH: 300 }), kop: { wide: 0.9, brow: -0.8 } }), P.bokun({ ...H.hoed(P.bokun), kop: { mond: 1 } }), P.bokun({ ...H.snor(P.bokun, {}, 0.5), kop: { mond: 0.6, look: -0.5 } }), P.hogan({ ...H.fluister(P.hogan) }), Q.bokunPak(), P.sissy({ ...H.over(P.sissy) })], 0.82),
  // 18 aan de keukentafel (h17)
  () => { const Z = { houding: 'zit', zitH: 260 }, y = 1030, hy = 712 - y, L = [[P.sissy, 520, { ...Z, benen: false, draai: 0.5, ...H.tafel(P.sissy, { ...Z, draai: 0.5 }, hy + 14), kop: { look: 0.9, brow: -0.7 } }], [P.bokun, 1330, { ...Z, benen: false, draai: -0.5, l: [-170, hy - 120], r: [90, hy + 8], handL: 'open', handR: 'plat', hrR: 38, kop: { look: -0.8, open: 0.3 } }]]; return vloer + L.map(([w, x, q]) => g(w(q), { x, y })).join('') + tafel(700, '#c9975e', '#8a5a34') + L.map(([w, x, q]) => g(w({ ...q, deel: 'voor', rand: 560 - y }), { x, y })).join(''); },
  // 19 schimmen rond de tafel met een lege stoel (h13, h24)
  () => { const Z = { houding: 'zit', zitH: 250, benen: false }, L = [[P.coonan, 300], [P.kelly, 640], [P.shannon, 1280], [P.bokun, 1620]]; return rect(0, 0, 1920, 1080, '#1a1230') + p([[700, 0], [1220, 0], [1760, 820], [160, 820]], '#4a3524', 0) + L.map(([w, x], i) => g(Q.dovend(w({ ...Z, l: [-100, -300], r: [100, -300] }), i === 3 ? 0.6 : 0), { x, y: 1000, s: 0.95 })).join('') + p([[140, 720], [1780, 720], [1900, 860], [20, 860]], '#6b4a30', 7); },
  // 20 jury als schim, 21 in kleur
  () => rect(0, 0, 1920, 1080, '#2a2140') + g(Q.jury({ knik: (i) => (i % 3 === 0 ? 1 : 0), look: 0.6 }), { x: 960, y: 980, s: 1.1 }),
  () => rect(0, 0, 1920, 1080, '#8a7a68') + g(Q.jury({ kleuren: true, look: -0.5 }), { x: 960, y: 980, s: 1.1 }),
  // 22 getuigen helpen de tekenaar (h14), tekenaar over de schouder
  () => vloer + g(P.getuige(0, { ...H.hoed(getu(0)), kop: { look: 0.7 } }), { x: 420, y: 1060, s: 0.9 }) + g(P.getuige(1, { ...H.bril(getu(1)) }), { x: 860, y: 1060, s: 0.9 }) + g(P.getuige(1, { ...H.snor(getu(1)), kop: { look: 0.6 } }), { x: 1240, y: 1060, s: 0.9 }) + g(Q.tekenaar({ rug: true, benen: false, r: [140, -560], handR: 'schrijf' }), { x: 1610, y: 1700, s: 1.6 }),
  // 23 kragen op (h22), veger, barman, stenograaf
  () => rij([Q.kellyJas(), Q.shannonJas(), Q.veger({ slag: 0.4 }), Q.barman(), Q.stenograaf({ houding: 'zit', zitH: 260, ...H.typ(0.1, -360) }), Q.sixties(0), Q.sixties(1), Q.sixties(2), Q.sixties(3)], 0.66),
  // 24 verdachtenbank (h20)
  () => rij([Q.coonanPak({ kaartje: false, jas: 'zwart', broek: 'zwart' }), Q.ednaPak(), Q.bokunPak(), Q.mcelroy(), Q.verdachte(0), Q.verdachte(1), Q.verdachte(2), Q.verdachte(3)], 0.72),
  // 25 papieren poppetjes (h23)
  () => rect(0, 0, 1920, 1080, '#b98a5a') + ['kelly', 'bokun', 'featherstone', 'shannon'].map((w, i) => g(Q.poppetje(w), { x: 270 + i * 460, y: 490, s: 1.2 }) + g(Q.poppetje(w, { pose: ['juich', 'sip', 'wijs', 'sta'][i], r: i === 3 ? 12 : 0 }), { x: 270 + i * 460, y: 1020, s: 1.25 })).join(''),
  // 26 nu (h25): voorbijgangers, fietser, twee ruggen met een doos
  () => vloer + [0, 1, 2, 3].map((i) => g(Q.nu(i, i % 2 ? { houding: 'loop', draai: 0.8, fase: 0.1 } : {}), { x: 130 + i * 200, y: 1000, s: 0.62 })).join('') + g(Q.fietser(1, { fase: 0.1 }), { x: 1060, y: 1020, s: 0.72 }) + g(Q.featherstoneNieuw({ l: [-40, -540], r: [190, -520], armAchterL: true, armAchterR: true }), { x: 1440, y: 1000, s: 0.7 }) + g(Q.sissyNieuw({ l: [-190, -520], r: [40, -520], armAchterL: true, armAchterR: true }), { x: 1740, y: 1000, s: 0.7 }),
  // 27-29 nahoofden
  () => groot([Q.nahoofd('coonan'), Q.nahoofd('featherstone'), Q.nahoofd('sissy')]),
  () => groot([Q.nahoofd('bokun'), Q.nahoofd('kelly', { kauw: 0.8 }), Q.nahoofd('castellano')]),
  () => groot([Q.nahoofd('featherstone', { wide: 1, lid: 0, brow: -0.9, open: 0.4 }), Q.nahoofd('bokun', { pruik: true, snorK: 1, wijnvlek: 0, bril: 1, hoed: true }), Q.nahoofd('featherstone', { pruik: true, snorK: 1, bril: 1, hoed: true }), Q.nahoofd('sissy', { look: 0.9, brow: -0.8, mond: -0.5, draai: 0.4 })]),
  () => groot([Q.nahoofd('featherstoneGetuige', { look: 0.8, draai: 0.4 }), Q.nahoofd('coonanCel', { look: -0.8, draai: -0.4, mond: 0 }), Q.nahoofd('bokun', { blink: 1, mond: -0.7 }), Q.nahoofd('kelly', { look: -0.8, mond: 0.7 })]),
  // 31 balie, proosten, kin op de hand, schrijven, rechter zittend, geldschieter als schim
  () => { const Z = { houding: 'zit', zitH: 260 }; return rij([Q.baliemedewerkster({ l: [-60, -500], r: [70, -480], handL: 'plat', handR: 'schrijf' }), P.kelly({ ...H.proost(P.kelly), kop: P.kauwen(1) }), P.bokun({ ...Z, ...H.kinhand(P.bokun, Z), kop: { lookY: 1 } }), Q.coonanOud({ ...Z, ...H.schrijf(60, -330), kop: { lookY: 1 } }), P.knapp({ ...Z, ...H.tafel(P.knapp, Z, -330) }), Q.schim(Q.geldschieter(Z))], 0.82); },
];
const getu = (i) => [{ bouw: 'dik', w: 66 }, { bouw: 'vrouw', w: 55 }][i];
// Twee mensen aan weerszijden van het glas, van opzij
function bezoek(a, b, A = {}, B = {}) {
  const Z = { houding: 'zijzit', zitH: 250 }, s = 0.98, y = 1030, links = { ...Z, draai: 0.7, richting: 1 }, rechts = { ...Z, draai: -0.7, richting: -1 };
  return vloer + g(a({ ...links, ...H.bel(a, links, -1), r: [170, -330], handR: 'plat', ...A }), { x: 480, y, s }) + g(b({ ...rechts, ...H.bel(b, rechts, 1), l: [-170, -330], handL: 'plat', ...B }), { x: 1440, y, s }) + p([[590, 726], [1330, 726], [1330, 766], [590, 766]], '#8d97aa', 7) + rect(930, 120, 60, 600, '#cfe6ea', 0.35) + line([[930, 120], [930, 720]], 7) + line([[990, 120], [990, 720]], 7);
}
export const frame = (t) => kader(BLAD[Math.floor(t)](t), DEFS_WEST, FORMAAT);
export const AANTAL = BLAD.length;
