// Ontwerpbladen deel 2 (decors en voorwerpen voor hoofdstuk 3-25): elk heel getal t is een blad. Uitleg: ontwerp-gids-decors2.md
// Bekijken: node studio/render.mjs beeld producties/2027-01-01-lang/bron/ontwerp-decors2.mjs <map> 1 0 1 2 ...
import { g, rect, kader, silhouet } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
export const FORMAAT = [1920, 1080];
const vloer = rect(0, 0, 1920, 1080, '#5f7088'), rij = (l, y) => l.map(([svg, x, s = 1, dy = 0]) => g(svg, { x, y: y + dy, s })).join('');
const Z = D2.ZIT, zit = (fig, x, q = {}) => g(fig({ houding: 'zit', zitH: 290, l: [-150, Z.hand], r: [150, Z.hand], ...q }), { x, y: Z.y, s: Z.s }); // achter een tafel
const sta = (fig, x, y, s, q = {}) => g(fig(q), { x, y, s });
const b = (i) => (q) => P.buurt(i, q);
const portret = (fig, H = 980, kruis = true) => V2.foto({ kruis, erin: g(fig({ benen: false }), { y: H * 0.42 - 170, s: 0.42 }) }); // H: hoogte van de figuur
const gast = (w, zwart) => (q) => { const s = w({ houding: 'zit', zitH: 290, ...q }); return zwart ? silhouet(s, '#0d0914') : s; };
const toon = (d, tussen = '', na = '') => d.achter + tussen + (d.tafel ?? '') + (d.dek ?? '') + na + (d.lamp ?? '') + (d.voor ?? '') + D.VIGNET;
const BLAD = [
  // 0-5 voorwerpen
  () => vloer + rij([[V2.bierviltje(), 130], [V2.museumkaartje({ rafel: 0 }), 380], [V2.museumkaartje({ rafel: 0.5 }), 620], [V2.museumkaartje({ rafel: 1 }), 860], [V2.scheepje(), 1130, 1, 60], [V2.envelop(), 1420], [V2.envelop({ open: true }), 1720]], 150) + rij([[V2.bandrecorder({ draai: 30, vol: 0.4 }), 210], [V2.handtas(), 560], [V2.handtas({ open: 1, erin: g(V2.bandrecorder({ draai: 10 }), { x: -28, y: 62, s: 0.55, r: -8 }) + g(V2.museumkaartje({ rafel: 1 }), { x: 84, y: -12, s: 0.5, r: 62 }) }), 930], [V2.dossier(), 1290], [V2.dossier({ open: 1 }), 1720]], 690) + rij([[V2.mappenstapel(3), 240], [V2.biljet(), 580, 1, -50], [V2.biljet({ vals: 1, licht: true }), 820, 1, -50], [V2.geldstapel(6), 1060], [V2.stempel(), 1330], [V2.afdruk(), 1680, 0.9, -80]], 1040),
  () => vloer + g(V2.notitieblok({ k: 1 }), { x: 140, y: 190 }) + g(V2.formulier({ lijn: 1 }), { x: 720, y: 240 }) + g(V2.ledenlijst({ gum: 0.5 }), { x: 1310, y: 20 }) + g(V2.potloodgum(), { x: 1262, y: 138 }) + g(V2.speelkaart(), { x: 1640, y: 200 }) + g(V2.speelkaart({ k: 1, achter: g(P.featherstone({ benen: false }), { y: 385, s: 0.5 }) }), { x: 1640, y: 580 }) + g(V2.kasboek(), { x: 480, y: 790 }) + g(V2.speelkaart({ k: 0.35 }), { x: 1820, y: 580 }) + V2.papierstrook([[1010, 560], [1060, 640], [1010, 740], [1080, 840], [1300, 900], [1480, 860], [1560, 940]], { tekst: '75' }),
  () => vloer + rij([[V2.telmachine(), 220], [V2.telmachine({ hendel: 1 }), 660], [V2.boodschappentas(), 1000], [V2.boodschappentas({ om: 1 }), 1200], [[0, 1, 2, 3].map((i) => g(V2.sinaasappel({ rol: i * 70 }), { x: i * 60, y: -24 })).join(''), 1500]], 360) + rij([[V2.karretje(), 220], [V2.dozen([1, 3, 2]), 640], [V2.verhuisdoos(), 1080], [V2.verhuisdoos({ open: true }), 1460], [V2.zwaailicht({ k: 90 }), 1780, 1, -150], [V2.zwaailicht({ k: 270 }), 1780]], 850) + rij([[V2.koffiekopje({ t: 1 }), 1000], [V2.koffiekopje({ vol: 0 }), 1180], [V2.koffiepot(), 1400, 0.8], [V2.bloemen(), 1640], [V2.glas(), 1800], [V2.glas({ soort: 'laag' }), 1870]], 1060),
  () => vloer + g(V2.politietekening({ k: [1, 0, 0, 0] }), { x: 180, y: 260, s: 0.8 }) + g(V2.politietekening({ k: [1, 1, 0.5, 0] }), { x: 540, y: 260, s: 0.8 }) + g(V2.politietekening({}), { x: 900, y: 260, s: 0.8 }) + g(V2.krant(), { x: 1320, y: 200 }) + g(V2.krant(), { x: 1700, y: 200, r: 180, s: 0.8 }) + g(V2.slagboom({ open: 0 }), { x: 100, y: 660 }) + g(V2.slagboom({ open: 0.8, L: 300 }), { x: 780, y: 760 }) + rij([0, 60, 120, 180, 240, 300].map((h, i) => [V2.pruikdraai({ hoek: h, label: 1 }), 1010 + i * 160, 0.72]), 660) + rij([[V2.poppetje({ wie: 'featherstone' }), 120], [V2.poppetje({ wie: 'kelly', juich: 1, mond: 1 }), 320], [V2.poppetje({ wie: 'bokun', mond: -1 }), 520], [V2.poppetje({ wie: 'shannon' }), 700], [V2.kapstok(), 1000, 0.8, -310], [V2.kapstok({ jas: 110 }), 1380, 0.8, -310], [V2.rouwkrans(), 1720, 1, -190]], 1040),
  () => vloer + rij([[V2.stoel(), 120], [V2.stoel({ rug: true }), 340], [V2.klapstoel(), 560], [V2.barkruk(), 740], [V2.bezem(), 880], [V2.geldkist(), 1080], [V2.plantje(), 1310], [V2.typemachine(), 1520], [V2.bureaulamp(), 1780]], 500) + rij([[V2.brood(), 130], [V2.pan({ t: 1 }), 370], [V2.bord(), 560], [V2.wijnglas(), 660], [V2.kaars(), 740], [V2.vork(), 800, 1, -96], [V2.mes(), 850, 1, -96], [V2.prijskaartje(), 920, 1, -110], [V2.bouwhelm(), 1060], [V2.hondje({ fase: 0.2, blaf: 1 }), 1290], [V2.fiets(), 1600]], 760) + rij([[V2.naambord('KELLY'), 120, 1, -40], [V2.naambord('SHANNON'), 400, 1, -40], [V2.scheurblok({ los: 0.3 }), 620, 1, -210], [V2.schrijfbrief({ k: 0.6 }), 830, 0.7, -130], [V2.kaartlade({ n: 2 }), 1020], [V2.helikopter({ t: 0 }), 1290, 0.9, -100], [V2.antenne(), 1480, 0.8], [V2.hangslot(), 1600, 1, -60], [V2.hangslot({ open: 1 }), 1690, 1, -60], [[0, 1, 2, 3, 4].map((i) => g(V2.fles(i), { x: i * 44 })).join(''), 1750, 0.9]], 1060),
  () => vloer + g(V2.bundel(), { x: 360, y: 240 }) + g(V2.rolhoed({ rol: 30 }), { x: 860, y: 260 }) + g(V2.rolhoed({ plat: 0.6 }), { x: 1160, y: 260 }) + [0, 1, 2, 3].map((i) => g(D2.hoedboven({ i, loop: 0.2 }), { x: 1400 + i * 130, y: 160 })).join('') + g(V2.politieauto({ k: 90 }), { x: 470, y: 660 }) + g(V2.weerschijn({ k: 90 }), { x: 470, y: 700 }) + g(V2.foto({ erin: V2.autobeeld() }), { x: 1060, y: 480 }) + g(V2.foto({ erin: V2.truckbord() }), { x: 1330, y: 480 }) + g(portret(P.featherstone), { x: 1600, y: 480 }) + V2.draadje([[1060, 376], [1330, 376], [1600, 376]], { k: 0.8 }) + g(P.featherstone({ houding: 'zijzit', zitH: 260 }), { x: 300, y: 1060, s: 0.34 }) + g(V2.spinnenweb(), { x: 620, y: 860 }) + g(V2.krijtnaam('COONAN'), { x: 1000, y: 900 }) + g(V2.ontkleur(P.bokun()), { x: 1400, y: 1060, s: 0.34 }) + g(V2.tint(P.bokun(), '#5a6aa8'), { x: 1550, y: 1060, s: 0.34 }) + g(P.bokun(), { x: 1700, y: 1060, s: 0.34 }),
  // 6-9 bar: open, laat (spiegelbeeld en lok), achterkamer, dicht
  () => { const d = D2.decorB(); return d.achter + sta(b(0), 420, 900, 0.76) + d.toog + d.krukken + g(V2.glas(), { x: 1180, y: 540 }) + g(P.coonan({ houding: 'zit', zitH: 370, draai: 0.5 }), { x: 740, y: 950, s: 0.8 }) + g(P.spillane({ houding: 'loop', draai: 0.8, fase: 0.1 }), { x: 1480, y: 1000, s: 0.82 }) + d.voor + D.VIGNET; },
  () => { const d = D2.decorB({ licht: 'laat', krans: true, spiegel: g(P.bokun({ benen: false, pruik: true }), { y: 560, s: 0.68 }), kapstok: { lok: 1, hoed: true } }); return d.achter + d.toog + d.krukken + g(P.bokun({ houding: 'zit', zitH: 370, draai: -0.6 }), { x: 560, y: 950, s: 0.8 }) + D.VIGNET; },
  () => { const d = D2.decorB({ achterkamer: g(V2.stoel(), { y: -30, s: 0.56 }) + g(P.buurt(5, { houding: 'zit', zitH: 290, l: [-60, -330], r: [60, -330] }) + V2.touwom(), { y: -20, s: 0.56 }) }); return d.achter + d.toog + d.krukken + D.VIGNET; },
  () => { const d = D2.decorB({ licht: 'dicht' }); return d.achter + d.toog + d.krukken + d.voor + g(V2.bierviltje({ r: 12 }), { x: 1120, y: 1000, sy: 0.4 }) + g(V2.bezem(), { x: 1380, y: 1010, r: -14 }) + D.VIGNET; },
  // 10-12 ronde tafel met lege stoel
  () => toon(D2.decorTafel({ gasten: [false, gast(P.coonan), gast(P.kelly), gast(P.shannon), gast(P.bokun)] })),
  () => toon(D2.decorTafel({ draai: 150, lamp: 0.5, gasten: [false, gast(P.coonan, 1), gast(P.kelly, 1), gast(P.shannon, 1), gast(P.bokun, 1)] })),
  () => toon(D2.decorTafel({ lamp: 0, leegK: 1 })),
  // 13-15 stoep voor de bar
  () => toon(D2.decorStoep({ deur: 0.7 }), sta(P.featherstone, 900, 880, 0.5)),
  () => toon(D2.decorStoep({ kleurloos: 1 })),
  () => toon(D2.decorStoep({ licht: 'grijs', nat: true, zwaai: 90 }), sta(P.figuur, 820, 880, 0.5, { dracht: 'trui', jas: 'marine', rug: true, haar: 'bruin' }) + g(V2.boodschappentas({ om: 1 }), { x: 600, y: 905, s: 0.5 }) + [0, 1, 2, 3].map((i) => g(V2.sinaasappel({ rol: i * 50 }), { x: 800 + i * 150, y: 905 + i * 9, s: 0.6 })).join('')),
  // 16-18 dak
  () => toon(D2.decorDak(), g(V2.antenne(), { x: 1560, y: 860, s: 0.9 }) + sta(P.coonan, 980, 1030, 0.8, { rug: true }) + g(V2.bundel(), { x: 1380, y: 1010 })),
  () => { const d = D2.decorDakneer(); return toon(d, '', '') + g(V2.rook(0.3), { x: 1500, y: 820 }); },
  () => toon(D2.decorDakrand(), g(P.coonan({ benen: false }), { x: 960, y: 930, s: 0.6 })),
  // 19-21 Queens, buitenwijk, kamer
  () => toon(D2.decorWijk(), sta(P.spillane, 760, 920, 0.42) + g(V2.rolhoed({ rol: 40 }), { x: 1000, y: 925, s: 0.35 })),
  () => toon(D2.decorWijk({ soort: 'voorstad' }), sta(P.featherstone, 1080, 840, 0.3, { rug: true }) + sta(P.sissy, 1180, 840, 0.3, { rug: true })),
  () => { const d = D2.decorKamer({ deur: 0.9 }); return toon(d, sta(P.figuur, 320, 890, 0.66, { dracht: 'pak', jas: 'grijs', hoed: 'vilt' }) + d.deurblad + zit(P.coonan, 1260, { draai: -0.5 })); },
  // 22-27 straatvarianten
  () => { const d = D2.decorPark(), B = D2.BOOM_A; return d.achter + g(P.figuur({ dracht: 'tshirt', jas: 'wit', broek: 'wit', haar: 'bruin', l: [-50, -470], r: [50, -470] }) + V2.touwom({ y: -680 }), { x: B.x, y: B.y, s: 0.62 }) + d.voor + sta(b(4), 620, 985, 0.7, { houding: 'loop', draai: 0.8 }) + g(V2.hondje({ fase: 0.2 }), { x: 860, y: 985, s: 0.9 }) + D.VIGNET; },
  () => toon(D2.decorKantoor(), g(D2.draaideur({ hoek: 30, binnen: g(P.buurt(3, { draai: -0.8 }), { x: 40, s: 0.5 }) }), D2.DRAAIDEUR) + sta(P.kelly, 420, 890, 0.56, { l: [-110, -600], r: [110, -600], handL: 'greep', handR: 'greep' }) + g(V2.krant(), { x: 420, y: 590, s: 0.5, r: 180 })),
  () => toon(D2.decorBureau({ deur: 1 }), sta(P.kelly, 910, 775, 0.43, { draai: 0.5 }) + sta(P.shannon, 1010, 775, 0.43, { draai: -0.5 })),
  () => toon(D2.decorNu({ t: 1 }), sta(b(1), 300, 838, 0.33, { houding: 'loop', draai: 0.8 }) + g(V2.fiets({ rol: 20 }), { x: 760, y: 990, s: 0.9 })),
  () => g(D2.decorNu({ t: 1 }).achter + D.duivenrij({ y: D.LIJST_A, t: 1 }), { y: 900 }) + D.VIGNET,
  () => { const d = D.decorA({ licht: 'grijs', klok: [1, 0] }); return d.achter + D2.paalbloemen() + d.voor + D.VIGNET; },
  // 28-32 gevangenis
  () => { const d = D2.decorF({ rij: [0, 1, 2, 3].map((i) => g(P.buurt(i), { x: -130 + i * 84, y: -8, s: 0.26 })).join('') }), { links: L, rechts: R } = D2.PLEK_F; return d.achter + g(P.coonan({ houding: 'zit', zitH: 290, draai: 0.8, l: [60, -430], r: [200, -430] }), L) + g(P.edna({ houding: 'zit', zitH: 290, draai: -0.8, l: [-200, -430], r: [-40, -430] }), R) + d.balie + g(V2.scheepje(), { x: 1120, y: 684, s: 0.6 }) + d.glas + D.VIGNET; },
  () => { const d = D2.decorF({ stad: 1 }); return T.camera(d.achter + g(P.coonan({ houding: 'zit', zitH: 290, draai: 0.4, haar: 'grijs' }), D2.PLEK_F.links) + d.balie + d.glas, { z: 1.5, cx: 560, cy: 440 }) + D.VIGNET; },
  () => D2.achterglas() + g(P.featherstone({ benen: false }), { x: 960, y: 1640, s: 1.5 }) + D2.glasvoor({ spiegeling: g(P.hogan({ benen: false }), { x: 620, y: 1500, s: 1.4 }) }) + D.VIGNET,
  () => { const d = D2.decorCel({ uur: 21, namen: ['KELLY', 'SHANNON', 'BOKUN', 'COONAN'] }); return d.achter + d.bed + g(P.featherstone({ houding: 'zit', zitH: 290 }), { x: 620, y: 960, s: 0.8 }) + d.deur + d.voor + D.VIGNET; },
  () => { const d = D2.decorCel({ uur: 10, deur: 1, kalender: V2.scheurblok({ los: 0.4 }) }); return d.achter + d.bed + d.deur + sta(P.coonan, 1180, 1000, 0.8) + d.voor + D.VIGNET; },
  // 33-37 museumschip (twee keer), loket, stoel, magazijn
  () => { const d = D2.decorSchip({ t: 1 }); return d.achter + d.schip + d.voor + [0, 1, 2, 3].map((i) => sta((q) => P.kind(i, q), 1000 + i * 90, 905, 0.42)).join('') + D.VIGNET; },
  () => { const d = D2.decorSchip({ t: 1 }); return g(d.achter + d.schip + d.voor, { s: 0.5, y: 250 }) + D.VIGNET; },
  () => { const d = D2.decorLoket(); return d.achter + g(P.sissy({ l: [-120, -480], r: [90, -480] }), { x: 560, y: 1120 }) + d.loket + g(V2.museumkaartje({ rafel: 0.4 }), { ...D2.LUIK_G, s: 0.6, sy: 0.6 }) + sta(b(0), 1180, 1060, 0.85, { draai: -0.8 }) + d.voor + D.VIGNET; },
  () => toon(D2.decorBewaker({ t: 1 }), g(V2.envelop(), { x: 960, y: 640, s: 0.8, r: -6 })),
  () => toon(D2.decorMagazijn({ diep: 0.5, heli: 60 }), sta(P.featherstone, 640, 1000, 0.8)),
  // 38-41 lange tafel (totaal, half), kasboek aan en uit
  () => { const K = D2.PLEK_H; return toon(D2.decorH(), zit(P.spillane, K.castellano, { bouw: 'dik', draai: 0.6 }) + zit(P.coonan, K.coonan, { draai: -0.5 }) + zit(P.featherstone, K.featherstone, { draai: -0.5 })); },
  () => { const d = D2.decorH(); return T.camera(d.achter + zit(P.featherstone, 960) + d.tafel + d.dek + g(V2.stempel(), { x: 700, y: 712, s: 0.9 }), { z: 1.6, cx: 900, cy: 560 }) + D.VIGNET; },
  () => { const d = D2.decorKasboek({ aan: 1, man: true }); return d.achter + d.tafel + d.boek + d.voor + D.VIGNET; },
  () => { const d = D2.decorKasboek({ aan: 0.02, man: false }); return d.achter + d.tafel + d.boek + d.voor + D.VIGNET; },
  // 42-44 keuken: negen kinderen, avond, met de tas vooraan
  () => toon(D2.decorI({ vol: true, t: 1 }), D2.PLEK_KIND.map((x, i) => (i < 8 ? g(P.kind([0, 1, 3, 0, 3, 1, 0, 1][i], { huid: 'licht', haar: ['blond', 'rood', 'lichtblond', 'bruin'][i % 4], hoed: i === 2 ? 'klep' : undefined, jas: ['wit', 'mosterd', 'petrol', 'groen', 'marine', 'wijn', 'wit', 'paars'][i], houding: 'zit', zitH: 290, l: [-80, -400], r: [80, -400] }), { x, y: 1010, s: 0.95 }) : g(P.kind(2, { haar: 'lichtblond', houding: 'zit', zitH: 290, l: [-60, -560], r: [60, -560] }), { x, y: 1130, s: 0.95 }))).join('')),
  () => toon(D2.decorI(), zit(P.sissy, 620, { draai: 0.5 }) + zit(P.bokun, 1300, { draai: -0.5 }), g(V2.koffiekopje({ t: 1 }), { x: 1140, y: 704 }) + g(V2.scheepje(), { x: 960, y: 704, s: 0.8 })),
  () => toon(D2.decorI({ tas: V2.handtas({ open: 1, erin: g(V2.bandrecorder({ draai: 10 }), { x: -28, y: 70, s: 0.6, r: -6 }) }) }), zit(P.sissy, 560, { draai: 0.5 }) + zit(P.bokun, 1360, { draai: -0.5 })),
  // 45-48 aanklagers, verhoor, wand, draadje
  () => toon(D2.decorJ({ deur: true }), zit(P.sissy, 640, { draai: 0.5 }) + zit(b(3), 1290, { draai: -0.5 }), g(V2.bandrecorder(), { x: 960, y: 706, s: 0.62 }) + V2.papierstrook([[1180, 690], [1260, 760], [1380, 960], [1560, 1000], [1700, 930], [1760, 840], [1800, 780]], { b: 90 })),
  () => toon(D2.decorVerhoor(), zit(P.featherstone, 960), g(V2.mappenstapel(3), { x: 960, y: 704, s: 0.72 }) + sta(b(3), 1560, 1000, 0.85)),
  () => D2.decorWand({ touw: 0.7, fotos: [[P.coonan, 890], [P.kelly, 1070], [P.shannon, 1070], [P.bokun, 950], [P.edna, 1000], [P.featherstone, 980], [P.hogan, 810], [b(0), 950], [b(2), 1060], [b(4), 950], [b(5), 950], [b(3), 1050]].map(([w, h]) => portret(w, h)) }).achter + D.VIGNET,
  () => D2.decorWand({ extra: g(V2.foto({ erin: V2.autobeeld(), r: -4, kruis: true }), { x: 380, y: 420, s: 1.6 }) + g(V2.foto({ erin: V2.truckbord(), r: 3, kruis: true }), { x: 960, y: 620, s: 1.6 }) + g(portret(P.featherstone), { x: 1540, y: 420, s: 1.6 }), draad: [[[380, 260], [960, 460], [1540, 260]], 1] }).achter + D.VIGNET,
  // 49-51 L: lening, vakbond, salon
  () => toon(D2.decorL(), zit(P.kelly, 760), g(V2.geldkist(), { x: 1120, y: 704, s: 0.8 }) + g(V2.geldstapel(4), { x: 620, y: 704, s: 0.8 }) + sta(b(4), 1540, 1000, 0.8, { draai: -0.6 })),
  () => toon(D2.decorL({ soort: 'vakbond' }), zit(b(5), 620), sta(P.coonan, 1480, 1000, 0.85, { draai: -0.5 })),
  () => toon(D2.decorL({ soort: 'salon', pruik: V.pruik() }), sta((q) => P.getuige(1, q), 680, 1000, 0.8), sta(P.featherstone, 1380, 1010, 0.8, { mouwop: true, draai: -0.4, l: [-240, -480] })),
  // 52-55 rechtszaal: bank met twee lege plekken, propvol, bijna leeg, recorder met jury
  () => { const d = D.decorD(), k = D2.bankD({ namen: { 3: 'KELLY', 7: 'SHANNON' } }); return d.achter + d.balie + d.stoel + k.rug + [P.coonan, P.edna, P.bokun, 0, P.hogan, b(0), b(2), 0, b(5), b(3)].map((w, i) => (w ? g(w({ houding: 'zit', zitH: 290 }), D2.bankplek(i)) : '')).join('') + k.voor + D.VIGNET; },
  () => { const d = D.decorD({ teller: 3, slot: true }); return d.achter + d.balie + d.stoel + g(V2.dozen([2, 3, 2, 1]), { x: 640, y: 900, s: 0.9 }) + g(V2.karretje(), { x: 1250, y: 930, s: 0.9 }) + D2.publiekD({ rijen: 2, t: 1 }) + D.VIGNET; },
  () => { const d = D.decorD({ teller: 2 }); return D2.leegD(d.achter + d.balie) + g(D2.getuigenstoelenD(), { x: 1040, y: 930, s: 0.9 }) + D.VIGNET; },
  () => { const d = D.decorD({ licht: 'spot', schaduw: D.schaduwOp(P.bokunVermomd(), { x: 1180, y: 960, s: 0.9 }) }); return d.achter + d.kegel + g(D2.juryD({ t: 1 }), { x: 40, y: 1000, s: 0.6 }) + g(D2.recordertafelD({ draai: 30 }), { x: 1000, y: 1020 }) + d.lamp + D.VIGNET; },
  // 56 ziekenhuisgang
  () => { const d = D2.decorGang(); return d.achter + d.bed + g(V2.ontkleur(P.featherstone({ houding: 'zit', zitH: 330 }), 0.6), { x: 960, y: 980, s: 0.8 }) + D.VIGNET; },
  // 57-59 bordspel: recht, na een kwartslag, met slagboom
  () => { const d = D2.decorBordspel(); return d.achter + d.bord + g(V2.poppetje({ wie: 'featherstone' }), { ...D2.bordplek('nysSchuldig'), s: 0.8 }) + g(V2.poppetje({ wie: 'kelly', juich: 1, mond: 1 }), { ...D2.bordplek('nysNiet'), s: 0.8 }) + D.VIGNET; },
  () => { const d = D2.decorBordspel({ draai: 90 }); return d.achter + d.bord + g(V2.poppetje({ wie: 'kelly', mond: -1 }), { ...D2.bordplek('usSchuldig', 90), s: 0.8 }) + g(P.losseArm({ wie: 'pak', van: 20, hand: 'plat', lijn: 0.7 }), { x: 1420, y: 420, s: 2 }) + D.VIGNET; },
  () => { const d = D2.decorBordspel({ slag: g(V2.slagboom({ L: 260 }), { x: -83, y: 150, r: 90, s: 0.8 }) }); return d.achter + d.bord + g(V2.poppetje({ wie: 'bokun', mond: -1 }), { ...D2.bordplek('usSchuldig'), s: 0.8 }) + D.VIGNET; },
  // 60 kaart met lampjes, 61 kaptafel met draaiende pruik
  () => D2.kaartNacht(D.decorE({ grens: [1, 1, 1, 1], huizen: 1, lampjes: D2.lampjes53(1, 0) }).achter) + D.VIGNET,
  () => { const d = D.decorK({ dingen: ['hoed', 'bril'] }); return d.achter + d.tafel + d.dingen + g(V2.pruikdraai({ hoek: 150, label: 1 }), { x: 960, y: 940, s: 1.7 }) + D.VIGNET; },
  // 62 kaart dichtbij met het rode raampje, 63 hoek van nu dichtbij op de bloemen, 64 toog van dichtbij met viltje
  () => { const zicht = [950, 400, 1.9], d = D.decorE({ zicht, grens: [1, 1, 1, 1], huizen: 1, namen: 0, lampjes: D2.lampjes53(1, 0) }), [x, y] = D2.raamSissy(d, zicht); return D2.kaartNacht(d.achter) + D.gloed(x, y, 130, 'rood', 0.9) + D.VIGNET; },
  () => { const d = D2.decorNu({ t: 1 }); return T.camera(d.achter + d.voor, { z: 2.6, cx: 330, cy: 760 }) + D.VIGNET; },
  () => D2.decorToog() + g(V2.bierviltje({ r: -8 }), { x: 900, y: 700, s: 2.4, sy: 0.5 }) + g(V2.glas(), { x: 1400, y: 760, s: 3 }) + D.VIGNET,
];
export const DUUR = BLAD.length;
export const frame = (t) => kader(V2.veilig(BLAD[Math.floor(t)](t)), D.DEFS_WEST, FORMAAT);
