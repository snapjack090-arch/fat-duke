# Ontwerpgids decors, voorwerpen en geluid voor hoofdstuk 3 tot en met 22

Aanvulling op `ontwerp-gids.md` (lees die eerst). Bestanden: `assets/spoor-decors2.mjs` (D2), `assets/spoor-voorwerpen2.mjs` (V2), `assets/spoor-muziek2.mjs`. Voorbeelden met werkende plaatsing: `ontwerp-decors2.mjs` (bladnummers tussen haken).

```js
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';
export const frame = (t) => kader(D2.veilig(scene(t) + D.VIGNET + titels), D2.DEFS_SPOOR2, FORMAAT);
```

## Twee vaste regels
1. **`D2.DEFS_SPOOR2` in plaats van `D.DEFS_SPOOR`.** De oude zit erin.
2. **Altijd `D2.veilig(...)` om het hele beeld.** De tekenmotor stopt hard (proces weg, geen foutmelding in beeld) als een doorzichtige groep (`g` met `op`), een uitsnede (`venster`, `<svg>`, `clip-path`) of een laag daarin ver buiten beeld ligt. Dat gebeurt bij overvloeien van een heel decor (4 van de 56 bladen bij zoom 1,7 en 15 bij zoom 2,6) en ook zonder overvloeien bij sterk inzoomen en ver schuiven. Met `veilig` ging het in alle 392 proeven goed; het beeld blijft gelijk en kost 5 tot 130 ms per beeld extra.

Overgangen: harde sneden zijn de norm. Verder `T.veeg`, de telegraafdraad (onder), `D2.naarZwart(k)` (altijd veilig) en `D2.overvloei(a, b, k)` (alleen binnen `veilig`, hooguit 0,5 s).

## Decors
Marge x -200..2120, y -120..1200. Volgorde is steeds zoals in de kolom Lagen. De getallen zijn beeldpunten.

