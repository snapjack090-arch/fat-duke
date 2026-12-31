// Ontwerpbladen voor decors en voorwerpen van hoofdstuk 3 tot en met 22. frame(t) toont per heel getal t een blad; de nummers staan in ontwerp-gids-decors2.md
// node studio/render.mjs beeld producties/2026-12-31/bron/ontwerp-decors2.mjs <uitmap> 0.5 0 1 2 ...
import { g, rect, kader, text, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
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
  () => D2.decorHboven({}).achter + [0.2, 0.45, 0.8].map((k) => { const [x, y, a] = D2.bochtXY(k); return g(rect(-80, -44, 160, 88, '#b3263a'), { x, y, r: a }); }).join(''),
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
];
export const DUUR = BLAD.length;
export const frame = (t) => kader(BLAD[Math.floor(t)](t) + D.VIGNET, D2.DEFS_SPOOR2, FORMAAT);
