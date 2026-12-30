# Verslag 30 december 2026: testshort

## Af
- `short-1.mp4`: 23,4 seconden, 1080x1920, 24 beelden per seconde, met stem, effecten, muziek en Engelse ondertiteling.

## Niet gemaakt
- Geen hoofdvideo en geen andere shorts. Dit was alleen een stijltest.
- Geen thumbnail. Een idee staat in `script-short-1.md`.

## Zelf nakijken
- Luister de video helemaal af. Volume en stemniveau zijn gemeten, maar niet met het oor beoordeeld.
- Beoordeel of de tekenstijl en de stem bij het kanaal passen.
- Het onderwerp is volgens de onderzoeker matig niche: er bestaan al minstens vijftien Engelstalige video's over.
- De gierenverklaring is niet bewezen. De video noemt het daarom "the leading theory".

## Bronnen en licenties
- Beeld, effecten en muziek: zelf gemaakt met code in `assets/` en `bron/`.
- Stem: Kokoro-82M, stem `am_fenrir`, licentie Apache 2.0.
- Lettertype: Impact, meegeleverd met Windows.
- Feiten: zie `onderzoek.md`.

## Opnieuw maken
`node studio/maak.mjs producties/2026-12-30/bron/short-1.mjs producties/2026-12-30/bron/geluid-1.mjs producties/2026-12-30/short-1.mp4`

Nodig: Node.js, ffmpeg (in PATH of via de variabele `FFMPEG`) en eenmalig `npm install` in `studio/`.
Het goedgekeurde bestand `short-1.mp4` gebruikt Impact. De scripts gebruiken sindsdien Anton (SIL Open Font License, zie `assets/lettertype/OFL.txt`), omdat Impact in de cloud ontbreekt. Opnieuw maken geeft dus iets smallere letters.
