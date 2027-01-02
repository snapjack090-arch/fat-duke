# Opdracht per hoofdstuk, h3 tot en met h25

Geldt voor elke tekenaar. Hooguit twee tekenaars tegelijk, elk met eigen hoofdstukken en een eigen map voor proefbeelden.

## Eerst lezen
`CLAUDE.md`, `.claude/agents/animator.md`, `script-video.md` (bovenaan: geluid, toon, grenzen, voorwerpen; daarna jouw hoofdstuk en de hoofdstukken ervoor en erna), `bron/ontwerp-gids.md`, `bron/ontwerp-gids-personages2.md`, `bron/ontwerp-gids-decors2.md`, jouw hoofdstuk in `bron/tijdplan.json`, en `bron/h1.mjs` met `bron/geluid-h1.mjs` als voorbeeld. Kijk ook naar het vorige hoofdstuk als dat al bestaat: terugkerende beelden moeten hetzelfde kader hebben.

## Maken
- Alleen `bron/hN.mjs` en `bron/geluid-hN.mjs`. Verander niets aan `assets/`, `tijdplan.json`, `regels.json`, de stem, het script of andere hoofdstukken. Is iets in `assets/` kapot, los het op in je eigen hoofdstuk en meld het.
- Echte animatie: personages doen iets, reageren en wisselen van houding. Twee tot vier shots per scène, met camerabeweging en totaal, halftotaal en close-up door elkaar. Hooguit ongeveer 5 seconden zonder nieuwe pose, beweging of snede, behalve waar het script stilte vraagt.
- Het beeld vertelt iets extra's en laat niet alleen zien wat de stem al zegt. De grap uit de kolom Actie moet duidelijk te lezen zijn: aanloop, moment, reactie. Timing hoort bij de zin.
- Altijd `V2.veilig(...)` om het hele beeld.
- Tekst in beeld: alleen Engels en alleen wat het script of de gids geeft.

## Geluid (wens van de eigenaar)
Hooguit één effect per scène, alleen wat in de tabel staat, op een moment uit de geluidstabel, nooit onder de stem. Geen extra klikjes of zoefjes. Zet geen controle uit.

## Grenzen
Geen geweld, bloed of wapens in actie. Nooit een grap over slachtoffers of psychische ziekte. Michael Holly alleen op de rug. Niets uit de tv-serie, geen gelijkenis met foto's, geen Ierse clichés. Wat de verteller onzeker noemt, blijft in beeld ook onzeker.

## Controleren
1. Losse beelden, minstens elke 2 seconden, en bekijk ze zelf op volle grootte.
2. Render: `$env:CRF='24'; node studio/maak.mjs producties/2027-01-01-lang/bron/hN.mjs producties/2027-01-01-lang/bron/geluid-hN.mjs <eigen map>/hN.mp4 4`. In de uitvoer mag geen fout of "LET OP" staan.
3. Controleer op de mp4 zelf: elke 2 seconden een beeld, drie beelden rond elke snede, en met ffprobe 1920x1080, 24 fps, geluid en gelijke lengte.
4. Let op losse of lange stijve armen, zwevende figuren, verkeerde schaal, tekst over gezichten, ondertitel over handelingen, tekst buiten beeld, lege of stilstaande beelden, glijdend lopen en iemand die er anders uitziet dan eerder.
5. Hooguit twee herstelrondes na de eerste mp4. Meld eerlijk wat overblijft.

## Niet doen
Geen git commit of push, niets downloaden of installeren, niets verwijderen wat je niet zelf maakte. Gebruik hooguit 4 processen tegelijk bij het renderen.

## Verslag
Kort: wat af is, welke eigen keuzes de eigenaar moet kennen (extra beeldgrappen of woorden in beeld), wat zwak bleef.
