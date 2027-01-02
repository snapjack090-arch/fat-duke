# Ontwerpgids de Westies, New York 1985 (lees dit helemaal)

Ontwerp deel 1: alles voor hoofdstuk 1 en 2, plus een basis waar de rest op voortbouwt. Werkende voorbeelden staan in `ontwerp.mjs`: elk heel getal t is een blad, nummers hieronder tussen haken. Bekijk een blad met `node studio/render.mjs beeld producties/2027-01-01-lang/bron/ontwerp.mjs <scratchpad> 1 16`.

## Werkwijze per hoofdstuk N
1. Lees `CLAUDE.md`, `.claude/agents/animator.md`, bovenaan `../script-video.md` (geluid, toon, grenzen), jouw hoofdstuk, dit bestand en jouw hoofdstuk in `tijdplan.json`.
2. Maak alleen `bron/hN.mjs` en `bron/geluid-hN.mjs`. Verander `tijdplan.json`, `regels.json`, de stem en `assets/` niet. Wat maar in één hoofdstuk voorkomt, hoort in `hN.mjs`.
3. Eerst losse beelden, minstens elke 2 s: `node studio/render.mjs beeld producties/2027-01-01-lang/bron/hN.mjs <scratchpad>/hN 0.5 t1 t2 ...`. Bekijk en verbeter.
4. Dan `CRF=24 node studio/lang.mjs producties/2027-01-01-lang 4 --alleen N` (op de achtergrond). Resultaat: `delen/hN.mp4`. In de uitvoer mag geen "LET OP" staan. Bestaan nog niet alle eerdere hoofdstukken, gebruik dan `node studio/maak.mjs producties/2027-01-01-lang/bron/hN.mjs producties/2027-01-01-lang/bron/geluid-hN.mjs <uit.mp4> 4`, want `lang.mjs` wil een ononderbroken rij.
5. Controleer de mp4: elke 2 s een beeld, rond elke snede, en met ffprobe 1920x1080, 24 fps, geluid.

Werken er twee animators tegelijk: eigen map voor proefbeelden, en niet aan `assets/` komen (elke wijziging daar rendert alle hoofdstukken opnieuw).

## Skelet hN.mjs
```js
import fs from 'node:fs';
import { g, kader, clamp, lerp, prog, smooth, easeIn, easeOut, backOut } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[0]; // N - 1
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
export const M = { duiven: 23.4, lamp: 32.55 }; // momenten die ook het geluid gebruikt
const sl = T.sleutels;
function spot(t) {
  const aan = t > M.lamp, d = D.decorD({ licht: aan ? 'spot' : 'donker', lampR: sl(t, [[M.lamp, -14], [M.lamp + 0.9, 6], [M.lamp + 1.8, 0]]), schaduw: aan ? D.schaduwOp(P.featherstoneSchaduw(), { x: 1150, y: 960, s: 0.9 }) : '' });
  const man = aan ? g(P.featherstone({ adem: Math.sin(t * 2), kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.3 } }), { x: 660, y: 1000, s: 0.8 }) : '';
  return T.camera(d.achter + d.kegel + man + d.lamp, { z: sl(t, [[M.lamp, 1], [DUUR, 1.3]]), cx: 1100, cy: 420 });
}
export const frame = (t) => kader(spot(t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels), D.DEFS_WEST, FORMAAT);
```
`D.DEFS_WEST` is verplicht en bevat ook het vignet; gebruik er geen andere DEFS bij. Laagvolgorde: `d.achter`, personages, meubel, voorwerpen, `d.voor`, `D.VIGNET`, titels, ondertitel. Elk figuur staat rond (0,0) tussen de voeten; omhoog is negatief. Van beeld naar figuur: `[(X - x) / s, (Y - y) / s]`.

