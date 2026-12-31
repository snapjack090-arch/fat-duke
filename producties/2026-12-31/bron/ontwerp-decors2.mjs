// Ontwerpbladen voor decors en voorwerpen van hoofdstuk 3 tot en met 22. frame(t) toont per heel getal t een blad; de nummers staan in ontwerp-gids-decors2.md
// node studio/render.mjs beeld producties/2026-12-31/bron/ontwerp-decors2.mjs <uitmap> 0.5 0 1 2 ...
import { g, rect, kader, text, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
// Vak met naam: [naam, svg, schaal, dx, dy]; oorsprong standaard onderaan in het vak
const vakken = (l, kol = 7, rijen = 3) => rect(0, 0, 1920, 1080, '#5f7088') + l.map(([n, s, q = 1, dx = 0, dy = 0], i) => { const b = 1920 / kol, h = 1080 / rijen, x = (i % kol) * b, y = Math.floor(i / kol) * h; return rect(x + 4, y + 4, b - 8, h - 8, i % 2 ? '#667892' : '#6d7f98') + g(s, { x: x + b / 2 + dx, y: y + h - 50 + dy, s: q }) + text(n, x + b / 2, y + h - 12, 22, { sw: 4 }); }).join('');
export const FORMAAT = [1920, 1080];
const BLAD = [
  // 0-6 C en hotel
  () => { const d = D2.decorC({ t: 1 }); return d.achter + g(P.fisk({ steek: true, r: [120, -760], handR: 'plat', hrR: -20 }), { x: 960, y: 880, s: 0.6 }) + d.doek + D2.spot(960, -200, 960, 880, 190) + d.boog + d.voor; },
  () => { const d = D2.decorC({ licht: 'koud', doek: 0.35, achterdoek: 'stad' }); return d.achter + d.doek + d.boog + d.voor; },
  () => { const d = D2.decorCloge({}); return d.achter + g(P.gould({ l: [-90, -430], r: [90, -430] }), { x: 1180, y: 1120, s: 0.9 }) + d.meubel + d.voor; },
  () => { const d = D2.decorCloge({ licht: 'warm' }); return d.achter + d.meubel + d.voor; },
  () => { const d = D2.decorHotel({ deur: 0.9 }); return d.achter + g(P.fisk({ l: [-150, -400], r: [150, -400] }), { x: 960, y: 1000, s: 0.8 }) + d.meubel; },
  () => D2.decorHotel({ licht: 'nacht' }).achter,
  () => D2.decorCzaal().achter + g(P.ramsey({ rol: false }), { x: 960, y: 1010, s: 0.72 }),
  () => { const d = D2.decorCcoulissen({ aan: 1 }); return d.achter + [0, 1, 2, 3].map((i) => g(P.erieman(i), { x: 520 + i * 280, y: 960, s: 0.72 })).join('') + d.voor; },
  () => D2.decorCboven().achter,
  // 9-10 D
  () => { const d = D2.decorD({ open: 0.6, boeken: 3, t: 1 }); return d.achter + g(P.ramsey({ rol: false, draai: -0.7, l: [-230, -560], r: [-200, -600], handL: 'plat', handR: 'plat', leun: -8 }), { x: 1330, y: 900, s: 0.6 }) + d.tombe + d.voor; },
  () => { const d = D2.decorD({ licht: 'dag' }); return d.achter + d.tombe + d.voor; },
  // 11-14 G
  () => { const d = D2.decorG({ x: 0, stations: [{ x: 420, naam: 'BAINBRIDGE' }], t: 1 }); return d.achter + g(D.rijtuig({ licht: 0 }), { x: 980, y: 770, s: 0.52 }) + g(D.locomotief({ rij: 10 }), { x: 1540, y: 770, s: 0.52 }) + d.spoor + g(D.locomotief({ kleur: 'rood', lamp: 1 }), { x: 560, y: 905, s: 0.62 }) + d.voor; },
  () => { const d = D2.decorG({ moment: 'schemer', x: 900, stations: [{ x: 2300, naam: 'AFTON', licht: 0 }], vonk: 1700, t: 0.3 }); return d.achter + d.spoor + g(D.locomotief({ tender: false }), { x: 700, y: 905, s: 0.4 }) + d.voor; },
  () => { const d = D2.decorG({ moment: 'dag', x: 300, zijspoor: false }); return d.achter + d.spoor + d.voor; },
  () => { const d = D2.decorRail({}); return d.achter + d.voor; },
  // 15-24 H
  () => { const d = D2.decorH({}); return d.achter + d.spoor + g(D.locomotief({ kleur: 'rood', lamp: 1 }), { x: 620, y: 905, s: 0.55 }) + g(D.locomotief({ kleur: 'groen' }), { x: 1660, y: 905, s: 0.55, sx: -1 }) + d.mond + d.rots + d.voor; },
  () => { const d = D2.decorH({ moment: 'schemer' }); return d.achter + d.spoor + d.mond + d.rots + d.voor; },
  () => { const d = D2.decorH({ moment: 'nu' }); return d.achter + d.spoor + d.mond + d.rots + d.voor; },
  () => { const d = D2.decorH({ moment: 'grauw' }); return d.achter + d.spoor + d.mond + d.rots + d.voor; },
  () => D2.decorHmond({ moment: 'dag', rook: 1, t: 2 }).achter,
  () => D2.decorHmond({ moment: 'schemer', koplamp: 0.6 }).achter,
  () => D2.decorHdoorsnede({ avond: 0.5 }).achter + D2.stippen(160, 'links') + D2.stippen(90, 'rechts') + text('800 vs. 450', 960, 150, 110),
  () => D2.decorHdoorsnede({ open: 0, avond: 0.5 }).achter,
  () => D2.decorHtunnel({ ogen: 24, t: 1 }).achter,
  () => { const d = D2.decorHboven({}); return d.achter + [0.2, 0.45, 0.8].map((k) => { const [x, y, a] = D2.bochtXY(k); return g(rect(-80, -44, 160, 88, '#b3263a'), { x, y, r: a }); }).join('') + d.mond; },
  () => D2.decorHeinde({ t: 1 }).achter,
  // 26-27 I
  () => { const d = D2.decorI({}); return d.achter + P.aanTafel(P.secretaris, { l: [-150, -520], r: [150, -520], handL: 'plat', handR: 'plat' }, { x: 960, y: 1150, s: 0.85 }, d.meubel, 700) + d.voor; },
  () => { const d = D2.decorI({ licht: 'avond', koffers: false }); return d.achter + d.meubel; },
  // 28-34 J
  () => { const d = D2.decorJ({ t: 1, stad: 0.6 }); return d.achter + D.stoom(960 + 40 * 0.7, 800 - 520 * 0.7, 1, { s: 0.6, kleur: '#8a90a8', kleurS: '#4a5270' }) + g(D2.stoomboot({}), { x: 960, y: 800, s: 0.7 }) + d.water; },
  () => { const d = D2.decorJ({ t: 1, oever: true }); return d.achter + g(D2.sloepAchter() + D2.sloep({ riem: 0.1 }), { x: 1150, y: 850 }) + d.water + d.voor; },
  () => { const d = D2.decorJ({ moment: 'dag' }); return d.achter + g(D2.stoomboot({ moment: 'dag', licht: 0 }), { x: 900, y: 810, s: 0.75 }) + d.water; },
  () => { const d = D2.decorJdek({ moment: 'avond', t: 1 }); return d.achter + g(P.fisk({ steek: true }), { x: 960, y: 1010, s: 0.75 }); },
  () => D2.decorJdek({ moment: 'nacht', weg: 1, t: 1 }).achter,
  () => { const d = D2.decorG({ x: 500, zijspoor: false }), w = D2.wagonBalkon({ binnen: [-280, -90, 100, 290].map((x, i) => g(P.erieman(i), { x, y: 330, s: 0.7 })).join('') }); return d.achter + d.spoor + w.wagon + g(P.bijrol({ hoed: 'hoog', draai: 0.8 }), { x: 450, y: 862, s: 0.6 }) + w.hek; },
  // 34-35 L
  () => { const d = D2.decorL({ t: 1 }); return d.achter + g(P.dorpeling(2), { x: 820, y: 860, s: 0.62 }) + d.toonbank + d.tafel; },
  () => { const d = D2.decorLonder({ x: 130 }); return d.achter + d.laken; },
  // 36-39 straat
  () => { const d = D2.decorStraat({ x: 0 }); return d.achter + g(P.fisk({ houding: 'loop', draai: 0.8 }), { x: 900, y: 970, s: 0.55 }) + d.voor; },
  () => { const d = D2.decorStraat({ x: 2300 }); return d.achter + d.voor; },
  () => { const d = D2.decorStraat({ moment: 'nacht', x: 3700, mist: 0.8, t: 2 }); return d.achter + g(P.bijrol({ hoed: 'stro' }), { x: 1000, y: 980, s: 0.55 }) + d.voor; },
  () => { const d = D2.decorStraat({ moment: 'nacht', x: 2300 }); return d.achter + d.voor; },
  // 40-42 trap en deur
  () => { const d = D2.decorTrap({ deur: 0.9 }); return d.achter + g(P.fisk({ houding: 'zit', zitH: 60 }), { x: 420, y: 1000, s: 0.6 }) + d.voor; },
  () => D2.decorDeur({ luik: 1, gezicht: g(P.erieman(0), { y: 320, s: 0.95 }) }).achter + g(P.fisk({ draai: 0.6 }), { x: 640, y: 1040, s: 0.9 }),
  // 42-46 plekken
  ...['bed', 'keuken', 'hond'].map((soort) => () => { const d = D2.decorPlek({ soort }); return d.achter + d.voor; }),
  () => { const d = D2.decorKast({}); return d.achter + g(P.erieman(0), { x: 860, y: 1180, s: 1 }) + d.deuren + d.kader; },
  () => { const d = D2.decorCel({ deur: 0.7 }); return d.achter + g(P.ramsey(), { x: 860, y: 980, s: 0.75 }) + d.tralies; },
  // 47-51 F
  () => { const d = D2.decorWerkplaats({ t: 1 }); return d.achter + g(D.locomotief({ kleur: 'rood', tender: false }), { x: 1300, y: 860, s: 0.7 }) + g(P.erieman(1), { x: 820, y: 990, s: 0.6 }) + d.voor; },
  () => { const d = D.decorF({}); return d.achter + d.voor + g(D2.draaischijf({}), { x: 960, y: 940 }) + g(D.locomotief({ tender: false }), { x: 900, y: 940, s: 0.8 }); },
  () => { const d = D2.decorHelling({}); return d.achter + g(D.locomotief({}), { x: 900, y: D2.hellingY(900), s: 0.45, r: 12 }) + d.voor; },
  () => { const d = D2.decorWissel({ stand: 1 }); return d.achter + [[0.55, 'recht'], [0.62, 'af']].map(([k, w]) => { const [x, y, r, s] = D2.wisselXY(k, w); return g(D.locomotief({ kleur: w === 'af' ? 'rood' : 'groen' }), { x, y, r, s: s * 0.9 }); }).join(''); },
  // 51-52 sterrenwacht
  () => { const d = D2.decorKoepel({}); return d.achter + d.voor; },
  () => g(D2.decorSterrenwacht({}).achter, {}) + g(P.secretaris({ draai: 0.6 }), { x: 620, y: 1010, s: 0.72 }),
  // 53-55 E: groen, groen bij kaarslicht, grijs
  () => { const d = D.decorE({ gordijn: 'groen' }); return d.achter + P.aanTafel(P.secretaris, { l: [-150, -520], r: [150, -520] }, { x: 960, y: 1000, s: 0.85 }, d.balie, 560) + d.voor; },
  () => { const d = D.decorE({ gordijn: 'groen', licht: 0 }); return d.achter + d.balie + d.voor; },
  () => { const d = D.decorE({ gordijn: 'grijs', stoelen: ['FISK', 'GOULD'] }); return d.achter + d.balie + d.voor; },
  // 56-65 voorwerpen
  () => vakken([['locVoor groen', V2.locVoor(), 0.42], ['locVoor rood', V2.locVoor({ kleur: 'rood', lamp: 0 }), 0.42], ['locVoor kapot', V2.locVoor({ kapot: true, zak: 9 }), 0.42], ['wagonAchter', V2.wagonAchter(), 0.6], ['seinpaal', V2.seinpaal({ arm: 1 }), 0.6], ['seinpaal vrij', V2.seinpaal({ arm: 0 }), 0.55], ['wisselhendel', V2.wisselhendel({ stand: 1 })], ['treinBoven', V2.treinBoven(), 0.9, 0, -80], ['treinBoven wagen', V2.treinBoven({ deel: 'wagen', kleur: 'rood' }), 0.9, 0, -80], ['wieldop', V2.wieldop(), 1.4, 0, -100], ['wieldopPlat', V2.wieldopPlat(1), 1.4, 0, -40], ['koplampStuk', V2.koplampStuk()], ['handlantaarn', V2.handlantaarn(), 1.4, 0, -180], ['losseRail', V2.losseRail({ L: 240 }), 1, 0, -60], ['patentFrog', V2.patentFrog(), 0.52, 0, -60], ['kikker', V2.kikker()], ['kikker kwaakt', V2.kikker({ keel: 1, kleur: 'nacht' })], ['kikker sprong', V2.kikker({ houding: 'sprong' }), 0.8, 20, -80], ['koe', V2.koe(), 0.48, 30], ['seinsleutel', V2.seinsleutel()], ['kruiwagen', V2.kruiwagen(), 0.75, -10]]),
  () => rect(0, 0, 1920, 1080, '#7a8a9a') + g(V2.goederenwagon({ deur: 0.6 }), { x: 340, y: 420 }) + g(V2.dieselloc(), { x: 1330, y: 420 }) + g(V2.containerwagon({ i: 0 }), { x: 340, y: 860 }) + g(V2.houtenbrug({ L: 900, weg: 0.4 }), { x: 1340, y: 640, s: 0.9 }) + V2.telegraafdraad({ k: 0.55, t: 0.2, y: 930, slap: 60 }) + g(V2.ogenrij({ n: 6 }), { x: 1200, y: 540 }) + g(V2.morse(), { x: 80, y: 500 }),
  () => vakken([['kaart', V2.kaart({ nat: 1 }), 1.2, 0, -130], ['kaart rug', V2.kaart({ rug: true }), 1.2, 0, -130], ['kaartwaaier', V2.kaartwaaier({}), 0.95, 0, -30], ['kaartspel', V2.kaartspel(), 1.3], ['kalender', V2.kalender({ cirkel: 1 }), 0.72, 0, -140], ['kalender SUNDAY', V2.kalender({ boven: 'AUGUST', groot: 'SUNDAY' }), 0.72, 0, -140], ['kalenderblad', V2.kalenderblad({ groot: '24' }), 1.2, 0, -140], ['jaarblad', V2.jaarblad({ jaar: '1885' }), 1.1, 0, -130], ['prijskaartje', V2.prijskaartje({ tekst: '$$$' }), 1.1, -80, -150], ['bordje', V2.bordje(), 0.8, 0, -90], ['dorpje', V2.dorpje(), 1.1, 0, -30], ['dorpje 1', V2.dorpje({ i: 1, knijp: 1 }), 1.1, 0, -30], ['aandeelHand 0', V2.aandeelHand({ k: 0 })], ['aandeelHand 1', V2.aandeelHand({ k: 1 }), 0.95, 0, -40], ['handpers', V2.handpers({ uit: 0.5 }), 0.54], ['munt', V2.munt({}), 1.8, 0, -120], ['munten', V2.munten({}), 1.8], ['biljetten', V2.biljetten({}), 1.2, 0, -40], ['pen', V2.pen(), 1.2, 0, -20], ['veer breek', V2.veer({ breek: 1 }), 0.85, 0, -10], ['inktpot', V2.inktpot(), 1.8]]),
  () => vakken([['contract', V2.contract(), 0.7, 0, -150], ['bevelvel', V2.bevelvel({ teken: 1 }), 0.95, 0, -140], ['kwast', V2.kwast(), 1.4, 0, -130], ['emmer', V2.emmer(), 1.4], ['map', V2.map({}), 1, 0, -120], ['aktetas', V2.aktetas(), 1.1, 0, -190], ['proxy dame', V2.proxy({ hand: 1 }), 1.25, 0, -130], ['dominee', V2.proxy({ wie: 'dominee' }), 1.25, 0, -130], ['burgemeester', V2.proxy({ wie: 'burgemeester' }), 1.25, 0, -130], ['boer', V2.proxy({ wie: 'boer' }), 1.25, 0, -130], ['stembriefje', V2.stembriefje(), 2, 0, -130], ['stembus', V2.stembus(), 1.1], ['aandelenpak', V2.aandelenpak(), 1.1], ['rekening', V2.rekening({ L: 280 }), 0.9, 0, -270], ['velTekst', V2.velTekst(), 1.3, 0, -130], ['tijdschrift', V2.tijdschrift(), 1, 0, -140], ['krijtkruis', V2.krijtkruis({ nr: 3 }), 1.2, -20, -120], ['turf 26', V2.turf({}), 0.55, -110, -210], ['krijt', V2.krijt(), 2.5, 0, -120], ['kop', V2.kop({ t: 1 }), 1.5, 0, -20], ['boterham', V2.boterham(), 1.4, 0, -120]]),
  () => rect(0, 0, 1920, 1080, '#5f7088') + g(V2.openBoek({ krans: 1, klad: 1 }), { x: 380, y: 380 }) + g(V2.schoolbord({ links: '13,400', rechts: '10,742' }), { x: 1020, y: 500 }) + g(V2.roldoek({}), { x: 1600, y: 60 }) + V2.tafelBuig({ buig: 1 }) + g(V2.kop({}), { x: 700, y: V2.TAFEL_Y(700, 1) + 14, s: 0.8, r: 9 }),
  () => vakken([['epaulet', V2.uniformstuk('epaulet'), 1.6, 0, -120], ['medaille', V2.uniformstuk('medaille'), 1.8, 0, -120], ['steek', V2.uniformstuk('steek'), 1, 0, -110], ['knoop', V2.uniformstuk('knoop'), 2.5, 0, -110], ['laarzen', V2.laarzen(), 1.2], ['fluitje', V2.fluitje(), 2, 0, -120], ['conducteurstang', V2.conducteurstang(), 1.4, 0, -160], ['ster', V2.ster({ glans: 1 }), 1.8, 0, -130], ['poetsdoek', V2.poetsdoek(), 1.7, 0, -110], ['vlieg', V2.vlieg({ t: 0.3 }), 3, 0, -120], ['vlieg zit', V2.vlieg({ zit: true }), 3, 0, -120], ['vergrootglas', V2.vergrootglas({ beeld: V.kransblad() }), 1.1, 0, -30], ['stempelkussen', V2.stempelkussen(), 1.1], ['kaars', V2.kaars({ t: 1 }), 1.2], ['olielamp', V2.olielamp({ t: 1 }), 1], ['hamer', V2.hamer(), 1.2, 0, -60], ['hamerblok', V2.hamerblok(), 1.5], ['sleutelbos', V2.sleutelbos(), 1.5, 0, -230], ['boeien', V2.boeien(), 1, 0, -120], ['boeien open', V2.boeien({ open: 1 }), 1, 0, -120], ['bijbel', V2.bijbel(), 1, 0, -120]]),
  () => vakken([['waterkan', V2.waterkan(), 1.1, -10], ['glas', V2.glas(), 1.6], ['bloemen', V2.bloemen(), 1.1], ['buidel', V2.buidel({ open: true }), 1.2, 0, -160], ['goudstaaf', V2.goudstaaf(), 1.3, 0, -80], ['uniformStoel', V2.uniformStoel(), 0.6], ['togaHaak', V2.togaHaak(), 0.44, 0, -245], ['doos', V2.doos({ inhoud: g(V.stempel({ tekst: 'STOP' }), { y: -60, s: 0.8 }) }), 0.75], ['zakhorloge', V2.zakhorloge({ sec: 20 }), 0.85, 0, -90], ['deksel', V2.zakhorloge({ deksel: true, ketting: false }), 0.7, 60, -110], ['stolp', V2.stolp({ inhoud: V2.zakhorloge({ uur: 12, minuut: 0, ketting: false }) }), 0.95], ['metronoom', V2.metronoom({ hoek: 0.8 }), 1.05], ['krijtman', V2.vanBoven({ zit: true }), 1, 0, -130], ['krijtman arm', V2.vanBoven({ arm: 1, hoed: 'stro', kleur: 'bruin' }), 1, 0, -130], ['karton', V2.karton(g(P.bijrol({ hoed: 'stro' }), { s: 0.2 }), { stok: 60 }), 1, 0, -30], ['receiverpop', V2.receiverpop(), 1.05], ['kapstokHand', V2.kapstokHand({ hand: 1, briefje: g(V2.proxy(), { s: 0.7 }) }), 0.42], ['ramseypop', V2.ramseypop({ fase: 0.2 }), 1.8], ['tenen', V2.ramseypop({ fase: 0.2, tenen: true, dir: -1 }), 1.8], ['trommelaar', V2.trommelaar({ slag: 1 }), 1.1, -10], ['trom', V2.trom({ slag: 1 }), 1.1]]),
  () => vakken([['laars', V2.benen({}), 0.75], ['bloot', V2.benen({ soort: 'bloot', kleur: 'grijs' }), 0.75], ['sok', V2.benen({ soort: 'sok', kleur: 'blauw' }), 0.75], ['eenpijp', V2.benen({ soort: 'eenpijp' }), 0.75], ['vloekwolk', V2.vloekwolk({}), 0.95, -110, -20], ['vloekwolk links', V2.vloekwolk({ zaad: 3, dir: -1 }), 0.95, 110, -20], ['stok', V2.stok(), 0.85, 0, -90], ['zakmes', V2.zakmes(), 1.4, 0, -90], ['moersleutel', V2.moersleutel(), 0.95, 0, -80], ['bout', V2.bout({}), 2, 0, -120], ['mondharmonica', V2.mondharmonica(), 1.6, 0, -120], ['grasspriet', V2.grasspriet({}), 1.8], ['plank', V2.plank({ L: 230 }), 1, 0, -100], ['lucifer', V2.lucifer({}), 1.6, 0, -10], ['steen', V2.steen(), 1.8, 0, -80], ['tak', V2.tak(), 1.1, 0, -100], ['petje', V2.petje(), 1.3], ['vlag', V2.vlag({ t: 1 }), 0.8, -70], ['kogelgat', V2.kogelgat(), 1.6, 0, -120], ['remhendel', V2.remhendel({ stand: 0.8 }), 0.8, -20], ['strandhoed', V2.strandhoed(), 0.8, 0, -60]]),
  () => rect(0, 0, 1920, 1080, '#5f7088') + g(V2.circuswagen(), { x: 330, y: 400 }) + g(V2.badkuipboot({ t: 1 }), { x: 900, y: 400 }) + g(V2.lessenaar(), { x: 1240, y: 400 }) + g(P.fisk({ tussen: '' }), { x: 1540, y: 420, s: 0.42 }) + g(V2.wegwijzer(), { x: 1790, y: 400, s: 0.8 }) + g(V2.strohoedStuk({ val: 0.6 }), { x: 230, y: 500, s: 0.9 }) + g(V2.kussen(), { x: 560, y: 640 }) + g(V2.boekDicht(), { x: 1000, y: 750, s: 0.7 }) + g(V2.la({}), { x: 1500, y: 640, s: 0.9 }) + V2.handenrij({ n: 13, k: 1 }).replace(/^/, '<g transform="translate(60 1080) scale(0.8)">') + '</g>' + g(V2.bajonetten({ n: 6 }), { x: 1460, y: 1000 }) + g(V2.broekzak(), { x: 720, y: 560 }) + g(V2.mot({ t: 0.1 }), { x: 820, y: 560 }),
  () => { const d = D2.decorHmond({ moment: 'schemer' }); return d.achter + V2.cabinekader({ gat: 1 }) + g(V2.remhendel({ stand: 0.2 }), { x: 1540, y: 1080 }); },
  () => D2.decorStraat({ moment: 'nacht', x: 3700, gewoon: true }).achter + g(V2.karton(P.bijrol({ hoed: 'stro' })), { x: 620, y: 880, s: 0.5 }) + g(V2.karton(P.secretaris()), { x: 1100, y: 880, s: 0.5 }) + V2.kijkdoos(),
  () => { const d = D2.decorJdek({ moment: 'avond' }); return d.achter + V2.boeklijst({}); },
  // 68-75 voorwerpen in hun decor
  () => { const d = D2.decorRail({ t: 1 }); return d.achter + g(V2.patentFrog(), { x: 1250, y: 690 }) + g(V2.kikker({ kleur: 'nacht', keel: 0.6, kijk: 1 }), { x: 620, y: 806, s: 1.25 }) + d.voor; },
  () => { const d = D2.decorHboven({}), trein = (kleur, k0, z) => [0, 1, 2].map((i) => { const [x, y, a] = D2.bochtXY(k0 - z * i * 0.125); return g(V2.treinBoven({ kleur, deel: i ? 'wagen' : 'loc' }), { x, y, r: a + (z < 0 ? 180 : 0), s: 0.92 }); }).join(''); return d.achter + trein('rood', 0.42, 1) + trein('groen', 0.66, -1) + d.mond; },
  () => D2.decorCboven().achter + [0, 1, 2, 3, 4, 5].map((i) => g(V2.krijtkruis({ nr: i + 1 }), { x: 420 + (i % 3) * 520, y: 340 + Math.floor(i / 3) * 440, s: 1.2 }) + g(V2.vanBoven({ kleur: ['zwart', 'bruin', 'grijs', 'paars'][i % 4], zit: i === 1, arm: i === 2 ? 1 : 0, hoed: ['bol', 'hoog', 'stro'][i % 3] }), { x: 420 + (i % 3) * 520 + (i === 3 ? 90 : 0), y: 340 + Math.floor(i / 3) * 440, s: 1.25 })).join(''),
  () => D2.decorHmond({ moment: 'schemer', inhoud: g(V2.wagonAchter(), { s: 1.12 }) }).achter + g(P.ramseyman(0, { draai: 0.4 }), { x: 620, y: 1010, s: 0.6 }) + g(P.ramseyman(1, { draai: -0.4 }), { x: 1330, y: 1010, s: 0.6 }) + [0, 1, 2, 3, 4].map((i) => { const [x, y] = D2.HEUVELRUG(0.25 + i * 0.045); return g(V2.trommelaar({ slag: i % 2, met: i % 3 ? 'trom' : 'geweer' }), { x, y: y + 6, s: 0.42 }); }).join(''),
  () => { const d = D2.decorI({ buiten: g(V2.bajonetten({ n: 16, t: 1 }), { s: 1, y: 30 }) }); return d.achter + g(V2.roldoek({}), { x: 960, y: 30, s: 1.25 }) + P.aanTafel(P.secretaris, { l: [-150, -520], r: [150, -520], handL: 'plat', handR: 'plat' }, { x: 960, y: 1150, s: 0.85 }, d.meubel, 700) + g(V.houtentrein({ wagens: 1 }), { x: 700, y: 712 }) + d.voor; },
  () => { const d = D2.decorLonder({ x: 100 }); return d.achter + ['laars', 'bloot', 'laars', 'eenpijp', 'schoen', 'sok'].map((soort, i) => g(V2.benen({ soort, kleur: ['bruin', 'grijs', 'zwart', 'blauw'][i % 4] }), { x: 180 + i * 320, y: 1000, s: 2.1 })).join('') + d.laken; },
  () => { const d = D.decorE({ gordijn: 'rood', licht: 0.2 }); return d.achter + P.aanTafel(P.secretaris, { l: [-150, -520], r: [150, -520] }, { x: 960, y: 1000, s: 0.85 }, d.balie + g(V2.olielamp(), { x: 1130, y: 566 }), 560) + D2.duister({ x: 1020, y: 420, r: 520 }); },
  () => { const d = D2.decorHdoorsnede({ avond: 0.2 }); return d.achter + D2.stippen(800, 'links') + D2.stippen(450, 'rechts') + text('800 vs. 450', 960, 118, 90); },
  // 76 stapel tot aan de kin, 77 doorgebogen tafel
  () => { const d = D.decorA({ hoed: true, boeken: 0 }); return d.achter + P.aanTafel(P.valkenburg, { l: [-150, -540], r: [150, -540], handL: 'plat', handR: 'plat' }, { x: 960, y: 1340, s: 1 }, d.meubel + g(V.stapel(240, { b: 230 }), { x: 960, y: 806 }), 774); },
  () => { const d = D.decorA({ boeken: 0 }); return d.achter + V2.tafelBuig({ buig: 1, diep: 1120 }) + g(P.fisk({ steek: true, houding: 'zit', zitH: 240 }), { x: 1120, y: V2.TAFEL_Y(1120, 1, 1120) + 262 * 0.9, s: 0.9 }) + g(V2.kop({ t: 1 }), { x: 800, y: V2.TAFEL_Y(800, 1, 1120) + 14, r: 8 }); },
];
export const DUUR = BLAD.length;
export const frame = (t) => kader(BLAD[Math.floor(t)](t) + D.VIGNET, D2.DEFS_SPOOR2, FORMAAT);
