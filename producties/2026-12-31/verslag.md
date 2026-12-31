# Verslag: proefstuk spoorwegoorlog, hoofdstuk 1 en 2 (31 december 2026)

## Af
- **`proef-h1-h2.mp4`**: hoofdstuk 1 (The Basket) en 2 (Six Vetoes), 1920x1080, 24 beelden per seconde, 117 seconden, 32 MB, Engels met stem en ondertiteling.
- Tijdplan voor alle 22 hoofdstukken (`bron/tijdplan.json`): samen 18 minuten en 30 seconden.
- Ontwerp: Ramsey, Fisk, Gould, Van Valkenburg, bijrollen, menigte, decors A, B, E, F en K, voorwerpen, titels en muziekthema (`assets/spoor-*.mjs`), met uitleg in `bron/ontwerp-gids.md`.

## Niet af
- Hoofdstuk 3 tot en met 22: bewust niet begonnen. Ik wacht op jouw akkoord.
- Geen shorts, volgens de opdracht.
- Decors C, D, G, H, I, J en L en de personages Barnard, Peckham, Shearman, Hoffman en de sheriff zijn nog niet ontworpen.

## Controle op de uiteindelijke mp4
- Beeld: elke seconde een beeld bekeken, plus de beelden rond de sneden. In de eindversie staat geen beeld 3 seconden of langer helemaal stil (in de eerste versie ook niet 1,5 seconde).
- Daarna zijn negen kleine gebreken hersteld in één ronde (onder meer een tunnel die op een tas leek, bordjes en plaatsnamen die half bedekt waren, afgesneden hoofd en voeten).
- Stem: alle 25 regels, in de goede volgorde, zonder overlap, minstens 11,8 dB boven de rest.
- Volume -14,1 LUFS. Beeld en geluid zijn aan het eind gelijk (117,00 en 117,01 s).
- Ondertiteling: tekst uit `script-video.md`, tijden uit hetzelfde tijdplan als de stem. Lange regels zijn naar tekstlengte verdeeld, dus de overgang binnen een regel kan een paar tienden afwijken.
- **Niet gedaan:** niemand heeft het geluid beluisterd. Ik kan het alleen meten.

## Wat jij moet nakijken
1. **Luister alles af**: muziek, effecten en de balans met de stem.
2. **Tempo**: de stiltes zijn soms bijna 5 seconden (vooral hoofdstuk 2). Ze zijn gevuld met handeling. Voelt het traag, dan kan het tijdplan korter.
3. **Stijl en personages**: dit bepaalt de rest van de video.
4. Keuzes die niet in het script staan:
   - Ramsey is in heel hoofdstuk 2 grijzer dan in sommige ontwerpen, en wordt bij elke VETO nog grijzer.
   - Wetsvoorstel 4 en 7 krijgen PASSED. Het script noemt alleen "zes van de acht"; welke twee erdoor kwamen is verzonnen voor het ritme.
   - Een station heet in beeld HARPURSVILLE (een plaats aan de lijn, niet genoemd in het script).
   - Extra woorden in beeld: onder meer PRESIDENT, FUNDRAISER, LEGAL ADVISER, LAW, BILL, ONE SHARE, 4 SECONDS en de datums bovenin.
   - Extra grappen: een kat als enige getuige achter het gebouw, en een spin uit het boek die naar het lege haakje loopt.
   - De hoofdstuktitel rijdt als wagon het beeld in (anders dan in de testshort; letter en kleur zijn gelijk).
5. Kleine dingen die bleven: opstaan en gaan zitten gaat heel snel, op de kaart schuift het rode treintje wat scheef over de tunnelmond, en bij camerabewegingen valt een bord soms even half buiten beeld.

## Belangrijk voor de hele video
Dit proefstuk is 32 MB voor 2 minuten. De hele video wordt dan ongeveer 300 MB en past niet op GitHub (grens 95 MB). Dan staat alleen de broncode op GitHub en moet je de video op je eigen pc maken met `node studio/lang.mjs producties/2026-12-31`, of we spreken een andere manier van leveren af.

## Aanpassing in studio/
`studio/lang.mjs` kon geen proefstuk plakken. Nieuwe optie: `node studio/lang.mjs producties/2026-12-31 4 --alleen 1,2 --proef proef-h1-h2.mp4`. Zonder deze optie werkt alles als eerst.

## Duur en tokens
Starttijd 13:14 UTC.

