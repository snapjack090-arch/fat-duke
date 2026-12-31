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
| `decorHboven` (24) bocht van boven | 48 | `moment` | achter, `V2.treinBoven` op `bochtXY(k)` = [x, y, hoek]; k 0 = tunnel, 1 = rechtsonder |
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
| `decorWissel` (50) | 38 | `stand` 0 recht, 1 af | achter, treinen op `wisselXY(k, 'recht' / 'af')` = [x, y, hoek, schaal]; het zijspoor stopt in het weiland bij (1515, 1000) |
| `decorKoepel` (51), `decorSterrenwacht` (52) | 64 | `open`, `t` | achter, mensen, voor. Binnen: oculair op (850, 800); de camera kan omhoog tot y -700 (naar de sterren in de spleet) |

Rechtszaal: `D.decorE({ gordijn: 'groen' / 'grijs' })` is nagekeken en goed (53-55). Peckham bij kaarslicht: `licht: 0` plus `V2.kaars` en `D2.duister`.

Licht: `spot(x0, y0, x1, y1, r)` schijnwerper (teken hem vóór de figuur, anders wordt die bleek), `duister({ x, y, r, op })` alles donker behalve een kring (scène 52, 61, 83), `lichtkegel({ x, y, lengte, dir })` koplamp met open einde, mooier dan `lamp: 1` van `locomotief` in een breed beeld.
