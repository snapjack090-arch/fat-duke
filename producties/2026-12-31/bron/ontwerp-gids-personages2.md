# Ontwerpgids personages 2 (hoofdstuk 3 tot en met 22)

Bestand: `assets/spoor-personages2.mjs`, gebruik `import * as Q from '../../../assets/spoor-personages2.mjs';` naast `P` uit `spoor-personages.mjs`. Lees eerst `ontwerp-gids.md`: oorsprong, houding P, `aanTafel` en laagvolgorde zijn gelijk. Voorbeelden met werkende code: `ontwerp-personages2.mjs`, bladnummer tussen haken.
Bekijken: `node studio/render.mjs beeld producties/2026-12-31/bron/ontwerp-personages2.mjs <map> 0.5 0 1 2`.

## Hoofdpersonages (0, dichtbij 28)
| functie | extra opties | hoogte | silhouet |
|---|---|---|---|
| `barnard(P)` | kop: `mond` 1 = grijns met tanden | 1070 | brede toga, rode voering, scheve das, kuif met zilveren lok |
| `peckham(P)` | | 1095 | smalle toga, groene voering, kaal, rechte bakkebaarden |
| `shearman(P)` | `boekje: true` (links), `horloge: 'hand'` met `uur, min, sec` (rechts) | 1120 | mager, boord tot de kaken, lange neus |
| `hoffman(P)` | `hoed: false`, `zand: true` | 1050 | zomerjas, walrussnor, strandhoed; los: `strandhoed()` |
| `sheriff(P)` | `papieren: true` (links), `hoed: false`, `ster: false` (los: `ster(r)`) | 1130 | lang gezicht, platte hoed, laarzen |
| `jongeAdvocaat(P)` | `hoed: false` (los: `V.strohoed()`), `inkt: true` | 930 | te grote jas, flaporen |
| `ramseyX, fiskX, gouldX, valkenburgX` | opties van het origineel; `ramseyX` ook `hoed: true` | gelijk | zelfde uiterlijk als h1 en h2, plus de extra houdingen |

Ramsey is na h2 grijs: zet zelf `kop: { grijs: 0.8 }`. `ramseyX` heeft standaard geen rol papier (`rol: true`).
Fisk apart (16): `fiskZakken({ k })`, `fiskGevallen({ dir })` (ligt, ongeveer 860 lang, hoofd aan de kant van `dir`), `fiskHart({ kaarten })`, `fiskBadjas()`.

## Maten: `Q.MAAT[naam]`
H = heup, schouder = [±sx, sy] staand, arm = bereik van schouder tot greep.
| naam | H | sy | sx | arm |
|---|---|---|---|---|
| ramsey | 520 | -858 | 89 | 336 |
| fisk | 226 | -552 | 166 | 321 |
| gould | 320 | -544 | 64 | 243 |
| valkenburg | 410 | -736 | 146 | 323 |
| barnard | 400 | -710 | 123 | 316 |
| peckham | 470 | -778 | 77 | 314 |
| shearman | 500 | -809 | 73 | 325 |
| hoffman | 380 | -694 | 107 | 312 |
| sheriff | 470 | -770 | 87 | 318 |
| jongeAdvocaat | 372 | -627 | 84 | 299 |
| rochester | 420 | -726 | 100 | 309 |
| gewoon / smal | 430 / 450 | -727 / -741 | 88 / 73 | 302 |
| breed / dik | 400 / 330 | -716 / -638 | 124 / 105 | 327 / 302 |
| kast / reus | 370 / 540 | -691 / -915 | 151 | 354 / 400 |
| klein / mini | 250 / 118 | -441 / -240 | 65 / 50 | 217 / 150 |

## Extra houdingen (11, 12, 15; cyclus 29)
`houding:` met `draai: ±0.8` (richting) en `fase`:
`loop, ren, duw, trek, sluip` (cyclisch) en `kniel, buk, klim, spring` (stil). Armen gaan vanzelf goed; eigen `l`, `r` mag.
- Niet glijden: `x = x0 + STAPPEN[houding] * s * (H / 430) * fase`. `STAPPEN`: loop 380, ren 761, duw 233, trek 193, sluip 293.
- `duw`: `wand` = x van de handen in figuureenheden. `trek`: ook `greepY` = hoogte van het touw of de hendel. `klim`: `trede` = hoogte van de trede.
- `opHoed: 'l'` of `'r'`: hand aan de hoedrand, werkt ook tijdens rennen (blad 29).
- De verste arm gaat achter het lijf, tenzij die hand iets vasthoudt of een eigen plek heeft.
- Werkt voor alles uit dit bestand (behalve `zangeres`), en voor de vier `...X`-functies. Niet voor `P.bijrol`.