| Functie | Voor scène | Opties | Lagen en plaatsing |
|---|---|---|---|
| `decorC` (0, 1) podium vanuit de zaal | 11, 12, 63, 83 | `licht: 'toneel' / 'koud' / 'donker'`, `doek` 0..1 open, `achterdoek: 'zee' / 'stad' / 'muur'`, `voetlicht`, `stoelen`, `t` | achter, spelers (voeten y 760-890, s 0.45-0.6), doek, boog, voor. Podium y 700-905, x 330-1590 |
| `decorCloge` (2, 3) loge met bureau | 10, 12, 25, 78 | `licht: 'donker' / 'warm' / 'koud'`, `lamp`, `lijst` (svg in de lijst, midden (1290, 330), 360 x 250) | achter, figuur (1180, 1120, s 0.9), meubel (bureaublad y 746), voor |
| `decorHotel` (4, 5) | 15, 56 | `licht: 'dag' / 'nacht'`, `deur` 0..1, `tafel: false` | achter, mensen (y 1000), meubel (ronde tafel, blad y 742, x 640-1280). Deur naar de gang x 1420-1680 |
| `decorCzaal` (6) lege zaal vanaf het podium | 65 | `licht`, `t` | achter, figuur y 1010 |
| `decorCcoulissen` (7) | 65 | `aan` 0 of 1: licht op de rij mannen | achter, mannen (y 960, s 0.72, x 520-1360), voor |
| `decorCboven` (8) podium recht van boven | 63 | `licht` | achter; mensen `V2.vanBoven`, kruisjes `V2.krijtkruis`. Vrij vlak x 100-1820 |
| `decorD` (9, 10) kerkhof | 19, 20 | `licht: 'nacht' / 'dag'`, `open` 0..1 (deksel schuift naar links), `boeken` 0..3 in de tombe, `mist`, `t` | achter, mensen achter de tombe, tombe, mensen ervoor (y 950-1010), voor (hek). Tombe midden (1060, 860), bovenkant y 610. Duwen: Ramsey op (1330, 900, s 0.6), zie blad 9 |
| `decorG` (11-13) lijn | 23, 39, 40-42, 68 | `moment: 'dag' / 'schemer' / 'nacht'`, `x` (camera langs de lijn, alles schuift met diepte mee), `stations: [{ x, naam, licht }]`, `zijspoor`, `vonk` (wereld-x van de vonk op de draad), `zak` | achter, zijtrein (y 770, s 0.52), spoor (met palen en draad), trein (y 905, s 0.62), voor. Mensen op y 1010, s 0.62. `draadY(wereld-x)` geeft de hoogte van de draad |
| `station({ naam, licht, moment })` | 40 | | los gebouw, oorsprong midden onder, 660 breed |
| `decorRail` (14) rail van heel dichtbij | 41, 42, 84 | `moment: 'nacht' / 'dag'`, `t` | achter, dingen op de rail (y 690) of op een biels (y 806), voor (gras) |
| `decorH` (15-18) bocht van opzij | 45-54, 84 | `moment: 'dag' / 'goud' / 'schemer' / 'donker' / 'grauw' / 'nu'`, `rots`, `t` | achter, mensen achter het spoor (y 830, s 0.42), spoor, treinen (y 905, s 0.5-0.62), mond, rots, voor, mensen ervoor (y 1040). `mond` verbergt alles wat nog in de tunnel zit (x < 340), `rots` alles om de bocht (x > 1700). Scène 49 en 84 gebruiken precies hetzelfde kader |
| `decorHmond` (19, 20) tunnel van voren | 43, 46, 47, 53 | `moment`, `rook` 0..1, `koplamp` 0..1, `inhoud` (svg in het gat, oorsprong (960, 850)), `rug` (svg achter de heuvelrand) | achter, mensen (y 900-1050). `HEUVELRUG(u)`: punt op de rand voor mannen op de heuvel of de trommelaars |
| `decorHdoorsnede` (21, 22) taart | 44, 46 | `open` 1 = opengesneden, 0 = hele heuvel, `avond` 0..1 of `moment` | achter, `stippen(n, 'links' / 'rechts', k)`. Tellers als `T.stoot` of `text` op y 120, maat 90. Grond y 800; rood staat links, groen rechts |
| `decorHtunnel` (23) binnen | 47 | `licht` 0..1, `ogen` (aantal paren), `diepte` (loopt op tijdens het rijden), `uitgang` 0..1 | achter |
| `decorHboven` (24) bocht van boven | 48 | `moment` | achter, `V2.treinBoven` op `bochtXY(k)` = [x, y, hoek] (s 0.92, wagens telkens 0.125 verder; tegemoetkomend: hoek + 180), mond. k 0 = tunnel, 1 = rechtsonder (69) |
| `decorHeinde` (25) spoor tot de horizon | 54 | `moment`, `palen`, `t` | achter |
| `decorI` (26, 27) gouverneur | 57, 58, 60 | `licht: 'dag' / 'avond'`, `buiten` (svg achter de ramen, oorsprong (380, 520)), `koffers`, `klok` | achter, `P.aanTafel(fig, .., { x: 960, y: 1150, s: 0.85 }, d.meubel, 700)`, voor. Bureaublad y 690-716, x 450-1470. Los: `bureauI`, `koffer`, `vlagstok` |
| `decorJ` (28-30) rivier | 62, 67 | `moment: 'dag' / 'avond' / 'nacht'`, `stad` 0..1, `x`, `oever`, `maanbaan`, `t` | achter, boot (y 800, s 0.7) of sloep (y 850), water, voor. Maan op (1240, 210) |
| `stoomboot({ rad, licht, moment })` | 62, 67 | rook: `D.stoom` op `STOOMBOOT.pijpen` maal s | vaart naar rechts, waterlijn y 0, x -820..860 |
| `sloepAchter()`, `sloep({ riem })` | 67 | `RIEM_GREEP(k)` = plek van de hand | sloepAchter, roeier, sloep. Waterlijn y 0 |
| `decorJdek` (31, 32) op het dek | 62, 66 | `moment`, `weg` 0..1 (de kade verdwijnt), `kadeVolk` (svg op de kaderand, oorsprong midden) | achter, mensen (y 1010, s 0.75) |
| `wagonBalkon` (33) | 68 | `binnen` (svg achter het raam, oorsprong (1230, 640)), `deur`, `hobbel` | eerst `decorG({ x: rijdt, zijspoor: false })`, dan wagon, figuur (450, 862, s 0.6), hek |
| `decorL` (34) stationscafé | 70 | `dekking: false`, `bordn`, `t` | achter, cafébaas (820, 860, s 0.62), toonbank, mannen, tafel (blad y 760-812) |
| `decorLonder` (35) onder de tafel | 70 | `x` | achter, `V2.benen`, laken |
| `decorStraat` (36-39) | 26, 27, 32, 55, 71 | `moment: 'dag' / 'ochtend' / 'nacht'`, `x`, `mist` 0..1, `gewoon` (zonder kantoor en politie), `t` | achter, mensen (y 960-1010, s 0.55-0.7), voor. Midden kantoor: wereld-x 920; midden politiebureau: 3220 (beeld-x = wereld-x min `x`). Naar het politiebureau lopen = `x` van 0 naar 2260. Straat bij Barnard: `x: 3700`, nacht |
| `decorTrap` (40) trappenhuis | 31 | `licht`, `deur`, `luik`, `binnen` | achter, vallende spullen langs `treeXY(k)`, Fisk (420, 1000, s 0.6), voor |
| `decorDeur` (41) voordeur dichtbij | 55 | `licht: 'dag' / 'avond'`, `luik` 0..1, `deur`, `gezicht` (oorsprong midden onder de deur (1190, 890)) | achter, Fisk (640, 1040, s 0.9) |
| `decorPlek` (42-44) | 19 | `soort: 'bed' / 'keuken' / 'hond'`, `boeken`, `dicht` (broodtrommel), `adem` | achter, voor. Los: `hond({ adem, wakker })` |
| `decorKast` (45) uit de kast gefilmd | 18, 69 | `open`, `boeken` 0..3 | achter, man (860, 1180, s 1), deuren, kader |
| `decorCel` (46) | 60 | `deur` 0..1 | achter, mensen (860, 980), tralies |
| `decorWerkplaats` (47) | 45 | `vuur`, `t` | achter, loc (1300, 860, s 0.7), mannen (y 990, s 0.6), voor |
| `draaischijf({ draai })` (48) | 36 | -1..1 | op (960, 940) in `decorF`, loc erbovenop met `sx: draai` |
| `decorHelling` (49) | 37 | | achter, loc op `(x, hellingY(x))` met `r: 12`, voor |
| `decorWissel` (50) | 38 | `stand` 0 recht, 1 af | achter, treinen op `wisselXY(k, 'recht' / 'af')` = [x, y, hoek, schaal] (op het zijspoor zonder tender, anders hangt die naast de bocht); het zijspoor stopt in het weiland bij (1515, 1000) |
| `decorKoepel` (51), `decorSterrenwacht` (52) | 64 | `open`, `t` | achter, mensen, voor. Binnen: oculair op (850, 800); de camera kan omhoog tot y -700 (naar de sterren in de spleet) |