## Skelet geluid-hN.mjs
```js
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WestiesMix } from '../../../assets/westies-muziek.mjs';
import { M } from './h1.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url));
const H = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken[0]; // N - 1
export async function maak(uit) {
  const m = new WestiesMix(H);
  m.muziek(1, { stiltes: [[22.9, 26.9]] });
  m.effect(2, M.duiven);
  m.effect(3, M.lamp);
  m.klaar(path.join(hier, 'stem/kort'), uit); // stem erbij, meten, schrijven; altijd als laatste
}
```
Dit is anders dan bij de spoorwegvideo: geen `m.stem()` en geen `m.schrijf()`, want `klaar()` doet dat.

## Geluidsregels (wens van de eigenaar, gaan boven alles)
De klasse stopt met een fout als je een regel breekt. Zet de fout niet uit, maar verplaats het moment.
- `m.effect(scène, t)`: hooguit één per scène, alleen de scènes uit de tabel `EFFECT` (dat is de scriptkolom). Het effect moet helemaal in een stilte tussen twee zinnen passen; de foutmelding noemt de stiltes die passen. Pieken liggen 12 dB onder de stempiek; zachter kan met `{ v: 0.6 }`, harder niet.
- Gebruik geen losse effecten uit de oude klassen (`m.tik`, `m.klop`, `m.wind` ...): geen klikjes, zoefjes of plopjes bij titels, bewegingen of sneden.
- Muziek ligt ongeveer 21 dB onder de stem zodra die praat (onder 18 dB stopt hij met een fout) en 13 dB eronder in pauzes. `m.muziek(h, { t0, t1, stiltes, gain, bpm, klank, melodie: false })`. Laat stiltes vallen.
- Alle 25 hoofdstukken hebben een stemming op één thema, "de verkeerde man": het eindigt steeds op een noot die niet klopt. Alleen hoofdstuk 25 komt goed uit. `m.thema(t, {...})` speelt het los.
- Ruis van de band en geroezemoes zijn korte stukjes in een pauze, geen laag onder de stem.
- Proef van alles: `node producties/2027-01-01-lang/bron/ontwerp-geluid.mjs <uitmap>`.

| Scène | Effect | Plek die past |
|---|---|---|
| 1 | geen | |
| 2 | vleugels van duiven, 2,2 s, daarna stil | 23,2 tot 24,5 s begin (stilte 23,15-26,75) |
| 3 | lampklik | 32,55 s (stilte 32,00-33,20), vlak voor "His name is Mickey Featherstone" |
| 4 | potlood, 0,45 s | 4,33 s (34th Street) of in 23,1-25,5 s |
| 5 | geen | |

## Personages: `westies-personages.mjs`
| functie | wie | hoogte | opmerking |
|---|---|---|---|
| `featherstone(P)` | smal, lichtblond, moede ogen, spijkerjas | 980 | `mouwop: true` toont MICKEY op zijn rechterarm (links in beeld) (3) |
| `featherstoneSchaduw(P)` | dezelfde man met pruik, hoed en bril | 1000 | alleen in `D.schaduwOp()`, nooit zelf in beeld |
| `bokun(P)` | ronde kin, wijnvlek links in beeld, wijnrood jack | 950 | `wijnvlek: 0..1` |
| `bokunVermomd(P)` | pruik, hoed, zonnebril, potloodsnor | 980 | delen uit: `hoed: undefined`, `zonnebril: 0`, `snor: false`; `snorK` 0..1, `pruikR` graden |
| `bokunGroot({...})` | zijn hoofd van heel dichtbij voor de spiegel | zie K | |
| `shannon(P)` | groot, platte pet, bruin leren jack | 1060 | `vastR: P.sleutels()` |
| `getuige(i, P)` | 0 man met bril en snor, 1 vrouw in paars | 920, 960 | |
| `plakker(P)` | mannetje met bordje CLINTON (1959) | 850 | `rug: true` als hij plakt |
| `wasvrouw(P)`, `kind(i, P)` 0..3, `postbode(P)` | buurt 1959 | 950, 620, 1000 | kind 2 is een peuter |
| `buurt(i, P)` 0..5 | voorbijgangers 1985 | 850-1000 | |
| `coonan, sissy, kelly, edna, spillane, hogan, knapp` | eerste versie voor later (6) | | gebruik deze in elk hoofdstuk, verbeter ze in ontwerp deel 2 |

