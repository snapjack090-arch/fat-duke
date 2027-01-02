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
- [ ] ontwerp voor hoofdstuk 1 en 2 met `bron/ontwerp-gids.md`
- [ ] hoofdstuk 1
- [ ] hoofdstuk 2

## Volgende stap
Nachtploeg: ontwerp deel 1 afmaken (zie lijst hierboven).

## Keuzes van de nachtploeg
- 2 januari: stiltes zo gekozen dat de video ongeveer 19,5 minuten wordt; na elke scène minstens 1,8 s, zodat het ene effect buiten de stem valt.

## Tekst veranderen
Pas `bron/verhaal.txt` of `bron/kop.md` aan en draai `node producties/2027-01-01-lang/bron/maak-script.mjs`. Neem daarna de veranderde regels opnieuw op.

## Voor de tekenaars, lees eerst bovenaan `script-video.md`
1. **Minder geluidseffecten** (wens van de eigenaar): hooguit één per scène, nooit onder de stem, geen losse klikjes of zoefjes. Muziek zacht.
2. **Geen geweld in beeld en geen grappen over slachtoffers.** Dit zijn echte moorden.
3. Niets overnemen uit de tv-serie The Westies (2026) en geen gelijkenis zoeken met echte foto's.
4. De video moet minstens 15 minuten duren.
