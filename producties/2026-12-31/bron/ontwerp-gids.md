# Ontwerpgids spoorwegoorlog 1869 (lees dit helemaal)

Alles voor hoofdstuk 1 t/m 22. Voorbeeldcode met werkende houdingen staat in `ontwerp.mjs` (elk heel getal t is een blad, nummers hieronder tussen haken). Bij twijfel over een export: lees de broncode in `assets/spoor-*.mjs`.

## Werkwijze per hoofdstuk N
1. Lees `.claude/agents/animator.md`, `CLAUDE.md`, `../voortgang.md`, `../script-video.md` (jouw hoofdstuk en "Aanwijzingen voor de animator"), dit bestand en jouw hoofdstuk in `tijdplan.json`.
2. Maak `bron/hN.mjs` en `bron/geluid-hN.mjs`, tijd vanaf 0. `DUUR` en `STEM` komen ongewijzigd uit `tijdplan.json`. Verander het tijdplan, de stem en `regels.json` niet.
3. Eerst losse beelden, minstens elke 2 s: `node studio/render.mjs beeld producties/2026-12-31/bron/hN.mjs <scratchpad>/hN 0.5 t1 t2 ...`. Bekijk ze en verbeter.
4. Daarna `CRF=24 node studio/lang.mjs producties/2026-12-31 4 --alleen N` (in de achtergrond). Het resultaat staat in `delen/hN.mp4`. Er mag geen "LET OP" in de uitvoer staan.
5. Controleer beeld (elke 2 s), ffprobe (1920x1080, 24 fps, geluid) en stemmarge (minstens 10 dB).

Let op: `lang.mjs` rendert ALLE hoofdstukken opnieuw als er iets in `assets/` wijzigt. Zet wat maar in één hoofdstuk voorkomt daarom in `hN.mjs`. Nieuwe gedeelde ontwerpen (Barnard, Shearman, decor C, G, H) komen in een nieuw bestand `assets/spoor-bedrijf2.mjs` enzovoort, en liefst in één keer per bedrijf.

## Skelet
```js
import fs from 'node:fs';
import { g, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/spoor-personages.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as T from '../../../assets/spoor-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[0]; // N - 1
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels;
function scene(t) {
  const d = D.decorA({ plankjes: [{ tekst: 'RAMSEY' }] });
  const x = sl(t, [[1, 1500], [2, 1270]]);
  return T.camera(d.achter + g(P.ramsey({ kop: { blink: T.knippert(t, 1), trek: sl(t, [[3, 0], [3.2, 1, 'snel']]) }, adem: Math.sin(t * 2) }), { x, y: 985, s: 0.76 }), { z: sl(t, [[0, 1], [4, 1.15]]), cx: 1100, cy: 420 });
}
export const frame = (t) => kader(scene(t) + D.VIGNET + T.hoofdstuktitel(t, 1, H.titel) + T.ondertitel(t, H.regels), D.DEFS_SPOOR, FORMAAT);
```
`D.DEFS_SPOOR` is verplicht (bevat ook `#vignet`); gebruik geen andere DEFS erbij. Laagvolgorde: `d.achter`, personages, meubel, voorwerpen, `d.voor`, `D.VIGNET`, titels, ondertitel. `g(svg, {x, y, s, sx, sy, r, op})`. Elk figuur staat rond zijn eigen (0,0) tussen de voeten; omhoog is negatief. Omrekenen van beeld naar figuur: `[(X - x) / s, (Y - y) / s]`.