Nieuwe bijrol: `figuur({ bouw, dracht, jas, onder, broek, huid, haar, kapsel, hoed, ... , ...houding })`.
- `bouw`: gewoon, smal, lang, breed, groot, dik, vrouw, klein, kind, peuter.
- `dracht`: spijker, windjack (`streep`), leer, pak (`vest`, `das`, `pochet`), coltrui, overhemd (`ruit`, `bretels`), tshirt (`strepen`), trui, regenjas, toga, jurk (`schort`, `bloem`). Kleuren: namen uit `STOF` of `[kleur, schaduw, licht]`.
- `kapsel`: veer, kort, achterover, kaal, krullen, bob, golf, mat, staart. `haar`: lichtblond, blond, rood, bruin, zwart, grijs. `hoed`: vilt, pet, klep, gleuf, helm, post (`hoedkleur`).
- Gezicht: `w` (52-70), `kin` (25-52), `rond`, `lang`, `neus`, `oog`, `bril: true | 'half'`, `snor: 'borstel' | 'hang' | 'potlood'`, `wallen`, `stoppels`, `sproeten`, `lippen`, `oorbellen`, `lijnen`.
- `rug: true`: van achteren (7). Zo tonen we ook Michael Holly: alleen op de rug.

**Houding P** (voor iedereen gelijk): `l`, `r` = [x, y] van de greep van de linker- en rechterhand in beeld, in figuureenheden; `handL/R`: rust, greep, wijs, open, schrijf, plat; `vastL/R` svg in de hand; `hrL/R`, `buigL/R`, `draai` -1..1, `leun`, `kr`, `kx`, `ky`, `adem`, `tussen`, `armAchterL/R`, `voorL/R`, `benen: false`. `houding`: sta, `loop` met `fase` en `draai: ±0.8`, `zit` (`zitH`), `zijzit`. Lopen zonder glijden: `x = x0 + P.STAP * (H / 430) * s * fase` (H: featherstone 450, bokun 430, lang 490, groot 460, vrouw 440, klein 360, kind 240).
`kop`: look, lookY, blink, wide (boven 0,5 worden het opengesperde ogen), knijp, lid, brow (-1 bezorgd, 1 frons), liftL/R, mond -1..1, open 0..1. Geen lipbeweging: alleen de verteller praat.
- Geschrokken Featherstone (16): `kop: { wide: 1, lid: 0, wallen: false, brow: -0.9, open: 0.3 }`.
- Gebruik nooit `sx: -1` op een figuur met licht of tekst, maar `draai`.
- Schouderhoogte tot greep is ongeveer 290 (gewoon), 255 (vrouw), 185 (kind) eenheden.

**Losse arm van buiten beeld**: `losseArm({ wie, van, hand, vast, knik: ±1, hr, lijn })`. `wie`: bokun, featherstone, getuige0, getuige1, plakker, kaart, pak, shannon, coonan. De greep komt op (0,0), `van` is waar de arm vandaan komt (0 rechts, 90 onder, 180 links, 270 boven). Neem de dichtstbijzijnde beeldrand, zodat het zichtbare stuk kort blijft. Vanaf s 1,8: `lijn: 0.6`. Wijzende getuigen: blad 26.

