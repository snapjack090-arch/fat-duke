# Eindverslag: spoorwegoorlog 1869, lange video (1 januari 2027)

## Stand
- **De video is af:** alle 22 hoofdstukken, 1920x1080, 24 beelden per seconde, 18 minuten en 30 seconden, Engels met stem en ondertiteling.
- **`video.mp4` staat niet op GitHub** (357 MB, grens 95 MB). Maak hem op je pc, vanuit de hoofdmap op de branch `claude/spoorwegoorlog`: `node studio/lang.mjs producties/2026-12-31 4`. In de cloud duurde de render ongeveer 30 minuten.
- **Thumbnail:** `thumbnail.png` (1280x720), opnieuw te maken met `node producties/2026-12-31/bron/thumbnail.mjs`.
- Geen shorts, volgens de opdracht. Niets geüpload of gepubliceerd, geen betaalde diensten.
- Alles hieronder onder "Eerdere verslagen" is de geschiedenis per run; "niet af" daarin is achterhaald.

## Aanvulling: gemaakt en gecontroleerd op de pc (1 januari 2027)
- `video.mp4` op de pc gemaakt: 18:30, 1920x1080, 366 MB, -14,0 LUFS, piek -2,8 dB. Staat ook in `klaar-voor-youtube/`.
- Opgelost: de geluidscompressie (aac `twoloop`) gaf rond 5:07 een harde tik van +3 dB en op meer plekken kleine fouten. `maak.mjs`, `plak.mjs` en `lang.mjs` gebruiken nu `aac_coder fast` op 320k. Alle hoofdstukken zijn daarna tegen het ongecomprimeerde geluid vergeleken: geen fouten meer. `lang.mjs` waarschuwt bij een te hoge piek.
- Beeld: elke 3 seconden een beeld bekeken vanaf hoofdstuk 3, plus alle 21 overgangen. Geen stilstand langer dan 2,5 seconde, alleen zwart aan het slot.
- Punt 5 hieronder (letterlijke citaten) is vervallen: de citaten in regel 98, 101, 155, 194 en 238 komen overeen met de originele teksten, zie `onderzoek.md`.
- Nog steeds niet gedaan: met het oor beluisterd.

## Controle van de hele video
- Lengte 1110,1 s beeld en 1110,1 s geluid (verschil 0,02 s).
- Volume -14,0 LUFS, piek -1,7 dBFS. Per hoofdstuk tussen -14,4 en -13,8, dus geen sprongen.
- Stem: alle 297 regels teruggevonden in de eindmix, elk binnen 1 milliseconde van de tijd uit het tijdplan.
- Beeld: elke 4 seconden een beeld bekeken en vier beelden rond elke hoofdstukovergang. Geen zwart behalve het slot, en geen stilstand van 3 seconden of langer.
- Hoofdstuk 17 tot en met 22: door de tekenaar op de mp4 bekeken, daarna door mij een blad van 20 tot 24 beelden per hoofdstuk. Na de laatste herstelrondes zijn niet overal alle beelden opnieuw bekeken.
- **Niet gedaan:** niemand heeft het geluid beluisterd en niemand heeft de video als doorlopende film gezien.