`pose(naam, wie, { k, t, zij })` geeft P terug, `wie` = naam uit MAAT, `k` 0..1 = hoe ver (17, 26, 32):
`schouders, armenWijd, juich, stem` (hand omhoog)`, zwaai, hart, wijs, kruis` (armen over elkaar)`, klop, duimen, opstropen, roep, vuist, zij, dirigeer, stok`. Voor bijrollen is `wie` de bouw. Bijvoorbeeld `Q.valkenburgX(Q.pose('schouders', 'valkenburg', { k }))`. Geef je zelf ook `kop` mee, voeg die dan samen.

## Bijrollen (2 tot en met 8, 30)
- `nepagent({ open, fluit })` hoogte 450; `open: true` houdt de jas open: spoorweghemd en kniptang. `agent({ knuppel })` 1290 hoog. `hulpsheriff()`.
- `morganAdvocaat({ nat, tas })`; `nat` werkt staand en lopend, niet zittend. `vriendAanBoord()`, `matroos()`.
- `makelaar()`, `cafebaas({ lepels })`, `vestAdvocaat({ duimen })`, `onbekende({ hoed })` (Delaware & Hudson), `rechterRochester({ schaduw: '#171522' })`.
- `monteur({ sleutel })`, `machinist({ kant })`, `conducteur({ hoed: false })` met losse `pet()`, `stationschef()`, `telegrafist()`, `bode()`, `sterrenkundige()`, `detective({ glas, i })`, `beheerder()` (net poppetje met sleutels), `jongen()`, `rijkeSchim()`, `zangeres({ zing: 0..1, t })`.
- Met nummer: `klerk(i)` 0..3, `erieAdvocaat(i, { nummer: true })` 0..5, `bestuurslid('groen'|'rood', i)` 0..6, `vriend(i)` 0..2, `dorpsbestuurder(i)` 0..2, `zwaargewicht(i)` 0..5 (1 en 5 op blote voeten, 3 met één broekspijp), `militie(i, { soort: 'trom'|'geweer', slag, schaduw: false })`.
- Zelf iemand maken: `man({ bouw, dracht: 'jas'|'kort'|'hemd'|'uniform', over: 'vest'|'bretels'|'tuinbroek'|'niets', jas, vest, broek, hoed, dek: 'kepi'|'helm'|'matroos'|'kalot'|'geblutst', snor, haar, huid, sjaal, buik, ketting, schoeisel: 'laars'|'bloot', nat, eenPijp, schaduw, extra: (q, T) => svg, ...P })`.

## Ramseys mannen en Erie-mannen (9, 10, 13, 14, 33)
Gebruik deze, niet `P.ramseyman` en `P.erieman`, zodat iedereen overal gelijk is.
- Los: `ramseyMan(i, P)`, `erieMan(i, { stok: true, ...P })`, i 0..6. Bouw per i voor `pose`: Ramsey gewoon, breed, smal, gewoon, dik, smal, breed; Erie breed, gewoon, smal, gewoon, dik, breed, smal.
- `groep({ kant: 'ramsey'|'erie', n, rijen, houding, dir, afstand, t, x0, stap, y, s, diep, zaad, detail, stok: 0..1, los: (i, j, r) => P, rand, doek })`. Houdingen ook `sta, juich, roep, sla`.
  - `detail: 'vol'` tot ongeveer 15 man, s vanaf 0.35. `detail: 'ver'` voor tientallen, s tot 0.3. Een kleur (`'#1a1024'`) = silhouet; `doek: false` haalt de gekleurde halsdoek weg, `rand` geeft een lichtrand.
  - Bewegen zonder glijden: `g(Q.groep({ afstand: v * t, dir: 1, ... }), { x: v * t })`; naar links `dir: -1` en `x: -v * t`.
  - Gemeten: 60 verre en 6 volledige figuren in 1920x1080 kosten ongeveer 0,1 s per beeld.
- `ogenrij({ n, stap, y, s, t, kant, look, doek })`: ogen in het donker (20).
- `vingerMan()` en `verbandMan()`: verband om één vinger, en om alles (18).

## Portretten, tafel en slot (18, 19, 20)
- `portret(soort, { lijst, kop })` 156 x 196 en `volmacht({ soort, hand: 0..1 })` 210 x 270, midden. Soort: dame, weduwe, dominee, burgemeester, heer, ramsey. `hand` laat het portret een hand opsteken.
- `stemhanden({ n, k })`: rij handen omhoog, y = onderrand van het beeld.
- `karton(figuur)`: uitgeknipte figuur op een stok. `pion({ fase, met, tenen, blik })`: houten Ramsey op de kaart, 170 hoog.
- `zwareRug(i, { hap })`: rug aan de ontbijttafel. `tafelbenen(i, { soort, wiebel })`: benen onder tafel, bovenkant achter het tafelblad.
- `togaAanHaak()`, `uniformOpStoel()`.