## Decors: `westies-decors.mjs`
- **K, kaptafel** (8, 9, 27-29): `decorK({ spiegel, lampen: 0..1 | (i) => 0..1, dingen: [...], kaal })` geeft `achter, tafel, ding, dingen`. `spiegel` heeft (0,0) in het midden van het glas (960, 356; 800 x 640): `g(P.bokunGroot({...}), { y: 300, s: 0.86 })`. Handen horen ook in de spiegel-svg, na het gezicht. `kaal: true`: de pruik is van de standaard. Plekken op tafel: `PLEK_K`.
  `bokunGroot`: `wijnvlek` 1 naar 0 (schmink veegt van onder naar boven), `snorK` 0..1 (begint rechts in beeld, zie 29), `pruik`, `pruikR`, `pruikY`, `hoed`, `hoedY`, `bril` 0..1, `look, lookY, blink, brow, mond`, `duister` 0..1. **In hoofdstuk 1 zien we zijn hele gezicht nog niet**: gebruik `duister: 1` als het hele hoofd in beeld is, of snijd zo dichtbij dat de ogen erbuiten vallen (snor: z 2,3, cy 560 of lager). Het volledige gezicht is voor hoofdstuk 13. Het is een spiegelbeeld, dus de wijnvlek zit rechts.
- **A, hoek 35th Street en 10th Avenue** (10, 11): `decorA({ licht: 'middag' | 'grijs' | 'avond', klok: [uur, min, sec], stoom, t, borden })` geeft `lucht, stad, achter, voor`. Loopt door tot y -1500, dus de camera kan echt omhoog. Overkant: voorbijgangers y 838, s 0,33. Auto: y 1000, s 1,1. Man bij de auto: y 1030, s 0,43. Onze stoeprand y 1046. Dakrand `LIJST_A`, klok `KLOK_A` (voor hoofdstuk 13).
  `V.auto({ kleur: 'groen' | 'taxi' | 'blauw' | 'bordeaux' | 'zand', rol, deur: 0..1, bestuurder })`; Shannon achter het stuur: `bestuurder: g(P.shannon({ draai: 0.6, benen: false }), { y: 302, s: 0.34 })`. `rol` in graden = afstand / (50 * s) * 57,3. De man stapt uit het achterportier, teken hem na de auto.
  `V.duif({ i, pik, wip, vlieg, egaal })`, `D.duivenrij({...})`, `V.zwerm(k, { n, t, breed, hoog, dir })` met k 0..1. Geen wapen, geen knal, geen vallende man: de camera is al naar de lucht als regel 7 klinkt.
- **C, huurkazernes** (12-14, 31, 32): `decorC({ licht: 'dag' | 'grijs' | 'avond' | 'nacht', tijd: '1959' | '1985', t, was, bord, raamvrouw })` geeft `achter, bord, voor`. Stoep y 800-905; mensen y 880, s 0,38. Bord HELL'S KITCHEN op `BORD_C`; `bord: false` haalt het weg, `bord: V.clinton({ krul })` plakt het strookje erop. Kinderen op de trap: zie blad 12. `raamvrouw`: `g(P.wasvrouw({ benen: false }), { y: 236, s: 0.31 })`, naast haar hangt de waslijn.
  De grap: plakken (31), even trots kijken, `krul` 0 naar 0,5, los, vallen met draai (32). De buurt kijkt niet op.
- **D, rechtszaal** (15-17, 26): `decorD({ licht: 'zaal' | 'donker' | 'spot', lampR, schaduw, teller, tellerVorig, rol, deur: 0..1, slot, erachter })` geeft `achter, balie, stoel, hek, kegel, lamp`. Zonder `teller` hangt er geen teller. Laat hem in hoofdstuk 1 weg: het getal wordt pas in hoofdstuk 5 uitgelegd. `D.schaduwOp(figuur, { x, y, s, scheef })` maakt van een figuur een schaduw op de muur.
- **E, kaart** (18-21, 33-35): `decorE({ zicht, uitrol: 0..1, grens: [34th, 59th, Eighth, Hudson], huizen: 0..1, vul, namen, lampjes })` geeft `achter, xy(u, v), punt(i, k)`. De kaart ligt op zijn kant: uptown is **rechts**, de Hudson **boven**, 8th Avenue onder. Het noorden wijst dus naar rechtsboven; zet `D.kompas()` erbij. De kust komt uit echte coördinaten; verplaats niets.
  `ZICHT.eiland` (uitrollen), `ZICHT.wijk`, `ZICHT.straat`; ertussen `D.zichtMix(a, b, k)`. Zoom via `zicht`, niet met `T.camera`: dan blijven de lijnen even dik. Potlood: `const [x, y] = d.punt(0, k)`, dan `g(V.potlood(), { x, y })` en de hand op `{ x: x + 52, y: y - 78, s: 1.5 }` met `van: 300, knik: -1` (20). `D.kaartnaam("HELL'S KITCHEN")` en `D.kaartnaam('CLINTON', { kleur: 'wit' })`.
