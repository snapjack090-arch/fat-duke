# Ontwerpgids deel 2: decors, voorwerpen en geluid voor hoofdstuk 3 tot en met 25

Hoort bij `ontwerp-gids.md` (lees die eerst: skelet, houdingen, stijl, geluidsregels). Personages staan in `ontwerp-gids-personages2.md`. Getallen tussen haken zijn bladen: `node studio/render.mjs beeld producties/2027-01-01-lang/bron/ontwerp-decors2.mjs <scratchpad> 1 28`. Elk blad is ook voorbeeldcode.

```js
import * as D from '../../../assets/westies-decors.mjs';      // A, C-straat, D, E, K
import * as D2 from '../../../assets/westies-decors2.mjs';    // al het andere
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
export const frame = (t) => kader(V2.veilig(beeld(t) + D.VIGNET + titels), D.DEFS_WEST, FORMAAT);
```

## Valkuilen (lees dit echt)
1. **Gebruik altijd `V2.veilig(...)` om het hele beeld.** De tekenmotor crasht als een groep met `opacity` of een uitsnede (ook `V.auto`, foto's, stoom, ramen met uitzicht) ver buiten beeld ligt. Dat gebeurt bij inzoomen vanaf ongeveer z 2,3. `veilig()` laat alleen weg wat helemaal buiten beeld ligt. Gecontroleerd: 37 beelden, ook uit h1 en h2, blijven op elk beeldpunt gelijk. Zonder `veilig()` crashten 15 van de 65 bladen bij extreme camera's, met `veilig()` geen enkele.
2. Geef nooit een exportobject met een veld `r` aan `g()`: dat draait de tekening. `DRAAIDEUR` heeft daarom `straal`.
3. `tint()` en `ontkleur()` veranderen alleen vaste kleuren, geen luchtverlopen (`url(...)`) en geen `D.gloed`. Kleur figuren apart mee, met dezelfde waarde.
4. Zoomen maakt lijnen dikker. Bij z boven 2,5 liever het voorwerp zelf groot tekenen, met `P.dun(svg, 0.6)`.
5. Ondertiteling staat op y 992. Houd handelingen boven y 930.
6. Teksten in beeld komen uit het script: HOLLY, MUSEUM, TICKETS, PIER 86, INTREPID, NOT GUILTY, GUILTY, INNOCENT, EXHIBIT, FULL, CLEAR IT FIRST, $227, MICKEY, COONAN, KELLY, SHANNON, BOKUN, 75, TRUCKS, POLICE, BAR, COFFEE, NEW YORK (STATE), UNITED STATES. Al het andere is met opzet streepjes. Voeg geen getallen of zinnen toe.

## Vaste maten
- **Achter een tafel** (`D2.ZIT`): figuur `houding: 'zit', zitH: 290`, op y 1010, s 0,8. Handen op tafel: y `D2.ZIT.hand` (-405). Tafelblad y 668 tot 712; spullen op y 700 tot 708. Geldt voor kamer Coonan, H, I, J, verhoor, L (lening, vakbond).
- **Staan in een kamer**: y 1000, s 0,8 tot 0,85. **Op straat**: zie per decor.
- Laagvolgorde: `achter`, mensen, `tafel` of `toog`, `dek`, voorwerpen, `lamp`, `voor`, `D.VIGNET`.

## Decors (`westies-decors2.mjs`)
| Functie | Opties | Lagen | Maten en plekken |
|---|---|---|---|
| `decorB` bar (6-9) | `licht`: warm, laat, dicht; `spiegel` svg; `krans`, `kransfoto`; `achterkamer` svg of true; `kapstok: { lok, jas, hoed }`; `krukken` | achter, toog, krukken, voor | barkeeper y 900 s 0,76 vóór toog; klant op kruk: x uit `KRUK_B`, y 950, s 0,8, zitH 370; lopen y 1000. Spiegel: oorsprong midden `SPIEGEL_B`, figuur y 560 s 0,68. Achterkamer: oorsprong midden onder, figuur s 0,56. Glas op de toog y 540 |
| `decorToog` (64) | `licht` | (geeft één svg) | close-up van het barblad: viltje s 2,4 sy 0,5, glas s 3 |
| `decorTafel` ronde tafel (10-12) | `draai` graden, `gasten: [5x false of functie]`, `lamp`, `leeg`, `leegK`, `viltje` | achter, lamp, voor | gast krijgt `{ rug, draai }` en geeft een zittende figuur terug. `plek(i)` geeft x, y, s. `draai` langzaam veranderen = camera rond de tafel |
| `decorStoep` voor de bar (13-15) | `licht`: nacht, grijs; `deur` 0..1; `neon`; `nat`; `zwaai` graden; `kleurloos` 0..1 | achter, voor | mensen y 880, s 0,5; goot y 905-946, put `PUT_S`; deur `DEUR_S` |
| `decorDak` (16) | | achter, voor | van achteren: y 1030, s 0,8; rand y 668-760 |
| `decorDakneer` recht naar beneden (17) | `hoeden: [[x, y, kleur, richting]]`, `fase` | achter, voor | kleur 0 is Spillane. Zoom z 1,6 op de hoeden |
| `decorDakrand` van onderen (18) | | achter, voor | man ertussen: y 930, s 0,6; y groter = hij zakt weg |
| `decorWijk` (19, 20) | `soort`: queens, voorstad; `lamp` 0..1; `wagen` | achter, voor | stoep y 920, s 0,42; voordeur y 840, s 0,3; paal `LAMP_W` |
| `decorKamer` familie Coonan (21) | `deur` 0..1 | achter, deurblad, tafel, lamp | vader y 890, s 0,66 vóór `deurblad`; zoon x 1260 |
| `decorPark` (22) | | achter, voor | boom `BOOM_A`, s 0,62, daarna `V2.touwom({ y: -680 })` op dezelfde plek; pad y 985, s 0,7 |
| `decorKantoor` + `draaideur({ hoek, binnen })` (23) | | achter, voor | deur op `D2.DRAAIDEUR`; stoep y 890, s 0,56; in de deur s 0,5 |
| `decorBureau` politie (24) | `deur` | achter, voor | stoep y 920, s 0,56; in de deur y 775, s 0,43, x 910 en 1010 = klem |
| `decorNu` hoek van nu (25, 26, 63) | `t`, `bloemen` | lucht, stad, achter, voor | zelfde maten als `D.decorA`: voorbijgangers y 838 s 0,33, fietsers y 990 s 0,9, dakrand `D.LIJST_A`, bruikbaar tot y -1500 |
| `paalbloemen()` (27) | x, y, s | svg | na `d.achter` van `D.decorA` voor de lege hoek; staat op x 300, y 846. Zoom z 1,8 tot 2,6 |
| `decorF` bezoekkamer (28, 29) | `stad` 0..1, `dag`, `rij` svg | achter, balie, glas | `PLEK_F.links` (gevangene, draai 0,8) en `.rechts` (draai -0,8); blad y 640-690. Scheepje s 0,6 op y 684, x 1120 rechts of 800 links. `rij`: mensen s 0,26, x -130..130 |
| `achterglas`, `glasvoor` (30) | `spiegeling` svg | svg | recht door het glas: gezicht y 1640, s 1,5 ertussen |
| `decorCel` (31, 32) | `uur` 0..24, `deur`, `namen`, `kalender` | achter, bed, deur, voor | op bed x 620, y 960, s 0,8; staand y 1000 |
| `decorSchip` (33, 34) | `t` | achter, schip, voor | 4000 breed: camera rijdt van cx 960 naar 2960, of z 0,5 voor het geheel. Mensen y 905, s 0,42 |
| `decorLoket` (35) | | achter, loket, voor | Sissy x 560, y 1120, s 1 vóór `loket`; bezoeker x 1180, y 1060, s 0,85; kaartje van `LUIK_G` naar `BAK_G` |
| `decorBewaker` (36) | `web` | achter | envelop x 960, y 640, s 0,8 |
| `decorMagazijn` (37) | `diep` 0..1 (camera achteruit), `heli` -260..260 | achter | man links x 640, y 1000, s 0,8, anders staat hij voor de helikopter |
| `decorH` lange tafel (38, 39) | `stoelen`, `licht` | achter, tafel, dek | x -900..2900; `PLEK_H`. Laat `dek` weg voor een lege tafel |
| `decorKasboek` (40, 41) | `aan` 0..1, `man`, `k` naam | achter, tafel, boek, voor | boek midden (960, 640) |
| `decorI` keuken (42-44) | `vol`, `licht`, `tas` svg | achter, tafel, dek, lamp, voor | twee mensen x 620 en 1300; kinderen `PLEK_KIND` s 0,95, de kleinste y 1130; tas op de stoel vooraan `TAS_I` |
| `decorJ` aanklagers (45) | `deur`, `licht` | achter, tafel | Sissy x 640, aanklager x 1290; deur rechts x 1760 |
| `decorVerhoor` (46) | `aan`, `zwaai` | achter, tafel, lamp | Featherstone x 960; rechercheur x 1560 |
| `decorWand` (47, 48) | `fotos`, `touw` 0..1, of `extra` + `draad: [punten, k]` | achter | `plekWand(i, n)` is het midden van foto i |
| `decorL` (49-51) | `soort`: lening, vakbond, salon; `lijst`, `pruik` | achter, tafel, lamp | salon: balieblad y 600-644, medewerkster x 680 y 1000, Featherstone x 1380 y 1010; pruik hangt in het donker op `HAAK_L` |
| `decorGang` ziekenhuis (56) | `kleurloos` | achter, bed | op bed x 960, y 980, zitH 330 |
| `decorBordspel` (57-59) | `draai`, `onschuldig`, `slag` svg | achter, bord | `bordplek(naam, draai)`: nysSchuldig, nysOnschuldig, nysNiet, usNiet, usSchuldig |

**Rechtszaal, over `D.decorD` heen** (52-55): `bankD({ namen })` geeft `rug` en `voor`, mensen ertussen op `bankplek(0..9)`; `publiekD({ rijen, t })`; `juryD({ t, knik })`; `getuigenstoelenD()`; `recordertafelD({ draai, vol })`; `leegD(d.achter + d.balie)` voor de bijna lege zaal; los slot dat opengaat: `V2.hangslot({ open })` op (1583, 658), met `slot: false` in `decorD`.

**Kaart met lampjes** (60, 62): `D2.kaartNacht(d.achter)` na `D.decorE({ huizen: 1, lampjes: D2.lampjes53(k, t) })`, dan `D.gloed(...D2.raamSissy(d, zicht), 130, 'rood')`. Zoom via `zicht` naar `[950, 400, 1.9]`.

**Kleur**: `V2.tint(svg, kleur, k)` en `V2.ontkleur(svg, k)` werken op decors en figuren.

## Voorwerpen (`westies-voorwerpen2.mjs`), bladen 0-5
Oorsprong midden onder, tenzij (m) = midden.
- Terugkerend: `bierviltje` (m), `museumkaartje({ rafel })` (m), `scheepje`, `bandrecorder({ draai, vol, aan })`, `handtas({ open, erin })`, `dossier({ open, erin })`, `mappenstapel(n)`, `mapplat`, `envelop` (m), `biljet({ vals, licht })` (m), `geldstapel(n)`, `notitieblok({ k })` (m), `formulier({ lijn })` (m), `ledenlijst({ gum })` (bovenrand), `potloodgum` (gum op 0,0), `kasboek` (m), `stempel`, `afdruk` (m), `speelkaart({ k, achter })` (m), `telmachine({ hendel })` met `papierstrook(punten, { tekst: '75' })` vanaf `SLEUF_TEL`, `sinaasappel({ rol })` (m), `boodschappentas({ om })`, `zwaailicht({ k })`, `politieauto`, `weerschijn`, `bewijsdoos`, `dozen([2, 3])`, `karretje({ n, rol })`, `draadje(punten, { k })`, `foto({ erin })` (m), `autobeeld`, `truckbord`, `bloemen`, `politietekening({ k: [hoed, haar, bril, snor] })` (m), `slagboom({ open })`, `krant` (m, `r: 180` = ondersteboven), `koffiekopje`, `koffiepot`, `koffiestraal`, `verhuisdoos`, `pruikdraai({ hoek, label })`, `poppetje({ wie, juich, mond })`.
- Per plek: `glas({ vol, soort })`, `fles(i)`, `barkruk`, `stoel({ rug })`, `klapstoel`, `rouwkrans` (m), `kapstok`, `touwom`, `bezem`, `bundel`, `antenne`, `rook(k)`, `rolhoed({ rol, plat })`, `brood`, `pan`, `bord`, `wijnglas`, `kaars`, `vork`, `mes`, `prijskaartje`, `bouwhelm`, `geldkist`, `plantje`, `typemachine`, `bureaulamp`, `kaartlade`, `naambord` (m), `spinnenweb`, `helikopter` (m), `hondje`, `fiets`, `scheurblok({ los })`, `krijtnaam` (m), `schrijfbrief({ k })` (m), `hangslot` (m).
- Portret in een foto: `V2.foto({ kruis: true, erin: g(fig({ benen: false }), { y: H * 0.42 - 170, s: 0.42 }) })`, H = hoogte van de figuur.

## Per scène
| Scène | Decor | Voorwerpen en aanwijzing |
|---|---|---|
| 6 | `decorB` warm, `achterkamer` met stoel, man en `touwom` (8) | `geldstapel`; de man is ongedeerd en kijkt verveeld of beleefd terug |
| 7 | `decorKamer` | deur 1 naar 0; arm in doek hoort bij de figuur; inzoomen op de vuist |
| 8 | `decorDak`, daarna `decorDakneer` | `bundel` blijft in het zeil: nooit uitpakken; `antenne` om over te struikelen |
| 9 | `decorDakneer` met `rook`, `D.decorC` nacht voor Spillane, `decorDakrand` | geen flitsen. Coonan zakt weg door y te vergroten |
| 10 | `decorCel` | `uur` loopt door, `scheurblok({ los })` herhalen, bouw van Coonan wordt breder, deur open |
| 11 | `decorI({ vol: true })` (42) | brood staat op x 850, te ver voor de kleinste. Geef de kinderen één familiehuid en haarkleuren, zoals op het blad |
| 12 | `decorMagazijn` | `diep` 0 naar 1, `heli` van -260 naar 260 |
| 13 | `decorStoep` nacht, `deur` zwaait, `kleurloos` 0 naar 1, dan `decorGang` | muziek valt weg. Het beeld blijft op de deur |
| 14 | `decorB` | losse `barkruk`, `glas` x 2; zoom op de arm. Teller op 1 kan in een korte snede naar `D.decorD` |
| 15 | `decorKasboek` | `aan` 1, 0, 1 en `man` daarna false |
| 16 | `decorWijk` queens | Spillane loopt uit beeld; `lamp` flakkert; `rolhoed` s 0,35, pas na de regel |
| 17 | `D.decorD({ teller: 2, deur })` | |
| 18, 19 | `decorH` | `prijskaartje` aan de mouw van Coonan; `stempel` schuift van x 120 naar 1700 |
| 20 | `decorL` lening | `geldkist`, `geldstapel`, `biljet` tellen |
| 21 | `decorPark` | `hondje`, oude dame `P.buurt(4)` |
| 22 | `decorL` vakbond | `potloodgum` boven `ledenlijst({ gum })` op `LIJST_L` |
| 23 | `decorSchip` | camera rijdt; kinderen `P.kind` |
| 24 | `decorLoket` | `museumkaartje`, `rafel` loopt per ronde op |
| 25 | `decorBewaker` | `envelop` |
| 26 | `D.decorD`, tellerVorig 2, teller 3, met `getuigenstoelenD` | |
| 27, 28 | `decorL` salon | `biljet({ vals: 1, licht: true })`, `notitieblok({ k })`; `formulier({ lijn })` met `P.losseArm({ wie: 'featherstone' })`; pas in 28 `pruik: V.pruik()` |
| 29, 30 | `decorStoep` grijs | 30: `boodschappentas`, `sinaasappel` rollend in de goot, `nat: true`, `zwaai: t * 400` |
| 31 | `decorB` laat met `krans`, dan `decorToog` | `bierviltje`, `glas` |
| 32, 34, 42 | `decorF`, steeds hetzelfde kader | 32 met `rij`; 34 `scheepje` aan Kelly's kant; 42 Featherstone links, Hogan rechts |
| 33 | `decorI` | `scheepje` heen en terug over tafel |
| 35, 71 | `decorTafel` | 35 `draai` loopt tot de lege stoel voor staat; 71 gasten één voor één false, `lamp` naar 0, `leegK` 1 |
| 36, 70 | `D.decorK` | 70: flikkerende `lampen`, laat het onzeker |
| 37 | `D.decorA`, klok `D.KLOK_A` | secondewijzer stopt; niets van de daad |
| 38 | `D.decorA({ licht: 'grijs' })` + `paalbloemen()` | |
| 39 | `D.decorA` wazig achter | `politietekening` groot, delen verschijnen om de beurt |
| 40 | `decorWand({ extra, draad })` (48) | |
| 41 | `decorVerhoor` | `mappenstapel(1..3)`, s 0,72 tot borst, s 0,95 tot zijn kin |
| 43, 44 | `decorB` laat | 43 `kapstok({ lok: 1, jas: 0 naar 110 })`; 44 `spiegel` met pruik |
| 45 | `D.decorD({ teller: 3, slot: true })` | |
| 46, 47 | `decorCel({ uur: 21, namen })` | `speelkaart({ k: 0 naar 1, achter })` |
| 48 | `decorJ` | `bandrecorder` naar `handtas({ open: 1, erin })` naast `museumkaartje({ rafel: 1 })` |
| 49, 50 | `decorI({ tas })` | `koffiepot`, `koffiekopje({ vol })`, close-up `bandrecorder({ draai: t * 90 })` |
| 51 | `decorH` | `foto` met man en `bouwhelm` |
| 52 | `decorKantoor` | `krant` met `r: 180`; `draaideur` draait uit en staat stil |
| 53 | kaart met lampjes | |
| 54, 55 | `leegD(D.decorD)` | 55 `hangslot({ open })` |
| 56 | `decorJ({ deur: true })` | `dossier({ open })`, `typemachine`, `papierstrook` de deur uit |
| 57 | `decorWand` | `touw` 0 naar 1 terwijl je uitzoomt |
| 58 | `D.decorD` + `bankD({ namen: { 3: 'KELLY', 7: 'SHANNON' } })`, `publiekD` | `karretje`, `dozen` voor de rechter |
| 59 | `D.decorD` close-ups | |
| 60 | `D.decorD` | schets uit h15: `V2.ontkleur` van een klein bartafereel, met vraagteken |
| 61 | `D.decorD` spot + `recordertafelD`, `juryD` | schaduw met `D.schaduwOp(P.bokunVermomd())` |
| 62 | `D.decorD`, `deur` open en dicht | één zwarte schim, niemand herkenbaar |
| 63 | `D.decorD` | `telmachine`, `papierstrook` met 75 |
| 64 | `decorBureau` | |
| 65 | `decorB` dicht | `bezem`, `bierviltje` op de vloer y 1000, sy 0,4 (zoom in, anders valt het achter de ondertiteling) |
| 66-68 | `decorBordspel` | 67: `draai` 0 naar 90 terwijl Kelly stilstaat op `bordplek('nysNiet', 0)`: dan staat hij precies op US GUILTY. 68: `slag` met `slagboom` op { x: -83, y: 150, r: 90, s: 0.8 } (59) |
| 69 | `D.decorK` zonder pruik en `pruikdraai({ hoek, label })` (61) | labeltje is leeg |
| 72 | `decorF({ stad: 0 naar 1 })`, zoom op `RAAM_F` | `schrijfbrief` |
| 73 | `decorWijk` voorstad | `verhuisdoos` |
| 74 | `decorNu`, dan omhoog naar dezelfde lucht als h1 | `fiets`, `D.duivenrij`, `V.duif({ vlieg })` |

## Geluid
Alle 25 hoofdstukken hebben een stemming en elke scène met een effect in het script heeft er één. Eén aanpassing: de duiven van scène 74 duurden 2,2 s en pasten in geen enkele stilte; die zijn nu 1,7 s. Regels en controles zijn niet veranderd. De tijden hieronder zijn met `WestiesMix` getest (met stem en muziek, zonder fout). Pas het beeld op het moment aan, niet andersom.

| Scène | Effect | Moment (s in het hoofdstuk) | Past ook |
|---|---|---|---|
| 6 | geroezemoes | 0,15 | 17,0-17,6 |
| 7 | deur zacht dicht | 17,40 | 33,8-34,7 |
| 9 | rateling ver weg, daarna stilte tot regel 39 | 10,85 | 29,1-29,9 |
| 10 | celdeur | 39,50 | 29,10 |
| 12 | verre helikopter | 11,00 | 24,4-24,7 |
| 14 | kruk schuift | 43,50 | 39,7-41,0 |
| 15 | lampklik (uit) | 11,85 | 15,2 |
| 17 | hamerklop | 33,90 | 28,3-29,6 |
| 18 | bestek | 0,70 | 5,70 |
| 21 | hondje | 20,50 | 17,2-17,5 |
| 22 | potloodgum | 46,60 | 24,3-25,3 |
| 24 | kassabel | 19,70 | 30,2-31,0 |
| 26 | hamerklop | 14,10 | 23,3-24,6 |
| 27 | potlood | 38,80 | 23,3-24,4 |
| 31 | glas op hout | 27,60 | 45,5-46,9 |
| 33 | hout op hout (bij het terugschuiven) | 25,43 | 18,7-19,9 |
| 39 | potlood | 0,70 | 10,0-11,0 |
| 41 | map op tafel: één klap, bij de derde map | 23,55 | 20,6-20,7 |
| 43 | glas neergezet | 22,35 | 24,0-24,2 |
| 45 | hamerklop, na "guilty" | 12,05 | 14,6-16,0 |
| 47 | kaart | 38,20 | 36,4 |
| 48 | klik recorder | 13,60 | 12,1-12,2 |
| 49 | ruis van de band | 26,40 | 13,4-13,8 |
| 50 | ruis van de band | 43,10 | 43,0-43,4 |
| 52 | draaideur | 14,50 | 29,2-29,7 |
| 54 | drie voetstappen | 0,08 | 11,9-12,3 |
| 55 | slot klikt open | 19,20 | 16,1 |
| 56 | typemachine | 27,80 | 45,1-45,9 |
| 58 | karretje | 19,80 | 35,5-36,2 |
| 61 | ruis van de band | 16,10 | 31,7-32,0 |
| 62 | deur valt dicht | 37,80 | 31,7-32,5 |
| 63 | telmachine | 0,35 | 16,2-17,0 |
| 65 | bezem | 32,80 | 39,1-40,1 |
| 66 | poppetjes | 8,22 | 4,53 |
| 68 | slagboom | 27,60 | 51,6-52,4 |
| 74 | vleugels, kort | 44,78 | 44,74-44,84 |

Geen effect: 8, 11, 13, 16, 19, 20, 23, 25, 28-30, 32, 34-38, 40, 42, 44, 46, 51, 53, 57, 59, 60, 64, 67, 69-73.
Muziek helemaal weg met `stiltes` in `m.muziek()`: scène 13 `[24.4, 41.4]`, scène 37 `[27.4, 34.4]`, scène 59 `[35.5, 61.2]`; laat hem ook vallen rond de bandruis (49, 50, 61) en na de rateling (9) en de klap van 45. Hoofdstuk 13 heeft geen melodie.

## Zwak of nog te doen in het hoofdstuk zelf
- Rijdende fietser: `fiets` heeft geen berijder. `P.…({ houding: 'zijzit' })` op het zadel is niet getest.
- `decorDakneer` is erg plat; kort gebruiken en inzoomen.
- `bundel` heeft de vorm van wat erin zit. Laat hem dicht en richt hem nooit op iemand.
- `draaideur` maakt wie erin staat bleek; dat is het glas.
- Geluid is gemeten, niet met het oor beluisterd.
