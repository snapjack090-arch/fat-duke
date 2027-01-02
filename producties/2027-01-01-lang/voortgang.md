STATUS: tekenen

# Lange video: de moord die Mickey Featherstone niet pleegde (de Westies, New York, 1985)

Onderwerp op verzoek van de eigenaar (1 januari 2027): een Ierse misdaadgroep in Amerika rond 1980. Daarom is deze video eerder begonnen dan maandag 4 januari. Hij telt als de lange video van de week van 4 januari.

## Af
- `onderzoek.md`: bronnen geopend, feiten nagekeken, twijfels opgeschreven.
- `script-video.md` en `script-lezen.md`: 25 hoofdstukken, 74 scènes. Elke gesproken zin is naast de bronnen gelegd.
- `bron/regels.json`: tekst voor de stem. Vijf namen staan daar expres anders gespeld, zodat de stem ze goed uitspreekt. **Neem voor ondertiteling de spelling uit `script-video.md`.**
- Stem: 326 regels in `bron/stem/kort/` (flac), samen 14,3 minuten zonder pauzes. Met pauzes wordt de video ongeveer 19 tot 20 minuten. Gemeten op lengte, tempo, volume, gaten en afkappen. **Niet met het oor beluisterd.**

## Ontwerp en hoofdstukken (nachtploeg)
- [x] `bron/tijdplan.json` (ongeveer 19,5 minuten; `python3 bron/tijdplan.py`)
- [x] ontwerp voor hoofdstuk 1 en 2 met `bron/ontwerp-gids.md`
- [x] hoofdstuk 1 (49 s, gecontroleerd)
- [x] hoofdstuk 2 (54 s, gecontroleerd)
- [x] ontwerp deel 2: alles voor hoofdstuk 3-25 (`bron/ontwerp-gids-personages2.md` en `bron/ontwerp-gids-decors2.md`)
- [x] hoofdstuk 3 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 4 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 5 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 6 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 7 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 8 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 9 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 10 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 11 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 12 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 13 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 14 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 15 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 16 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 17 (getekend en gecontroleerd op de pc)
- [x] hoofdstuk 18 (getekend en gecontroleerd op de pc)
- [ ] hoofdstuk 19-25
- [ ] thumbnail en verslag

## Volgende stap
Vanaf 2 januari, 13:00 (op verzoek van de eigenaar) tekent de pc ook overdag door: eerst ontwerp deel 2, daarna hoofdstuk 3 en verder. De lijst hierboven is steeds bijgewerkt. Nachtploeg: neem het laagste open onderdeel, maar niet als daaraan in de laatste 60 minuten nog is gecommit. Hoofdstuk 3 tot en met 6 zijn op 2 januari om 13:45 begonnen.

## Keuzes van de nachtploeg
- 2 januari: stiltes zo gekozen dat de video ongeveer 19,5 minuten wordt; na elke scène minstens 1,8 s, zodat het ene effect buiten de stem valt.

## Tekst veranderen
Pas `bron/verhaal.txt` of `bron/kop.md` aan en draai `node producties/2027-01-01-lang/bron/maak-script.mjs`. Neem daarna de veranderde regels opnieuw op.

## Voor de tekenaars, lees eerst bovenaan `script-video.md`
1. **Minder geluidseffecten** (wens van de eigenaar): hooguit één per scène, nooit onder de stem, geen losse klikjes of zoefjes. Muziek zacht.
2. **Geen geweld in beeld en geen grappen over slachtoffers.** Dit zijn echte moorden.
3. Niets overnemen uit de tv-serie The Westies (2026) en geen gelijkenis zoeken met echte foto's.
4. De video moet minstens 15 minuten duren.

- 2 januari: de kaart in hoofdstuk 2 ligt op zijn kant (uptown rechts, Hudson boven). De omtrek van Manhattan is uit het hoofd getekend en dus bij benadering.
- 2 januari: kleine eigen beeldgrappen die niet in de tabel staan (huurkazerne onder een stolp, twee brievenbussen M. SPILLANE). Scène 5 heeft meer shots dan het ene stille totaalbeeld uit het script.
- 2 januari: `studio/maak.mjs` meldde "klaar" als een renderproces crashte en er beelden ontbraken. Hersteld. De oorzaak van de crash was een uitsnede die helemaal buiten beeld viel.

## Zwakke punten hoofdstuk 1 en 2
- Alleen gemeten, niet met het oor beluisterd (effecten, muziek en stem).
- H1: het uitstappen uit de auto is stijf en kort; rond 25-26 s alleen dak en lucht.
- H2: de arm van de plakker strijkt niet overtuigend over het bord; de arm met het potlood is lang; veel leeg donker beeld rond het eerste paneel (ongeveer 34 s).
- De personages voor latere hoofdstukken zijn eerste versies en moeten in ontwerp deel 2 verfijnd worden.
