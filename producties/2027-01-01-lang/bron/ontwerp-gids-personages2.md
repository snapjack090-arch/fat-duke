# Ontwerpgids personages deel 2 (hoofdstuk 3 tot en met 25)

Hoort bij `ontwerp-gids.md` (techniek, houding P, titels, geluid). Hier staat alleen wat nieuw is. Bladen: `ontwerp-personages2.mjs`, elk heel getal t is een blad (0-31), nummers tussen haken.
`node studio/render.mjs beeld producties/2027-01-01-lang/bron/ontwerp-personages2.mjs <scratchpad> 1 14`

```js
import * as P from '../../../assets/westies-personages.mjs';   // hoofdrollen, figuur(), maat(), kauwen(), omkijken()
import * as Q from '../../../assets/westies-personages2.mjs';  // varianten, bijrollen, H (houdingen), schimmen, poppetjes, nahoofden
```
Alles staat rond (0,0) tussen de voeten, omhoog is negatief. Hoogte = tot de kruin, in figuureenheden; hoed of groot kapsel komt er 10 tot 40 bovenop.

## Hoofdrollen (0, silhouetten 1, gezichten 2)
| functie | hoogte | herkenbaar aan | let op |
|---|---|---|---|
| `P.coonan` | 915 | kort en breed, borstelkop, geknakte neus | `mond` staat standaard op 0,9: hij lacht alleen met zijn mond. Koude blik: `kop: { mond: 0 }` |
| `P.sissy` | 1005 | krullen, ruitoorbellen, grote ogen | `vastR: Q.tas()` en `handR: 'greep'` |
| `P.kelly` | 1130 | de langste, haar achterover tot in de nek, half dichte ogen | kauwen: `kop: { ...P.kauwen(t) }`, in elk shot |
| `P.edna` | 1035 | kaarsrecht, knot, regenjas | knot steekt 40 boven de kruin uit |
| `P.spillane` | 1100 | grijze slapen, driedelig pak, pochet | ook al in h2 te zien |
| `P.hogan` | 840 | klein, mouwen te lang | omkijken: `P.hogan({ ...P.omkijken(t) })` |
| `P.knapp` | 855 | bult, halve bril, toga | leunt zelf al 3 graden; `leun`, `kx`, `ky` tellen daarbij op |
| `P.featherstone`, `P.bokun`, `P.shannon` | 1030, 1030, 1095 | ongewijzigd | |

## Varianten
| functie | waar | opties |
|---|---|---|
| `Q.coonanJong`, `Q.coonanDak` (3) | h3, h4 (dak: jack) | 865 hoog |
| `Q.coonanCel({ breed: 0..1 })` (3) | h4 sc. 10 (breed 0 naar 1), h12 (1) | gevangenishemd |
| `Q.coonanPak({ kaartje, kaartR })` (3, 14) | h7 met prijskaartje; rechtszaal h6, h10, h20-h22: `{ kaartje: false, jas: 'zwart', broek: 'zwart' }` | |
| `Q.coonanOud` (3) | h25 | 905 hoog |
| `Q.featherstoneKind` (4, 13) | h5 sc. 11 | 690 hoog |
| `Q.featherstoneJong` (4) | h5 sc. 12, magazijn | geen tatoeage |
| `Q.featherstoneZiek` (4) | h5 sc. 13 | rustig, geen grap |
| `Q.featherstonePak` (4, 14) | h6, h7, h10, h16 sc. 45 | te ruim pak |
| `Q.featherstoneVerhoor`, `Q.featherstoneCel` (4, 16) | h14, h19 sc. 56; h15, h16 | tatoeage zichtbaar |
| `Q.featherstoneGetuige({ mouwK: 0..1 })` (5) | h19 sc. 55, h20, h21 | mouw rolt omlaag; laat `l` stil (`[60, -560]`) en schuif `r` mee van `[20, -600]` naar `[-30, -560]` |
| `Q.featherstoneNieuw`, `Q.sissyNieuw` (26) | h25 sc. 73 | altijd van achteren |
| `Q.sissyLoket` (12) | h9 | vest |
| `Q.bokunPak`, `Q.ednaPak` (24) | h20-h22 | |
| `Q.kellyJas`, `Q.shannonJas` (23) | h22 sc. 64 | kraag op, bedekt de kaak |

