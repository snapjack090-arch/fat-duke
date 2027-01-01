# The Fat Duke: videoproductie

## Kanaalgegevens
- Kanaal: The Fat Duke (YouTube)
- Onderwerp: alleen nicheonderwerpen, zowel voor de hoofdvideo als voor elke short. Het vakgebied mag wisselen.
- Taal van de video's: Engels. Dat geldt voor gesproken tekst, tekst in beeld, ondertiteling, titels, beschrijvingen en thumbnails.
- Taal van verslagen aan de eigenaar: Nederlands
- Hoofddoel: lange video's (liggend). Shorts zijn een aanvulling.
- Lengte van de hoofdvideo: 15 tot 30 minuten. Dit is een eis van de eigenaar (31 december 2026). Korter dan 15 minuten is niet af.
- Stem: Kokoro `am_fenrir`, snelheid 1.08, zoals in de testshort (gratis, Apache 2.0)
- Lettertype: Anton, in `assets/lettertype/`
- Stijl: goedgekeurd door de eigenaar op 30 december 2026. De testshort `producties/2026-12-30/short-1.mp4` is het voorbeeld voor tekenstijl, kleuren, titels en ondertiteling. Wijk daar alleen van af als de eigenaar dat vraagt.

## Planning
Afgesproken met de eigenaar op 1 januari 2027: 1 hoofdvideo per week (16:9, 1920x1080) en 1 short per dag (9:16, 1080x1920), tot de eigenaar zegt dat het moet stoppen. Lever liever één goede video dan vier slechte, en meld eerlijk wat niet af is.

De automatische taken volgen `producties/werkwijze.md`: wie wat doet, de branch `claude/productie` en de status per map. Dat bestand gaat boven de volgorde hieronder.

## Volgorde
1. `onderzoeker` levert `producties/JJJJ-MM-DD/onderzoek.md`.
2. `scriptschrijver` levert `script-video.md` en `script-short-1.md` tot en met `script-short-3.md` in dezelfde map.
3. `animator` levert `video.mp4` en `short-1.mp4` tot en met `short-3.mp4` in dezelfde map.
4. Schrijf `verslag.md`: wat is af, wat niet, en wat moet de eigenaar nakijken.

Elke agent begint pas als het bestand van de vorige stap bestaat. Is een stap van vandaag al af, sla die dan over en ga verder waar het werk gebleven is.

Een hoofdvideo van 15 tot 30 minuten past vaak niet in één sessie of dag. Houd daarom `voortgang.md` bij in de map van de video: welke hoofdstukken af en gecontroleerd zijn en wat de volgende stap is. Staat er een onafgemaakte hoofdvideo, maak die dan eerst af en begin geen nieuwe. Commit en push na elk hoofdstuk. Maak de video nooit korter om hem af te krijgen.

`video.mp4` gaat alleen mee naar GitHub als hij kleiner is dan 95 MB. Een lange video is groter: bewaar dan alleen de broncode. `node studio/lang.mjs <map>` maakt daar op elke computer dezelfde video van.

## Regels
- Lees eerst `producties/onderwerpen.md` en herhaal geen onderwerp. Voeg het nieuwe onderwerp daarna toe.
- Upload of publiceer niets. De eigenaar keurt elke video goed.
- Gebruik geen betaalde diensten zonder toestemming van de eigenaar.
- Gebruik alleen eigen beeld en muziek of materiaal met een licentie die commercieel gebruik toestaat. Noteer bron en licentie in `verslag.md`.
- Geen sjabloonvideo's: elke video heeft een eigen verhaal, invalshoek en grappen.