Rechtszaal: `D.decorE({ gordijn: 'groen' / 'grijs' })` is nagekeken en goed (53-55). Peckham bij kaarslicht: `licht: 0` plus `V2.kaars` en `D2.duister`.

Licht: `spot(x0, y0, x1, y1, r)` schijnwerper (teken hem vóór de figuur, anders wordt die bleek), `duister({ x, y, r, op })` alles donker behalve een kring (scène 52, 61, 83), `lichtkegel({ x, y, lengte, dir })` koplamp met open einde, mooier dan `lamp: 1` van `locomotief` in een breed beeld.

## Voorwerpen: `spoor-voorwerpen2.mjs`
Oorsprong: MO = midden onder, M = midden, G = greep (geef mee als `vastL/R` of `vast`). Alles staat op bladen 56-65. Nieuw naast `spoor-voorwerpen.mjs` (stapel, strohoed, bord, plankjes, stempel, aandeel, vel, kool, treintje, boek, mand, krans, kachel, stopwatch: gewoon blijven gebruiken).

| Hoofdstuk | Voorwerpen |
|---|---|
| Treinen | `locVoor({ kleur, lamp, kapot, zak })` van voren (MO, 330 x 640); opzij: `D.locomotief` (`kapot`, `zak` voor scheef naast de rails; tegemoetkomend `sx: -1`, dan geen `naam`); `treinBoven({ kleur, deel: 'loc' / 'wagen' })` M; `goederenwagon({ deur, rij })`; `wagonAchter()` = de kurk; `dieselloc({ rij })` en `containerwagon({ i, rij })` zonder logo (84; wagens steeds 600 uit elkaar); `losseRail`, `voorhamer`, `seinpaal({ arm })`, `wisselhendel({ stand })` met `HENDEL(stand)`, `wieldop({ r })`, `wieldopPlat(plat, r)`, `koplampStuk`, `handlantaarn` (G), `cabinekader({ gat })` + `remhendel`, `kogelgat` |
| Telegraaf | `telegraafdraad({ k, t, y, slap, palen })`: overgang over het hele beeld, vonk op k 0..1; `vonk`, `morse({ k })`, `seinsleutel({ druk })` met `SEINKNOP` |
| 3 | `circuswagen({ rij })` (silhouet voor de schaduw), `badkuipboot({ t })`, `lessenaar`, `D2.spot`. De zangeres: `P.bijrol({ dracht: 'jurk', kop: { open: 1 } })` |
| 4 | `aandeelHand({ k })` klapt om tot hand, `kalender({ boven, groot, onder, cirkel })`, `prijskaartje({ tekst: '$$$' })` (nooit bedragen), `dorpje({ i, knijp })`, `bordje`, `broekzak`, `mot`, `pen`, `veer({ breek })`, `inktpot`, `druppel`, `openBoek({ k, krans, klad })` |
| 5 | `handpers({ druk, draai, uit })`, `munt`, `munten`, `kaart({ soort, teken, rug, nat })`, `kaartwaaier({ n, open, ruggen })` (G), `kaartspel`, `vlieg`, `vergrootglas({ beeld })` (G), `D2.hond`, `stempelkussen` |
| 6 | `map`, `V.stapel(h)` tot aan de kin: `V.stapel(240, { b: 230 })` op (960, 806) in de meubel-svg voor Van Valkenburg (76), `V.vel({ tekst: '?' })` |
| 7 | `receiverpop({ loop })`, `sleutelbos({ draai })`, `bevelvel({ teken })`, `wegwijzer`, `karton(figuur)` en `kijkdoos()` (kader over alles; ook als poppenkast in scène 25), `kaars`, `V.wandklok` |
| 8 | `tafelBuig({ buig, diep })` in plaats van `d.meubel`, `TAFEL_Y(x, buig, diep)` voor kopje en Fisk (zittend, zie 77), `kop({ t })`, `turf({ n: 26, nieuw })`, `krijt`, `uniformstuk('epaulet' / 'medaille' / 'steek' / 'knoop')`, `laarzen({ stap })` |
| 9 | `fluitje`, `conducteurstang`, `boterham`, `ster({ glans })`, `poetsdoek` |
| 10 | `kwast`, `emmer`, `kruiwagen`, `lucifer`, `koe({ kauw, vel })`, `D2.draaischijf` |
| 11 | `patentFrog` (MO op de railkop), `kikker({ houding: 'zit' / 'sprong', keel, blink, kijk, kleur: 'nacht' })`, `ogenrij({ n, stap, look })`; samen op blad 68 |
| 12-14 | `moersleutel`, `bout`, `stok`, `zakmes`, `mondharmonica`, `grasspriet`, `steen`, `tak`, `petje`, `vloekwolk({ zaad, dir })`, `trommelaar({ slag, met })` op `D2.HEUVELRUG(u)` (71), `trom`, `plank`, `houtenbrug({ weg })`, `verband`, `vlag({ t })` |
| 15-16 | `bloemen`, `buidel({ open })`, `papierspoor({ k, van, naar })`, `velTekst`, `koffer`, `strandhoed`, `zand`, `map`, `roldoek({ k, cirkel })`, `bajonetten({ n, t })` als `buiten` van decorI (72), `la`, `boeien({ open })`, `ramseypop({ fase, tenen, dir })`, `jaarblad({ jaar, gezicht })`, `olielamp`, `hamer`, `hamerblok`, `tijdschrift` (zonder naam) |
| 17-18 | `krijtkruis({ nr, k })`, `vanBoven({ kleur, hoed, arm, zit })` (70), `metronoom({ hoek })`, `zakhorloge({ uur, minuut, sec })`, `horlogering({ klik })`, `stolp({ inhoud })`, `proxy({ wie, hand })`, `kapstokHand({ hand, briefje })`, `boekDicht`, `boeklijst({ open })` (kader over alles, beeld x 300-1620, y 120-930), `biljetten`, `aktetas` |
| 19-20 | `benen({ soort: 'laars' / 'bloot' / 'sok' / 'schoen' / 'eenpijp' })` op y 1000, s 2.1 (73), `D2.eierdop`, `D2.couvert`, `lepel`, `zweet`, `waterkan`, `glas({ vol })`, `straal`, `bijbel`, `V.strohoed({ om: true, n })`, `stembriefje({ kleur })`, `aandelenpak`, `stembus` |
| 21-22 | `schoolbord({ links, rechts })`, `goudstaaf`, `koers({ k, uit })` als `lijst` van decorCloge, `kalenderblad`, `contract`, `strohoedStuk({ val })` op `kussen`, `rekening({ L })`, `uniformStoel`, `togaHaak`, `doos({ dicht, inhoud })`, `handenrij({ k })` |

