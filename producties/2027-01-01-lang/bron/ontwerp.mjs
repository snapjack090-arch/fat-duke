// Ontwerpbladen: frame(t) toont per heel getal t een ander blad. Zie ontwerp-gids.md.
import { g, rect, kader, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
export const FORMAAT = [1920, 1080], DUUR = 40;
const vloer = rect(0, 0, 1920, 1080, '#5f7088') + rect(0, 985, 1920, 95, '#414e63');
const rij = (l, s = 0.8, y = 1020) => vloer + l.map((q, i) => g(q, { x: (1920 / l.length) * (i + 0.5), y, s })).join('');
const dicht = (l, n = 4) => vloer + l.map(([q, h], i) => `<svg x="${(i % n) * (1920 / n)}" y="${Math.floor(i / n) * 540}" width="${1920 / n}" height="540" viewBox="0 0 ${1920 / n} 540">${g(q, { x: 960 / n, y: h * 1.5 + 190, s: 1.5 })}</svg>`).join('');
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
  () => { const d = D.decorA({ stoom: 1, t: 1 }); return d.achter + g(P.buurt(1, { houding: 'loop', draai: 0.8, fase: 0.1 }), { x: 300, y: 838, s: 0.42 }) + g(P.buurt(3, { houding: 'loop', draai: -0.8, fase: 0.3 }), { x: 1030, y: 838, s: 0.42 }) + g(V.auto({ deur: 1 }), { x: 620, y: 1000, s: 1.1 }) + d.voor + g(V.duif({ i: 0 }), { x: 1500, y: 1060 }) + g(V.duif({ i: 1, pik: 1 }), { x: 1660, y: 1066 }) + D.VIGNET; },
  () => { const d = D.decorA({ t: 1 }); return g(d.achter + D.duivenrij({ y: D.LIJST_A, t: 1 }) + V.zwerm(0.5, { t: 1.3 }), { y: 780 }) + D.VIGNET; },
  // 12-14 straat
  () => { const d = D.decorC({ t: 1 }); return d.achter + d.bord + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ t: 1, licht: 'nacht', bord: false }); return d.achter + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ t: 1, licht: 'avond', bord: false, tijd: '1985' }); return d.achter + d.voor + D.VIGNET; },
  // 15-17 rechtszaal
  () => { const d = D.decorD({ teller: 2 }); return d.achter + d.balie + d.stoel + d.hek + D.VIGNET; },
  () => { const d = D.decorD({ licht: 'spot', lampR: -4, teller: 3, schaduw: D.schaduwOp(P.featherstoneSchaduw(), { x: 1180, y: 1120, s: 1.2 }) }); return d.achter + d.kegel + g(P.featherstone({ l: [-120, -420], r: [150, -600], handR: 'open', kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.3 } }), { x: 690, y: 1010, s: 0.86 }) + d.lamp + D.VIGNET; },
  () => { const d = D.decorD({ teller: 3, tellerVorig: 2, rol: 0.5, deur: 0.8, slot: false }); return g(d.achter, { x: -1400, y: -250, s: 1.5 }); },
  // 18-21 kaart
  () => D.decorE({ zicht: D.ZICHT.eiland, uitrol: 0.55 }).achter + D.VIGNET,
  () => D.decorE({ zicht: D.ZICHT.eiland }).achter + g(D.kompas(), { x: 1700, y: 850 }) + D.VIGNET,
  () => { const d = D.decorE({ grens: [1, 1, 1, 0.5] }), [x, y] = d.punt(3, 0.5); return d.achter + g(V.potlood(), { x, y }) + g(P.losseArm({ wie: 'kaart', van: 62, hand: 'schrijf' }), { x: x + 52, y: y - 78, s: 1.5 }) + g(D.kompas(), { x: 1780, y: 130 }) + D.VIGNET; },
  () => D.decorE({ grens: [1, 1, 1, 1], huizen: 1, vul: 1 }).achter + g(D.kaartnaam("HELL'S KITCHEN"), { x: 960, y: 500 }) + D.VIGNET,
  // 22 voorwerpen
  () => vloer + g(V.pruik(), { x: 180, y: 380 }) + g(V.pruikstandaard(), { x: 440, y: 400 }) + g(V.vilthoed(), { x: 740, y: 390 }) + g(V.zonnebril(), { x: 1000, y: 330 }) + g(V.schmink(), { x: 1230, y: 390 }) + g(V.kwast(), { x: 1380, y: 390 }) + g(V.spons(), { x: 1480, y: 360 }) + g(V.kalender(), { x: 1660, y: 150 }) + [0, 0.25, 0.5, 0.8].map((k, i) => g(V.clinton({ krul: k }), { x: 260 + i * 460, y: 530, s: 0.72 })).join('') + g(V.brievenbussen({ post: [1, 1], klep: [1, 0] }), { x: 260, y: 980 }) + g(V.klok({ sec: 10 }), { x: 620, y: 860 }) + g(V.auto({ kleur: 'taxi' }), { x: 1100, y: 980, s: 0.6 }) + [0, 1, 2].map((i) => g(V.duif({ i, vlieg: i / 3 }), { x: 1500 + i * 150, y: 800 }) + g(V.duif({ i, pik: i / 2 }), { x: 1500 + i * 150, y: 980 })).join(''),
];
export const frame = (t) => kader(BLAD[Math.floor(t)](t), D.DEFS_WEST, FORMAAT);