Gewone `P.featherstone({ mouwop: true })` blijft goed voor h5 sc. 14 en h10. De tatoeage zit op de arm links in beeld en is niet te zien bij `houding: 'loop'`.

## Bijrollen
| functie | waar |
|---|---|
| `Q.coonanVader({ doek })` 990 (8) | h3: gedeukte hoed, arm in doek. De linkerarm ligt vast zolang `doek` aan is |
| `Q.gijzelaar` zit, `zitH` 250 (8) | h3: teken de stoel eerst |
| `Q.sixties(0..3)`, `Q.barman` (23) | h3 (bar), h4 (mannen met hoeden) |
| `Q.gezin(0..7)` kinderen groot naar klein, `8` moeder, `9` vader (13) | h5 |
| `Q.geldschieter` | h6, alleen als `Q.schim()` |
| `Q.castellano({ servet })` 1025 (7, 14) | h7 |
| `Q.klant(0..3)` (9) | h8 rij |
| `Q.klantBoom` en `Q.touwAanBoom({ b })` (10) | h8 sc. 21: boom, man, touw. `b` is de halve breedte van het touw |
| `Q.dametje({ HX, hond, hondP })` 740, `Q.hondje({ loop, fase, blaf, kijk, staart })` (10) | h8 sc. 21 |
| `Q.vakbondsbaas` 945, `Q.mcelroy` 1095 (7) | h8 sc. 22, h20, h22 |
| `Q.bezoeker(0..5)`, `Q.leerling(0..5)` (11, 12) | h9; leerling met `rug: true` heeft een rugzak |
| `Q.baliemedewerkster` (31) | h10 sc. 27 |
| `Q.johnBokun`, `Q.agentBurger({ tas })`, `Q.boodschappentas()` (8) | h11; `tas: false` zodra hij valt, teken de tas dan los |
| `Q.holly` 1045 (8) | h11, h13. **Kan alleen van achteren.** Nooit een grap, nooit een schrik- of valhouding |
| `Q.rechercheur`, `Q.rechercheurBuiten`, `Q.tekenaar` (7, 22) | h14; tekenaar over de schouder: `rug: true, benen: false`, s 1,6 |
| `P.getuige(0..1)` met `H.hoed`, `H.bril`, `H.snor` (22) | h14 sc. 39 |
| `Q.aanklager` 1045 (6) | h16, h17, h19: steeds dezelfde man |
| `Q.schlesinger` 1100 (6) | h19 |
| `Q.stenograaf` (23) | h19 sc. 56, met `H.typ(t, y)` |
| `Q.federaal(0..2)` (6) | h20 sc. 57 |
| `Q.advocaat`, `Q.arts`, `Q.zaalwacht`, `Q.verdachte(0..3)` (6, 24) | h20. De acht op de bank: Coonan, Edna, Bokun, McElroy en `verdachte` 0-3 |
| `Q.gambinoman` (7) | h18 |
| `Q.veger({ slag: -1..1 })` (23) | h22 sc. 65, bezem zit erbij |
| `Q.nu(0..3)`, `Q.fietser(i, { fase })` (26) | h25 sc. 74 |

`klant`, `gezin`, `bezoeker`, `leerling`, `sixties`, `federaal`, `verdachte`, `nu`: eerst het nummer, dan P. Kleren wisselen mag: `Q.klant(1, { jas: 'roest' })`.

