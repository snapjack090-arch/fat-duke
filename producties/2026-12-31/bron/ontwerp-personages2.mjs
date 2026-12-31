// Ontwerpbladen personages 2: frame(t) toont per heel getal t een ander blad.
import { g, rect, kader } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
export const FORMAAT = [1920, 1080];
export const DUUR = 35;
const vloer = rect(0, 0, 1920, 1080, '#5f7088') + rect(0, 985, 1920, 95, '#414e63');
const rij = (l, s = 0.8, y = 1020) => vloer + l.map((q, i) => g(q, { x: (1920 / l.length) * (i + 0.5), y, s })).join('');
const BLAD = [
  // 0 hoofdpersonages
  () => rij([Q.barnard(), Q.peckham(), Q.shearman(), Q.hoffman(), Q.sheriff({ papieren: true }), Q.jongeAdvocaat()], 0.82),
  // 1 lopen, rennen, sluipen
  () => rij([Q.barnard({ houding: 'loop', draai: 0.8, fase: 0.1 }), Q.shearman({ houding: 'loop', draai: 0.8, fase: 0.25 }), Q.hoffman({ houding: 'loop', draai: -0.8, fase: 0.4 }), Q.sheriff({ houding: 'ren', draai: 0.8, fase: 0.1 }), Q.jongeAdvocaat({ houding: 'ren', draai: 0.8, fase: 0.45, opHoed: 'l' })], 0.78),
  // 2 bijrollen
  () => rij([Q.nepagent(), Q.nepagent({ open: true }), Q.agent({ knuppel: true }), Q.morganAdvocaat(), Q.morganAdvocaat({ nat: true, tas: true }), Q.makelaar(), Q.cafebaas({ lepels: true }), Q.vestAdvocaat()], 0.74),
  // 3
  () => rij([Q.rechterRochester(), Q.rechterRochester({ schaduw: '#171522' }), Q.onbekende(), Q.hulpsheriff(), Q.matroos(), Q.monteur({ sleutel: true }), Q.machinist(), Q.conducteur()], 0.78),
  // 4
  () => rij([Q.stationschef(), Q.telegrafist(), Q.bode({ houding: 'ren', draai: 0.8, fase: 0.3 }), Q.sterrenkundige(), Q.detective({ glas: true }), Q.detective({ i: 1 }), Q.zangeres(), Q.beheerder(), Q.vriendAanBoord()], 0.76),
  // 5 gehuurde mannen en militie
  () => rij([...[0, 1, 2, 3, 4, 5].map((i) => Q.zwaargewicht(i)), Q.militie(0, { schaduw: false }), Q.militie(1, { soort: 'geweer', schaduw: false })], 0.68),
  // 6 klerken, advocaten, besturen
  () => rij([0, 1, 2, 3].map((i) => Q.klerk(i)).concat([0, 1, 2, 3, 4, 5].map((i) => Q.erieAdvocaat(i, { nummer: true }))), 0.68),
  () => rij([0, 1, 2, 3, 4, 5, 6].map((i) => Q.bestuurslid('groen', i)).concat([0, 1].map((i) => Q.vriend(i))), 0.7),
  () => rij([0, 1, 2, 3, 4, 5, 6].map((i) => Q.bestuurslid('rood', i)).concat([0, 1].map((i) => Q.dorpsbestuurder(i))), 0.7),
  // 9-10 mannen van Ramsey en de Erie
  () => rij([0, 1, 2, 3, 4, 5, 6].map((i) => Q.ramseyMan(i)), 0.8),
  () => rij([0, 1, 2, 3, 4, 5, 6].map((i) => Q.erieMan(i, { stok: i % 2 === 0 })), 0.8),
  // 11 alle extra houdingen
  () => rij([Q.ramseyMan(0, { houding: 'loop', draai: 0.8, fase: 0.05 }), Q.ramseyMan(1, { houding: 'ren', draai: 0.8, fase: 0.05 }), Q.ramseyMan(3, { houding: 'duw', draai: 0.8, fase: 0.2 }), Q.ramseyMan(5, { houding: 'trek', draai: 0.8, fase: 0.2 }), Q.erieMan(0, { houding: 'kniel', draai: 0.8 }), Q.erieMan(3, { houding: 'buk', draai: 0.8 })], 0.8),
  () => rij([Q.erieMan(1, { houding: 'ren', draai: -0.8, fase: 0.3, stok: true }), Q.erieMan(2, { houding: 'klim', draai: -0.8 }), Q.erieMan(5, { houding: 'spring', draai: -0.8 }), Q.erieMan(6, { houding: 'sluip', draai: -0.8, fase: 0.1 }), Q.sheriff({ houding: 'klim', draai: 0.8 }), Q.hoffman({ hoed: false, zand: true, houding: 'sta', r: [130, -330], handR: 'greep', vastR: Q.koffer() })], 0.8),
  // 13 groepen: rennen, duwen, verte
  (t) => vloer + Q.groep({ kant: 'erie', n: 14, rijen: 3, houding: 'ren', dir: -1, afstand: t * 400, x0: 40, stap: 135, y: 420, s: 0.27, detail: 'ver', t }) + Q.groep({ kant: 'ramsey', n: 16, rijen: 3, houding: 'loop', afstand: t * 100, x0: 40, stap: 115, y: 690, s: 0.24, detail: 'ver', t }) + Q.groep({ kant: 'ramsey', n: 8, houding: 'duw', afstand: t * 60, x0: 160, stap: 200, y: 1040, s: 0.36, t }),
  // 14 silhouetten
  (t) => rect(0, 0, 1920, 1080, '#c4452e') + rect(0, 900, 1920, 180, '#2a1020') + Q.groep({ kant: 'erie', n: 12, rijen: 2, houding: 'sla', x0: 80, stap: 150, y: 560, s: 0.36, detail: '#1a1024', t, rand: '#ffb04a' }) + Q.groep({ kant: 'ramsey', n: 9, houding: 'sla', dir: -1, x0: 100, stap: 210, y: 980, s: 0.38, detail: '#1a1024', t, stok: 0.7, doek: false }),
  // 15 Ramsey, Fisk, Gould en Van Valkenburg met extra houdingen
  () => rij([Q.ramseyX({ houding: 'duw', draai: 0.8, fase: 0.3 }), Q.ramseyX({ hoed: true }), Q.fiskX({ houding: 'ren', draai: 0.8, fase: 0.1 }), Q.gouldX({ houding: 'ren', draai: 0.8, fase: 0.1 }), Q.valkenburgX(Q.pose('schouders', 'valkenburg')), Q.valkenburgX({ houding: 'duw', draai: -0.8, fase: 0.4 })], 0.78),
  // 16 Fisk
  () => vloer + g(Q.fiskZakken(), { x: 260, y: 1020, s: 0.8 }) + g(Q.fiskGevallen(), { x: 900, y: 1020, s: 0.8 }) + g(Q.fiskBadjas(), { x: 1420, y: 1020, s: 0.62 }) + g(Q.fiskHart(), { x: 1740, y: 1020, s: 0.62 }),
  // 17 houdingen op naam
  () => rij(['schouders', 'armenWijd', 'juich', 'zwaai', 'hart', 'kruis', 'roep', 'opstropen', 'dirigeer'].map((n, i) => Q.ramseyMan(i, Q.pose(n, ['gewoon', 'breed', 'smal', 'gewoon', 'dik', 'smal', 'breed'][i % 7]))), 0.7),
  // 18 portretten, volmachten, poppetjes
  () => vloer + ['dame', 'dominee', 'burgemeester', 'weduwe', 'heer', 'ramsey'].map((q, i) => g(Q.volmacht({ soort: q, hand: i % 2 ? 0 : 1 }), { x: 170 + i * 310, y: 240, s: 1.3 })).join('') + g(Q.karton(Q.barnard()), { x: 200, y: 960, s: 0.45 }) + g(Q.karton(Q.jongeAdvocaat()), { x: 470, y: 960, s: 0.45 }) + g(Q.pion(), { x: 700, y: 980, s: 1.6 }) + g(Q.pion({ tenen: true, fase: 0.3, blik: -1 }), { x: 950, y: 980, s: 1.6 }) + g(Q.vingerMan(), { x: 1220, y: 1010, s: 0.5 }) + g(Q.verbandMan(), { x: 1440, y: 1010, s: 0.5 }) + g(Q.uniformOpStoel(), { x: 1740, y: 1030, s: 0.75 }),
  // 19 ontbijt en slot
  () => vloer + [0, 1, 2, 3, 4, 5].map((i) => g(Q.zwareRug(i, { hap: i % 2 }), { x: 170 + i * 260, y: 460, s: 0.62 })).join('') + [0, 1, 2, 3, 4, 5].map((i) => g(Q.tafelbenen(i), { x: 150 + i * 220, y: 1010, s: 0.9 })).join('') + g(Q.togaAanHaak(), { x: 1700, y: 120, s: 0.9 }),
  () => rect(0, 0, 1920, 1080, '#141a33') + Q.ogenrij({ n: 9, x0: 140, stap: 205, y: 400, s: 0.9, look: 0.6 }) + Q.ogenrij({ n: 9, x0: 140, stap: 205, y: 760, s: 0.9, kant: 'erie', doek: true }) + Q.stemhanden({ n: 12, y: 1080, s: 0.7 }),
  // 21 handvoorwerpen
  () => vloer + [Q.stok(), Q.moersleutel(), Q.knuppel(), Q.lantaarn(), Q.aktetas(), Q.koffer(), Q.boeket(), Q.geldbuidel(), Q.sleutelbos(), Q.vergrootglas(), Q.kniptang(), Q.boterham(), Q.speelkaarten(), Q.munten(5), Q.biljetten(), Q.regelboek(), Q.zakhorloge({ sec: 15 }), Q.ster(), Q.pet(), Q.strandhoed(), Q.hogeHoed(), Q.lepel(), Q.vlag()].map((q, i) => g(q, { x: 130 + (i % 8) * 235, y: 300 + Math.floor(i / 8) * 330 })).join(''),
  // 22 Barnard stempelt
  () => { const d = D.decorE({ gordijn: 'rood' }); return d.achter + P.aanTafel(Q.barnard, { l: [-210, -548], handL: 'plat', r: [262, -668], buigR: -0.8, handR: 'greep', vastR: V.stempel({ tekst: 'STOP' }), kop: { look: 0.5, lookY: 1 } }, { x: 960, y: 1020, s: 0.85 }, d.balie + g(V.vel(), { x: 1183, y: 582, s: 0.8, sy: 0.16 }), 560) + D.VIGNET; },
  // 23 Peckham naast de kaars
  () => { const d = D.decorE({ gordijn: 'groen' }); return d.achter + P.aanTafel(Q.peckham, { l: [-150, -545], handL: 'plat', r: [120, -600], handR: 'greep', vastR: g(V.stempel({ tekst: 'STOP', kleur: V.K.groen, kleurS: V.K.groenS }), { s: 0.55 }) }, { x: 960, y: 1020, s: 0.85 }, d.balie, 560) + D.VIGNET; },
  // 24 nepagent trekt Fisk aan een vinger mee
  () => { const d = D.decorBvoor({ t: 1 }), s = 0.9; return d.achter + g(Q.nepagent({ houding: 'ren', draai: 0.8, fase: 0.1, fluit: true, l: [-120, -300], handL: 'greep', buigL: -0.5, armAchterL: false }), { x: 1110, y: 1010, s }) + g(P.fisk({ houding: 'loop', draai: 0.7, fase: 0.1, r: [296, -330], handR: 'wijs', kop: { blij: 1, look: 0.8, lookY: 1 } }), { x: 720, y: 1010, s }) + g(Q.man({ hoed: 'haar', haar: 'grijs', r: [120, -560], handR: 'greep', vastR: g(Q.hogeHoed(), { y: 10, s: 0.8 }), draai: -0.4, kop: { look: -0.8 } }), { x: 1560, y: 1000, s: 0.8 }) + D.VIGNET; },
  // 25 zondag: twee mannen op een stoel, halve boterham
  () => { const d = D.decorA({ hoed: true }), s = 0.82; return d.achter + g(D.stoel({ dir: 1 }), { x: 620, y: 1000, s }) + g(Q.erieMan(1, { houding: 'zijzit', draai: 0.7, zitH: 270, r: [250, -520], handR: 'greep', vastR: Q.boterham(), l: [90, -330], kop: { look: 0.8 } }), { x: 620, y: 1000, s }) + g(D.stoel({ dir: -1 }), { x: 1280, y: 1000, s }) + g(Q.ramseyMan(0, { houding: 'zijzit', draai: -0.7, zitH: 270, l: [-230, -500], handL: 'open', kop: { look: -0.8, liftR: 1 } }), { x: 1280, y: 1000, s }) + D.VIGNET; },
  // 26 Shearman met horloge en boekje, duim-advocaat, makelaar wijst op zichzelf
  () => rij([Q.shearman({ horloge: 'hand', min: 43, kop: { lookY: 1, look: 0.6 } }), Q.shearman({ boekje: true, r: [40, -640], handR: 'schrijf', vastR: g(V.potlood(), { r: 40, x: -8, y: 20 }), kop: { lookY: 1, look: -0.5 } }), Q.vestAdvocaat({ leun: 6, kr: 4, kop: { mond: 0.8, look: 0.6 } }), Q.makelaar({ ...Q.pose('hart', 'gewoon'), kop: { mond: 0.6 } }), Q.monteur({ ...Q.pose('schouders', 'gewoon') }), Q.valkenburgX(Q.pose('schouders', 'valkenburg')), Q.gouldX(Q.pose('schouders', 'gould'))], 0.8),
  // 27 Hoffman steekt een hand op, sheriff met papieren, agent tikt Fisk op de schouder
  () => rij([Q.hoffman({ hoed: false, ...Q.pose('stem', 'hoffman') }), Q.sheriff({ papieren: true, r: [120, -640], handR: 'greep', vastR: g(V.vel({ tekst: 'STOP' }), { y: -90, s: 0.8 }), kop: { lookY: 1, look: 0.7 } }), Q.sheriff({ ster: false, l: [-60, -560], handL: 'greep', vastL: g(Q.ster(46), { y: -40 }), r: [30, -600], handR: 'rust', kop: { lookY: 1, look: -0.5 } }), '', ''], 0.8) + g(Q.agent({ l: [-330, -640], handL: 'wijs' }), { x: 1700, y: 1020, s: 0.72 }) + g(P.fisk({ l: [-230, -380], handL: 'greep', vastL: Q.boeket(), r: [200, -330], handR: 'greep', vastR: g(Q.geldbuidel(), { y: 26 }), kop: { lookY: 0, look: 0.8, blij: 0.3 } }), { x: 1330, y: 1020, s: 0.72 }),
  // 28 dichtbij: gezichten
  () => vloer + [[Q.barnard(), 800], [Q.peckham(), 880], [Q.shearman(), 910], [Q.hoffman(), 780], [Q.sheriff(), 860], [Q.jongeAdvocaat({ kop: { wide: 0.6, lookY: 0 } }), 730], [Q.jongeAdvocaat({ hoed: false }), 730], [Q.morganAdvocaat({ kop: { wide: 0.7, brow: -1 } }), 830]].map(([q, h], i) => `<svg x="${(i % 4) * 480}" y="${Math.floor(i / 4) * 540}" width="480" height="540" viewBox="0 0 480 540">${g(q, { x: 240, y: h * 1.5 + 330, s: 1.5 })}</svg>`).join(''),
  // 29 loopcyclus en rencyclus in acht standen
  () => vloer + Array.from({ length: 8 }, (_, i) => g(Q.shearman({ houding: 'loop', draai: 0.8, fase: i / 8 }), { x: 130 + i * 236, y: 500, s: 0.42 }) + g(Q.jongeAdvocaat({ houding: 'ren', draai: 0.8, fase: i / 8, opHoed: 'l' }), { x: 130 + i * 236, y: 1030, s: 0.5 })).join(''),
  // 30 rest
  () => rij([Q.jongen({ houding: 'ren', draai: 0.8, fase: 0.1 }), Q.rijkeSchim({ houding: 'trek', draai: 0.8, fase: 0.1 }), Q.sheriff({ hoed: false }), Q.peckham({ houding: 'zit', zitH: 330 }), Q.barnard({ houding: 'zijzit', draai: 0.7, zitH: 270 }), Q.hoffman({ hoed: false, houding: 'zijzit', draai: -0.7, zitH: 270 }), Q.zwaargewicht(3, { houding: 'loop', draai: 0.8, fase: 0.05, handR: 'greep', vastR: g(Q.volmacht({ soort: 'dominee' }), { y: -60, s: 0.6 }), r: [170, -470] })], 0.8),
  // 31 scene 22: Ramsey blijft half gebogen hangen met STOP op zijn borst; scene 21: opgetild aan zijn kraag; scene 23: telegrafist slaapt; scene 36: sheriff plakt; scene 38: aan de wisselhendel
  () => rij([Q.ramseyX({ houding: 'buk', leun: -30, draai: 0.6, l: [-40, -430], r: [120, -430], tussen: g(V.vel(), { x: 80, y: -600, r: 16, s: 0.75 }), kop: { wide: 0.8, brow: -1, look: 0.5, grijs: 0.8 } }), Q.ramseyX({ houding: 'spring', draai: 0.8, kop: { wide: 1, brow: -1, grijs: 0.8 } }), Q.telegrafist({ houding: 'zit', zitH: 300, kr: 16, ky: 10, leun: 4, kop: { blink: 1, open: 0.5 } }), Q.sheriff({ papieren: true, draai: 0.5, r: [250, -790], handR: 'plat', buigR: 0.6 }), Q.ramseyMan(2, { houding: 'trek', draai: 0.7, greepY: -520 }), Q.machinist({ houding: 'trek', draai: -0.7, kop: { wide: 0.8, open: 0.6 } })], 0.78),
  // 32 scene 45: schouders ophalen langs de rij; monteur geeft zijn stok weg
  (t) => vloer + [0, 1, 2, 3, 4].map((i) => g(Q.erieMan(i, { ...Q.pose('schouders', ['breed', 'gewoon', 'smal', 'gewoon', 'dik'][i], { k: Math.max(0, 1 - Math.abs(i - 2) * 0.5) }) }), { x: 170 + i * 260, y: 1020, s: 0.66 })).join('') + g(Q.monteur({ draai: 0.4, r: [206, -600], handR: 'greep', vastR: g(Q.stok(), { r: 10 }), kop: { brow: -1 } }), { x: 1500, y: 1020, s: 0.7 }) + g(Q.ramseyMan(1, { draai: -0.4, l: [-270, -540], handL: 'open', kop: { liftL: 1 } }), { x: 1780, y: 1020, s: 0.7 }),
  // 33 scene 52: twee koren schelden om de beurt, met dirigent
  (t) => rect(0, 0, 1920, 1080, '#1a2140') + rect(0, 985, 1920, 95, '#10142a') + Q.groep({ kant: 'erie', n: 4, rijen: 2, houding: 'roep', x0: 130, stap: 190, y: 1000, s: 0.52, t }) + Q.groep({ kant: 'ramsey', n: 4, rijen: 2, houding: 'roep', dir: -1, x0: 1230, stap: 190, y: 1000, s: 0.52, t }) + g(Q.erieMan(2, Q.pose('dirigeer', 'smal', { t })), { x: 960, y: 1030, s: 0.55 }),
  // 34 scene 53: militie op de heuvelrand; scene 70: ontbijt van voren; scene 29: Fisk gaat op de tafel zitten
  (t) => rect(0, 0, 1920, 1080, '#8a4a5a') + rect(0, 400, 1920, 680, '#171226') + Array.from({ length: 11 }, (_, i) => g(Q.militie(i, { soort: i % 3 ? 'geweer' : 'trom', slag: (Math.sin(t * 20) + 1) / 2 }), { x: 90 + i * 175, y: 410, s: 0.3 })).join('') + g(Q.zwaargewicht(0, { houding: 'zit', zitH: 260, r: [96, -560], handR: 'greep', vastR: g(Q.lepel(), { r: -24 }), kop: { open: 0.6 } }), { x: 300, y: 1050, s: 0.75 }) + g(P.fisk({ houding: 'zit', zitH: 240, l: [-250, -230], r: [250, -230], handL: 'plat', handR: 'plat' }), { x: 900, y: 1050, s: 0.75 }) + g(Q.morganAdvocaat({ houding: 'zijzit', draai: 0.7, zitH: 150, nat: true, l: [230, -330], r: [250, -350], handL: 'greep', handR: 'greep' }), { x: 1450, y: 1050, s: 0.75 }),
];
export const frame = (t) => kader(BLAD[Math.floor(t)](t), D.DEFS_SPOOR, FORMAAT);
