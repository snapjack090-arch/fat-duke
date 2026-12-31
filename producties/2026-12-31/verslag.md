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