## Handvoorwerpen (21): greep op (0,0), meegeven als `vastL` of `vastR`
`stok, moersleutel, knuppel, lantaarn({ aan }), aktetas({ nat }), koffer, boeket, geldbuidel, sleutelbos({ hoek }), vergrootglas, kniptang, geweer, boterham, speelkaarten({ n, waaier }), munten(n), biljetten(n), vlag({ t, kleur }), lepel, regelboek, zakhorloge({ uur, min, sec }), bevelen(n), pet, hogeHoed, strandhoed, ster(r)`. Kantelen met `g(..., { r })`; hoeden hebben hun oorsprong midden op de rand.

## Werkende houdingen
- Barnard stempelt (22): `P.aanTafel(Q.barnard, { l: [-210, -548], handL: 'plat', r: [262, -668], buigR: -0.8, handR: 'greep', vastR: V.stempel({ tekst: 'STOP' }) }, { x: 960, y: 1020, s: 0.85 }, d.balie, 560)`; zool op het blad. Peckham met klein stempel (23).
- Nepagent trekt Fisk mee (24): hun handen raken elkaar bij 390 beeldpunten afstand op s 0.9.
- Zondag (25): `houding: 'zijzit', zitH: 270` op `D.stoel`, boterham op `r: [250, -520]`.
- Agent tikt Fisk op zijn schouder (27): agent `l: [-330, -640], handL: 'wijs'`, 370 rechts van Fisk op s 0.72.
- Ramsey blijft half gebogen hangen met STOP (31): `ramseyX({ houding: 'buk', leun: -30, draai: 0.6, tussen: g(V.vel(), { x: 80, y: -600, r: 16, s: 0.75 }) })`. Aan zijn kraag opgetild: `houding: 'spring'`.
- Roeien (34): `morganAdvocaat({ houding: 'zijzit', zitH: 150, l: [230, -330], r: [250, -350] })`.

## Per scène
| Scènes | Gebruik |
|---|---|
| 10-12 | `gouldX`, `fiskX`, `jongen` (ren), `klerk`, `zangeres`, `rijkeSchim` (trek) |
| 15-17 | `fiskZakken`, `dorpsbestuurder`, `vriend`, `ramseyX`; schrijvende hand: `P.losseArm` |
| 18-20 | `erieMan`, `pose('schouders', 'valkenburg')`, `ramseyX({ hoed: true })` (duw), `detective`, `barnard` |
| 21-24 | `bestuurslid` (trek, `man`-optie `schaduw`), `jongeAdvocaat` (ren, `opHoed`), `peckham`, `telegrafist` |
| 25-28 | `beheerder`, `ramseyMan` en `erieMan` met `pose('vuist')`, `sleutelbos`, `shearman`, `karton` |
| 29-35 | `nepagent`, `fiskGevallen`, `speelkaarten`, `boterham`, `sheriff`; hoed af: `hogeHoed()` in de hand (24) |
| 36-43 | `sheriff`, `machinist` (ren, klim), `ramseyMan` (trek aan de wissel), `stationschef`, `ogenrij`, `groep` |
| 44-50 | `groep`, `monteur`, `pose('schouders')` met `k` per man, `pose('opstropen')`, `conducteur` met `pose('zwaai')`, `machinist` |
| 51-54 | `groep` met `sla`, `ren`, `roep`; `pose('dirigeer')`, `militie`, `vingerMan`, `verbandMan`, `vlag` |
| 55-58 | `boeket`, `geldbuidel`, `agent`, `fiskBadjas`, `hoffman`, `koffer`, `militie` met geweer |
| 59-62 | `pion`, `portret('ramsey')`, `shearman`, `barnard`, `zwaargewicht` met `munten` |
| 63-65 | `erieAdvocaat({ nummer })`, `bode`, `sterrenkundige`, `zakhorloge`, `volmacht`, `zwaargewicht` met `schaduw` |
| 66-68 | `morganAdvocaat`, `vriendAanBoord`, `matroos`, `biljetten`, `zwaargewicht` |
| 69-72 | `P.secretaris`, `zwareRug`, `tafelbenen`, `cafebaas`, `zwaargewicht` (loop) met `volmacht`, `hulpsheriff` |
| 73-79 | `hulpsheriff`, `vestAdvocaat`, `erieAdvocaat`, `makelaar` met `pose('hart')`, `bestuurslid`, `fiskHart` |
| 80-83 | `rechterRochester`, `shearman`, `onbekende`, `uniformOpStoel`, `togaAanHaak`, `stemhanden` |

## Let op
- Van opzij bestaat niet: `draai` schuift alleen het gezicht en de jas, zoals in h1 en h2.
- Pas bij houdingen met wijde armen (`armenWijd`, `zwaai`, `schouders`) minstens 420 eenheden ruimte per man toe.
- Dieren (kikker, koe, vlieg, uil) staan niet in dit bestand.
