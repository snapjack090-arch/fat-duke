// Ontwerpbladen: frame(t) toont per heel getal t een ander blad.
import fs from 'node:fs';
import { g, rect, kader, silhouet, text } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
export const FORMAAT = [1920, 1080];
export const DUUR = 40;
const PLAN = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken;
const vloer = rect(0, 0, 1920, 1080, '#5f7088') + rect(0, 985, 1920, 95, '#414e63');
const rij = (l, s = 0.8, y = 1020) => vloer + l.map((q, i) => g(q, { x: (1920 / l.length) * (i + 0.5), y, s })).join('');
const BLAD = [
  () => rij([P.ramsey(), P.fisk(), P.gould(), P.valkenburg()]),
  () => rect(0, 0, 1920, 1080, '#e8b45a') + [P.ramsey(), P.fisk({ steek: true }), P.gould(), P.valkenburg()].map((q, i) => g(silhouet(q, '#1a1024'), { x: 240 + i * 480, y: 1020, s: 0.8 })).join(''),
  // 2-3 Ramsey
  () => rij([P.ramsey({ houding: 'loop', draai: 0.8, fase: 0.05 }), P.ramsey({ rol: false, houding: 'zit', zitH: 330, draai: 0.7, kop: { trek: 1 } }), P.ramsey({ rol: false, r: [150, -1130], handR: 'greep', l: [-20, -1120], handL: 'greep', kop: { look: 0.5, lookY: 0 } }), P.ramsey({ kop: { trek: 1, grijs: 1, look: -0.8, mond: 0.6 }, r: [170, -760], handR: 'open' }), P.ramsey({ rol: false, houding: 'zit', zitH: 330, draai: -0.7, r: [-120, -640], handR: 'wijs', kop: { grijs: 0.6, blink: 1 } })], 0.78),
  // 3 Fisk
  () => rij([P.fisk({ houding: 'loop', draai: 0.8, fase: 0.05 }), P.fisk({ steek: true, r: [120, -760], handR: 'plat', hrR: -20, kop: { blij: 1 } }), P.fisk({ l: [-300, -640], handL: 'open', r: [300, -640], handR: 'open', kop: { open: 1, blij: 1 } }), P.fisk({ houding: 'zit', zitH: 240, kop: { blij: 0, wide: 1, mond: 0, look: 0.8 } })], 0.85),
  // 4 Gould en Valk
  () => rij([P.gould({ houding: 'zit', zitH: 260, l: [-40, -380], r: [40, -380], kop: { lookY: 1 } }), P.gould({ houding: 'loop', draai: -0.8, fase: 0.3 }), P.valkenburg({ houding: 'loop', draai: 0.8, fase: 0.05 }), P.valkenburg({ l: [70, -560], r: [-70, -590], kop: { look: 0.6 } }), P.valkenburg({ houding: 'zit', zitH: 300, r: [150, -640], handR: 'open', kop: { mond: 0.6 } })], 0.84),
  // 5 bijrollen
  () => rij([P.secretaris(), P.secretaris({ l: [-40, -560], handL: 'greep', r: [40, -640], handR: 'greep', kop: { lookY: 1 } }), ...[0, 1, 2, 3, 4, 5].map((i) => P.dorpeling(i)), P.kind()], 0.8),
  // 6 dorpelingen zwaaien
  () => rij([...[0, 1, 2, 3, 4, 5].map((i) => P.dorpeling(i, { r: [170, -900], handR: i % 2 ? 'open' : 'greep', vastR: i % 2 ? '' : V.aandeel(), kop: { mond: 1, open: i % 3 === 0 ? 1 : 0 } })), P.kind({ r: [90, -560], handR: 'open', l: [-90, -560], handL: 'open' }), P.dorpeling(1, { houding: 'loop', draai: 0.7, fase: 0.1 })], 0.78),
  // 7 groepen
  () => rij([0, 1, 2, 3].map((i) => P.ramseyman(i)).concat([0, 1, 2, 3].map((i) => P.erieman(i))), 0.82),
  // 8 menigte
  () => rect(0, 0, 1920, 1080, '#3a1f3c') + P.menigte({ t: 1, n: 7, y: 760, s: 0.8, zaad: 3, wijs: { 2: 1, 5: 0.8 } }) + P.menigte({ t: 2, n: 6, x0: 140, stap: 330, y: 1100, s: 1.15, wijs: { 4: 1 } }) + g(P.rugKind(), { x: 900, y: 800, s: 1.1 }),
  // 9 losse armen
  () => vloer + ['ramsey', 'fisk', 'gould', 'valkenburg', 'secretaris', 'erie', 'groen'].map((w, i) => g(P.losseArm({ wie: w, van: [60, 120, 20, 160, 90, 270, 300][i], hand: ['schrijf', 'greep', 'greep', 'open', 'greep', 'wijs', 'greep'][i], vast: i === 0 ? g(V.potlood(), { r: 30, x: -30, y: 60 }) : '' }), { x: 200 + i * 255, y: 480 })).join(''),
  // 10-12 voorwerpen
  () => vloer + g(V.mand(), { x: 200, y: 400 }) + g(V.boek({ stoffig: 1 }), { x: 420, y: 400 }) + g(V.boek({ stand: 'voor' }), { x: 560, y: 400 }) + g(V.boek({ stand: 'plat', stoffig: 1 }), { x: 800, y: 400 }) + g(V.kransblad(), { x: 960, y: 330, s: 1.5 }) + g(V.krans(), { x: 1250, y: 220 }) + g(V.spin(), { x: 1480, y: 100, s: 1.5 }) + g(V.stofwolk(0.3), { x: 1580, y: 330 }) + g(V.kool(0), { x: 140, y: 600 }) + g(V.kool(1), { x: 290, y: 600 }) + g(V.kachel(), { x: 470, y: 720 }) + g(V.houtentrein(), { x: 760, y: 650 }) + g(V.houtentrein({ kleur: 'rood', wagens: 2 }), { x: 1200, y: 650 }) + g(V.potlood(), { x: 1400, y: 680 }) + g(V.stopwatch({ sec: 4 }), { x: 1600, y: 620 }) + g(V.stapel(160), { x: 200, y: 1000 }) + g(V.papierrol(), { x: 520, y: 950 }) + g(V.strohoed(), { x: 800, y: 950 }) + g(V.strohoed({ om: true, n: 7 }), { x: 1080, y: 900 }) + g(V.pindas(), { x: 1300, y: 930 }) + g(V.wandklok(), { x: 1500, y: 900 }) + g(V.schaar(), { x: 1740, y: 930 }),
  () => vloer + g(V.wetsvoorstel({ nr: 1, veto: 1 }), { x: 160, y: 200 }) + g(V.wetsvoorstel({ nr: 8, goed: 1 }), { x: 400, y: 200 }) + g(V.vel(), { x: 630, y: 200 }) + g(V.vel({ tekst: '?' }), { x: 850, y: 200 }) + g(V.aandeel(), { x: 1100, y: 200 }) + g(V.stempel(), { x: 1350, y: 150 }) + g(V.bordInCharge({ plankjes: [{ tekst: 'RAMSEY' }] }), { x: 330, y: 620, s: 0.85 }) + g(V.bordInCharge({ haak: 20 }), { x: 920, y: 620, s: 0.85 }) + g(V.bordInCharge({ plankjes: [{ tekst: 'RAMSEY', r: -9 }, { tekst: 'FISK', r: 12 }] }), { x: 1500, y: 620, s: 0.85 }) + ['STATE OF NEW YORK', 'DELAWARE\n& HUDSON', 'RECEIVER NO. 2'].map((q, i) => g(V.plankje({ tekst: q }), { x: 330 + i * 560, y: 850 })).join(''),
  () => vloer + V.lint([200, 300], [1700, 300]) + V.lint([200, 700], [1700, 700], { knip: 0.7 }),
  // 13 gezichten dichtbij
  () => vloer + [[P.ramsey({ kop: { trek: 1, mond: 0.4 } }), 1010], [P.ramsey({ kop: { wide: 1, brow: -0.8, grijs: 0.5 } }), 1010], [P.fisk({ kop: { blij: 1 } }), 700], [P.fisk({ kop: { blij: 0, mond: -1, brow: 0.8, look: -0.7 } }), 700], [P.gould(), 690], [P.valkenburg({ kop: { look: 0.7, liftR: 1 } }), 900], [P.secretaris({ kop: { wide: 0.7, lookY: 0 } }), 900], [P.dorpeling(2), 800]].map(([q, h], i) => `<svg x="${(i % 4) * 480}" y="${Math.floor(i / 4) * 540}" width="480" height="540" viewBox="0 0 480 540">${g(q, { x: 240, y: h * 1.5 + 250, s: 1.5 })}</svg>`).join(''),
  // 14 zijzit
  () => rij([P.ramsey({ rol: false, houding: 'zijzit', draai: 0.8, zitH: 270 }), P.ramsey({ rol: false, houding: 'zijzit', draai: -0.8, zitH: 270, r: [-170, -560], handR: 'wijs', kop: { trek: 1 } }), P.fisk({ houding: 'zijzit', draai: 0.7, zitH: 200 }), P.gould({ houding: 'zijzit', draai: -0.6, zitH: 220 }), P.valkenburg({ houding: 'zijzit', draai: 0.7, zitH: 270 })], 0.9),
  // 15 A dag
  () => { const d = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }] }); return d.achter + g(P.ramsey({ draai: -0.4, l: [-342, -935], handL: 'greep', rol: false, kop: { look: -0.8 } }), { x: 1270, y: 985, s: 0.76 }) + D.VIGNET; },
  // 16 A met tafel
  () => { const d = D.decorA({ hoed: true, boeken: 0, glas: g(P.fisk(), { y: -110, s: 0.5 }) }); return d.achter + P.aanTafel(P.valkenburg, { l: [-150, -540], r: [150, -540], handL: 'plat', handR: 'plat' }, { x: 960, y: 1340, s: 1 }, d.meubel, 774) + D.VIGNET; },
  // 17 A nacht, secretaris bij het raam
  () => { const d = D.decorA({ licht: 'nacht', raam: 1, boeken: 0, deur: 0.8 }); return d.achter + g(P.secretaris({ draai: -0.5, l: [-120, -560], r: [60, -520], handL: 'greep', handR: 'greep' }), { x: 420, y: 985, s: 0.8 }) + g(V.mand(), { x: 316, y: 580, s: 0.8 }) + D.VIGNET; },
  // 18 bureau met twee stoelen
  () => { const d = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }] }), s = 0.8; return d.achter + g(D.stoel({ dir: 1 }), { x: 520, y: 1010, s }) + g(D.stoel({ dir: -1 }), { x: 1400, y: 1010, s }) + g(P.ramsey({ rol: false, houding: 'zijzit', draai: 0.8, zitH: 270, l: [190, -480], r: [230, -490], handL: 'plat', handR: 'open', kop: { grijs: 0.8 } }), { x: 520, y: 1010, s }) + g(D.bureau({ b: 620 }), { x: 960, y: 1010, s }) + D.VIGNET; },
  // 19 B voor
  () => { const d = D.decorBvoor({ t: 1.3 }); return d.achter + P.menigte({ t: 1, n: 6, x0: 40, stap: 270, y: 1010, s: 0.72, zaad: 3, wijs: { 1: 1 } }) + g(P.rugKind(), { x: 620, y: 760, s: 0.9 }) + P.menigte({ t: 2, n: 5, x0: 160, stap: 400, y: 1180, s: 1.15, wijs: { 3: 1 } }) + D.VIGNET; },
  // 20-21 B achter
  () => { const d = D.decorBachter({ t: 1 }); return g(d.achter + P.aanTafel(P.secretaris, { l: [-20, -520], r: [30, -560], handL: 'greep', handR: 'greep', kr: 6, kop: { lookY: 1 } }, { x: 760, y: 530, s: 0.6 }, d.raam + V.touw([762, 190], [762, 330]), 250) + d.pijp + V.touw([762, 215], [762, 420]) + g(V.mand(), { x: 762, y: 640, s: 0.75 }), { x: 192, y: 300, s: 0.8 }) + D.VIGNET; },
  () => D.panoramaB(0.5, { t: 1 }) + D.VIGNET,
  // 22-23 K
  () => { const d = D.decorK({ erie: true }), a = D.opLijn(0.25), b = D.opLijn(0.75); return d.achter + g(V.kachel(), { x: 1300, y: 425, s: 0.7 }) + g(V.kool(), { x: 810, y: 920 }) + g(V.houtentrein({ kleur: 'groen' }), { x: a[0], y: a[1] - 4, s: 0.6, sx: -1, r: a[2] - 180 }) + g(V.houtentrein({ kleur: 'rood' }), { x: b[0], y: b[1] - 4, s: 0.6, r: a[2] - 180 }) + D.VIGNET; },
  () => g(D.decorK({ titel: true, namen: ['albany'], erie: true }).achter, { x: 960 - 700 * 0.52, y: 540 - 480 * 0.52, s: 0.52 }) + D.VIGNET,
  // 24-25 E
  () => { const d = D.decorE({ gordijn: 'rood', stoelen: ['FISK', 'GOULD'] }); return d.achter + d.balie + d.voor + D.VIGNET; },
  () => { const d = D.decorE({ gordijn: 'goud' }); return d.achter + d.balie + [1, 2, 3, 4].map((i) => g(V.wetsvoorstel({ nr: i, veto: i < 3 ? 1 : 0 }), { x: 100 + i * 340, y: 800, s: 1.2 })).join('') + g(P.losseArm({ wie: 'fisk', van: 290, hand: 'greep', vast: V.stempel() }), { x: 1120, y: 400, s: 1.3 }) + D.VIGNET; },
  // 26-28 F
  () => { const d = D.decorF({ slinger: true }); return d.achter + [0, 1, 2, 3, 4, 5].map((i) => g(P.dorpeling(i, { r: [150, -900], handR: 'open' }), { x: 420 + i * 130, y: 800, s: 0.4 })).join('') + d.spoor + D.stoom(1100 + 398 * 0.62, 905 - 640 * 0.62, 1.2, { s: 0.7 }) + g(D.locomotief({ naam: 'A. & S.', rij: 60 }), { x: 1100, y: 905, s: 0.62 }) + d.voor + D.VIGNET; },
  () => { const d = D.decorF({ moment: 'nacht' }); return d.achter + d.spoor + g(D.rijtuig({}), { x: 60, y: 905, s: 0.62 }) + g(D.locomotief({ kleur: 'rood', naam: 'ERIE', rij: 200, lamp: 1 }), { x: 870, y: 905, s: 0.62 }) + d.voor + D.VIGNET; },
  // 28-31 titels en ondertiteling (t telt binnen het blad door)
  (t) => D.decorBvoor({ t }).achter + D.VIGNET + T.hoofdstuktitel(t % 1 + 0.6, 1, 'THE BASKET') + T.ondertitel(1.6, PLAN[0].regels),
  (t) => D.decorA().achter + D.VIGNET + T.hoofdstuktitel(t % 1 + 0.6, 17, 'FIFTEEN SECONDS PAST NOON'),
  () => D.decorBvoor({ t: 2 }).achter + P.menigte({ t: 1, y: 1160, n: 6 }) + D.VIGNET + T.plaatsbord(1, 'ALBANY, 1869', 0, 3) + T.ondertitel(7, PLAN[0].regels),
  // 31 schaduw van Fisk over het lint
  () => { const d = D.decorF({ slinger: true }); return d.achter + d.spoor + d.voor + D.slagschaduw(P.fisk({ steek: true }), { x: 1000, y: 1180, s: 1.3, lengte: 0.75, scheef: 25, omhoog: true }) + V.lint([200, 880], [1700, 880]) + D.VIGNET; },
  // 32 scène 2 dichtbij: twee handen trekken, mand onder het raam
  () => { const d = D.decorBachter({ t: 1 }), T1 = [762, 205]; return T.camera(d.achter + P.aanTafel(P.secretaris, { l: [-26, -500], r: [30, -560], handL: 'greep', handR: 'greep', kr: 8, kop: { lookY: 1, look: 0.3 } }, { x: 760, y: 530, s: 0.6 }, d.raam, 250) + d.pijp + V.touw(T1, [762, 318]) + g(V.mand(), { x: 762, y: 530, s: 0.75, r: 4 }), { z: 1.6, cx: 800, cy: 260, naarX: 860, naarY: 520 }) + D.VIGNET; },
  // 33 scène 3: stof van het boek blazen
  () => { const d = D.decorA({ licht: 'nacht', raam: 1, boeken: 0 }), b = g(V.boek({ stand: 'voor', stoffig: 1 }), { x: 0, y: 60, s: 0.95, r: -6 }); return T.camera(d.achter + g(P.secretaris({ draai: 0.6, l: [40, -610], handL: 'greep', r: [215, -600], handR: 'greep', kr: 6, tussen: g(b, { x: 128, y: -590 }), kop: { lookY: 1, look: 0.6, open: 0.5, brow: 0.5 } }), { x: 560, y: 1060, s: 0.9 }) + g(V.stofwolk(0.35, { richting: -8 }), { x: 770, y: 420 }), { z: 1.3, cx: 660, cy: 420, naarX: 800, naarY: 480 }) + D.VIGNET; },
  // 34 scène 4: een hand hangt een plankje op (dichtbij op het bord)
  () => T.camera(D.decorA({ licht: 'avond' }).achter, { z: 2.6, cx: 1010, cy: 300, naarX: 960, naarY: 470 }) + g(V.plankje({ tekst: 'FISK', r: -6 }), { x: 975, y: 440, s: 2.08 }) + g(P.losseArm({ wie: 'fisk', van: 35, hand: 'greep' }), { x: 985, y: 440, s: 1.7 }) + D.VIGNET,
  // 35 scène 6: potlood trekt de lijn, stopwatch loopt
  () => { const [x, y] = D.opLijn(0.6); return D.decorK({ lijn: 0.6 }).achter + g(V.kachel({ t: 1 }), { x: 1300, y: 425, s: 0.7 }) + g(V.kool(), { x: 810, y: 920 }) + g(V.potlood(), { x, y, r: 34 }) + g(P.losseArm({ wie: 'ramsey', van: 62, hand: 'schrijf' }), { x: x + 52, y: y - 76, s: 1.5 }) + g(V.stopwatch({ sec: 2.4 }), { x: 300, y: 330, s: 1.5 }) + D.VIGNET; },
  // 36 scène 7: advies aan zichzelf
  () => { const d = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }] }), s = 0.8; return d.achter + g(D.stoel({ dir: 1 }), { x: 520, y: 1010, s }) + g(D.stoel({ dir: -1 }), { x: 1400, y: 1010, s }) + g(P.ramsey({ rol: false, houding: 'zijzit', draai: -0.8, zitH: 270, l: [-215, -520], r: [-60, -440], handL: 'wijs', handR: 'plat', kop: { grijs: 0.8, trek: 1, look: -0.8 } }), { x: 1400, y: 1010, s }) + g(D.bureau({ b: 620 }), { x: 960, y: 1010, s }) + D.VIGNET; },
  // 37 scène 8: lint doorknippen, trein erachter
  () => { const d = D.decorF({ slinger: true }), s = 0.72; return d.achter + [1, 2, 3, 5].map((i, k) => g(P.dorpeling(i, { r: [150, -900], handR: k % 2 ? 'open' : 'greep', vastR: k % 2 ? '' : g(V.aandeel(), { y: -30, s: 0.8 }), kop: { mond: 1 } }), { x: 1260 + k * 170, y: 800, s: 0.44 })).join('') + d.spoor + D.stoom(740 + 398 * 0.62, 905 - 640 * 0.62, 2, { s: 0.7 }) + g(D.locomotief({ naam: 'A. & S.', rij: 60, vlag: true }), { x: 740, y: 905, s: 0.62 }) + d.voor + V.lint([-60, 640], [1980, 640]) + g(P.ramsey({ rol: false, draai: -0.5, l: [-262, -555], handL: 'greep', r: [60, -560], handR: 'greep', kop: { mond: 0.8, look: -0.6, lookY: 1 } }), { x: 1560, y: 1050, s }) + g(V.schaar({ open: 0.8 }), { x: 1285, y: 654, s: 0.9, sx: -1 }) + D.VIGNET; },
  // 38 pinda's aanbieden
  () => D.decorBvoor({ t: 1 }).achter + P.menigte({ t: 1, n: 6, x0: 0, stap: 330, y: 1000, s: 0.72, zaad: 1 }) + [[0, 180], [4, 1240], [2, 1640]].map(([i, x]) => g(P.rug({ i, wijs: i === 2 ? 1 : 0, zij: -1 }), { x, y: 1150, s: 1.1 })).join('') + g(P.rug({ i: 0, zij: 1, wijs: 0.72, handsoort: 'greep', vast: g(V.pindas(), { y: -30 }), kijk: 0.8 }), { x: 640, y: 1150, s: 1.1 }) + D.VIGNET,
];
export const frame = (t) => kader(BLAD[Math.floor(t)](t), D.DEFS_SPOOR, FORMAAT);
