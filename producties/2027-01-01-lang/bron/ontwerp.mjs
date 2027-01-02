// Ontwerpbladen: frame(t) toont per heel getal t een ander blad. Zie ontwerp-gids.md.
import fs from 'node:fs';
import { g, rect, kader, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as T from '../../../assets/westies-titels.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
export const FORMAAT = [1920, 1080], DUUR = 40;
const PLAN = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken;
const vloer = rect(0, 0, 1920, 1080, '#5f7088') + rect(0, 985, 1920, 95, '#414e63');
const rij = (l, s = 0.8, y = 1020) => vloer + l.map((q, i) => g(q, { x: (1920 / l.length) * (i + 0.5), y, s })).join('');
const dicht = (l, n = 4) => vloer + l.map(([q, h], i) => `<svg x="${(i % n) * (1920 / n)}" y="${Math.floor(i / n) * 540}" width="${1920 / n}" height="540" viewBox="0 0 ${1920 / n} 540">${g(q, { x: 960 / n, y: h * 1.5 + 330, s: 1.5 })}</svg>`).join('');
const BLAD = [
  // 0 hoofdpersonen hoofdstuk 1
  () => rij([P.featherstone(), P.bokun(), P.bokunVermomd(), P.shannon({ r: [150, -520], handR: 'greep', vastR: P.sleutels() }), P.getuige(0), P.getuige(1)]),
  // 1 silhouetten
  () => rect(0, 0, 1920, 1080, '#e8b45a') + [P.featherstone(), P.featherstoneSchaduw(), P.bokun(), P.bokunVermomd(), P.shannon(), P.coonan(), P.kelly()].map((q, i) => g(silhouet(q, '#1a1024'), { x: 140 + i * 272, y: 1020, s: 0.78 })).join(''),
  // 2 gezichten dichtbij
  () => dicht([[P.featherstone(), 800], [P.bokun(), 800], [P.bokunVermomd(), 800], [P.shannon(), 860], [P.featherstone({ kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.35 } }), 800], [P.getuige(0), 740], [P.getuige(1), 760], [P.bokun({ pruik: true, pruikR: -7, snor: 'potlood', snorK: 0.6, wijnvlek: 0.4, kop: { lookY: 1 } }), 800]]),
  // 3 houdingen hoofdstuk 1
  () => rij([P.featherstone({ l: [-190, -640], r: [190, -640], handL: 'open', handR: 'open', kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.3 } }), P.featherstone({ mouwop: true, l: [40, -540], r: [150, -430] }), P.bokunVermomd({ houding: 'loop', draai: 0.8, fase: 0.08 }), P.getuige(0, { draai: 0.6, r: [330, -560], handR: 'wijs', kop: { brow: 0.8 } }), P.getuige(1, { draai: -0.6, l: [-300, -600], handL: 'wijs', kop: { brow: 0.6 } }), P.featherstone({ houding: 'zit', zitH: 290 })]),
  // 4 buurt 1959
  () => rij([P.plakker(), P.plakker({ l: [-80, -760], r: [90, -760], handL: 'plat', handR: 'plat', kop: { lookY: 0 } }), P.wasvrouw(), P.wasvrouw({ l: [-70, -790], r: [80, -800], handL: 'greep', handR: 'greep' }), P.kind(0), P.kind(1), P.kind(2), P.kind(3), P.postbode()], 0.8),
  // 5 voorbijgangers 1985
  () => rij([0, 1, 2, 3, 4, 5].map((i) => P.buurt(i, i % 2 ? { houding: 'loop', draai: -0.8, fase: 0.1 * i } : {})), 0.8),
  // 6 latere personages, eerste versie
  () => rij([P.coonan(), P.sissy(), P.kelly(), P.edna(), P.spillane(), P.hogan(), P.knapp()], 0.78),
  // 7 van achteren
  () => rij([P.featherstone({ rug: true }), P.bokunVermomd({ rug: true }), P.buurt(3, { rug: true }), P.sissy({ rug: true }), P.figuur({ dracht: 'trui', jas: 'marine', rug: true, haar: 'bruin' })]),
  // 8-9 kaptafel
  () => { const d = D.decorK({ spiegel: g(P.bokunGroot({}), { y: 250, s: 0.86 }) }); return d.achter + d.tafel + d.dingen + D.VIGNET; },
  () => { const d = D.decorK({ kaal: true, dingen: ['pruik', 'schmink', 'kwast'], spiegel: g(P.bokunGroot({ pruik: true, hoed: true, bril: 1, snorK: 1, wijnvlek: 0 }), { y: 270, s: 0.78 }) }); return d.achter + d.tafel + d.dingen + D.VIGNET; },
  // 10-11 hoek
  () => { const d = D.decorA({ stoom: 1, t: 1 }); return d.achter + g(P.buurt(1, { houding: 'loop', draai: 0.8, fase: 0.1 }), { x: 250, y: 838, s: 0.33 }) + g(P.buurt(3, { houding: 'loop', draai: -0.8, fase: 0.3 }), { x: 1080, y: 838, s: 0.33 }) + g(V.auto({ deur: 1, bestuurder: g(P.shannon({ draai: 0.6, benen: false }), { y: 302, s: 0.34 }) }), { x: 620, y: 1000, s: 1.1 }) + g(P.bokunVermomd({ draai: -0.3 }), { x: 470, y: 1030, s: 0.43 }) + d.voor + g(V.duif({ i: 0 }), { x: 1500, y: 1060 }) + g(V.duif({ i: 1, pik: 1 }), { x: 1660, y: 1066 }) + D.VIGNET; },
  () => { const d = D.decorA({ t: 1 }); return g(d.achter + D.duivenrij({ y: D.LIJST_A, t: 1 }) + V.zwerm(0.5, { t: 1.3, breed: 1100 }), { y: 780 }) + D.VIGNET; },
  // 12-14 straat
  () => { const d = D.decorC({ t: 1, bord: V.clinton({ krul: 0.3 }), raamvrouw: g(P.wasvrouw({ benen: false, kop: { look: 0.6 } }), { y: 236, s: 0.31 }) }), T = (i, x, n) => g(P.kind(i, { houding: 'zit', zitH: 90 }), { x: D.BORDES_C.x + x, y: D.BORDES_C.y - n * 38 * 1.28 + 38, s: 0.38 }); return d.achter + T(0, -60, 2) + T(1, 50, 1) + g(P.kind(3, {}), { x: 800, y: 880, s: 0.38 }) + d.bord + g(V.ladder({ h: 330 }), { x: 1352, y: 884, s: 0.8 }) + g(P.plakker({ rug: true, l: [-110, -700], r: [120, -690], handL: 'plat', handR: 'plat' }), { x: 1352, y: 800, s: 0.38 }) + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ t: 1, licht: 'nacht', bord: false }); return d.achter + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ t: 1, licht: 'avond', bord: false, tijd: '1985' }); return d.achter + d.voor + D.VIGNET; },
  // 15-17 rechtszaal
  () => { const d = D.decorD({ teller: 2 }); return d.achter + d.balie + d.stoel + d.hek + D.VIGNET; },
  () => { const d = D.decorD({ licht: 'spot', lampR: -4, teller: 3, schaduw: D.schaduwOp(P.featherstoneSchaduw(), { x: 1150, y: 960, s: 0.9 }) }); return d.achter + d.kegel + g(P.featherstone({ l: [-120, -420], r: [150, -600], handR: 'open', kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, liftL: 0.5, liftR: 0.5, open: 0.3 } }), { x: 660, y: 1000, s: 0.8 }) + d.lamp + D.VIGNET; },
  () => { const d = D.decorD({ teller: 3, tellerVorig: 2, rol: 0.5, deur: 0.8, slot: false }); return g(d.achter, { x: -1400, y: -250, s: 1.5 }); },
  // 18-21 kaart
  () => D.decorE({ zicht: D.ZICHT.eiland, uitrol: 0.55 }).achter + D.VIGNET,
  () => D.decorE({ zicht: D.ZICHT.eiland }).achter + g(D.kompas(), { x: 1700, y: 850 }) + D.VIGNET,
  () => { const d = D.decorE({ grens: [1, 1, 1, 0.5] }), [x, y] = d.punt(3, 0.5); return d.achter + g(V.potlood(), { x, y }) + g(P.losseArm({ wie: 'kaart', van: 300, knik: -1, hand: 'schrijf' }), { x: x + 52, y: y - 78, s: 1.5 }) + g(D.kompas(), { x: 1780, y: 130 }) + D.VIGNET; },
  () => D.decorE({ grens: [1, 1, 1, 1], huizen: 1, vul: 1 }).achter + g(D.kaartnaam("HELL'S KITCHEN"), { x: 960, y: 500 }) + D.VIGNET,
  // 22 voorwerpen
  () => vloer + g(V.pruik(), { x: 180, y: 380 }) + g(V.pruikstandaard(), { x: 440, y: 400 }) + g(V.vilthoed(), { x: 740, y: 390 }) + g(V.zonnebril(), { x: 1000, y: 330 }) + g(V.schmink(), { x: 1230, y: 390 }) + g(V.kwast(), { x: 1380, y: 390 }) + g(V.spons(), { x: 1480, y: 360 }) + g(V.kalender(), { x: 1660, y: 150 }) + [0, 0.25, 0.5, 0.8].map((k, i) => g(V.clinton({ krul: k }), { x: 260 + i * 460, y: 530, s: 0.72 })).join('') + g(V.brievenbussen({ post: [1, 1], klep: [1, 0] }), { x: 260, y: 980 }) + g(V.klok({ sec: 10 }), { x: 620, y: 860 }) + g(V.auto({ kleur: 'taxi' }), { x: 1100, y: 980, s: 0.6 }) + [0, 1, 2].map((i) => g(V.duif({ i, vlieg: i / 3 }), { x: 1500 + i * 150, y: 800 }) + g(V.duif({ i, pik: i / 2 }), { x: 1500 + i * 150, y: 980 })).join(''),
  // 23-25 titels en ondertiteling (de tijd telt binnen het blad door)
  (t) => { const d = D.decorK(); return d.achter + d.tafel + d.dingen + D.VIGNET + T.hoofdstuktitel(t - 23 + 0.7, 1, 'THE WRONG MAN') + T.ondertitel(1.6, PLAN[0].regels); },
  (t) => D.decorC().achter + D.VIGNET + T.hoofdstuktitel(t - 24 + 0.7, 18, 'ELEVEN DAYS EARLIER'),
  () => D.decorA().achter + D.VIGNET + T.plaatsbord(1, 'APRIL 25, 1985', 0, 3) + T.ondertitel(18, PLAN[0].regels),
  // 26 getuigen wijzen
  () => { const d = D.decorD({ licht: 'donker' }); return d.achter + d.lamp + g(P.losseArm({ lijn: 0.6, wie: 'getuige0', van: 165, hand: 'wijs', knik: -1 }), { x: 700, y: 430, s: 2 }) + g(P.losseArm({ lijn: 0.6, wie: 'getuige1', van: 20, hand: 'wijs' }), { x: 1240, y: 520, s: 2.1 }) + D.VIGNET; },
  // 27-29 kaptafel dichtbij: pruik rechttrekken, schmink, snor
  () => { const s = 0.86, B = g(P.bokunGroot({ pruik: true, pruikR: -5, duister: 1 }), { y: 300, s }) + g(P.losseArm({ lijn: 0.6, van: 150, hand: 'greep' }), { x: -235, y: -130, s: 2 }) + g(P.losseArm({ lijn: 0.6, van: 35, hand: 'greep' }), { x: 235, y: -150, s: 2 }); const d = D.decorK({ spiegel: B }); return T.camera(d.achter + d.tafel, { z: 1.45, cx: 960, cy: 260, naarY: 470 }) + D.VIGNET; },
  () => { const B = g(P.bokunGroot({ wijnvlek: 0.5 }), { y: 300, s: 0.86 }) + g(P.losseArm({ lijn: 0.6, van: 55, hand: 'greep', vast: V.spons() }), { x: 170, y: 120, s: 1.9 }); const d = D.decorK({ spiegel: B }); return T.camera(d.achter + d.tafel, { z: 2.1, cx: 1090, cy: 470, naarX: 960, naarY: 500 }) + D.VIGNET; },
  () => { const B = g(P.bokunGroot({ wijnvlek: 0, snorK: 0.72 }), { y: 300, s: 0.86 }) + g(V.potlood({ kleur: 'bruin' }), { x: 36, y: 176, s: 1.5, r: 62 }) + g(P.losseArm({ lijn: 0.6, van: 40, hand: 'schrijf' }), { x: 210, y: 186, s: 1.9 }); const d = D.decorK({ spiegel: B }); return T.camera(d.achter + d.tafel, { z: 2.3, cx: 985, cy: 540, naarX: 960, naarY: 480 }) + D.VIGNET; },
  // 30 de postbode en twee brievenbussen (regel 23-25)
  () => { const d = D.decorC({ t: 2, bord: false }); return T.camera(d.achter + d.voor, { z: 1.5, cx: 860, cy: 640, naarX: 960, naarY: 560 }) + g(V.brievenbussen({ post: [1, 0], klep: [0, 1] }), { x: 1260, y: 900, s: 1.15 }) + g(P.postbode({ draai: 0.5, l: [-60, -520], r: [150, -560], handL: 'greep', handR: 'greep', vastR: V.brief(), kop: { look: 0.9, liftR: 1 } }), { x: 800, y: 1010, s: 0.8 }) + D.VIGNET; },
  // 31 man plakt het bord, dichtbij van achteren; 32 bord valt
  () => { const d = D.decorC({ t: 2, bord: V.clinton({ krul: 0 }) }); return T.camera(d.achter + d.bord + g(V.ladder({ h: 330 }), { x: 1352, y: 884, s: 0.8 }) + g(P.plakker({ rug: true, l: [-190, -680], r: [190, -680], handL: 'plat', handR: 'plat' }), { x: 1352, y: 790, s: 0.38 }), { z: 2, cx: 1330, cy: 520, naarX: 960, naarY: 520 }) + D.VIGNET; },
  () => { const d = D.decorC({ t: 2 }); return T.camera(d.achter + d.bord + g(V.clinton({ krul: 0.5 }), { x: 1400, y: 720, s: 0.84, r: 24 }) + d.voor, { z: 1.6, cx: 1352, cy: 600, naarX: 1060, naarY: 540 }) + D.VIGNET; },
  // 33-35 de uitvouwbeweging: uitrol, halverwege het inzoomen, huizen half omhoog
  () => D.decorE({ zicht: D.ZICHT.eiland, uitrol: 0.85 }).achter + D.VIGNET,
  () => D.decorE({ zicht: D.zichtMix(D.ZICHT.eiland, D.ZICHT.wijk, 0.5), grens: [1, 0.4, 0, 0] }).achter + D.VIGNET,
  () => D.decorE({ grens: [1, 1, 1, 1], huizen: 0.5, vul: 0.6 }).achter + D.VIGNET,
];
export const frame = (t) => kader(BLAD[Math.floor(t)](t), D.DEFS_WEST, FORMAAT);