- Overal: `gloed(x, y, r, 'warm' | 'koud' | 'wit' | 'rood', op)`, `stralen`, `skyline`, `gevel({...})`, `raam`, `brandtrap`, `bordes`, `lantaarn`.

## Voorwerpen: `westies-voorwerpen.mjs`
Oorsprong midden onder: `pruik, pruikstandaard, vilthoed, schmink, kwast, auto, duif, brievenbussen, ladder`. Midden: `zonnebril, spons, straatbord(tekst), buurtbord, clinton, klok, brief, peertje`. Eigen: `potlood({ kleur: 'rood' | 'bruin' })` punt op (0,0), `kalender` bovenrand, `hanglamp` ophangpunt, `waslijn(a, b, { t })`. Hulp: `uitsnede(punten, svg)`, `snij(veelhoek, y, kant)`, `KW` (kleuren).

## Titels en regie: `westies-titels.mjs`
- `hoofdstuktitel(t, nr, titel)`: geel straatnaambord draait om zijn paal open, 2,4 s, y 170-560 (23, 24). Zonder geluid. Zorg dat er dan niets belangrijks achter gebeurt.
- `ondertitel(t, H.regels)`: allerlaatste laag, y 992. Tekst uit `tijdplan.json` (spelling van het script), nooit uit `regels.json`. Gezichten en handelingen boven y 930.
- `plaatsbord(t, tekst, t0, t1)`: datum of plaats bovenin (25). Verder `camera, schok, sleutels, knippert, knipper, veeg, stoot, plaats` zoals in de spoorwegvideo.
- Hooguit ongeveer 5 s zonder nieuwe pose, beweging of snede, behalve waar het script stilte vraagt.

## Kleur en stijl
- Contour 5-7, één harde schaduwkleur rechts of onder, licht van linksboven, hoekig, geen verlopen op personages.
- Geel = de stad en de titels. Rood = aangewezen worden (potlood, kaart). Spijkerblauw = Featherstone. Wijnrood = Bokun. Zandbruin = de pruik. Groen = NOT GUILTY.
- Hoofdstuk 1: donker paars met warm lamplicht, dan fel middaglicht, dan weer donker met één lamp. Hoofdstuk 2: perkament en teal, daarna zonnige baksteen.
- Tekst in beeld: Engels, Anton, alleen losse woorden. Geen leesbare brieven en geen getallen die niet in het script staan.
- Geen geweld, bloed of wapens in actie, geen grappen over slachtoffers, geen klavertjes, niets uit de tv-serie, geen gelijkenis met foto's. Dat Bokun op Featherstone moest lijken staat niet vast: laat ze in hoofdstuk 1 en 2 nooit naast elkaar zien alsof het een bewijs is. De schaduw met de pruik betekent alleen dat hij voor een ander wordt aangezien.

## Valkuilen van de tekenmotor
- resvg loopt vast bij een uitsnede binnen een heel grote uitsnede, en tekent uitsneden in gespiegelde of gedraaide groepen soms verkeerd. Gebruik liever `snij()` of losse vormen dan `uitsnede()` binnen zo'n groep.
- Geen `op` op een heel decor of op iets dat helemaal buiten beeld kan vallen. Gebruik harde sneden of `T.veeg`.