## Wat jij moet nakijken
1. **Kijk en luister de hele video** voordat je hem goedkeurt: muziek, effecten, tempo en de overgangen.
2. **Deurklap in hoofdstuk 21** (rond 16:45): klinkt na de stilte mogelijk hard. Zachter: `m.deurdicht(M.dicht, 0.34)` in `bron/geluid-h21.mjs`.
3. **Extra woorden in beeld (17 tot en met 22):** SEPTEMBER 7 TUESDAY, PROXY, "BOWERY TOUGHS", ALBANY, VOTES, STOP, SEPTEMBER/OCTOBER/NOVEMBER op kalenderbladen, SEPTEMBER 24, LEASE, GUARANTEE, APPEALS, COSTS, JUDGE en een dollarteken. Klokstanden in hoofdstuk 18 (10:05, 10:20, 5:40) hebben geen bron.
4. **Verzonnen grappen die iets kunnen suggereren:**
   - h19: een lepel onder een laars, vlak voor het tellen van het zilver. Dat suggereert diefstal.
   - h20: de hulpsheriff laat handboeien bungelen.
   - h21: Fisk verstopt een goudstaaf; bij het vertrek zeggen Ramsey en Fisk "na u" en gaat Ramsey eerst; er valt een hartenaas uit naast het contract.
   - h22: de man van de Delaware & Hudson geeft Ramsey zijn naamplankje terug.
   - h18: Ramsey zoekt de advocaat onder een stapel papier; op het perron sluiten Fisks mannen de advocaat in. Beide staan niet in de bron.
5. **Feiten:** veel punten rusten op een enkele bron, vooral Adams (1871), die partij koos tegen de Erie. Zie `feitenlijst.md` en `onderzoek.md`. Het onderzoek waarschuwt dat de bronteksten via samenvattingen zijn gelezen: controleer de letterlijke citaten (regels 98, 101, 155, 194 en 238) in de scans.
6. **Kleine gebreken:** ondertitel soms over benen, tafelrand of hoedrand; het bord IN CHARGE soms deels bedekt of half in beeld; in h19 lopen er 24 mannen in plaats van vijftig; in h18 en bij groepen komen gezichten dubbel voor; enkele briefjes en horloges gaan kort achter de ondertitel langs (h17, h22).

## Titels (Engels)
1. Both Sides Won This Railroad War. Neither Kept the Railroad.
2. This Railroad Hid Its Account Books in a Tomb
3. The Railroad Election That Used a Straw Hat as a Ballot Box

## Beschrijving (Engels, om te plakken)
```
In 1869, two groups fought over a small New York railroad with court orders, a fake policeman, hidden account books and two very slow trains. Then they held an election. Both of them won it.

This is the story of Joseph Ramsey, Jim Fisk, Jay Gould and the Albany and Susquehanna Railroad.

0:00 The Basket
0:53 Six Vetoes
1:57 The Opera House
2:44 Votes for Sale
3:30 The Tomb
4:21 Seven Against Seven
5:09 Two Caretakers
6:04 Raid Number Twenty-Six
6:51 A Day Off
7:39 The Third Locomotive
8:27 The Patent Frog
9:18 Both Sides of a Hill
10:03 The Thud
10:57 The Second Phase
11:49 The Governor
12:39 Forty Years
13:28 Fifteen Seconds Past Noon
14:12 The Lifeboat
14:57 Breakfast for Fifty
15:38 The Straw Hat
16:22 Both Sides Win
17:15 One at a Time

Main sources:
C. F. Adams Jr., "An Erie Raid", in Chapters of Erie (1871). Adams was openly critical of the Erie side.
R. W. McAlpine, The Life and Times of Col. James Fisk, Jr. (1872)
Carl Hovey, The Life Story of J. Pierpont Morgan (1911)
Scientific American, August 28, 1869

#history #railroad #1869
```

## Tags
railroad history, Albany and Susquehanna Railroad, Jim Fisk, Jay Gould, Erie Railway, Joseph Ramsey, Gilded Age, 1869, New York history, Binghamton, Belden Tunnel, J. P. Morgan, robber barons, animated history, forgotten history

## Bronnen en licenties
- Stem: Kokoro-82M, Apache 2.0, stem `am_fenrir`.
- Lettertype: Anton, SIL Open Font License.
- Beeld, muziek en effecten: zelf gemaakt met code.
- Feiten: zie `onderzoek.md` (met links) en `feitenlijst.md`.

## Tokens run D
Zes animators voor de hoofdstukken (samen ongeveer 1,7 miljoen tokens) en een voor de thumbnail (ongeveer 86.000). De hoofdsessie komt daarbij.

---

# Eerdere verslagen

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