`citaat({ regels })` is alleen voor de letterlijke citaten uit regel 98, 101, 155, 194 en 238. Voorwerpen met een lamp (`kaars`, `olielamp`, `handlantaarn`, `lucifer`, `locVoor`) hebben hun eigen gloed.

## Geluid: `spoor-muziek2.mjs`
`import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs'` en gebruik `new SpoorMix2(DUUR)` in plaats van `SpoorMix`. Alles van `SpoorMix`, `VrainMix` en `Mix` blijft werken; `m.stem(...)` en `m.schrijf(uit)` blijven als laatste. Aanroep: `(begin, [duur of aantal], sterkte)`. Luisterproef: `node producties/2026-12-31/bron/ontwerp-geluid2.mjs <uitmap>` (met namenlijst en tijden in `effecten2.txt`).

| H | Kolom Geluid | Aanroep (* = bestond al) |
|---|---|---|
| 3 | wieltjes, zachte vangst, kooltje, klik, paukenslag | `houtwieltjes`*, `vangst`, `rol`, `schakelaar`, `pauk`, `paukroffel` |
| 3 | circusorgel, sopraan, scheepsbel, orgel zakt, papier op hout | `circusorgel(t, d, v, { zak: 1 })`, `sopraan`, `scheepsbel`, `papierhout` |
| 4 | klappend papier, tikkende klok, veiling, kassabel, pen, druppel, brekende punt, deur in slot | `papierklap`, `uurwerk`*, `geroezemoes`*, `kassabel`, `veer`*, `druppel`*, `krak1`, `deurdicht` |
| 5 | pers, muntje, kaart, kastdeur, vlieg, plukkende bas, steen, krekels, uil, zucht, inktkussen | `pers`, `muntje`, `kaart`, `kastdeur`, `vlieg`, `pizz`*, `steen`*, `krekels`, `uil`*, `zucht`, `inktkussen` |
| 6 | krakend hout, stappen, stempel, vallend plankje, morse, tsjoeken, ploffend papier | `bank`*, `voetstap`*, `stempelslag`*, `plankval`, `morse`, `vonk` (overgang), `stoomtrein`* met `van: 1.2, naar: 1.4`, `boekplof`* |
| 7 | sleutels, fluitje, mist, klok, stokje, lantaarn, kleine stempel, haak, zware stappen | `sleutels`, `fluitdeuntje`, `mist`, `uurwerk`*, `stokpiep`, `lantaarnzoem`, `stempelslag(t, 0.25)`*, `haakkraak`, `zwarestap` |
| 8 | deur, kreunend hout, kopje, krijt, slok, gestommel, trap, knoop | `deurzwaai`, `kreun`, `kopjeschuif`, `kopneer`, `krijt`*, `slok`, `gestommel` (met `dof`), `trapval` (geeft de tijd van de plof terug), `knoop` |
| 9 | politiefluit, dribbelpasjes, marsje dat stilvalt, kaarten, kerkklok, vlieg, kauwen, poetsdoek, wijzer | `fluit`*, `dribbel`, `marsval`, `schudden`, `kerkklok`, `vlieg`, `kauw`*, `hap`*, `poets`, `wijzertik` |
| 10 | plakkwast, piepende wielen, lucifer, stoomstoot, wissel, hobbelen, koe, morse, stoppende treinen | `plak`, `wielpiep`, `lucifer`, `stoomstoot`, `wisselklap`, `hobbel`, `koe`, `morse`, `seinarm`, `sis` |
| 11 | bel, papier, krekels, kwaak, ijzeren kreun, sis, bladeren, tunnelwind | `stoombel`*, `papier`*, `krekels`, `kwaak`, `ijzerkreun`, `sis`, `bladeren`, `tunnelwind` |
| 12 | verre treinen, gemompel, moersleutel, mes, mondharmonica, klik | `verre(t, d, v, (q) => q.stoomtrein(0, d))`, `gemompel`, `ijzerval`, `snij`, `mondharmonica(t, v, { n: 6 })` breekt af, `schakelaar` |
| 13 | echo, hamer op ijzer, twee fluiten, slippende wielen, laarzen in het gras, bons, glas, wieldop, laars | `echo(t0, t1)`, `hamerijzer`, `stoomfluit`*, `wielslip`, `laarzen(t, d, v, { gras: true })`, `bons`, `glasbreuk`, `draaiuit(t, 5)`, `zwarestap` |
| 14 | stokken, schot, voeten, geschreeuw in echo, tak, trommels, wagon, planken, vogels, wind, vlag | `stokgevecht`, `houttegen`, `schot`, `laarzen(t, d, v, { tempo: 4, los: 8, gras: true })`, `koren`, `geroep`, `takbreuk`, `militie`, `wagonpiep`, `planken`, `vogels`, `wind`*, `vlagklap` |
| 15 | kloppen, munten, luikje, keelschraap, snelle pen, vallend papier, koffer, laarzen, klok | `klop`*, `munten`*, `luikje`, `keelschraap`, `veer`*, `geritsel`*, `koffer`, `marcheer`, `klokslag`, `kerkklok` |
| 16 | la, boeien, bladzijde, rennen, tenen, kalenders, cello, plof, scheepshoorn | `la`, `boeien`, `bladzijde`, `rennetjes`, `tenen`, `kalenderregen`, `cello`, `plof`, `scheepshoorn` |
| 17 | metronoom, stappen, sterrentonen, klik, kuch, papier, licht, knokkels | `metronoom(t0, t1)`, `voetstap`*, `sterren`, `horlogeklik`, `kuch`*, `papier`*, `schakelaar`, `knokkels` |
| 18 | boekrug, scheepsbel, water, biljetten, plons, riemen, rails, gelach achter glas, deurklink, wind | `boekrug`, `scheepsbel`, `water(t, d, v, { rad: true })`, `biljetten`, `takel`, `plons`*, `roeislag`, `rails`, `gelachdof`, `klink`, `deurdicht`, `wind`* |
| 19 | touw, boeken, eierlepels, smakken, lepels tellen, mars, blote voet, tikken | `touwpiep`*, `boekplof`*, `ontbijt`, `eierlepel`, `smak`, `lepels`, `ongelijk`, `blotevoet`, `aftellen(t0, t1)` |
| 20 | klok, stoelen, water, stempels, bijbel, stro, treintje, plof, kuch, tweede bel | `klokslag(t, 3)`, `stoelschuif`*, `inschenken`, `stempelslag(t, 0.12)`*, `boekdicht(t, 0.4)`*, `stro`, `briefjes`, `houtwieltjes`*, `plof`, `kuch`*, `handbel(t, v, 1.12)` |
| 21 | tellen, dubbele fanfare, hoest, schoenen, deur, goud, dalende toon, papier | `tellen` (tweede stem `{ hoog: 1.3 }`), `dubbelfanfare`, `kuch`*, `laarzen`, `deurdicht`, `goudrol`, `daling`, `papierhout` |
| 22 | hamer, vallend stro, rollend papier, muntzak, thema, breekt af, schoenen, haakje, lamp, doos, moderne trein, kwaak | `hamer`*, `hoedbodem`, `papierrol`, `muntzak`, `thema`*, `themabreuk(t, 6)`, `voetstap`*, `haakje`*, `lampuit`, `doosdicht`, `goederentrein(t, d, v, { top })`, `dieselhoorn`, `kwaak` |

Ruimte: `echo` en `dof` bewerken alles wat al gemengd is tussen t0 en t1, dus ook de muziek. Gebruik ze liever los: `m.apart((q) => { q.gestommel(0, 2); q.dof(0, 2); }, 12.5, 2.5)`. Harde klappen (`schot`, `bons`, `trapval`, `hamerijzer`) niet onder een stemregel zetten.
