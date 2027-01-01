# Voortgang: spoorwegoorlog 1869

Branch: `claude/spoorwegoorlog`. Lees dit eerst en werk het bij na elke stap.

## Stand
- [x] Onderzoek, script en feitencontrole
- [x] Stem: 297 regels in `bron/stem/kort/` (flac; de wav's worden vanzelf gemaakt), lengtes in `duren.json`
- [x] Tijdplan voor alle 22 hoofdstukken (`bron/tijdplan.json`, 18,5 min; maken met `bron/tijdplan.py`)
- [x] Ontwerp voor hoofdstuk 1 en 2 (`assets/spoor-*.mjs`, gids: `bron/ontwerp-gids.md`)
- [x] Hoofdstuk 1 (`bron/h1.mjs`, `bron/geluid-h1.mjs`)
- [x] Hoofdstuk 2 (`bron/h2.mjs`, `bron/geluid-h2.mjs`)
- [x] Proefstuk `proef-h1-h2.mp4` en `verslag.md` (maken: `node studio/lang.mjs producties/2026-12-31 4 --alleen 1,2 --proef proef-h1-h2.mp4`)
- [x] Groen licht van de eigenaar om door te gaan met de rest (31 december 2026)
- [x] Ontwerp voor hoofdstuk 3 tot en met 22 (run A, zie `bron/opdracht-h3-h22.md`)
- [x] Hoofdstuk 3 (`bron/h3.mjs`, `bron/geluid-h3.mjs`)
- [x] Hoofdstuk 4 (`bron/h4.mjs`, `bron/geluid-h4.mjs`)
- [x] Hoofdstuk 5 (`bron/h5.mjs`, `bron/geluid-h5.mjs`)
- [x] Hoofdstuk 6 (`bron/h6.mjs`, `bron/geluid-h6.mjs`)
- [x] Hoofdstuk 7 (`bron/h7.mjs`, `bron/geluid-h7.mjs`)
- [x] Hoofdstuk 8 (`bron/h8.mjs`, `bron/geluid-h8.mjs`)
- [x] Hoofdstuk 9 (`bron/h9.mjs`, `bron/geluid-h9.mjs`)
- [x] Hoofdstuk 10 (`bron/h10.mjs`, `bron/geluid-h10.mjs`)
- [x] Hoofdstuk 11 (`bron/h11.mjs`, `bron/geluid-h11.mjs`)
- [x] Hoofdstuk 12 (`bron/h12.mjs`, `bron/geluid-h12.mjs`)
- [x] Hoofdstuk 13 (`bron/h13.mjs`, `bron/geluid-h13.mjs`)
- [x] Hoofdstuk 14 (`bron/h14.mjs`, `bron/geluid-h14.mjs`)
- [x] Hoofdstuk 15 (`bron/h15.mjs`, `bron/geluid-h15.mjs`)
- [x] Hoofdstuk 16 (`bron/h16.mjs`, `bron/geluid-h16.mjs`)
- [x] Hoofdstuk 17 (`bron/h17.mjs`, `bron/geluid-h17.mjs`)
- [x] Hoofdstuk 18 (`bron/h18.mjs`, `bron/geluid-h18.mjs`)
- [x] Hoofdstuk 19 (`bron/h19.mjs`, `bron/geluid-h19.mjs`)
- [x] Hoofdstuk 20 (`bron/h20.mjs`, `bron/geluid-h20.mjs`)
- [x] Hoofdstuk 21 (`bron/h21.mjs`, `bron/geluid-h21.mjs`)
- [x] Hoofdstuk 22 (`bron/h22.mjs`, `bron/geluid-h22.mjs`)
- [x] Hele video geplakt en gecontroleerd; `verslag.md`, `video.hoofdstukken.txt` en `thumbnail.png` af. Rest: de eigenaar kijkt en luistert na.

## Ontwerp van run A (voor run B, C en D)
- Gidsen, naast `bron/ontwerp-gids.md`: `bron/ontwerp-gids-personages2.md` en `bron/ontwerp-gids-decors2.md` (decors, voorwerpen, geluid per hoofdstuk). Geef ze aan elke animator mee.
- Nieuwe bestanden: `assets/spoor-personages2.mjs`, `spoor-decors2.mjs`, `spoor-voorwerpen2.mjs`, `spoor-muziek2.mjs` (`SpoorMix2`). Maak geen `spoor-bedrijfN.mjs` meer voor wat hier al in staat.
- **Vastlopen van de tekenmotor:** gebruik `kader(D2.veilig(inhoud), D2.DEFS_SPOOR2, FORMAAT)`. Zonder `veilig` kan een render hard stoppen, ook zonder overvloeien (sterk inzoomen en ver schuiven). Dit vervangt `D.DEFS_SPOOR` uit het skelet in de eerste gids. Harde sneden blijven de norm.
- `decorWissel`: op het zijspoor `tender: false`. `D2.spot` niet over een figuur heen tekenen.

## Afspraken
- Het script is goedgekeurd: verander geen gesproken tekst en neem de stem niet opnieuw op.
- De spelling voor ondertiteling staat in `script-video.md`. `bron/regels.json` bevat klankspelling (Eerie, Goold, Peckum, Sherman, Jay Pee) en hoort nooit in beeld.
- Doel voor de hele video: 18 tot 19 minuten, nooit korter dan 15. De stem alleen is 13,1 minuten; de rest zijn stiltes voor beeldgrappen en reacties. Vul elke stilte met handeling.
- De losse Cleopatra-ontwerpen in `assets/vrain-*.mjs` horen bij een andere video. Hergebruik techniek (camera, titels, ondertiteling, stapel, stempel, arm- en handsysteem), niet de gezichten of kostuums.
