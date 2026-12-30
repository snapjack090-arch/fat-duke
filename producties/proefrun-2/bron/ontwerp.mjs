// Ontwerpbladen: frame(t) toont per heel getal t een ander blad.
import { g, rect, kader, text, line } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import fs from 'node:fs';
import * as T from '../../../assets/vrain-titels.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
export const FORMAAT = [1920, 1080];
export const DUUR = 30;
const PLAN = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url)));
const vloer = rect(0, 0, 1920, 1080, '#56647c') + rect(0, 960, 1920, 120, '#3c475c');
const rij = (lijst, s = 0.8, y = 1000) => vloer + lijst.map((q, i) => g(q, { x: (1920 / lijst.length) * (i + 0.5), y, s })).join('');
const veer = (r = 30) => g(V.ganzenveer(), { r });
const BLAD = [
  // 0-1 Vrain-Lucas
  () => rij([P.vrain(), P.vrain({ draai: 0.8, houding: 'loop', fase: 0.05 }), P.vrain({ draai: 0.3, l: [-60, -640], r: [150, -640], handR: 'schrijf', vastR: veer(), handL: 'plat', kop: { look: 0.5, mond: 1 } }), P.vrain({ r: [90, -1010], handR: 'greep', kr: -5, l: [-190, -820], handL: 'open' }), P.vrain({ houding: 'zit', kop: { blink: 1 } })]),
  () => rij([P.vrain({ oud: true, hoed: true }), P.vrain({ oud: true, hoed: true, dik: 1, draai: 0.8, houding: 'loop', fase: 0.3 }), P.vrain({ baard: true, r: [120, -600], handR: 'schrijf', vastR: veer() }), P.vrain({ pruik: true, l: [-40, -620], r: [140, -620], handR: 'schrijf', vastR: veer() }), P.vrain({ oud: true, kop: { wide: 1, look: -0.6 }, l: [-200, -560], handL: 'wijs' })]),
  // 2-3 Chasles
  () => rij([P.chasles(), P.chasles({ draai: 0.8, houding: 'loop', fase: 0.8 }), P.chasles({ l: [-40, -640], r: [80, -630], handL: 'greep', handR: 'greep', vastR: g(V.brief({ naam: 'GALILEO' }), { x: -30, y: -40 }), kop: { mond: 1, lookY: 1 } }), P.chasles({ r: [210, -960], handR: 'wijs', kop: { wide: 1 }, l: [-200, -560] }), P.chasles({ houding: 'zit', kop: { blink: 1 }, kr: 4 })]),
  // 3 Faugère
  () => rij([P.faugere(), P.faugere({ draai: -0.8, houding: 'loop', fase: 0.55 }), P.faugere({ r: [180, -980], handR: 'greep', vastR: g(V.stempel(), {}), l: [-150, -700], handL: 'greep', vastL: V.brief() }), P.faugere({ voorL: true, l: [-60, -860], handL: 'greep', vastL: V.vergrootglas(), kop: { kin: 0.2, look: -0.5 } }), P.faugere({ houding: 'zit', kop: { kin: 0 } })], 0.78),
  // 4 Cleopatra
  () => rij([P.cleopatra(), P.cleopatra({ draai: 0.6, r: [140, -640], handR: 'schrijf', vastR: veer(), l: [-100, -560], handL: 'plat', kop: { lookY: 1 } }), P.cleopatra({ l: [-70, -770], handL: 'rust', kr: -10, kop: { look: 0.8 } }), P.cleopatra({ houding: 'zit', draai: -0.4 }), P.cleopatra({ houding: 'loop', draai: 0.7, fase: 0.2, r: [200, -880], handR: 'open' })]),
  // 5 kinderen
  () => rij([P.caesarion(), P.caesarion({ tas: true, koffer: true, draai: 0.4 }), P.newton({ r: [170, -330], handR: 'greep', vastR: g(V.appel(), { y: -20 }) }), P.newton({ kop: { pruik: 1 }, l: [-60, -300] }), P.newton({ houding: 'loop', draai: 0.8, fase: 0.05, r: [130, -330], handR: 'greep' }), P.newtonSilhouet({ l: [-130, -420], handL: 'open' })], 1.25),
  // 6 eenvoudig
  () => rij([P.alexander({ r: [130, -560], handR: 'schrijf', vastR: veer(), l: [-120, -470], handL: 'plat' }), P.lazarus({ r: [190, -900], handR: 'open' }), P.lazarus({ houding: 'zit', l: [-170, -760], handL: 'open', draai: 0.3 }), P.lazarus({ houding: 'loop', draai: 0.7, fase: 0.05 }), P.lazarusArm({ h: 380, vast: '' })]),
  // 7 Galileo
  () => rij([P.galileo(), P.galileo({ vingers: 1, kop: { look: 0.6 } }), P.galileo({ handVoor: 0 })], 1.4),
  // 8 rechter en leden
  () => vloer + g(P.rechter({ hamer: 0 }), { x: 400, y: 480 }) + g(P.rechter({ hamer: 1, ogen: true }), { x: 1000, y: 480 }) + P.academierij({ y: 760, n: 7 }) + P.academierij({ y: 1060, n: 7, buig: 1, ogen: true, zaad: 2 }),
  // 9 A: Cleopatra aan tafel
  () => { const d = D.decorA(); return d.achter + g(P.caesarion({ tas: true, koffer: true }), { x: 1420, y: 1040, s: 0.95 }) + P.aanTafel(P.cleopatra, { l: [-40, -462], handL: 'plat', r: [130, -480], handR: 'schrijf', vastR: veer(25), kop: { look: 0.6 } }, { x: 820, y: 1330, s: 1.12 }, d.meubel + g(V.woordenboek(), { x: 560, y: 806, s: 0.8 }) + g(V.brief({ vol: 0.5 }), { x: 930, y: 800, s: 1, sy: 0.22 })) + d.voor + D.VIGNET; },
  // 10 B: zolder
  () => { const d = D.decorB({ klachten: true, deurlicht: 1 }); return d.achter + D.waslijn({ y0: 170, y1: 160, s: 0.8, brieven: ['GALILEO', 'PASCAL', 'CLEOPATRA', 'LAZARUS'].map((naam) => ({ naam, kaartje: true })) }) + P.aanTafel(P.vrain, { r: [130, -530], handR: 'schrijf', vastR: veer(25), l: [-60, -510], handL: 'plat', kop: { lookY: 1 } }, { x: 740, y: 1330, s: 1.02 }, d.meubel + g(V.brief({ vol: 0.5 }), { x: 850, y: 802, sy: 0.2 }) + g(V.kaars(1), { x: 1100, y: 806 }) + g(V.inktpot(), { x: 1010, y: 806 }) + g(V.woordenboek(), { x: 400, y: 806, s: 0.7 })) + D.VIGNET; },
  // 11-13 C
  () => { const d = D.decorC({ hoogte: 0.25 }); return d.achter + P.aanTafel(P.chasles, { l: [-70, -480], r: [90, -480], handL: 'plat', handR: 'plat', kop: { mond: 1 } }, { x: 960, y: 1310, s: 1.05 }, d.meubel) + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ hoogte: 1 }); return d.achter + P.aanTafel(P.chasles, { l: [-70, -480], r: [90, -480], handL: 'plat', handR: 'plat', kop: { mond: 1 } }, { x: 960, y: 1310, s: 1.05 }, d.meubel) + d.voor + D.VIGNET; },
  () => { const d = D.decorC({ leeg: true }); return d.achter + g(P.newton({ houding: 'loop', draai: 0.8, fase: 0.1, r: [150, -300], handR: 'greep', vastR: V.appel() }), { x: 900, y: 1010, s: 0.8 }) + g(V.lint(), { x: 560, y: 1000, s: 0.8 }) + D.VIGNET; },
  // 14-15 D
  () => { const d = D.decorD({ doek: g(P.newtonSilhouet(), { y: 300, s: 0.75 }) }); return D.zaalD(d, (i) => P.academielid(i, { ogen: true, buig: 0.4 })) + P.aanTafel(P.chasles, { l: [-110, -445], r: [110, -445], handL: 'plat', handR: 'plat' }, { x: 960, y: 1040, s: 0.75 }, d.meubel, 690) + P.academierij({ y: 1040, n: 8, s: 0.95 }) + d.voor + D.VIGNET; },
  () => { const d = D.decorD({ avond: true, papier: 1, doek: g(P.galileo({ vingers: 1 }), { y: 240, s: 0.8 }) }); return D.zaalD(d, (i) => P.academielid(i, { ogen: true })) + g(P.faugere({ r: [180, -960], handR: 'greep', vastR: V.stempel() }), { x: 560, y: 1050, s: 0.72 }) + g(D.lessenaar(true), { x: 560, y: 1050 }) + g(P.chasles({ draai: -0.6 }), { x: 1360, y: 1050, s: 0.72 }) + g(D.lessenaar(true), { x: 1360, y: 1050 }) + D.VIGNET; },
  // 16 E
  () => { const d = D.decorE({ deur: 0.7 }); return d.achter + g(P.rechter({ hamer: 0.2, ogen: true }), { x: 1610, y: 474, s: 0.8 }) + d.balie + d.meubel + [[P.chasles({ houding: 'zit', zitH: 300 }), 460], [P.cleopatra({ houding: 'zit', zitH: 300 }), 890], [P.galileo ? P.lazarus({ houding: 'zit', zitH: 300, r: [190, -760], handR: 'open' }) : '', 1130]].map(([q, x]) => g(q, { x, y: 1020, s: 0.72 })).join('') + D.VIGNET; },
  // 17 F
  () => { const d = D.decorF({ t: 1 }); return d.achter + P.aanTafel(P.vrain, { oud: true, l: [-90, -510], handL: 'plat', r: [170, -560], handR: 'greep', vastR: g(V.boekrug(0, 50, 170), { y: 50 }) }, { x: 1000, y: 1330, s: 1.02 }, d.meubel) + g(V.woordenboek({ titel: 'CLEOPATRA', kaft: '#8d2f34', kaftS: '#4d141d' }), { x: 1330, y: 806, s: 0.8 }) + g(V.prijskaartje(), { x: 1400, y: 640, s: 0.8 }) + D.VIGNET; },
  // 18-21 losse beelden
  () => D.eiffel() + D.VIGNET, () => D.eiffel({ zoom: 1 }) + D.VIGNET,
  () => D.bibliotheek({ weg: 3 }) + g(P.vrain({ oud: true, hoed: true, dik: 0.4, houding: 'loop', draai: 0.8, fase: 0.02 }), { x: 960, y: 1020, s: 0.78 }) + D.VIGNET,
  () => { const d = D.celdeur({ open: 0.8 }); return d.achter + g(P.vrain({ oud: true, hoed: true }), { x: 960, y: 900, s: 0.6 }) + d.deur + D.VIGNET; },
  // 22 voorwerpen, 23 hoofdstuktitel, 24 ondertitel, 25 woordenboek en Vrain-Lucas in vermomming
  () => vloer + [[V.brief({ naam: 'CLEOPATRA' }), 130, 200], [V.brief({ naam: 'PASCAL', zegel: true, gloed: true }), 340, 200], [V.briefDicht(), 540, 200], [V.prijskaartje(), 700, 120], [V.prijskaartje({ tekst: 'SPECIAL\nOFFER' }), 860, 120], [V.appel(), 1010, 200], [V.appel({ lint: true }), 1140, 200], [V.appel({ hap: 1 }), 1270, 200], [V.lint(), 1410, 200], [V.stempel(), 1590, 160], [V.medaille(), 1760, 110], [V.medaille({ los: true }), 1840, 220],
    [V.woordenboek(), 150, 720], [V.woordenboek({ open: 0.25 }), 420, 720], [V.woordenboek({ open: 0.75 }), 680, 720], [V.woordenboek({ open: 1 }), 1090, 720], [V.inktpot(), 1260, 720], [V.kaars(0.4), 1370, 720], [V.vergrootglas(), 1500, 660], [V.ganzenveer(), 1610, 660], [V.hamer(), 1710, 660], [V.pamflet(), 1840, 640],
    [g(V.krijtbord({ poten: false }), { s: 0.6 }), 230, 910], [V.afdruk(), 720, 910], [g(V.grafiek({ titel: 'DEAD PEOPLE', punten: [[0, 0], [0.5, 0.3], [1, 1]], kleur: '#2a9a94' }), { s: 0.7 }), 1170, 900], [V.koffer(), 1470, 800], [V.boekrug(1), 1640, 960], [V.boekrug(2), 1680, 960], [g(V.bordje(), { s: 0.7 }), 1800, 800]].map(([q, x, y]) => g(q, { x, y })).join(''),
  () => D.decorC({ hoogte: 0.3 }).achter + D.VIGNET + T.hoofdstuktitel(1, 3, 'THE MAN WITH THE MEDAL'),
  (t) => BLAD[10](t) + T.ondertitel(8.8, PLAN.hoofdstukken[1].regels) + T.plaats(1, 'PARIS, 1861', 0, 3),
  () => { const d = D.decorB({ kaarsAan: true }); return d.achter + P.aanTafel(P.vrain, { pruik: true, r: [130, -530], handR: 'schrijf', vastR: veer(25), l: [-60, -510], handL: 'plat', kop: { lookY: 1 } }, { x: 740, y: 1330, s: 1.02 }, d.meubel + g(V.woordenboek({ open: 1 }), { x: 480, y: 806, s: 0.7 })) + g(V.krijtbord({ k: 1 }), { x: 1500, y: 480, s: 0.9 }) + D.VIGNET; },
  // 26 loopfasen, 27 armhoudingen rondom, 28 close-up boekkaft, 29 donkere kamer met één brief
  () => vloer + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => g((i < 4 ? P.vrain : P.chasles)({ houding: 'loop', draai: i < 4 ? 0.8 : -0.8, fase: (i % 4) / 4 }), { x: 130 + i * 238, y: 1000, s: 0.72 })).join(''),
  () => vloer + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, q = (z) => [z * 130 + Math.cos(z > 0 ? a : Math.PI - a) * (i % 2 ? 190 : 300), -680 + Math.sin(a) * (i % 2 ? 190 : 300)], H = ['rust', 'greep', 'wijs', 'open', 'schrijf', 'plat'][i % 6]; return g([P.chasles, P.faugere, P.cleopatra, P.lazarus][i % 4]({ l: q(-1), r: q(1), handL: H, handR: H }), { x: 170 + (i % 6) * 316, y: i < 6 ? 510 : 1050, s: 0.47 }); }).join(''),
  () => { const d = D.decorF({ t: 2 }); return T.camera(d.achter + d.meubel + g(V.woordenboek({ kaft: '#8d2f34', kaftS: '#4d141d', plaat: g(P.cleopatra({ benen: false, kop: { look: 0.9 } }), { x: 13, y: 125, s: 0.33 }).replace(/^/, '<clipPath id="kaft"><rect x="-60" y="-226" width="146" height="192"/></clipPath><g clip-path="url(#kaft)"><rect x="-60" y="-226" width="146" height="192" fill="#e0a05a"/>') + '</g>' }), { x: 1120, y: 806 }) + g(V.prijskaartje(), { x: 1216, y: 640, s: 0.8 }), { z: 2.6, cx: 1120, cy: 680 }) + D.VIGNET; },
  () => { const d = D.decorC({ hoogte: 0.5, donker: 1 }); return d.achter + P.aanTafel(P.chasles, { l: [-40, -560], r: [110, -560], handL: 'greep', handR: 'greep', vastR: g(V.brief({ naam: 'PASCAL', gloed: true }), { x: -75, y: 0 }), kop: { wide: 1, lookY: 1 } }, { x: 960, y: 1310, s: 1.05 }, d.meubel) + D.gloed(960, 640, 520) + D.VIGNET; },
];
export const frame = (t) => kader(BLAD[Math.floor(t + 0.001)](t), D.DEFS_VRAIN, FORMAAT);