| Stap | Minuten | Tokens subagent |
|---|---|---|
| Voorbereiding en tijdplan | ongeveer 4 | geen |
| Ontwerp | 19 | ongeveer 346.000 |
| Hoofdstuk 1 | 14 | ongeveer 229.000 |
| Hoofdstuk 2 | 13 | ongeveer 274.000 |
| Controle en herstel (samen) | ongeveer 12 | ongeveer 57.000 extra |
| Totaal | ongeveer 62 | ongeveer 906.000 |

Het tokengebruik van de hoofdsessie zelf is voor mij niet zichtbaar.

## Problemen
- Eén tekening liet de tekenmotor vastlopen (een heel decor laten overvloeien). Opgelost met een harde lichtwissel.
- De twee animators gebruikten tijdens het herstel dezelfde map voor proefbeelden. Alleen tijdelijke beelden werden overschreven, geen bronbestanden.

## Schatting voor hoofdstuk 3 tot en met 22
Dit is een schatting op basis van deze ene run.
- Tekenen: per hoofdstuk ongeveer 20 minuten en 270.000 tokens, herstel inbegrepen. Voor 20 hoofdstukken ongeveer 6,5 uur en 5,5 miljoen tokens.
- Nieuwe ontwerpen (per bedrijf in één keer): ongeveer 4 rondes, samen 1,5 uur en 1,5 miljoen tokens.
- Samen ongeveer **7 miljoen tokens aan subagents en 8 uur** als alles na elkaar gaat. Met twee hoofdstukken tegelijk ongeveer 5 uur. De hoofdsessie komt daar nog bij.
- Dit past waarschijnlijk niet in één run. Verdeel het per bedrijf.

## Bronnen en licenties
- Stem: Kokoro-82M, Apache 2.0, stem `am_fenrir`, op de pc van de eigenaar opgenomen.
- Lettertype: Anton, SIL Open Font License.
- Beeld, muziek en effecten: zelf gemaakt met code.
- Geen betaalde diensten gebruikt. Niets geüpload of gepubliceerd.

## Aanvulling run A: ontwerp voor hoofdstuk 3 tot en met 22
- Af: personages, decors, voorwerpen en geluidseffecten (`assets/spoor-*2.mjs`), met gidsen in `bron/`. De regels hierboven over ontbrekende decors en personages zijn daarmee achterhaald.
- Bestaande bestanden van hoofdstuk 1 en 2 zijn niet gewijzigd.
- Controle: stilstaande voorbeeldbladen bekeken. Beweging is nog niet als video gezien en het nieuwe geluid is niet beluisterd.
- Om na te kijken: de bijfiguren delen één hoofdvorm en lijken van dichtbij op elkaar; er is geen echt zijaanzicht.
- Luisterproef: `bron/ontwerp-geluid2.mjs` (let vooral op sopraan, koe, kwaak, geroep en mondharmonica).
- Tokens subagents: ongeveer 896.000, in ongeveer 35 minuten met twee animators tegelijk.

## Aanvulling run B: hoofdstuk 3 tot en met 9 (31 december 2026)

### Af
- Hoofdstuk 3 tot en met 9 (`bron/h3.mjs` tot en met `h9.mjs` met `geluid-h*.mjs`), samen 5 minuten en 42 seconden. Geen shorts, volgens de opdracht.
- Niet in deze run: hoofdstuk 10 tot en met 22 en de controle van de hele video. De regel hierboven "Hoofdstuk 3 tot en met 22 niet begonnen" is voor 3 tot en met 9 achterhaald.

### Controle
- Elk hoofdstuk door de tekenaar bekeken op de mp4; daarna heb ik van elk een blad met ongeveer 20 beelden nagekeken. Na de laatste herstelronde zijn niet overal alle sneden opnieuw bekeken.
- Stem: alle regels 26 tot en met 121 aanwezig, in volgorde, zonder overlap, minstens 14 dB boven de rest (in de mix). Vanaf alleen de flacs getest op een schone kopie.
- Losse hoofdstukken meten rond -15,4 LUFS; `lang.mjs` zet de hele video op -14.
- **Niet gedaan:** niemand heeft het geluid beluisterd. De overgangen tussen de hoofdstukken zijn niet als doorlopende video bekeken.
- Zelf hersteld: in hoofdstuk 5 lag Ramsey bij het graf bijna plat (kapotte buigpose).