## Houdingen: `Q.H`
Ze geven een stuk P terug, op maat van het personage. Geef dezelfde zithouding mee die je ook tekent:
`const Z = { houding: 'zit', zitH: 260, draai: 0.4 }; w({ ...Z, ...H.tafel(w, Z, y) })`.
- `H.tafel(wie, Z, y, b)`: onderarmen op het blad. `y = (bladY - Y) / s`, `b` halve afstand tussen de handen (46 smal, 70-90 breed).
- `H.bel(wie, Z, zij)`: telefoonhoorn aan het oor; `zij` 1 rechts, -1 links in beeld. Andere hand zelf plaatsen.
- `H.hoed(wie, P, k)`, `H.snor(wie, P, k)`, `H.bril(wie, P)`: gebaren van Bokun (h17) en de getuigen (h14).
- `H.fluister(wie, P, zij)` (Hogan, h15), `H.hoest(wie, P)` (Bokun, h15), `H.proost(wie, P, k, glasSvg)` (h11), `H.over(wie, P)`, `H.kinhand(wie, P)`, `H.typ(t, y)`, `H.schrijf(x, y, t)`.
- Nieuwe houding nodig: `P.maat(wie, P)` geeft `heup, kin, x, oog, neus, mond, kruin, oorX, schouder, schouderX, bereik`.

**Aan tafel** (14, 18): drie lagen. Eerst alle lijven met `benen: false`, dan de tafel, dan dezelfde figuren nog eens met `deel: 'voor'` en `rand: (bladY - 90 - Y) / s` (alleen de armen). Bij één figuur kan `P.aanTafel()`. Zet `servet` uit in de derde laag.
**Achter glas** (15, 16): `houding: 'zijzit', zitH: 250, richting: 1, draai: 0.7` links en `richting: -1, draai: -0.7` rechts, met `H.bel(..., -1)` en `H.bel(..., 1)`. Leg de richel over de handen (figuur-y -330). Hetzelfde kader in h12, h15 en h25.

## Schimmen en jury
- `Q.schim(svg, { kleur, rand })`: donker silhouet met lichtrand linksboven (h6, h11, h13).
- `Q.dovend(svg, uit, { kleur, rand, donker })` (19): h24 sc. 71, `uit` 0 naar 1; geef `donker` de kleur van de achtergrond.
- `Q.jury({ knik: (i) => 0..1, look, t, kleur, kleur2, rand, bank, kleuren })` (20, 21): twaalf leden, ongeveer 1580 x 760, (0,0) midden onder aan de bank.

## Papieren poppetjes (25)
`Q.poppetje('kelly' | 'bokun' | 'featherstone' | 'shannon', { pose: 'sta' | 'juich' | 'sip' | 'wijs', naam, r, plat })`, ongeveer 360 hoog op s 1. Op het voetje staat KELLY, BOKUN, MICKEY of SHANNON. Omvallen: `plat` 0 naar 1. Voor h23.

## Nahoofden (27-30)
`Q.nahoofd(wie, {...})`: (0,0) is de onderkant van de kin, ogen op y -353, kruin ongeveer -770, schouders tot y 360. Vol beeld: `{ x, y: 790, s: 0.84 }`.
- `wie`: coonan, coonanCel, featherstone, featherstoneCel, featherstonePak, featherstoneGetuige, sissy, bokun, kelly, castellano.
- Gezicht: `look, lookY, blink, wide, lid, knijp, brow, liftL, liftR, mond, open, kauw, draai, kr, ky`. Schrik: `{ wide: 1, lid: 0, brow: -0.9, open: 0.4 }`.
- Vermomming: `pruik, pruikR, bril: 0..1, snorK: 0..1, hoed, wijnvlek: 0..1`, en `duister: 0..1`.
- Spiegel in h13 en h15: gebruik `P.bokunGroot` (spiegelbeeld, wijnvlek rechts). `nahoofd('bokun')` is de man zelf, wijnvlek links.
- h24 sc. 70: wissel in de spiegel tussen `nahoofd('bokun', V)` en `nahoofd('featherstone', V)` met dezelfde vermomming (29), kort en flikkerend. Het mag geen bewijs lijken.

