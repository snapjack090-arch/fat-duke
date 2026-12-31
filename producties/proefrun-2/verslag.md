# Verslag proefrun 2: lange video (31 december 2026)

## Af
**`video.mp4`**: "Cleopatra's French", 5:08, 1920x1080, 24 beelden per seconde, Engels met stem, 80 MB, 7 hoofdstukken. Geen shorts (zo was de opdracht). Niets gepubliceerd.

| Controle op de uiteindelijke mp4 | Uitkomst |
|---|---|
| Formaat | H.264 1920x1080, 24 fps, 7384 beelden |
| Lengte beeld / geluid | 307,667 s / 307,669 s, dus gelijk tot aan het eind |
| Stemregels | alle 88, in volgorde, geen overlap, hooguit 0,3 ms van het tijdplan |
| Stem boven muziek en effecten | minstens 10,6 dB (regel 59 is de laagste) |
| Volume | -14,0 LUFS, piek -2,1 dB; per hoofdstuk -14,2 tot -13,8 |
| Ondertiteling | tekst gelijk aan de tabellen in het script; zelfde tijden als de stem |
| Stilstaand of zwart beeld | alleen het zwarte slotbeeld (2,2 s) |

Niet gedaan: niemand heeft de video afgespeeld of het geluid beluisterd. Beeld is gecontroleerd op losse beelden (elke 3 s op de eindversie, dichter bij overgangen en per hoofdstuk), geluid met metingen.

## Zelf nakijken
1. **Kijk en luister de hele video.** Vooral: de uitspraak van de Franse namen, of de muziek prettig klinkt, en of het tempo van de grappen werkt.
2. **Feiten** (zie onderaan `onderzoek.md`):
   - Newtons leeftijd verschilt per bron (tien, elf, en bij Broadley drie jaar). De stem zegt "about eleven".
   - Dat Chasles als jongeman zijn geluk bij een effectenhandelaar probeerde, heeft alleen MacTutor.
   - Wat Faugère precies schreef is niet gezien; het script zegt alleen "disputed".
   - "Nine a day", "five francs each", "a hundred forgeries" en "eleven days" zijn eigen rekensommen.
3. **Verzonnen voor het beeld** (niet uit het onderzoek). Haal weg wat een kijker als feit kan opvatten:
   - H1-2: de inkthand die steeds iets aanschuift, de munt, de mot uit het woordenboek; Vrain-Lucas als jongen met een gans en zijn vader met een zeis; het kerstpakje; de eerste verkoop aan Chasles' bureau.
   - H3-4: de weggegooide passer, naambordjes "ALSO CHASLES", het slapende Academielid, rode mouwen die de medaille omhangen, het muizengat, hoofden op de grafiek, het uiterlijk van de jonge Chasles; grijpende armen uit de portretten, het label BRITISH/FRENCH, een anoniem lid dat Newtons leeftijd opzoekt, Pascal en Newton samen aan tafel, de gebouwen.
   - H5: tennisscorebord, "COMPLAINTS WELCOME", Faugère die voor Galileo's ogen zwaait.
   - H6-7: de beambte die "SUPPLIER" noteert en de hand op de schouder, de brief op de hoed van de rechter, de verdwijnende brieven aan de muur, het knikkende vergrootglas, de arm van de wet in de bibliotheek, het bord "OLD BOOKS", het boek met Cleopatra.
4. **Zwakke plekken die ik heb gelaten:**
   - Armen die van buiten beeld komen (krijtbord, stempel, beambte) zijn lang en stijf.
   - In H6 komt de arm van de beambte binnen terwijl de zolderdeur dicht blijft.
   - Ondertiteling loopt soms over benen, kleding, een tafelrand of de onderkant van stapels. Ze blijft leesbaar.
   - Titelbanden dekken de eerste 2,4 s van een hoofdstuk veel beeld af.
   - Op de Eiffeltoren staat alleen "CHASLES"; dat het er een van 72 is, zegt alleen de stem.
   - Hoofdstuk 3 speelt grotendeels in dezelfde studeerkamer.
   - Aan het slot klapt Cleopatra haar woordenboek op de kaft dicht (niet het winkelboek zelf), in 3 à 4 beelden.

## Keuzes die ik heb gemaakt
- Lengte 5:08: 216 s spraak plus stiltes voor de grappen (`bron/tijdplan.json`, gemaakt met `bron/tijdplan.py`).
- Bij regel 62 en 87 geen ondertitel, omdat dezelfde vraag dan al groot genoeg in beeld staat.
- Chasles is al bij de eerste zin even te zien, en draagt in hoofdstuk 1 al de medaille (vooruitblik).
- Na de eerste montage was het bestand 104,9 MB; alle hoofdstukken zijn opnieuw gemaakt met CRF=24.
- Het volume is na het plakken 1,4 dB verhoogd (van -15,4 naar -14 LUFS).
- **`studio/plak.mjs` is hersteld.** Bij elke las schoof het beeld een stukje op (samen 0,26 s), en sprongen in de tijdstempels van het geluid konden na het plakken tot 0,3 s verschil geven. Dit staat alleen op deze branch; neem het over op main, anders krijgt de volgende lange video hetzelfde. De montage gaat zo:

```
node studio/plak.mjs <map>/delen/geplakt.mp4 <map>/delen/h{1,2,3,4,5,6,7}.mp4
ffmpeg -i <map>/delen/geplakt.mp4 -c:v copy -af "volume=1.4dB,aresample=48000,asetpts=N/SR/TB" -c:a aac -b:a 192k -movflags +faststart <map>/video.mp4
```

## Duur en tokens
Start 23:10 UTC (30 december), klaar rond 01:00 UTC (31 december): ongeveer 1 uur en 50 minuten.

| Stap | Minuten | Tokens animator |
|---|---|---|
| Voorbereiding en tijdplan | 1 | - |
| Ontwerp | 18 | 318.682 |
| Hoofdstuk 1 | 10 | 198.696 |
| Hoofdstuk 2 | 11 | 263.727 |
| Hoofdstuk 3 | 11 | 251.173 |
| Hoofdstuk 4 | 11 | 249.943 |
| Hoofdstuk 5 | 11 | 278.091 |
| Hoofdstuk 6 | 9 | 233.210 |
| Hoofdstuk 7 | 8 | 241.924 |
| Opnieuw renderen, plakken, controle, herstel | ongeveer 12 | - |
| Verslag en opslaan | ongeveer 3 | - |
| **Samen (subagenten)** | | **2.035.446** |

Het tokengebruik van de hoofdsessie is niet zichtbaar.

## Problemen
- Het beeld en geluid liepen na het plakken uit elkaar (hersteld, zie hierboven).
- Het eerste bestand was groter dan 95 MB (hersteld).
- GitHub waarschuwt dat `video.mp4` groter is dan 50 MB. Met elke dag zo'n bestand in de repository wordt die snel te groot; bewaar video's op termijn ergens anders.

## Bronnen en licenties
- Stem: Kokoro-82M, Apache 2.0, stem `am_fenrir`, op de pc van de eigenaar opgenomen.
- Lettertype: Anton, SIL Open Font License.
- Beeld, muziek en geluidseffecten: zelf gemaakt met code. Geen materiaal van anderen en geen betaalde diensten.
- Feiten: bronlinks in `onderzoek.md`.

## Titelideeën, beschrijving en hoofdstuktijden voor YouTube
1. **He Bought a Letter From Cleopatra. It Was in French.**
   > One of France's finest mathematicians bought around 27,000 historical documents from a single clerk. One was a letter from Cleopatra. In French.
2. **The Mathematician Who Bought 27,000 Fake Letters**
   > Michel Chasles had theorems named after him and a Copley Medal. He also had letters from Galileo, Alexander the Great and Lazarus, all from the same man. Where was he getting these?
3. **The Forger Who Tried to Take Gravity From Newton**
   > In 1867, a set of letters appeared to show that Pascal discovered universal gravity before Newton. There was one small problem: Newton was still a child.

Hoofdstuktijden (ook in `video.hoofdstukken.txt`):

    0:00 Cleopatra's French
    0:44 Nine a Day
    1:25 The Man With the Medal
    2:09 France vs. Newton
    2:56 Objection!
    3:40 The Witness
    4:24 Old Books

## Is 1 lange video plus 3 shorts per dag haalbaar?
**In tijd waarschijnlijk wel, als dagelijkse gewoonte nog niet.**
- Deze video kostte 1 uur 50 en ruim 2 miljoen tokens aan animatoren, zonder onderzoek, script en stem.
- Drie shorts komen daar naar schatting met 0,5 tot 0,8 miljoen tokens en 30 tot 60 minuten bovenop, plus onderzoek en scripts. Dat is een schatting, niet gemeten met drie shorts.
- Of dat elke dag binnen je gebruikslimiet past, weet ik niet. Kijk na deze run hoeveel van je limiet is verbruikt.
- De stem moet nu vooraf op je pc worden opgenomen, omdat de cloudomgeving het stemmodel niet kan ophalen. Zonder toegang tot `huggingface.co` blijft dat dagelijks handwerk.
- Elke video vraagt ook jouw controle van feiten, beeld en geluid.

Mijn advies: begin met 1 lange video per week en 1 short per dag, en voer op als de limiet en je controletijd dat toelaten.