### Wat jij moet nakijken
- **Extra woorden in beeld:** onder meer ERIE, JUNE 1869, PROMISE, ABOUT $450,000, 9,500 NEW SHARES, 10% DOWN, TOWN 1 t/m 3, BREAD, de tellers 7/7/6, STATION, ORDER, HALF A MILE, SATURDAY, SUNDAY en MONDAY.
- **Verzonnen grappen en figuren:** Fisk als tegenspeler aan de kaarttafel (h5), de twee poppetjesstokken die in dezelfde Erie-mouwen zitten (h7, suggereert opzet), bankbiljetten en hoofden in ramen en kast (h8), Fisk die zijn eigen uitworp nadoet (h9).
- Het citaat uit regel 98 en 101 staat alleen in de ondertiteling, niet groot in beeld.
- Scène 34 is niet helemaal één stilstaand beeld: vlieg en boterham hebben een dichter kader.
- Kleine gebreken die bleven: ondertitel soms over benen of tafelrand; het bord IN CHARGE soms half achter een hoofd; in h3 verdwijnt de zangeres even achter Fisk en loopt het touw achter zijn buik door.

### Voor de volgende runs
- Het bord met twee bazen: `tweeBazen` uit `bron/h7.mjs` (`V.bordInCharge` maakt FISK onleesbaar). `h8.mjs` en `h9.mjs` importeren dit; `lang.mjs` merkt een wijziging in `h7.mjs` niet voor die twee, dus render ze dan opnieuw.

### Tokens en duur
- Zeven animators, samen ongeveer 1,94 miljoen tokens, met steeds twee tegelijk in ongeveer een uur.
- Bronnen en licenties: ongewijzigd (eigen beeld, muziek en effecten in code; stem Kokoro, Apache 2.0; lettertype Anton, OFL).

## Aanvulling run C: hoofdstuk 10 tot en met 16 (31 december 2026)

### Af
- Hoofdstuk 10 tot en met 16 (`bron/h10.mjs` tot en met `h16.mjs` met `geluid-h*.mjs`), samen 5 minuten en 49 seconden. Geen shorts, volgens de opdracht.
- Niet in deze run: hoofdstuk 17 tot en met 22 en de controle van de hele video (run D). De oudere regel dat 10 tot en met 22 niet gedaan zijn, is voor 10 tot en met 16 achterhaald.

### Controle
- Elk hoofdstuk door de tekenaar op de mp4 bekeken (elke halve tot hele seconde en rond de sneden); daarna heb ik van elk een blad met ongeveer 20 beelden nagekeken. Na de laatste herstelronde zijn niet overal alle beelden opnieuw bekeken.
- Stem: alle regels 122 tot en met 216 op de tijden uit het tijdplan, zonder overlap, minstens 17,9 dB boven de rest (gemeten in de mix).
- **Niet gedaan:** niemand heeft het geluid beluisterd. De overgangen tussen de hoofdstukken zijn niet als doorlopende video bekeken.

### Wat jij moet nakijken
- **Extra woorden in beeld:** SEIZED, ALBANY, BINGHAMTON, STATION, HARPURSVILLE, AFTON, BAINBRIDGE, PATENT FROG, TUESDAY, 10 A.M., 15 MILES, ABOUT 2,200 FEET, THAT MORNING, STOP, YEAR 1 t/m YEAR 40.
- **Verzonnen illustraties:** Ramsey die een arbeider de hand schudt (h12), een man die de mannen telt met een lei (h12, h14), de kikker die de wig voordoet en later op de hoed van de sheriff en op de rail zit (h11, h14), de conducteur en machinist (h13), een jongen die een vel opraapt (h15), de richting waarin Ramsey de staat uit vlucht (h16, naar het oosten).
- **h11:** Van Valkenburg rijdt mee op Ramseys trein, zoals de scènetabel zegt, terwijl h10 hem in Albany laat.
- **h13:** de laars die op het eind naar voren stapt komt van Ramseys kant. Dat kan gelezen worden als "Ramsey begon".
- **h15:** Fisk draagt weer epauletten en medailles, al verloor hij die in h8 en h9.
- Kleine gebreken die bleven: ondertitel soms over benen, achterhoofden of tafelrand; het bord IN CHARGE (h10) deels boven buiten beeld; stationsnamen soms heel even half in beeld; in h16 bedekt een pet een stukje van NEW YORK.

### Voor run D
- De stapel bevelen is aan het eind van h16 ongeveer 330 hoog (h9: 120).
- Het plankje van de staat: `V.plankje({ tekst: 'STATE OF\nNEW YORK' })`, schaal 1.12.

### Tokens en duur
- Zeven animators, samen ongeveer 1,96 miljoen tokens, steeds twee tegelijk.
- Bronnen en licenties: ongewijzigd (eigen beeld, muziek en effecten in code; stem Kokoro, Apache 2.0; lettertype Anton, OFL).