## Wat gebruikt welk hoofdstuk
| h | personages |
|---|---|
| 3 | spillane, sixties, barman, gijzelaar; coonanVader, coonanJong |
| 4 | coonanDak, spillane, sixties; coonanCel |
| 5 | gezin, featherstoneKind; featherstoneJong; featherstoneZiek; coonan, featherstone (mouwop) |
| 6 | schim(geldschieter), coonan; spillane (rug); featherstonePak |
| 7 | castellano, coonanPak, featherstonePak; nahoofden castellano, coonan, featherstonePak |
| 8 | kelly, shannon, klant; klantBoom, dametje; coonan, mcelroy, vakbondsbaas |
| 9 | bezoeker, leerling; sissyLoket; lege stoel |
| 10 | coonanPak, featherstonePak; featherstone (mouwop), baliemedewerkster |
| 11 | schim(johnBokun), schim(holly); agentBurger; coonan, kelly, bokun; nahoofd bokun |
| 12 | coonanCel, edna, buurt (wachtrij); featherstone, sissy, edna; kelly |
| 13 | schim van coonan, kelly, shannon, bokun; bokunGroot; shannon, bokunVermomd, holly |
| 14 | getuige, tekenaar, rechercheur(Buiten); featherstoneVerhoor |
| 15 | featherstoneCel, hogan, bokun; bokunGroot met pruik |
| 16 | featherstonePak, jury, schlesinger, aanklager; featherstoneCel |
| 17 | sissy met tas, aanklager; bokun; nahoofden sissy en bokun |
| 18 | coonan, kelly, gambinoman; kelly |
| 19 | aanklager, schlesinger; featherstoneGetuige; featherstoneVerhoor, sissy, stenograaf |
| 20 | federaal; knapp, coonanPak, ednaPak, bokunPak, mcelroy, verdachte, zaalwacht; featherstoneGetuige, advocaat, arts; nahoofden |
| 21 | hogan, bokunPak; jury; coonanPak, ednaPak |
| 22 | knapp, coonanPak; kellyJas, shannonJas; veger |
| 23 | poppetje |
| 24 | spiegel: nahoofd of bokunGroot; dovend(coonan, kelly, shannon, bokun) |
| 25 | coonanOud; featherstoneNieuw, sissyNieuw; nu, fietser |

## Nieuwe opties van `P.figuur`
- `bouw`: ook bokser, bokserjong, slungel, dame, slobber, krom, oud, tiener, oma, of een object `{ ...P.BOUW.smal, SW: 120 }`.
- `dracht`: ook hemd (`das`, `bretels`), vest, singlet. `pand` (lengte van een colbert, 0.14-0.3), `mouwlang`.
- `kapsel`: ook borstel, kuif, glad, slapen, knot, rol, scheiding, vol, sliert, afro, steil. `hoed`: ook deuk, dame, leger, fiets, muts.
- Gezicht: `wimpers`, `neusknik`, `kauw`; `lid`, `liftL`, `liftR`, `knijp` mogen ook in de basis.

## Valkuilen
- Handen vlak voor het lijf geven wijde ellebogen. Houd ze lager of verder weg, of gebruik `H.tafel` of `H.over`.
- Kinderen lopen met weinig armruimte: geef bij `loop` zelf `l` en `r` mee als de handen elkaar raken.
- `kraagOp` en het touw volgen `leun` niet goed. Laat die figuren rechtop.
- `vastL` en `vastR` overschrijven het prijskaartje en de boodschappentas. De hoorn van `H.bel` is ook zo'n voorwerp.
- De blik staat standaard streng. Vriendelijk of bang moet je zelf zetten met `brow`, `mond` en `lid`.
- `rug: true` op een pak of regenjas toont geen kraag of ceintuur; genoeg voor korte shots.
- Elke wijziging in `assets/` laat `lang.mjs` alle hoofdstukken opnieuw renderen. Wat één keer voorkomt, hoort in `hN.mjs`.
- Geen wapens in actie, geen bloed, geen verwondingen, geen tekst die echte mensen iets laat zeggen.