## Personages: `spoor-personages.mjs`
| functie | extra opties | hoogte | heup H | silhouet |
|---|---|---|---|---|
| `ramsey(P)` | `rol: true` (rol papier onder linkerarm, dan is `l` al bezet; `rolR` kantelt hem); kop: `trek` 0..1 (die ene wenkbrauw), `grijs` 0..1 (VETO's), `bril` | 1170 | 520 | lange pilaar |
| `fisk(P)` | `steek` (admiraalshoed), `handschoenen: false`; kop: `blij` 0..1 (snor en ogen), `mond` | 850 (steek 910), breed 520 | 226 | ton met epauletten |
| `gould(P)` | | 830 | 320 | klein, baard als een schep |
| `valkenburg(P)` | `pet: false` | 1040 | 410 | blok met schoppen van handen |
| `secretaris(P)` | alles van bijrol | 1030 | 450 | smal, krulsnor |
| `dorpeling(i, P)` | i 0..5: boer, vrouw met kap, dikke koopman, heer met hoge hoed, vrouw in petrol, spoorman | 990 | | |
| `kind(P)` | | 710 | 250 | |
| `ramseyman(i, P)` / `erieman(i, P)` | pet en groene halsdoek / blootshoofds en rode halsdoek; i varieert vanzelf | 990-1010 | | |
| `bijrol({...})` | zie onder | | | |

Basisfiguur voor alle andere bijrollen: `bijrol({ bouw: 'gewoon'|'smal'|'breed'|'dik'|'klein', dracht: 'jas'|'hemd'|'jurk', jas, vest, broek: 'grijs'|'bruin'|'blauw'|'zwart'|'paars'|'oker'|'roest'|'linnen'|'petrol', hoed: 'bol'|'hoog'|'stro'|'pet'|'slap'|'kap'|'scheiding'|'haar'|'kaal', hoedkleur: [kleur, schaduw, band], snor: false|'borstel'|'hang'|'krul'|'streep'|'bak'|'baard', haar: 'bruin'|'zwart'|'grijs'|'rood'|'blond', huid: 'licht'|'midden'|'donker'|'rood', bril, sproeten, schort, sjaal: 'groen'|'rood', kin: 26..54, ...P })`.
Voorstel jonge advocaat: `{ bouw: 'smal', hoed: 'stro', sproeten: true, snor: false, haar: 'rood', huid: 'licht', jas: 'oker', kin: 30 }`. De hoed is dezelfde als `V.strohoed()`. Nepagent: `{ bouw: 'klein', hoed: 'pet', snor: 'hang', jas: 'blauw', sjaal: '' }`.

**Houding P** (voor elk figuur gelijk)
- `l`, `r`: [x, y] van de greep van linker- en rechterhand in beeld, in figuureenheden. Weglaten = hangen, zwaaien bij lopen, of op de knieën. Te ver weg = arm strekt, blijft altijd vast. `handL/R`: `rust, greep, wijs, open, schrijf, plat`. `vastL/R`: svg in de hand (draait niet mee). `hrL/R` hand draaien, `buigL/R` -1..1 (elleboog; laat weg als het goed staat), `duimL/R`.
- `draai` -1..1 (lichaam en gezicht), `leun` graden, `kr` hoofd kantelen, `kx`, `ky` hoofd schuiven, `adem` (gebruik `Math.sin(t * 2)`), `tussen` (svg tussen lijf en armen), `armAchterL/R`, `voorL/R`.
- `houding`: `sta`; `loop` met `fase` (één cyclus per 1) en `draai: ±0.8`; `zit` (van voren, `zitH`); `zijzit` (van opzij op een stoel, `draai: ±0.8`, `zitH: 270`).
- Lopen zonder glijden: `x = x0 + 380 * (H / 430) * s * fase` (naar links min).
- `kop`: `look` -1..1, `lookY` 0..1, `blink`, `wide`, `knijp`, `lid`, `brow` (-1 bezorgd, 1 frons), `liftL/R`, `mond` -1..1, `open` 0..1. Geen lipbeweging: de verteller praat, niet de figuren.
- Nooit `sx: -1` op een figuur met licht of tekst; gebruik `draai`.

**Armbereik** (schouder tot greep): Ramsey 335, Fisk 320, Gould 243, Van Valkenburg 323, bijrol gewoon 302. Schouderhoogte: Ramsey -848, Fisk -552, Gould -544, Valkenburg -736, bijrol -727.

**Werkende houdingen**
- Ramsey hangt plankje op (blad 15): `{ rol: false, draai: -0.4, l: [-342, -935], handL: 'greep', kop: { look: -0.8 } }` op `{x: 1270, y: 985, s: 0.76}`; hand op de haak (1010, 265).
- Ramsey aan het bureau links (18): `{ rol: false, houding: 'zijzit', draai: 0.8, zitH: 270, l: [190, -480], r: [230, -490] }` op `{x: 520, y: 1010, s: 0.8}`. Rechts, wijzend (36): `draai: -0.8, l: [-215, -520], handL: 'wijs', r: [-60, -440], handR: 'plat'` op x 1400. Volgorde: achter, `stoel` met dezelfde x, y, s, figuur, `bureau`.
- Fisk salueert (3): `{ steek: true, r: [120, -760], handR: 'plat', hrR: -20 }`. Armen wijd: `{ l: [-300, -640], r: [300, -640], handL: 'open', handR: 'open' }`.
- Van Valkenburg armen over elkaar (4): `{ l: [70, -560], r: [-70, -590] }`.
- Achter de tafel met handen op het blad (16): `P.aanTafel(P.valkenburg, { l: [-150, -540], r: [150, -540], handL: 'plat', handR: 'plat' }, { x: 960, y: 1340, s: 1 }, d.meubel, 774)`. Voorwerpen die achter de handen op tafel staan horen in de meubel-svg.
- Secretaris trekt aan het touw (20, 32): `P.aanTafel(P.secretaris, { l: [-26, -500], r: [30, -560], handL: 'greep', handR: 'greep', kr: 8, kop: { lookY: 1 } }, { x: 760, y: 530, s: 0.6 }, d.raam, 250)`. Trekken: laat l en r om en om 60 eenheden omhoog en omlaag gaan.
- Secretaris blaast stof (33): `{ draai: 0.6, l: [40, -610], r: [215, -600], handL: 'greep', handR: 'greep', kop: { lookY: 1, open: 0.5 }, tussen: boek op [128, -590] }`; `V.stofwolk(k)` rechts naast zijn mond.
- Zwaaien met een aandeel (6): `{ r: [170, -900], handR: 'greep', vastR: V.aandeel() }`.
- Ramsey knipt het lint (37): `{ rol: false, draai: -0.5, l: [-262, -555], r: [60, -560] }` op `{x: 1560, y: 1050, s: 0.72}`, `V.schaar({open})` op (1285, 654) met `sx: -1, s: 0.9`, lint op y 640.

**Menigte op de rug (hoofdstuk 1)**: `menigte({ t, n, x0, stap, y, s, zaad, wijs: { 3: 1 }, extra: { 2: { hoed: 'hoog' } }, rand })`. y is de onderkant. Eén figuur: `rug({ i, hoed, wijs 0..1, zij, kijk, vast, handsoort, kr })`, 470 hoog. `rugKind({ wijs, zwaai })` is het kind op een schouder (oorsprong zitvlak). Pinda's aanbieden: teken de aanbieder los, `g(P.rug({ i: 0, zij: 1, wijs: 0.72, handsoort: 'greep', vast: g(V.pindas(), { y: -30 }), kijk: 0.8 }), { x: 640, y: 1150, s: 1.1 })`, met rechts van hem ongeveer 330 beeldpunten lege ruimte tot de volgende rug. Zet twee rijen achter elkaar: achterste `s 0.72, y 1010`, voorste `s 1.15, y 1180` (19). `rand` is de kleur van het licht (oranje brand, blauw bij maan).

**Losse arm van buiten beeld**: `losseArm({ wie: 'ramsey'|'fisk'|'gould'|'valkenburg'|'secretaris'|'erie'|'groen', van, hand, vast, knik: ±1, hr })`. De greep komt op (0,0); `van` is de richting waar de arm vandaan komt (0 rechts, 90 onder, 180 links, 270 boven). Gebruik s 1.3 tot 1.8 en kies de dichtstbijzijnde beeldrand, zodat het zichtbare stuk kort blijft. Bij verkeerde knik: `knik: -1`.

Schaal: ten voeten uit s 0.72-0.8 met voeten op y 985-1050; op het perron s 0.4-0.45, y 800; close-ups met `T.camera`, niet met een grotere s.

## Decors: `spoor-decors.mjs` (marge x -200..2120, y -120..1200)
- **A, kantoor**: `decorA({ licht: 'dag'|'avond'|'nacht', plankjes: [{ tekst, r }], haak, boeken: 0..3, deur: 0..1, glas: svg, hoed: true, klok: [uur, minuut], raam: 0..1, bord })` geeft `achter, meubel, voor`. Raam x 170-460, y 170-570, vensterbank y 570. Kast met rode boeken x 545-725, planken y 530. Bord midden (1010, 292) schaal 0.8, haak (1010, 265). Kapstok x 1380 (strohoed vanaf h8). Klok (1362, 190). Deur x 1500-1760, y 250-880; `glas` is een schaduw in het matglas (oorsprong midden op de drempel, ruit y 294-565 en 190 breed): Fisk past met `glas: g(P.fisk(), { y: -110, s: 0.5 })`, een gewone man met `{ y: -20, s: 0.55 }`; schuif x om iemand langs te laten lopen. Vloer begint op y 880. `meubel` = lange tafel x 420-1500, blad y 774-800.
  Los: `tafelA({x, b, y, licht, dicht})`, `bureau({b, licht})` (oorsprong midden onder, blad y -330), `stoel({dir, zitH, licht})` in figuureenheden.
- **B, voorkant**: `decorBvoor({ t, brand: 0..1 })`: brand om (640, 590), rivier y 590-806, kade 806, kantoor vanaf x 1400 met naambord, deur (1740, 870).
- **B, achterkant**: `decorBachter({ t, raamlicht })` geeft `achter, raam, pijp`, bruikbaar van y -700 tot 1200. Raam midden x 760, breed 250, y -130..250 (`RAAM_B`); grond y 880; regenpijp knikt bij `PIJP_B.haak` (872, 560); maan (1640, 60). De mand gaat recht omhoog langs x 762 op s 0.75 en raakt de pijp bij y 640. Touw: `V.touw([762, handY], [762, mandY - 212])`.
  Volgorde: achter, `aanTafel(secretaris, .., d.raam, 250)`, `d.pijp`, touw, mand. Heel beeld: groep op `{x: 192, y: 300, s: 0.8}`.
- **Om de hoek**: `panoramaB(k, { t, menigte, achterop })`, k 0 = voorkant, 1 = achterkant (21).
- **K, kaarttafel**: `decorK({ lijn: 0..1, erie, namen: ['albany', 'binghamton', ...], streken, titel, stippen, licht })`. z 1 = Albany en Binghamton in beeld; hele staat: `g(d.achter, { x: 596, y: 290, s: 0.52 })` (23). `PLAATS.albany` (1337, 461), `PLAATS.binghamton` (656, 698), verder cobleskill, oneonta, sidney, bainbridge, afton, harpursville, tunnel (Belden Hill). `kaartXY(lengtegraad, breedtegraad)`. `opLijn(k)` geeft [x, y, hoek], 0 = Albany, 1 = Binghamton; `opErie(k)` 0 = New York, ongeveer 0.55 Binghamton. `kaartlijn(k, { van, kleur, kleurS })` voor een stuk lijn in een andere kleur. Kachel op (1300, 425) s 0.7, kool op (810, 920), stopwatch (300, 330) s 1.5.
  Treintjes: `V.houtentrein({ kleur, rol, wagens })` op (x, y - 4) s 0.6 met `r: hoek - 180`; naar links rijden met `sx: -1`.
- **E, rechtszaal**: `decorE({ gordijn: 'rood' (Barnard) | 'groen' (Peckham) | 'grijs' (Rochester) | 'goud' (parlement, h2), licht: 0..1, bordje, stoelen: ['FISK', 'GOULD'] })` geeft `achter, balie, voor`. Rechterstafel x 480-1440, bovenrand y 560 (`BALIE_E`). Rechter: figuur zonder benen tussen achter en balie, bijvoorbeeld `P.aanTafel(fig, ..., { x: 960, y: 1000, s: 0.85 }, d.balie, 560)`.
- **F, emplacement**: `decorF({ moment: 'dag'|'avond'|'nacht', slinger, naam, klok })` geeft `achter, spoor, voor`. Mensen op het perron y 800, trein op de rail y 905. Volgorde: achter, mensen, `d.spoor`, stoom, trein, `d.voor`. Met een andere `naam` is het elk station.
  `locomotief({ kleur: 'groen'|'rood'|'zwart', rij, lamp, naam, tender, machinist, vlag, kapot, zak })`: rijdt naar rechts, x -845..590, hoog 660, s 0.55-1.1. `rij` = afgelegde afstand / s, dan kloppen de wielen. Schoorsteen op (398, -640): `stoom(x + 398 * s, 905 - 640 * s, t, { s, drift })`. Achteruit filmen: beweeg decor en trein apart.
  `rijtuig({ kleur, rij, licht, hoofden: (i) => g(P.ramseyman(i), { y: 330, s: 0.42 }) })` 800 lang; eerste rijtuig op `x - 1290 * s` achter de locomotief, daarna steeds 800 * s. `spoor(y)` los.
- Overal: `gloed(x, y, r, 'warm'|'koud'|'vuur', op)`, `stralen`, `skyline`, `vlammen`, `rookkolom`, `lantaarn(aan)`, `slagschaduw(fig, { x, y, s, lengte, scheef, omhoog: true, op })` (31: Fisk over het lint, h2 regel 25), `VIGNET`.

## Voorwerpen: `spoor-voorwerpen.mjs`
Oorsprong midden onder: `mand({ boeken, stoffig })` (260 x 170, touw op (0, -286)), `boek({ stand: 'rug'|'plat'|'voor', stoffig, nr })`, `kachel({ vuur, t, pijp })`, `stapel(h, { b, zaad })` (de stapel bevelen, groeit per hoofdstuk), `houtentrein`.
Midden: `stofwolk(k, { richting })`, `kool(i)`, `stopwatch({ sec, druk })`, `wetsvoorstel({ nr, veto, goed })` (200 x 260), `vel({ tekst: 'STOP' })`, `aandeel()` (230 x 150), `papierrol()`, `krans()`, `pindas()`, `wandklok({ uur, minuut })`, `afdruk({ tekst, kleur })`, `bordInCharge({ plankjes, haak })` (620 x 400, haak op (0, -34)).
Eigen oorsprong: `potlood()` punt, `stempel({ tekst })` knop (zool y 118; druk = zool op het papier), `plankje({ tekst, r })` gat aan de haak (`\n` = twee regels), `kransblad()` steel, `spin({ lengte, loop })` ophangpunt, `schaar({ open })` scharnier, `lint([x0, y0], [x1, y1], { knip: 0..1, t })`, `touw(a, b, { slap })`, `strohoed({ om, n })` rand (om = stembus met n briefjes).
Namen op het bord door de video: RAMSEY, leeg, FISK, RECEIVER NO. 2, STATE OF NEW YORK, `DELAWARE\n& HUDSON`. Bord van dichtbij met hand: blad 34. Het leeg nazwaaiende haakje: `haak: 34 * Math.exp(-u * 0.9) * Math.cos(u * 7)`.
Kleuren staan in `V.K`.

## Titels, ondertitels en regie: `spoor-titels.mjs`
- `hoofdstuktitel(t, nr, titel)`: wagon rijdt binnen, 2,4 s, y 320-690. Zorg dat er in die tijd niets belangrijks achter gebeurt.
- `ondertitel(t, H.regels)`: allerlaatste laag, buiten de camera, y 992. Neem de tekst uit `tijdplan.json`, nooit uit `regels.json`. Gezichten en handelingen boven y 930.
- `plaatsbord(t, tekst, t0, t1)`: plaats of datum bovenin, met gele streep. `stoot(t, tekst, t0, t1, { x, y, maat, r })`: grote gele klap (VETO, 99 YEARS, "4 SECONDS").
- `camera(svg, { z, cx, cy, naarX, naarY, dx, dy, r })`, `schok(t, t0, a)` geeft [dx, dy], `sleutels(t, [[tijd, waarde|lijst, 'zacht'|'snel'|'veer'|'vast'], ...])`, `knippert(t, zaad)`, `knipper(t, ...tijden)`, `veeg(t, t0)` overgang.
- Na een klap: `schok` 12-24. Zoom z 1 tot 2.6; daarboven worden lijnen te dik. Elke 5 s een nieuwe pose, beweging of snede, behalve de stiltes uit het script.

## Geluid: `spoor-muziek.mjs`
```js
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SpoorMix } from '../../../assets/spoor-muziek.mjs';
import { DUUR, STEM } from './h1.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
export async function maak(uit) {
  const m = new SpoorMix(DUUR);
  m.muziek(1, 0, DUUR, { stiltes: [[12.4, 16.5]], gain: 0.9 });
  m.touwpiep(17, 4);
  m.stem(path.join(hier, 'stem/kort'), STEM, { eerste: 1 }); // eersteRegel uit tijdplan.json; altijd als laatste
  m.schrijf(uit);
}
```
- `muziek(N, t0, t1, { stiltes, gain, versnel, melodie: false, bpm, klank })`: elk hoofdstuk heeft een eigen stemming op hetzelfde thema, automatisch even hard. `thema(t, { klank, bpm, ladder, basis, gain, noten, toet: true, wijs: 'erie' })` los: `noten: 4` is alleen de aanhef, `toet` het treinfluitje als grap. Laat het thema hele zinnen spelen op momenten zonder stem: Ramsey hangt zijn plankje op (h2 5,5 s en h22). `wijs: 'erie'` is het walsje van Fisk en Gould.
- Trein: `stoomfluit(t, d, v)`, `stoomtrein(t, d, v, { van, naar })`, `tsjoek`, `stoombel`, `houtwieltjes(t, d)`, `speelfluit`.
- Hoofdstuk 1 en 2: `brand(t, d)`, `geroezemoes(t, d)`, `touwpiep(t, n)`, `mandstoot`, `blaas(t, d)`, `drogetik`, `plankje`, `haakje(t, v, n)`, `potlood(t, d)`, `stopwatch`, `stempelslag(t, v)` (0,45), `stoelschuif`, `voetstap`, `knip`, `gejuich(t, d)`, `dreiging(t, d)`, `slot(t)`, `uil`.
- Alles uit `vrain-muziek.mjs` en `geluid.mjs` werkt ook: papier, klop, hamer, bank, munten, geritsel, boekplof, applaus, wind, kuch, glas, klap, `stilte(t0, t1)` (wist alles; `stiltes` wist alleen muziek).
- Volledige stilte (ook effecten) in scène 26, 30 (na regel 102), 49 (voor de bons), 77 en na regel 297.
- Luisterproef van alles: `node producties/2026-12-31/bron/ontwerp-geluid.mjs <uitmap>`.

## Afspraken over stijl
- Contour 5-7, één harde schaduwkleur rechts of onder, licht van linksboven, hoekige vormen. Geen verlopen op personages.
- Kleurcode door de hele video: groen = Ramsey en zijn mannen, rood = Erie, kobaltblauw = Fisk, goud = recht en overheid.
- Tekst in beeld: Engels, Anton, geel `#ffd24a` of crème `#f4ead2` met donkere rand. Geen leesbare brieven, alleen losse woorden.
- Geen doden, geen gewonden met bloed, geen Morgan in beeld, geen grap over Barnards moeder, nooit laten zien wie Fisk gooide.

## Lessen uit de controle van hoofdstuk 1 en 2 (vanaf hoofdstuk 3)
- Ramsey is na de veto's grijs: gebruik `grijs: 0.8` (zie `GRIJS` in `h2.mjs`).
- Kaartlabels, bordjes en plaatsnamen mogen niet half achter handen, voorwerpen, mensen of de ondertitel zitten.
- Close-ups: hoofd in beeld. Totalen: voeten in beeld, boven de ondertitel.
- Een tunnel op de kaart is een heuvel met stenen boog en zwart gat (zie `h1.mjs`).
- Vallende of weggerukte voorwerpen gaan opzij, niet achter de ondertitel langs.
- Laat een heel decor niet overvloeien met `g(..., { op })`: de tekenmotor kan vastlopen.
- Werken twee animators tegelijk, gebruik dan per hoofdstuk een eigen map voor proefbeelden.
